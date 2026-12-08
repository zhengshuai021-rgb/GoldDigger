# -*- coding: utf-8 -*-
"""生成黄金矿工全部配置 Excel 源表（app-config 导表工具格式）。

表头约定（headRow=2）：
  第 1 行：中文注释
  第 2 行：键名#类型（主键 *id#str；数组列用 []，单元格内 | 分隔）
"""
import os
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment
from openpyxl.utils import get_column_letter

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'game', 'configs', 'excel', 'prod')

HEAD_FILL = PatternFill('solid', fgColor='2F4A6B')
NOTE_FILL = PatternFill('solid', fgColor='DDE6F0')
KEY_FILL = PatternFill('solid', fgColor='F5DEB3')


def sheet(wb, name, note_row, head_row, rows, widths):
    """建一个 sheet：note_row 第1行注释、head_row 第2行键名#类型、rows 数据。"""
    ws = wb.create_sheet(name)
    ncol = len(head_row)
    for c, note in enumerate(note_row, start=1):
        cell = ws.cell(row=1, column=c, value=note)
        cell.fill = NOTE_FILL
        cell.font = Font(size=10, color='555555')
        cell.alignment = Alignment(vertical='center')
    for c, key in enumerate(head_row, start=1):
        cell = ws.cell(row=2, column=c, value=key)
        cell.font = Font(bold=True, color='FFFFFF')
        cell.fill = HEAD_FILL
        if key.startswith('*'):
            cell.fill = KEY_FILL
            cell.font = Font(bold=True, color='7A4A00')
    for ri, row in enumerate(rows, start=3):
        for c, v in enumerate(row, start=1):
            ws.cell(row=ri, column=c, value=v)
    for c, w in enumerate(widths, start=1):
        ws.column_dimensions[get_column_letter(c)].width = w
    ws.freeze_panes = 'A3'
    return ws


