# -*- coding: utf-8 -*-
"""黄金矿工专用导表工具（独立副本，基于 app-config/ExcelExportTool.py 精简改写）。

与公共版的差异：
1. 不扫描/注册项目菜单：本项目固定为脚本所在目录（configs/），Excel 源在 excel/{dev|prod}/
2. 不合并公共仓库的 common/ 共享表（棋牌项目的充值/称谓/弹窗表对本游戏无用）
3. 依赖公共仓库的解析引擎 export_tool/（ExcelInfo.py 与 json-to-ts-direct.js），只读借用、不修改
4. 命令行直出：python ExcelExportTool.py [dev|prod]，默认 prod，无交互菜单

运行方式（任意工作目录均可）：
    python E:\\clawproject\\goldDigger\\game\\configs\\ExcelExportTool.py
"""
import os
import sys

# ---- 公共仓库定位（解析引擎所在地），可用环境变量覆盖 ----
APP_CONFIG = os.environ.get(
    'GOLDDIGGER_APP_CONFIG',
    r'E:\全局项目配置\app-config')
sys.path.insert(0, APP_CONFIG)  # 让 `from export_tool import ExcelInfo` 生效

# 自动接入 .venv（如 configs 目录旁存在）：仅直接运行时生效
if __name__ == '__main__':
    _repo_dir = os.path.dirname(os.path.abspath(__file__))
    _venv_dir = os.path.join(_repo_dir, '.venv')
    if os.path.exists(_venv_dir) and os.path.realpath(sys.prefix) != os.path.realpath(_venv_dir):
        for _venv_py in (os.path.join(_venv_dir, 'bin', 'python'),
                         os.path.join(_venv_dir, 'Scripts', 'python.exe')):
            if os.path.exists(_venv_py):
                print('检测到 .venv，自动切换至虚拟环境 Python', flush=True)
                os.execv(_venv_py, [_venv_py, os.path.abspath(__file__)] + sys.argv[1:])

import json
import re
import subprocess

import xlrd  # 必须 <2.0（2.x 读不了 xlsx）
from export_tool import ExcelInfo

# 脚本所在目录 = 项目根（Config.json / excel/ / json/ / ts/ 都在这里）
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# 纯本地 Web 游戏只出 app 端产物；将来上微信/抖音小游戏平台改回 ('app', 'mini') 即可
PLATFORMS = ('app',)
PROJECT_LABEL = '黄金矿工'

# 导表配置：从本目录 Config.json 读取
with open(os.path.join(BASE_DIR, 'Config.json'), 'r', encoding='utf-8') as _f:
    CONFIG = json.load(_f)


def filter_english_text(text):
    no_parentheses = re.sub(r'\(.*?\)', '', text)
    return re.sub(r'[^A-Za-z0-9]', '', no_parentheses)


def all_path(dirname):
    result = {}
    for maindir, subdir, file_name_list in os.walk(dirname):
        sub_dir_key = '.' if maindir == dirname else os.path.relpath(maindir, dirname)
        result.setdefault(sub_dir_key, {})
        for filename in sorted(file_name_list):
            result[sub_dir_key][filename] = os.path.join(maindir, filename)
    return result


_workbook_cache = {}


def open_workbook_cached(path):
    key = os.path.abspath(path)
    st = os.stat(path)
    cached = _workbook_cache.get(key)
    if cached and cached[0] == st.st_mtime_ns and cached[1] == st.st_size:
        return cached[2]
    workbook = xlrd.open_workbook(path)
    _workbook_cache[key] = (st.st_mtime_ns, st.st_size, workbook)
    return workbook


def write_json_if_changed(out_path, json_str):
    if os.path.exists(out_path):
        with open(out_path, 'r', encoding='UTF-8') as f:
            if f.read() == json_str:
                return False
    with open(out_path, 'w', encoding='UTF-8') as f:
        f.write(json_str)
    return True


def prune_stale_outputs(dir_path, expected_files):
    if not os.path.isdir(dir_path):
        return
    expected = {os.path.normpath(p) for p in expected_files}
    for root, _, files in os.walk(dir_path):
        for f in files:
            if f == 'popupTree.json':
                continue
            p = os.path.normpath(os.path.join(root, f))
            if p not in expected:
                os.remove(p)
                print(f"  清理过期产物: {p}")


def parse_platform_tag(raw_name):
    stem, dot, ext = raw_name.rpartition('.')
    target = stem if dot else raw_name
    prefix_match = re.match(r'^(?:\([^)]*\))*#(app|mini)#', target)
    if prefix_match:
        tag = prefix_match.group(1)
        stripped = re.sub(r'\(.*?\)', '', target[prefix_match.end():]) + ('.' + ext if dot else '')
        return stripped, tag
    prefix_bad = re.match(r'^(?:\([^)]*\))*#([^#()]+)#', target)
    if prefix_bad:
        raise SystemExit(f"非法平台标记 '#{prefix_bad.group(1)}#'：{raw_name}\n"
                         f"  标记只支持 #app / #mini")
    core = re.sub(r'\(.*?\)', '', target)
    if '#' not in core:
        return raw_name, None
    head, _, tag = core.rpartition('#')
    if tag not in PLATFORMS:
        raise SystemExit(f"非法平台标记 '#{tag}'：{raw_name}")
    stripped = (head + dot + ext) if dot else head
    return stripped, tag


