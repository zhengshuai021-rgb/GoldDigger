System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, DEG, _crd, ITEMS, HOOK, VS, VS_BUBBLES, TERRAIN_NAMES, SPECIAL_TERRAINS, NORMAL_TERRAINS, LEVELS, NORMAL_CYCLE, SPECIAL_CYCLE, SPECIAL, SPECIAL_PROPS, SKILLS, AI_SKILLS, DIFFICULTY_NAMES, AI_PROFILES, AI_NAMES, RANK_EMOJI, MINER_COLORS, BAG_ROLLS;

  /** 关卡配置（含无尽缩放：参考分 = 前关 × 1.22，四舍五入到百） */
  function levelCfg(idx) {
    if (idx < LEVELS.length) return LEVELS[idx];
    const base = LEVELS[LEVELS.length - 1];
    let goal = base.goal;

    for (let i = LEVELS.length; i <= idx; i++) {
      goal = Math.round(goal * 1.22 / 100) * 100;
    }

    const past = idx - LEVELS.length;
    const group = Math.floor(past / 3);
    const within = past % 3; // 0,1 = 普通；2 = 特殊

    const terrain = within === 2 ? SPECIAL_CYCLE[group % SPECIAL_CYCLE.length] : NORMAL_CYCLE[(group * 2 + within) % NORMAL_CYCLE.length];
    return {
      terrain,
      goal,
      counts: base.counts
    };
  }
  /** ============ 特殊关卡规则参数 ============ */


  function _reportPossibleCrUseOfDEG(extras) {
    _reporterNs.report("DEG", "../core/Mathx", _context.meta, extras);
  }

  _export("levelCfg", levelCfg);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      DEG = _unresolved_2.DEG;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "438cfwWDN5JJ4a6P97G2wMt", "Config", undefined);

      /** ============ 物品数值（参考经典黄金矿工，4 人规模调优初值） ============ */
      _export("ITEMS", ITEMS = {
        goldS: {
          kind: 'goldS',
          name: '小金块',
          r: 16,
          value: 100,
          weight: 1.0
        },
        goldM: {
          kind: 'goldM',
          name: '中金块',
          r: 26,
          value: 250,
          weight: 2.5
        },
        goldL: {
          kind: 'goldL',
          name: '大金块',
          r: 40,
          value: 500,
          weight: 5.0
        },
        rockS: {
          kind: 'rockS',
          name: '小石头',
          r: 20,
          value: 15,
          weight: 3.0
        },
        rockL: {
          kind: 'rockL',
          name: '大石头',
          r: 34,
          value: 30,
          weight: 6.0
        },
        diamond: {
          kind: 'diamond',
          name: '钻石',
          r: 12,
          value: 600,
          weight: 0.5
        },
        bag: {
          kind: 'bag',
          name: '幸运袋',
          r: 20,
          value: 0,
          weight: 1.5
        },
        mole: {
          kind: 'mole',
          name: '奔跑地鼠',
          r: 18,
          value: 50,
          weight: 0.8
        },
        tnt: {
          kind: 'tnt',
          name: '炸药桶',
          r: 22,
          value: 0,
          weight: 0
        },
        chest: {
          kind: 'chest',
          name: '大宝箱',
          r: 36,
          value: 1000,
          weight: 7.0
        },
        orb: {
          kind: 'orb',
          name: '技能球',
          r: 24,
          value: 0,
          weight: 0.3
        },
        lavaPillar: {
          kind: 'lavaPillar',
          name: '熔岩柱',
          r: 30,
          value: 0,
          weight: 0
        }
      });
      /** ============ 钩爪与物理常数 ============ */


      _export("HOOK", HOOK = {
        vBase: 650,
        // 空钩收回基准速度 px/s
        weightK: 0.45,
        // 重量阻尼系数
        extSpeed: 900,
        // 出钩伸出速度 px/s
        emptyPullSpeed: 1050,
        // 空钩收回速度 px/s
        armLen: 46,
        // 摆动时钩爪到矿工的臂长
        clawR: 12,
        // 钩头判定半径
        swingAmp: 62 * (_crd && DEG === void 0 ? (_reportPossibleCrUseOfDEG({
          error: Error()
        }), DEG) : DEG),
        // 摆动振幅（弧度）
        maxLen: 1600,
        tntRadius: 110,
        // TNT 爆炸半径
        protectTime: 1.0,
        // 被打落后的保护时间
        stunTime: 0.5 // 被打落/爆炸后的眩晕时间

      });
      /** ============ 对抗规则（1v3 大乱斗，游戏唯一模式） ============ */


      _export("VS", VS = {
        knockValueMul: 0.6,
        // AI 打落价值阈值倍率
        idleMul: 0.7,
        // AI 发呆间隔倍率
        catchupGap: 600,
        // 落后追赶：每落后 $600 一档
        catchupStep: 0.15,
        // 每档拉回速度 +15%
        catchupMaxSteps: 3,
        graceTime: 1.0,
        // 开局挖空判定宽限（秒）
        finalLevels: 7 // 固定关卡数，打完后按总分排行（之后无尽继续）

      });
      /** 对手气泡 */


      _export("VS_BUBBLES", VS_BUBBLES = {
        knock: ['这是我的! 😤', '手下败将 🤜', '矿场无情人无情']
      });
      /** ============ 地形 ============ */


      _export("TERRAIN_NAMES", TERRAIN_NAMES = {
        classic: '经典金矿洞',
        belt: '传送带矿道',
        ice: '冰封雪窟',
        lava: '熔岩裂谷',
        magnet: '磁力矿区',
        ghost: '幽灵宝库',
        space: '太空陨石带',
        deepsea: '深海遗迹',
        desert: '沙漠秘藏'
      });
      /** 特殊地形（每 2~3 个普通关出现一次） */


      _export("SPECIAL_TERRAINS", SPECIAL_TERRAINS = ['space', 'deepsea', 'lava', 'desert']);

      _export("NORMAL_TERRAINS", NORMAL_TERRAINS = ['classic', 'belt', 'ice', 'magnet', 'ghost']);

      /** 前 9 关固定编排：普通×2 → 特殊 交替；第 10 关起无尽轮转 */
      _export("LEVELS", LEVELS = [{
        terrain: 'classic',
        goal: 2000,
        counts: {
          goldS: 5,
          goldM: 3,
          goldL: 1,
          diamond: 2,
          rockS: 3,
          rockL: 1,
          bag: 2,
          mole: 1,
          tnt: 1,
          chest: 0
        }
      }, {
        terrain: 'belt',
        goal: 3200,
        counts: {
          goldS: 5,
          goldM: 4,
          goldL: 2,
          diamond: 3,
          rockS: 3,
          rockL: 2,
          bag: 2,
          mole: 2,
          tnt: 2,
          chest: 1
        }
      }, {
        terrain: 'space',
        goal: 4500,
        counts: {
          goldS: 6,
          goldM: 4,
          goldL: 2,
          diamond: 4,
          rockS: 4,
          rockL: 2,
          bag: 2,
          mole: 0,
          tnt: 2,
          chest: 1
        }
      }, {
        terrain: 'ice',
        goal: 6000,
        counts: {
          goldS: 6,
          goldM: 5,
          goldL: 2,
          diamond: 5,
          rockS: 4,
          rockL: 2,
          bag: 3,
          mole: 2,
          tnt: 3,
          chest: 1
        }
      }, {
        terrain: 'magnet',
        goal: 7800,
        counts: {
          goldS: 7,
          goldM: 5,
          goldL: 3,
          diamond: 5,
          rockS: 5,
          rockL: 3,
          bag: 3,
          mole: 3,
          tnt: 3,
          chest: 1
        }
      }, {
        terrain: 'deepsea',
        goal: 9800,
        counts: {
          goldS: 7,
          goldM: 6,
          goldL: 3,
          diamond: 5,
          rockS: 5,
          rockL: 3,
          bag: 3,
          mole: 0,
          tnt: 3,
          chest: 1
        }
      }, {
        terrain: 'ghost',
        goal: 12000,
        counts: {
          goldS: 8,
          goldM: 6,
          goldL: 3,
          diamond: 6,
          rockS: 5,
          rockL: 3,
          bag: 4,
          mole: 3,
          tnt: 4,
          chest: 2
        }
      }, {
        terrain: 'lava',
        goal: 15000,
        counts: {
          goldS: 8,
          goldM: 6,
          goldL: 3,
          diamond: 6,
          rockS: 5,
          rockL: 3,
          bag: 4,
          mole: 3,
          tnt: 4,
          chest: 2
        }
      }, {
        terrain: 'desert',
        goal: 18500,
        counts: {
          goldS: 8,
          goldM: 7,
          goldL: 4,
          diamond: 7,
          rockS: 5,
          rockL: 3,
          bag: 4,
          mole: 2,
          tnt: 4,
          chest: 2
        }
      }]);
      /** 无尽模式：普通×2 → 特殊，3 关一组循环（普通池/特殊池各自环形推进） */


      NORMAL_CYCLE = ['classic', 'belt', 'ice', 'magnet', 'ghost'];
      SPECIAL_CYCLE = ['space', 'deepsea', 'lava', 'desert'];

      _export("SPECIAL", SPECIAL = {
        rocketIntervalMin: 10,
        // 火箭飞越间隔下限秒
        rocketIntervalMax: 15,
        rocketSpeed: 110,
        // 火箭飞越速度 px/s
        rocketFuelMax: 100,
        // 火箭燃料上限
        rocketFuelPerPx: 0.012,
        // 每像素路程消耗（2400px≈29 → 3~5 次长钩）
        rocketExtMul: 2.2,
        // 有燃料时出钩速度倍率
        ufoRespawn: 20,
        // 飞碟被勾走后重现秒
        meteorDriftSpeed: 120,
        // 陨石被撞后的漂浮初速上限（实际 60~120px/s）
        meteorDamp: 0.99,
        // 陨石每 1/60 秒的速度保留比例，约 4~5 秒停稳
        meteorCoreShrink: 6,
        // 可抓核心在物品半径基础上再缩小，且钩头加成减半
        meteorCoreClawMul: 0.5,
        meteorShellExpand: 18,
        // 外壳在物品半径+钩头半径之外再扩大，增加滑走机会
        sandStartY: -80,
        // 沙面初始 y
        sandEndY: -380,
        // 沙面 60 秒后 y
        sandSinkTime: 60,
        sandSlowMul: 0.6,
        // 沙层内出钩/收回速度倍率
        inkTime: 5,
        // 章鱼墨汁完全遮挡秒
        inkFadeTime: 1,
        // 墨汁消散渐隐秒
        harpoonSearchR: 120,
        // 鱼叉折射寻找半径
        harpoonTimes: 3,
        scarabTimes: 3,
        scarabSearchAll: true,
        // 甲虫全屏寻最近金/钻
        mummyTime: 5,
        // 木乃伊禁锢秒
        mummyClickCut: 0.1,
        // 每次点击缩短秒
        overheatTime: 3,
        // 火柱过热秒（不能出钩）
        lavaPillarMax: 3,
        // 场上熔岩柱上限
        transmuteTimes: 3,
        // 钻石之手次数
        transmuteMul: 2.5,
        // 点石成钻价值倍率
        wormTime: 10,
        // 岩浆虫全场蜿蜒秒
        wormAmplitude: 32,
        // 固定规则波浪的横向振幅（像素）
        wormWavelength: 170,
        // 固定规则波浪的波长（像素）
        propRespawnMin: 15,
        // 常驻道具被勾走后刷新间隔下限
        propRespawnMax: 20
      });
      /** ============ 特殊关卡道具（地图上可勾，勾中即触发） ============ */


      _export("SPECIAL_PROPS", SPECIAL_PROPS = {
        rocket: {
          id: 'rocket',
          terrain: 'space',
          positive: true,
          name: '火箭推进器',
          emoji: '🚀',
          r: 20,
          weight: 0.5,
          aiValue: 0,
          desc: '出钩大幅加速，燃料按路程消耗'
        },
        ufo: {
          id: 'ufo',
          terrain: 'space',
          positive: false,
          name: '外星飞碟',
          emoji: '🛸',
          r: 24,
          weight: 0.5,
          aiValue: 260,
          desc: '唤醒后用光锥打包一片金矿飞离'
        },
        harpoon: {
          id: 'harpoon',
          terrain: 'deepsea',
          positive: true,
          name: '鱼叉枪',
          emoji: '🔱',
          r: 18,
          weight: 0.8,
          aiValue: 0,
          desc: '3 次：命中折射自动抓附近另一物'
        },
        octopus: {
          id: 'octopus',
          terrain: 'deepsea',
          positive: false,
          name: '章鱼',
          emoji: '🐙',
          r: 22,
          weight: 1.0,
          aiValue: 240,
          desc: '喷墨遮挡屏幕中央 5 秒'
        },
        scarab: {
          id: 'scarab',
          terrain: 'desert',
          positive: true,
          name: '金甲虫',
          emoji: '🐞',
          r: 16,
          weight: 0.6,
          aiValue: 0,
          desc: '3 次：优先自动寻找金矿（含未露出），无金矿则寻找有价值物体，沿贝塞尔平滑路径抓取'
        },
        mummy: {
          id: 'mummy',
          terrain: 'desert',
          positive: false,
          name: '木乃伊僵尸',
          emoji: '🧟',
          r: 30,
          weight: 2.0,
          aiValue: 300,
          desc: '全员被绷带缠住 5 秒，连点可挣脱'
        },
        transmute: {
          id: 'transmute',
          terrain: 'lava',
          positive: true,
          name: '钻石之手',
          emoji: '💎',
          r: 18,
          weight: 0.5,
          aiValue: 0,
          desc: '3 次：抓到的任意物品变成钻石'
        },
        worm: {
          id: 'worm',
          terrain: 'lava',
          positive: false,
          name: '岩浆虫',
          emoji: '🐛',
          r: 18,
          weight: 0.6,
          aiValue: 280,
          desc: '10 秒内全员钩子沿发射时固定的规则波浪路径前进'
        }
      });
      /** ============ Roguelike 技能（玩家池，祭坛勾选） ============ */


      _export("SKILLS", SKILLS = [{
        id: 'winch',
        name: '液压绞盘',
        emoji: '🌀',
        tier: 'common',
        desc: '拉回物品速度永久 +25%',
        stackable: true
      }, {
        id: 'spring',
        name: '弹射出钩',
        emoji: '🚀',
        tier: 'common',
        desc: '出钩与空钩收回速度 +35%',
        stackable: true
      }, {
        id: 'claw',
        name: '宽口巨钳',
        emoji: '🪝',
        tier: 'rare',
        desc: '钩爪判定半径 +30%，更容易勾中目标',
        stackable: true
      }, {
        id: 'sawblade',
        name: '锯片钩爪',
        emoji: '⚙️',
        tier: 'epic',
        desc: '钩头变旋转锯片：锯断铁链产生火花，对方 2 秒无法行动',
        stackable: false
      }, {
        id: 'unyield',
        name: '霸体锁链',
        emoji: '⛓️',
        tier: 'rare',
        desc: '拉回物品时免疫钩爪打落',
        stackable: false
      }, {
        id: 'pierce',
        name: '破甲撞针',
        emoji: '⚔️',
        tier: 'rare',
        desc: '打落范围 +40%，打落时额外偷取对方 100 金币',
        stackable: true
      }, {
        id: 'snatch',
        name: '顺手牵羊',
        emoji: '🤏',
        tier: 'epic',
        desc: '你打落的物品直接吸附到你的钩爪上',
        stackable: false
      }, {
        id: 'wristband',
        name: '弹簧护腕',
        emoji: '🧤',
        tier: 'common',
        desc: '双钩对撞时，你的收回速度翻倍',
        stackable: false
      }, {
        id: 'midas',
        name: '点石成金',
        emoji: '👨‍🎨',
        tier: 'rare',
        desc: '勾到石头时 50% 概率转化为金块',
        stackable: false
      }, {
        id: 'gemLover',
        name: '钻石鉴赏家',
        emoji: '💎',
        tier: 'common',
        desc: '钻石价值 +35%',
        stackable: true
      }, {
        id: 'crit',
        name: '暴击开采',
        emoji: '💥',
        tier: 'rare',
        desc: '每次上交 20% 概率触发双倍金额',
        stackable: true
      }, {
        id: 'magnetHook',
        name: '磁力钩头',
        emoji: '🧲',
        tier: 'epic',
        desc: '出钩时 60px 内的金属矿会被吸向钩头',
        stackable: false
      }, {
        id: 'blaster',
        name: '爆破专家',
        emoji: '🧨',
        tier: 'common',
        desc: 'TNT 炸毁矿石的 40% 价值折算给你',
        stackable: true
      }, {
        id: 'drill',
        name: '穿石钻头',
        emoji: '🛠️',
        tier: 'epic',
        desc: '钩头变钻头：出钩可击碎一块岩石（大小均可），继续直取后方目标',
        stackable: false
      }, {
        id: 'luck',
        name: '幸运眷顾',
        emoji: '🍀',
        tier: 'common',
        desc: '幸运袋必开高额奖励，且每关多刷 1 袋',
        stackable: true
      }, // 对抗专属
      {
        id: 'spoils',
        name: '战利品',
        emoji: '🎒',
        tier: 'rare',
        desc: '你打落成功时，直接获得物品 50% 价值现金',
        stackable: false
      }, {
        id: 'hostile',
        name: '恶意收购',
        emoji: '💰',
        tier: 'rare',
        desc: '打落当前第 1 名的物品时，额外 +$150',
        stackable: true
      }, {
        id: 'gale',
        name: '疾风回收',
        emoji: '🌪️',
        tier: 'common',
        desc: '你打落成功后，空钩收回速度翻倍',
        stackable: false
      }, {
        id: 'scavenger',
        name: '拾荒者',
        emoji: '♻️',
        tier: 'common',
        desc: '勾中掉落在地的物品价值 +25%',
        stackable: true
      }, {
        id: 'vengeance',
        name: '复仇窗口',
        emoji: '🌀',
        tier: 'rare',
        desc: '你被打落后 3 秒内，出钩速度 +80%',
        stackable: false
      }, {
        id: 'wasteland',
        name: '荒野规则',
        emoji: '🏜️',
        tier: 'epic',
        desc: '你的被打落保护减半，但拉回速度 +20%',
        stackable: false
      }]);
      /** AI 专属小技能（祭坛演出 + 微弱真实加成） */


      _export("AI_SKILLS", AI_SKILLS = [{
        id: 'aiPull',
        name: '熟练绞盘',
        emoji: '🔧',
        tier: 'common',
        desc: '拉回速度 +8%',
        stackable: true
      }, {
        id: 'aiExt',
        name: '顺滑钢索',
        emoji: '🪢',
        tier: 'common',
        desc: '出钩速度 +8%',
        stackable: true
      }, {
        id: 'aiClaw',
        name: '打磨钩头',
        emoji: '⚒️',
        tier: 'common',
        desc: '钩爪判定 +10%',
        stackable: true
      }]);
      /** ============ AI 难度配置 ============ */


      _export("DIFFICULTY_NAMES", DIFFICULTY_NAMES = {
        low: '低难度 · 休闲娱乐',
        mid: '中难度 · 标准竞技',
        high: '高难度 · 地狱塑料队友'
      });

      _export("AI_PROFILES", AI_PROFILES = {
        low: {
          readProb: 0.2,
          reactMin: 0.45,
          reactMax: 0.7,
          knockValue: 600,
          interceptErrDeg: 8,
          aimErrDeg: 7,
          greedy: 0.15,
          idleMin: 1.5,
          idleMax: 3.0,
          mistakeRate: 0.25,
          altarStealProb: 0
        },
        mid: {
          readProb: 0.55,
          reactMin: 0.18,
          reactMax: 0.35,
          knockValue: 400,
          interceptErrDeg: 3.5,
          aimErrDeg: 4,
          greedy: 0.6,
          idleMin: 0.9,
          idleMax: 2.0,
          mistakeRate: 0.1,
          altarStealProb: 0
        },
        high: {
          readProb: 0.9,
          reactMin: 0.03,
          reactMax: 0.1,
          knockValue: 250,
          interceptErrDeg: 0.8,
          aimErrDeg: 1,
          greedy: 0.95,
          idleMin: 0.1,
          idleMax: 0.5,
          mistakeRate: 0.02,
          altarStealProb: 0.4
        }
      });
      /** ============ 伪联机演出 ============ */


      _export("AI_NAMES", AI_NAMES = ['挖矿不上班', '钻石收割机', '手残别打我', '掘金老王', '摸鱼侠', '矿坑战神', '一钩暴富', '跳槽金矿']);

      _export("RANK_EMOJI", RANK_EMOJI = ['🥉 青铜矿工', '🥈 白银矿工', '🥇 王者矿工']);

      _export("MINER_COLORS", MINER_COLORS = ['#4A90E8', '#FFD24A', '#50C878', '#E8874A']);
      /** 幸运袋掉落权重（无幸运眷顾时） */


      _export("BAG_ROLLS", BAG_ROLLS = [{
        kind: 'money',
        w: 55
      }, {
        kind: 'dyn',
        w: 15
      }, {
        kind: 'strength',
        w: 12
      }, {
        kind: 'shield',
        w: 10
      }, {
        kind: 'jammer',
        w: 8
      }]);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=1499be3984d4abf7dc2871d88515fa0e24cb8ae1.js.map