def main():
    os.makedirs(OUT, exist_ok=True)

    # ============ 1. AI 难度表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'ai#{}',
        ['难度ID(主键)', '显示名', '读指令概率0~1', '反应延迟下限秒', '反应延迟上限秒',
         '打落价值阈值$', '拦截角度误差度', '瞄准角度误差度', '贪心度0~1',
         '发呆下限秒', '发呆上限秒', '失误率0~1', '祭坛抢技能概率0~1', '说明'],
        ['*id#str', 'name#str', 'readProb#float', 'reactMin#float', 'reactMax#float',
         'knockValue#int', 'interceptErrDeg#float', 'aimErrDeg#float', 'greedy#float',
         'idleMin#float', 'idleMax#float', 'mistakeRate#float', 'altarStealProb#float', 'desc#str'],
        [
            ['low', '低难度·休闲娱乐', 0.2, 0.45, 0.7, 600, 8, 7, 0.15, 1.5, 3.0, 0.25, 0, '常勾石头，打偏率高，只打钻石级目标'],
            ['mid', '中难度·标准竞技', 0.55, 0.18, 0.35, 400, 3.5, 4, 0.6, 0.9, 2.0, 0.1, 0, '优先钻石金块，较准的拦截'],
            ['high', '高难度·地狱塑料队友', 0.9, 0.03, 0.1, 250, 0.8, 1, 0.95, 0.1, 0.5, 0.02, 0.4, '读指令几乎必触发，指哪打哪，祭坛还会抢技能'],
        ],
        [10, 22, 12, 12, 12, 12, 12, 12, 10, 10, 10, 10, 14, 40])
    wb.save(os.path.join(OUT, 'aiDifficulty(AI难度).xlsx'))

    # ============ 2. 关卡表 ============
    wb = Workbook()
    wb.remove(wb.active)
    kinds = ['goldS', 'goldM', 'goldL', 'rockS', 'rockL', 'diamond', 'bag', 'mole', 'tnt', 'chest']
    note = ['关卡序号(主键)', '地形classic/belt/ice/lava/magnet/ghost/space/deepsea/desert', '个人参考分$(仅展示,非门槛)', '时长秒(0=用全局默认)'] + \
        ['数量:' + k for k in kinds] + ['说明']
    head = ['*id#int', 'terrain#str', 'goal#int', 'duration#int'] + \
        [k + '#int' for k in kinds] + ['desc#str']
    rows = [
        [1, 'classic', 2000, 0, 5, 3, 1, 3, 1, 2, 2, 1, 0, 0, '教学关：矿量宽松，标准规则'],
        [2, 'belt', 3200, 0, 5, 4, 2, 3, 2, 3, 2, 2, 1, 1, '传送带：矿石横向移动'],
        [3, 'space', 4500, 0, 6, 4, 2, 4, 2, 4, 2, 2, 0, 1, '太空：陨石漂浮碰撞，火箭/飞碟道具'],
        [4, 'ice', 6000, 0, 6, 5, 2, 4, 2, 5, 3, 2, 1, 1, '冰封：高价值物被冰包住，先破冰'],
        [5, 'magnet', 7800, 0, 7, 5, 3, 5, 3, 5, 3, 3, 1, 1, '磁力：钩道偏转，金属矿被吸'],
        [6, 'deepsea', 9800, 0, 7, 6, 3, 5, 3, 5, 3, 3, 0, 1, '深海：渔网两段抓，鱼叉/章鱼道具'],
        [7, 'ghost', 12000, 0, 8, 6, 3, 5, 3, 6, 4, 4, 2, 2, '幽灵：宝箱隐身现身，现身价值翻倍'],
        [8, 'lava', 15000, 0, 8, 6, 3, 5, 3, 6, 4, 4, 3, 2, '岩浆：火柱过热+熔岩柱出钻，钻石之手/岩浆虫'],
        [9, 'desert', 18500, 0, 8, 7, 4, 7, 5, 7, 4, 4, 2, 2, '沙漠：沙层下沉+沙阻，金甲虫/木乃伊道具'],
    ]
    sheet(wb, 'level', note, head, rows,
          [10, 12, 12, 14, 8, 8, 8, 8, 8, 10, 8, 8, 8, 8, 36])
    wb.save(os.path.join(OUT, 'level(关卡).xlsx'))

    # ============ 4. 道具表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'item#{}',
        ['道具ID(主键)', '名称', '碰撞半径px', '价值$', '重量(影响拉回速度)', '说明'],
        ['*id#str', 'name#str', 'r#int', 'value#int', 'weight#float', 'desc#str'],
        [
            ['goldS', '小金块', 16, 100, 1.0, '基础收益'],
            ['goldM', '中金块', 26, 250, 2.5, '性价比稳定'],
            ['goldL', '大金块', 40, 500, 5.0, '极易成为打落目标'],
            ['rockS', '小石头', 20, 15, 3.0, '障碍物，可被穿石钻头穿透'],
            ['rockL', '大石头', 34, 30, 6.0, '建议炸掉'],
            ['diamond', '钻石', 12, 600, 0.5, '四人必争'],
            ['bag', '幸运袋', 20, 0, 1.5, '开出随机奖励，见 bagDrop 表'],
            ['mole', '奔跑地鼠', 18, 50, 0.8, '横向移动，25%概率叼钻(价值650)'],
            ['tnt', '炸药桶', 22, 0, 0, '触碰引爆，半径110px内物品全毁'],
            ['chest', '大宝箱', 36, 1000, 7.0, '高价值重型宝箱，单钩抓取'],
            ['orb', '技能球', 24, 0, 0.3, '技能祭坛的漂浮球'],
            ['lavaPillar', '熔岩柱', 30, 0, 0, '岩浆关：打碎掉出钻石'],
            ['propRocket', '火箭推进器', 20, 0, 0.5, '太空正增益：出钩加速+燃料条'],
            ['propUfo', '外星飞碟', 24, 0, 0.5, '太空负增益：光锥打包金矿飞离'],
            ['propHarpoon', '鱼叉枪', 18, 0, 0.8, '深海正增益：3次折射抓取'],
            ['propOctopus', '章鱼', 22, 0, 1.0, '深海负增益：墨汁遮屏5秒'],
            ['propScarab', '金甲虫', 16, 0, 0.6, '沙漠正增益：3次自动寻矿'],
            ['propMummy', '木乃伊僵尸', 30, 0, 2.0, '沙漠负增益：全员禁锢5秒'],
            ['propTransmute', '钻石之手', 18, 0, 0.5, '岩浆正增益：3次点物成钻'],
            ['propWorm', '岩浆虫', 18, 0, 0.6, '岩浆负增益：10秒钩子蜿蜒'],
        ],
        [10, 12, 12, 10, 18, 40])
    wb.save(os.path.join(OUT, 'item(道具).xlsx'))

    # ============ 5. 技能表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'skill#{}',
        ['技能ID(主键)', '名称', '图标emoji', '品质common/rare/epic', '效果描述',
         '可叠加', '持有者player/ai',
         '参数1', '参数2', '参数1含义', '参数2含义'],
        ['*id#str', 'name#str', 'emoji#str', 'tier#str', 'desc#str', 'stackable#bool',
         'owner#str', 'param1#float', 'param2#float', 'p1note#str', 'p2note#str'],
        [
            ['winch', '液压绞盘', '🌀', 'common', '拉回物品速度永久+25%', True, 'player', 0.25, 0, '拉速加成每层', ''],
            ['spring', '弹射出钩', '🚀', 'common', '出钩与空钩收回速度+35%', True, 'player', 0.35, 0, '速度加成每层', ''],
            ['claw', '宽口巨钳', '🪝', 'rare', '钩爪判定半径+30%', True, 'player', 0.3, 0, '半径加成每层', ''],
            ['sawblade', '锯片钩爪', '⚙️', 'epic', '钩头变旋转锯片：碰到铁链将其锯断，对方2秒无法行动', False, 'player', 2, 0, '锯断眩晕秒', ''],
            ['unyield', '霸体锁链', '⛓️', 'rare', '拉回物品时免疫打落', False, 'player', 0, 0, '', ''],
            ['pierce', '破甲撞针', '⚔️', 'rare', '打落范围+40%，打落时偷对方100金币', True, 'player', 1.4, 100, '打落判定倍率', '每次偷取金额'],
            ['snatch', '顺手牵羊', '🤏', 'epic', '你打落的物品直接吸附到你的钩爪', False, 'player', 0, 0, '', ''],
            ['wristband', '弹簧护腕', '🧤', 'common', '双钩对撞时你的收回速度翻倍', False, 'player', 2.0, 0, '收回速度倍率', ''],
            ['midas', '点石成金', '👨‍🎨', 'rare', '勾到石头时50%概率转化为金块', False, 'player', 0.5, 0, '转化概率', ''],
            ['gemLover', '钻石鉴赏家', '💎', 'common', '钻石价值+35%', True, 'player', 0.35, 0, '钻石价值加成每层', ''],
            ['crit', '暴击开采', '💥', 'rare', '每次上交20%概率双倍金额', True, 'player', 0.2, 0, '暴击概率每层', ''],
            ['magnetHook', '磁力钩头', '🧲', 'epic', '出钩时60px内金属矿被吸向钩头', False, 'player', 60, 0, '吸附半径px', ''],
            ['blaster', '爆破专家', '🧨', 'common', 'TNT炸毁矿石的40%价值折算给你', True, 'player', 0.4, 0, '折算比例每层', ''],
            ['drill', '穿石钻头', '🛠️', 'epic', '钩头变钻头：出钩可穿透岩石(大小石头均可)直取后方目标', False, 'player', 1, 0, '每次出钩穿透数', ''],
            ['luck', '幸运眷顾', '🍀', 'common', '幸运袋必开高额奖励且每关多刷1袋', True, 'player', 1, 0, '额外幸运袋数每层', ''],
            ['spoils', '战利品', '🎒', 'rare', '你打落成功时直接获得物品50%价值现金', False, 'player', 0.5, 0, '折现比例', ''],
            ['hostile', '恶意收购', '💰', 'rare', '打落当前第1名的物品时额外+150', True, 'player', 150, 0, '额外偷取金额', ''],
            ['gale', '疾风回收', '🌪️', 'common', '你打落成功后空钩收回速度翻倍', False, 'player', 2.0, 0, '空钩收回倍率', ''],
            ['scavenger', '拾荒者', '♻️', 'common', '勾中掉落在地的物品价值+25%', True, 'player', 0.25, 0, '价值加成每层', ''],
            ['vengeance', '复仇窗口', '🌀', 'rare', '你被打落后3秒内出钩速度+80%', False, 'player', 3, 0.8, '持续秒', '出钩速度加成'],
            ['wasteland', '荒野规则', '🏜️', 'epic', '被打落保护减半但拉回速度+20%', False, 'player', 0.5, 1.2, '保护倍率', '拉速倍率'],
            ['aiPull', '熟练绞盘', '🔧', 'common', 'AI拉回速度+8%', True, 'ai', 0.08, 0, '拉速加成每层', ''],
            ['aiExt', '顺滑钢索', '🪢', 'common', 'AI出钩速度+8%', True, 'ai', 0.08, 0, '出钩加成每层', ''],
            ['aiClaw', '打磨钩头', '⚒️', 'common', 'AI钩爪判定+10%', True, 'ai', 0.1, 0, '判定加成每层', ''],
        ],
        [12, 12, 10, 16, 40, 8, 22, 10, 10, 16, 14])
    wb.save(os.path.join(OUT, 'skill(技能).xlsx'))

    # ============ 6. 地形表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'terrain#{}',
        ['地形ID(主键)', '名称', '传送带速度px/s', '传送带1高度Y', '传送带2高度Y(0=无)',
         '磁力区半径px', '岩浆柱最大高度px', '岩浆柱宽度px', '幽灵周期秒', '宝箱现身秒'],
        ['*id#str', 'name#str', 'beltVx#float', 'beltY1#float', 'beltY2#float',
         'magnetR#float', 'lavaMaxH#float', 'lavaW#float', 'ghostCycle#float', 'ghostVisible#float'],
        [
            ['classic', '经典金矿洞', 0, 0, 0, 0, 0, 0, 0, 0],
            ['belt', '传送带矿道', 90, -60, -190, 0, 0, 0, 0, 0],
            ['ice', '冰封雪窟', 0, 0, 0, 0, 0, 0, 0, 0],
            ['lava', '熔岩裂谷', 0, 0, 0, 0, 180, 72, 0, 0],
            ['magnet', '磁力矿区', 0, 0, 0, 105, 0, 0, 0, 0],
            ['ghost', '幽灵宝库', 0, 0, 0, 0, 0, 0, 4.8, 3.2],
            ['space', '太空陨石带', 0, 0, 0, 0, 0, 0, 0, 0],
            ['deepsea', '深海遗迹', 0, 0, 0, 0, 0, 0, 0, 0],
            ['desert', '沙漠秘藏', 0, 0, 0, 0, 0, 0, 0, 0],
        ],
        [10, 12, 14, 12, 16, 12, 14, 12, 12, 12])
    wb.save(os.path.join(OUT, 'terrain(地形).xlsx'))

    # ============ 7. 幸运袋掉落表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'bagDrop',
        ['掉落ID(主键)', '权重', '金额下限$', '金额上限$', '幸运眷顾下限$', '幸运眷顾上限$', '说明'],
        ['*id#str', 'weight#int', 'moneyMin#int', 'moneyMax#int', 'luckMin#int', 'luckMax#int', 'desc#str'],
        [
            ['money', 55, 200, 800, 550, 800, '直接获得随机金额'],
            ['dyn', 15, 0, 0, 0, 0, '获得炸药x1'],
            ['strength', 12, 0, 0, 0, 0, '获得大力药水x1(15秒拉速+60%)'],
            ['shield', 10, 0, 0, 0, 0, '获得霸体护盾(2次免打落)'],
            ['jammer', 8, 0, 0, 0, 0, '获得电磁干扰器(3秒AI紊乱)'],
        ],
        [10, 8, 12, 12, 14, 14, 36])
    wb.save(os.path.join(OUT, 'bagDrop(幸运袋掉落).xlsx'))

    # ============ 8. 气泡文案表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'bubble',
        ['ID(主键)', '场景', '文案', '权重'],
        ['*id#str', 'scene#str', 'text#str', 'weight#int'],
        [
            ['knock1', 'knock', '这是我的! 😤', 40],
            ['knock2', 'knock', '手下败将 🤜', 30],
            ['knock3', 'knock', '矿场无情人无情', 15],
            ['knock4', 'knock', '谢谢馈赠 😜', 15],
            ['grabRare', 'grabRare', '谢啦兄弟 😎', 100],
            ['grabHeavy', 'grabHeavy', '救命太重了 😭', 100],
            ['deliverHigh', 'deliverHigh', '美滋滋 😝', 100],
            ['deliverLow', 'deliverLow', '就这? 😑', 100],
            ['jam', 'jammed', '信号不好... 📡', 100],
            ['stolenOrb', 'orbStolen', '抢到了 😎', 100],
        ],
        [10, 14, 24, 8])
    wb.save(os.path.join(OUT, 'bubble(气泡文案).xlsx'))

    # ============ 特殊道具表 ============
    wb = Workbook()
    wb.remove(wb.active)
    sheet(wb, 'specialProp',
        ['道具ID(主键)', '所属地形', '正增益', '名称', 'emoji', '半径px', '重量', 'AI伪价值', '说明'],
        ['*id#str', 'terrain#str', 'positive#bool', 'name#str', 'emoji#str', 'r#int', 'weight#float', 'aiValue#int', 'desc#str'],
        [
            ['rocket', 'space', True, '火箭推进器', '🚀', 20, 0.5, 0, '出钩x2.2，燃料按路程消耗(约3-5次长钩)'],
            ['ufo', 'space', False, '外星飞碟', '🛸', 24, 0.5, 260, '光锥打包一片金矿飞离屏幕'],
            ['harpoon', 'deepsea', True, '鱼叉枪', '🔱', 18, 0.8, 0, '3次：命中折射自动抓附近另一物'],
            ['octopus', 'deepsea', False, '章鱼', '🐙', 22, 1.0, 240, '墨汁遮挡屏幕中央5秒'],
            ['scarab', 'desert', True, '金甲虫', '🐞', 16, 0.6, 0, '3次：优先自动寻金矿（含未露出），无金矿则寻有价值物体，贝塞尔平滑路径抓取'],
            ['mummy', 'desert', False, '木乃伊僵尸', '🧟', 30, 2.0, 300, '全员禁锢5秒，连点每次-0.1秒'],
            ['transmute', 'lava', True, '钻石之手', '💎', 18, 0.5, 0, '3次：抓到的任意物品变钻石(x2.5)'],
            ['worm', 'lava', False, '岩浆虫', '🐛', 18, 0.6, 280, '10秒内全员钩子沿发射时固定的规则波浪路径前进'],
        ],
        [10, 10, 8, 14, 8, 8, 8, 10, 44])
    wb.save(os.path.join(OUT, 'specialProp(特殊道具).xlsx'))

    # ============ 9. 全局表（KV） ============
    wb = Workbook()
    wb.remove(wb.active)
    ws = wb.create_sheet('global#{}no')
    ws.cell(row=1, column=1, value='配置键').fill = NOTE_FILL
    ws.cell(row=1, column=2, value='值').fill = NOTE_FILL
    ws.cell(row=1, column=3, value='说明').fill = NOTE_FILL
    ws.cell(row=2, column=1, value='key')
    ws.cell(row=2, column=2, value='value')
    ws.cell(row=2, column=3, value='!desc')
    kv = [
        ['hookVBase', 650, '空钩收回基准速度px/s'],
        ['hookWeightK', 0.45, '重量阻尼系数'],
        ['hookExtSpeed', 900, '出钩伸出速度px/s'],
        ['hookEmptyPullSpeed', 1050, '空钩收回速度px/s'],
        ['hookArmLen', 46, '摆动臂长px'],
        ['hookClawR', 12, '钩头判定半径px'],
        ['hookSwingAmpDeg', 62, '摆动振幅(度)'],
        ['hookMaxLen', 1600, '钩链最大长度px'],
        ['tntRadius', 110, 'TNT爆炸半径px'],
        ['stunTime', 0.5, '被打落眩晕秒'],
        ['protectTime', 1.0, '被打落保护秒'],
        ['knockValueMul', 0.6, 'AI打落价值阈值倍率(更凶)'],
        ['idleMul', 0.7, 'AI发呆间隔倍率'],
        ['catchupGap', 600, '每落后$600一档'],
        ['catchupStep', 0.15, '每档拉速+15%'],
        ['catchupMaxSteps', 3, '追赶档位上限'],
        ['graceTime', 1.0, '开局挖空判定宽限秒'],
        ['finalLevels', 7, '固定关卡数,打完后按总分排行'],
        ['altarTime', 15, '技能祭坛时长秒'],
        ['altarOrb4Chance', 0.4, '祭坛刷出4球概率'],
        ['altarStealArriveRatio', 0.8, '高难抢球到达时间比例'],
        ['endlessGoalMul', 1.22, '无尽模式参考分倍率'],
        ['endlessRoundTo', 100, '无尽参考分取整到百'],
        ['designWidth', 1280, '设计分辨率宽'],
        ['designHeight', 720, '设计分辨率高'],
        ['levelTimeDefault', 60, '默认关卡时长秒'],
        ['strengthBuffTime', 15, '大力药水持续秒'],
        ['strengthBuffMul', 1.6, '大力药水拉速倍率'],
        ['shieldFires', 2, '霸体护盾免打落次数'],
        ['jammerTime', 3, '电磁干扰持续秒'],
        ['moleGoldChance', 0.25, '地鼠叼钻概率'],
        ['moleGoldValue', 650, '叼钻地鼠价值'],
        ['moleSpeed', 80, '地鼠移动速度px/s'],
        ['beltItemChance', 0.35, '传送带关卡物品刷在带上的概率'],
        ['iceFrozenChance', 0.5, '冰封关卡高价值物被冰冻概率'],
        ['fieldValueRatio', 1.8, '场上总价值/参考分 期望倍率'],
        ['rocketIntervalMin', 10, '太空:火箭飞越间隔下限秒'],
        ['rocketIntervalMax', 15, '太空:火箭飞越间隔上限秒'],
        ['rocketSpeed', 110, '太空:火箭水平飞越速度px/s'],
        ['rocketFuelMax', 100, '太空:火箭燃料上限'],
        ['rocketFuelPerPx', 0.012, '太空:每像素路程燃料消耗'],
        ['rocketExtMul', 2.2, '太空:有燃料出钩倍率'],
        ['ufoRespawn', 20, '太空:飞碟重现秒'],
        ['meteorDriftSpeed', 120, '太空:陨石漂浮初速上限px/s(下限为上限一半)'],
        ['meteorDamp', 0.99, '太空:陨石每1/60秒速度保留比例'],
        ['meteorCoreShrink', 6, '太空:可抓核心半径缩小量px'],
        ['meteorCoreClawMul', 0.5, '太空:核心钩头半径加成倍率'],
        ['meteorShellExpand', 18, '太空:外壳漂移环带额外扩大px'],
        ['sandStartY', -80, '沙漠:沙面初始y'],
        ['sandEndY', -380, '沙漠:沙面终y'],
        ['sandSinkTime', 60, '沙漠:沙面下沉耗时秒'],
        ['sandSlowMul', 0.6, '沙漠:沙阻速度倍率'],
        ['inkTime', 5, '深海:墨汁完全遮挡秒'],
        ['inkFadeTime', 1, '深海:墨汁消散渐隐秒'],
        ['harpoonSearchR', 120, '鱼叉折射寻找半径px'],
        ['harpoonTimes', 3, '鱼叉次数'],
        ['scarabTimes', 3, '金甲虫次数'],
        ['mummyTime', 5, '木乃伊禁锢秒'],
        ['mummyClickCut', 0.1, '每次点击缩短秒'],
        ['overheatTime', 3, '岩浆:过热秒'],
        ['lavaPillarMax', 3, '熔岩柱上限'],
        ['transmuteTimes', 3, '钻石之手次数'],
        ['transmuteMul', 2.5, '点石成钻价值倍率'],
        ['wormTime', 10, '岩浆虫蜿蜒秒'],
        ['wormAmplitude', 32, '岩浆虫固定规则波浪振幅px'],
        ['wormWavelength', 170, '岩浆虫固定规则波浪波长px'],
        ['propRespawnMin', 15, '特殊道具刷新下限秒'],
        ['propRespawnMax', 20, '特殊道具刷新上限秒'],
    ]
    for ri, (k, v, d) in enumerate(kv, start=3):
        ws.cell(row=ri, column=1, value=k)
        ws.cell(row=ri, column=2, value=v)
        ws.cell(row=ri, column=3, value=d)
    ws.column_dimensions['A'].width = 22
    ws.column_dimensions['B'].width = 10
    ws.column_dimensions['C'].width = 34
    ws.freeze_panes = 'A3'
    wb.save(os.path.join(OUT, 'global(全局).xlsx'))

    print('OK, tables written to', os.path.abspath(OUT))
    for f in sorted(os.listdir(OUT)):
        print(' -', f)


if __name__ == '__main__':
    main()