def resolve_platform_route(raw_name, platform):
    stripped, tag = parse_platform_tag(raw_name)
    return stripped, (tag is None or tag == platform)


def generate_ts(json_dir, ts_dir):
    """调用公共仓库的 json-to-ts-direct.js（绝对路径，cwd 无关）。"""
    js_path = os.path.join(APP_CONFIG, 'export_tool', 'json-to-ts-direct.js')
    command = ['node', js_path, json_dir, ts_dir, '--incremental']
    if CONFIG.get('dictTables'):
        command.append('--dict-tables=' + ','.join(CONFIG['dictTables']))
    try:
        result = subprocess.run(command, capture_output=True, text=True,
                                encoding='utf-8', errors='replace')
    finally:
        pass
    if result.stdout:
        print(result.stdout.strip())
    if result.stderr:
        print(f"  TS 错误: {result.stderr.strip()}")
    if result.returncode != 0:
        raise RuntimeError(f"TS 生成失败（node 退出码 {result.returncode}）")


def write_json_to_file(paths, platform, arg):
    dest_dir = os.path.join(BASE_DIR, CONFIG['destFolder'].lstrip('/'), platform, arg)
    expected_outputs = set()
    for name in paths:
        filelist = paths[name]
        json_items = {}
        if name != '.':
            dir_name, dir_export = resolve_platform_route(os.path.basename(name), platform)
            if not dir_export:
                continue
        for key in filelist:
            if key[0] == '~' or key[0] == '!':
                continue
            pair = key.split('.')
            if len(pair) <= 0:
                continue
            if pair[-1] in ('xlsx', 'xls'):
                if name == '.':
                    key_stripped, key_export = resolve_platform_route(key, platform)
                    if not key_export:
                        continue
                print('parsing excel:' + filelist[key])
                workbook = open_workbook_cached(filelist[key])
                excel_info = ExcelInfo.ExcelInfo(
                    filelist[key], CONFIG['headRow'], CONFIG['round'],
                    CONFIG['ignoreEmpty'], None, workbook=workbook)
                final_jsons = excel_info.FinalTable()
                if name == '.':
                    json_name = key_stripped.split('.')[0]
                    out_name = filter_english_text(json_name) + '.json'
                    out_path = dest_dir + '/' + out_name
                    if not os.path.exists(dest_dir):
                        os.makedirs(dest_dir)
                    if CONFIG['format']:
                        json_str = json.dumps(final_jsons, indent=4, ensure_ascii=False)
                    else:
                        json_str = json.dumps(final_jsons, ensure_ascii=False)
                    write_json_if_changed(out_path, json_str)
                    expected_outputs.add(out_path)
                else:
                    json_items.update(final_jsons)
        if name != '.':
            out_name = filter_english_text(os.path.basename(name)) + '.json'
            out_path = dest_dir + '/' + out_name
            if not os.path.exists(dest_dir):
                os.makedirs(dest_dir)
            if CONFIG['format']:
                json_str = json.dumps(json_items, indent=4, ensure_ascii=False)
            else:
                json_str = json.dumps(json_items, ensure_ascii=False)
            write_json_if_changed(out_path, json_str)
            expected_outputs.add(out_path)
            print('exported combined json  -->  ' + out_path)
    return expected_outputs


def export_project(arg):
    """双端导出 + prod 端生成 TS。"""
    src_dir = BASE_DIR + CONFIG['srcFolder'] + '/' + arg
    if not os.path.exists(src_dir):
        raise SystemExit(f"源表目录不存在：{src_dir}")
    print(f"  源目录: {src_dir}")

    for platform in PLATFORMS:
        print(f"  -- [{platform}] --")
        dest_dir = os.path.join(BASE_DIR, CONFIG['destFolder'].lstrip('/'), platform, arg)
        expected_outputs = write_json_to_file(all_path(src_dir), platform, arg)
        prune_stale_outputs(dest_dir, expected_outputs)

    ts_dir = os.path.join(BASE_DIR, CONFIG['tsFolder'].lstrip('/'))
    app_dir = os.path.join(BASE_DIR, CONFIG['destFolder'].lstrip('/'), 'app', arg)
    if arg != 'prod':
        print(f"  -- {arg} 只导 json，不生成 TS（ts/ 仅按 prod 维护）--")
    elif os.path.exists(app_dir):
        print("  -- 生成 TS 声明 --")
        generate_ts(app_dir, ts_dir)


def main():
    arg = 'prod'
    if len(sys.argv) > 1:
        if sys.argv[1] in ('0', 'dev'):
            arg = 'dev'
        elif sys.argv[1] in ('1', 'prod'):
            arg = 'prod'
        else:
            raise SystemExit(f"未知版本参数：{sys.argv[1]}（可选 dev/prod，默认 prod）")
    print(f"===== 黄金矿工导表（{arg}）=====")
    export_project(arg)
    print("All OK")


if __name__ == '__main__':
    main()
