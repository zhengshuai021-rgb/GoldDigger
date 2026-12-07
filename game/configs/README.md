# 游戏配置表（configs）

黄金矿工的策划配置表目录，**导表自治**：自带专用导表脚本（精简自 app-config 公共工具），不依赖、不修改公共仓库。

## 目录结构

```text
configs/
├── ExcelExportTool.py   # 本项目专用导表工具（单项目直出，无菜单）
├── Config.json          # 导表配置（headRow=2，dictTables 等）
├── excel/prod/*.xlsx    # 源表（策划只改这里；dev 调试表放 excel/dev/）
├── json/app/prod/*.json # 导出产物（禁止手改，由工具生成）
└── ts/*.ts              # TS 类型声明（产物，游戏接入时可 import）
```

> 纯本地 Web 游戏只出 app 端。将来上微信/抖音小游戏平台时，把
> `ExcelExportTool.py` 里 `PLATFORMS` 改回 `('app', 'mini')` 即恢复双端导出。

## 导表方法（任意目录均可）

```bash
python E:\clawproject\goldDigger\game\configs\ExcelExportTool.py          # prod（默认）
python E:\clawproject\goldDigger\game\configs\ExcelExportTool.py dev      # dev 调试表（只出 json）
```

看到 `All OK` 即成功。产物只包含本项目的 9 张表（不合并公共仓库的 common/ 棋牌共享表）。

依赖：python + `xlrd<2.0` + node；解析引擎 `export_tool/`（ExcelInfo.py、json-to-ts-direct.js）**只读借用**公共仓库 `E:\全局项目配置\app-config`（路径可用环境变量 `GOLDDIGGER_APP_CONFIG` 覆盖），公共仓库保持原样、零改动。

批量重建源表（改表结构时用，日常改数值直接改 Excel）：

```bash
python E:\clawproject\goldDigger\tools\gen_config_xlsx.py
```

## 配置表清单（9 张）

| 文件 | 产物结构 | 内容 |
| --- | --- | --- |
| `aiDifficulty(AI难度)` | 字典 low/mid/high | 读指令概率、反应延迟、打落阈值、角度误差、贪心度、发呆、失误率、祭坛抢技能 |
| `level(关卡)` | 数组 9 关 | 地形、个人参考金额、时长、各类物品数量；无尽规则由代码按“两普通一特殊”轮转 |
| `item(道具)` | 字典 20 种 | 普通物品、熔岩柱和 8 种特殊地图道具的半径、价值、重量与说明 |
| `skill(技能)` | 字典 23 个 | 20 个玩家技能与 3 个 AI 技能的品质、叠加规则和数值参数 |
| `terrain(地形)` | 字典 9 种 | 5 种普通地形与太空、深海、沙漠、岩浆特殊地形的参数 |
| `bagDrop(幸运袋掉落)` | 数组 5 种 | 掉落权重、金额区间、幸运眷顾区间 |
| `bubble(气泡文案)` | 数组 10 条 | 抢矿、重物、打落、干扰等场景的文案与权重 |
| `global(全局)` | KV 参数表 | 钩爪物理、对抗、祭坛、无尽缩放、主动道具及特殊关卡参数 |
| `specialProp(特殊道具)` | 数组 8 种 | 道具 ID、所属地形、正负增益、名称、图标、半径、重量、AI 伪价值与说明 |

## Excel 表头约定

- 第 1 行：中文注释（工具不读取，给人看）
- 第 2 行：键名`#`类型；主键 `*id#str`；数组列 `#[]#str`（单元格内 `|` 分隔多值）
- 字典输出：sheet 名带 `#{}`（主键作 key）；KV 表用 `global#{}no`；数组表 sheet 名不加修饰
- 空单元格不导出（ignoreEmpty），TS 里生成 `?` 可选字段

## 游戏接入（待办）

当前游戏数值仍硬编码在 `assets/scripts/data/Config.ts`。接入步骤：

1. 把 `json/app/prod/*.json`（实际只需 9 张自建表）拷贝或加载进 Cocos `resources/config/`
2. 写一个 `ConfigLoader`，启动时读 json 覆盖 `Config.ts` 的常量（键名已一一对应：`HOOK.vBase` ← `global.hookVBase`、`AI_PROFILES.low` ← `aiDifficulty.low`、`LEVELS` ← `level`、`SKILLS` / `AI_SKILLS` ← `skill`（按 owner 区分）等）
3. TS 声明在 `configs/ts/`（`CfgGlobal.IGlobal`、`CfgSkill.ISkillItem` 等），可_IMPORT_ 做类型校验
