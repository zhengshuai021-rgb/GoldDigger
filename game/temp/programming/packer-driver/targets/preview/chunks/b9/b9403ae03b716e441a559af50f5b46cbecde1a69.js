System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7", "__unresolved_8", "__unresolved_9", "__unresolved_10"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Graphics, AI_PROFILES, HOOK, ITEMS, levelCfg, MINER_COLORS, SPECIAL, SPECIAL_PROPS, VS, VS_BUBBLES, BAG_ROLLS, EventBus, Rng, clamp, dist, angleTo, HookLogic, tipPosOf, AIController, TerrainManager, Effects, drawKeyOf, makeItemNode, redrawItem, UiKit, LevelState, _crd;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

  function _reportPossibleCrUseOfAI_PROFILES(extras) {
    _reporterNs.report("AI_PROFILES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHOOK(extras) {
    _reporterNs.report("HOOK", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItemKind(extras) {
    _reporterNs.report("ItemKind", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfITEMS(extras) {
    _reporterNs.report("ITEMS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOflevelCfg(extras) {
    _reporterNs.report("levelCfg", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMINER_COLORS(extras) {
    _reporterNs.report("MINER_COLORS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSPECIAL(extras) {
    _reporterNs.report("SPECIAL", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSPECIAL_PROPS(extras) {
    _reporterNs.report("SPECIAL_PROPS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfTerrainKind(extras) {
    _reporterNs.report("TerrainKind", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVS(extras) {
    _reporterNs.report("VS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfVS_BUBBLES(extras) {
    _reporterNs.report("VS_BUBBLES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfBAG_ROLLS(extras) {
    _reporterNs.report("BAG_ROLLS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventBus(extras) {
    _reporterNs.report("EventBus", "../core/Events", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRng(extras) {
    _reporterNs.report("Rng", "../core/Rng", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSfx(extras) {
    _reporterNs.report("Sfx", "../core/Sfx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfclamp(extras) {
    _reporterNs.report("clamp", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdist(extras) {
    _reporterNs.report("dist", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfangleTo(extras) {
    _reporterNs.report("angleTo", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHook(extras) {
    _reporterNs.report("Hook", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItemEntity(extras) {
    _reporterNs.report("ItemEntity", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMiner(extras) {
    _reporterNs.report("Miner", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRunState(extras) {
    _reporterNs.report("RunState", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfWorld(extras) {
    _reporterNs.report("World", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHookLogic(extras) {
    _reporterNs.report("HookLogic", "./Hook", _context.meta, extras);
  }

  function _reportPossibleCrUseOftipPosOf(extras) {
    _reporterNs.report("tipPosOf", "./Hook", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAIController(extras) {
    _reporterNs.report("AIController", "./AI", _context.meta, extras);
  }

  function _reportPossibleCrUseOfFireSnapshot(extras) {
    _reporterNs.report("FireSnapshot", "./AI", _context.meta, extras);
  }

  function _reportPossibleCrUseOfTerrainManager(extras) {
    _reporterNs.report("TerrainManager", "./Terrain", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEffects(extras) {
    _reporterNs.report("Effects", "./Effects", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdrawKeyOf(extras) {
    _reporterNs.report("drawKeyOf", "./ItemView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfmakeItemNode(extras) {
    _reporterNs.report("makeItemNode", "./ItemView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfredrawItem(extras) {
    _reporterNs.report("redrawItem", "./ItemView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "../ui/UiKit", _context.meta, extras);
  }

  _export("LevelState", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Graphics = _cc.Graphics;
    }, function (_unresolved_2) {
      AI_PROFILES = _unresolved_2.AI_PROFILES;
      HOOK = _unresolved_2.HOOK;
      ITEMS = _unresolved_2.ITEMS;
      levelCfg = _unresolved_2.levelCfg;
      MINER_COLORS = _unresolved_2.MINER_COLORS;
      SPECIAL = _unresolved_2.SPECIAL;
      SPECIAL_PROPS = _unresolved_2.SPECIAL_PROPS;
      VS = _unresolved_2.VS;
      VS_BUBBLES = _unresolved_2.VS_BUBBLES;
      BAG_ROLLS = _unresolved_2.BAG_ROLLS;
    }, function (_unresolved_3) {
      EventBus = _unresolved_3.EventBus;
    }, function (_unresolved_4) {
      Rng = _unresolved_4.Rng;
    }, function (_unresolved_5) {
      clamp = _unresolved_5.clamp;
      dist = _unresolved_5.dist;
      angleTo = _unresolved_5.angleTo;
    }, function (_unresolved_6) {
      HookLogic = _unresolved_6.HookLogic;
      tipPosOf = _unresolved_6.tipPosOf;
    }, function (_unresolved_7) {
      AIController = _unresolved_7.AIController;
    }, function (_unresolved_8) {
      TerrainManager = _unresolved_8.TerrainManager;
    }, function (_unresolved_9) {
      Effects = _unresolved_9.Effects;
    }, function (_unresolved_10) {
      drawKeyOf = _unresolved_10.drawKeyOf;
      makeItemNode = _unresolved_10.makeItemNode;
      redrawItem = _unresolved_10.redrawItem;
    }, function (_unresolved_11) {
      UiKit = _unresolved_11.UiKit;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "469e5MjaLtLwKC2mNz8otoU", "LevelState", undefined);

      __checkObsolete__(['Graphics', 'Node']);

      /** 关卡世界：逻辑总控（渲染 HUD 由 LevelScreen 负责） */
      _export("LevelState", LevelState = class LevelState {
        constructor(parent, run, sfx, cb) {
          this.root = void 0;
          this.items = [];
          this.hooks = [];
          this.miners = [];
          this.aiCtrls = [];
          this.terrain = void 0;
          this.fx = void 0;
          this.sfx = void 0;
          this.rng = void 0;
          this.events = new (_crd && EventBus === void 0 ? (_reportPossibleCrUseOfEventBus({
            error: Error()
          }), EventBus) : EventBus)();
          this.vw = void 0;
          this.vh = void 0;
          this.left = void 0;
          this.right = void 0;
          this.top = void 0;
          this.bottom = void 0;
          this.run = void 0;
          this.goal = void 0;
          this.timeLeft = 60;
          this.preciseShotsLeft = 0;
          this.paused = false;
          this.over = false;
          this.won = false;

          /** 关卡结束原因：time=时间到 empty=矿场挖空 */
          this.endReason = 'time';
          this.levelNumber = void 0;
          this.terrainKind = void 0;
          this.playerSlot = void 0;

          /** 深海负增益：墨汁剩余秒与渐隐时间 */
          this.inkT = 0;
          this.inkFadeT = 0;

          /** 岩浆负增益：岩浆虫全场蜿蜒剩余秒 */
          this.magmaWormT = 0;

          /** 沙漠：沙面 y（随时间下沉，物品 y 大于它则被遮蔽） */
          this.sandLineY = 0;

          /** 幽灵宝库关：宝箱现身期交付价值翻倍 */
          this.ghostBonus = false;

          /** 特殊道具重生计时：propId → 剩余秒 */
          this.propRespawn = [];

          /** 太空火箭飞越状态 */
          this.rocketT = 2.0;
          this.rocketActive = false;
          this.rocketX = 0;
          this.rocketY0 = 0;
          this.rocketProg = 0;
          this.itemsRoot = void 0;
          this.specialRoot = void 0;
          this.pending = [];
          this.clock = 0;
          this.itemIdSeq = 0;
          this.cb = void 0;
          this.parachuteNode = null;
          this.parachuteX = 0;
          this.parachuteY = 0;
          this.parachuteSpawnAt = Number.POSITIVE_INFINITY;
          this.parachuteDone = false;
          this.levelElapsed = 0;
          this.run = run;
          this.sfx = sfx;
          this.cb = cb;
          this.vw = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).vw();
          this.vh = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).vh();
          this.left = -this.vw / 2;
          this.right = this.vw / 2;
          this.top = this.vh / 2;
          this.bottom = -this.vh / 2;
          this.levelNumber = run.levelIndex + 1;
          this.playerSlot = run.playerSlot;
          var cfg = (_crd && levelCfg === void 0 ? (_reportPossibleCrUseOflevelCfg({
            error: Error()
          }), levelCfg) : levelCfg)(run.levelIndex);
          this.goal = cfg.goal;
          this.terrainKind = cfg.terrain;
          this.rng = new (_crd && Rng === void 0 ? (_reportPossibleCrUseOfRng({
            error: Error()
          }), Rng) : Rng)(Date.now() & 0xffff ^ run.levelIndex * 7919 ^ 0x5eed);
          this.root = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(parent, 'levelWorld', 0, 0);
          this.root.setScale(1, 1, 1); // 矿工

          this.buildMiners(); // 钩爪

          for (var m of this.miners) {
            var h = new (_crd && HookLogic === void 0 ? (_reportPossibleCrUseOfHookLogic({
              error: Error()
            }), HookLogic) : HookLogic)(m);
            this.hooks.push(h);
          } // 地形


          this.terrain = new (_crd && TerrainManager === void 0 ? (_reportPossibleCrUseOfTerrainManager({
            error: Error()
          }), TerrainManager) : TerrainManager)(cfg.terrain, this.root, this.rng, this.left, this.right, this.bottom);
          this.terrain.host = {
            onLavaBurnItem: it => this.lavaBurnItem(it),
            onBeltSpawnItem: (kind, x, y, vx) => this.beltSpawnItem(kind, x, y, vx),
            onLavaPillarFormed: x => this.spawnLavaPillar(x),
            onUfoTakeItem: it => this.ufoTakeItem(it)
          }; // 物品

          this.itemsRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'items', 0, 0);
          this.genItems(cfg.counts);

          if (this.terrainKind === 'deepsea') {
            this.setupDeepseaNets();
            this.terrain.addDeepseaNetOverlay(this.root);
          } // 沙漠：沙面遮罩层盖在物品上方（隐藏深层物品）


          if (this.terrainKind === 'desert') {
            this.terrain.addSandOverlay(this.itemsRoot.parent);
          } // 特殊关卡初始化


          if (this.terrainKind === 'desert') {
            this.sandLineY = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).sandStartY;
          }

          this.ghostBonus = this.terrainKind === 'ghost'; // 特效（盖在物品上层）

          this.fx = new (_crd && Effects === void 0 ? (_reportPossibleCrUseOfEffects({
            error: Error()
          }), Effects) : Effects)(this.root);
          this.fx.shakeTarget = this.root; // 特殊道具位于沙面遮罩之上，金甲虫和半埋石棺始终可辨认。

          this.specialRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'specialProps', 0, 0);
          this.spawnSpecialProps(); // AI

          this.buildAI(); // 订阅出钩 → AI 读指令（所有钩互读，AI 在 onFireAny 内跳过自己）

          this.events.on('fire', snap => {
            for (var c of this.aiCtrls) c.onFireAny(this, snap);
          });
          if (this.rng.chance(0.4)) this.parachuteSpawnAt = this.rng.range(8, 24);
        }

        buildMiners() {
          for (var _k = 0; _k < 4; _k++) {
            var isPlayer = _k === this.playerSlot;
            var m = {
              slot: _k,
              isPlayer,
              name: isPlayer ? '你' : this.run.aiNames[_k - (_k > this.playerSlot ? 1 : 0)] || 'AI' + _k,
              color: (_crd && MINER_COLORS === void 0 ? (_reportPossibleCrUseOfMINER_COLORS({
                error: Error()
              }), MINER_COLORS) : MINER_COLORS)[_k],
              pivotX: this.left + 100 + (this.vw - 200) * (_k + 0.5) / 4,
              pivotY: 250,
              score: 0,
              swingT: this.rng.range(0, Math.PI * 2),
              swingOmega: 1.55 + 0.12 * _k + this.rng.range(-0.03, 0.03),
              stunT: 0,
              protectT: 1.2,
              shieldFires: 0,
              strengthT: 0,
              jamT: 0,
              revengeT: 0,
              skills: [],
              props: {
                dyn: 0,
                strength: 0,
                shield: 0,
                jammer: 0
              },
              hook: null,
              bubble: '',
              bubbleT: 0
            };

            if (isPlayer) {
              m.skills = this.run.playerSkills.slice();
              m.props = this.run.props; // 引用共享：道具跨关卡持久
            }

            this.miners.push(m);
          } // AI 技能按 AI 序号分配


          var aiIdx = 0;

          for (var _m of this.miners) {
            if (!_m.isPlayer) {
              _m.skills = (this.run.aiSkills[aiIdx] || []).slice();
              aiIdx++;
            }
          }
        }

        buildAI() {
          // 打落更凶（拷贝调整，不污染全局配置）
          var base = (_crd && AI_PROFILES === void 0 ? (_reportPossibleCrUseOfAI_PROFILES({
            error: Error()
          }), AI_PROFILES) : AI_PROFILES)[this.run.difficulty];

          var prof = _extends({}, base, {
            knockValue: Math.round(base.knockValue * (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
              error: Error()
            }), VS) : VS).knockValueMul),
            idleMin: base.idleMin * (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
              error: Error()
            }), VS) : VS).idleMul,
            idleMax: base.idleMax * (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
              error: Error()
            }), VS) : VS).idleMul
          });

          var aiIdx = 0;

          for (var m of this.miners) {
            if (m.isPlayer) continue;
            this.aiCtrls.push(new (_crd && AIController === void 0 ? (_reportPossibleCrUseOfAIController({
              error: Error()
            }), AIController) : AIController)(m, prof, 0.4 + 0.5 * aiIdx));
            aiIdx++;
          }
        }

        get playerMiner() {
          return this.miners[this.playerSlot];
        }

        get playerHook() {
          return this.playerMiner.hook;
        }

        teamScore() {
          var s = 0;

          for (var m of this.miners) s += m.score;

          return s;
        }
        /** 本关排名（分数降序） */


        ranking() {
          return this.miners.slice().sort((a, b) => b.score - a.score);
        }
        /** 落后领先者的追赶档位（0~3） */


        catchupStepsOf(m) {
          var maxScore = 0;

          for (var x of this.miners) if (x.score > maxScore) maxScore = x.score;

          var gap = maxScore - m.score;
          if (gap <= 0) return 0;
          return Math.min((_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
            error: Error()
          }), VS) : VS).catchupMaxSteps, Math.floor(gap / (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
            error: Error()
          }), VS) : VS).catchupGap));
        }

        skillCount(m, id) {
          var n = 0;

          for (var s of m.skills) if (s === id) n++;

          return n;
        }

        bubble(m, text, dur) {
          if (dur === void 0) {
            dur = 2.5;
          }

          m.bubble = text;
          m.bubbleT = dur;
        }

        extSpeedOf(m) {
          var sp = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).extSpeed * (1 + 0.35 * this.skillCount(m, 'spring')) * (1 + 0.08 * this.skillCount(m, 'aiExt')); // 复仇窗口：被打落后 3 秒内出钩加速

          if (this.skillCount(m, 'vengeance') > 0 && m.revengeT !== undefined && m.revengeT > 0) {
            sp *= 1.8;
          } // 太空火箭推进器：有燃料时出钩大幅加速


          if ((m.rocketFuel || 0) > 0) {
            sp *= (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).rocketExtMul;
          }

          return sp;
        }

        pullSpeedOf(m, it, h) {
          var weight = it ? it.weight : 1;
          var sp = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).vBase / (1 + weight * (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).weightK);
          sp *= 1 + 0.25 * this.skillCount(m, 'winch');
          sp *= 1 + 0.08 * this.skillCount(m, 'aiPull');
          if (m.strengthT > 0) sp *= 1.6; // 荒野规则：拉回 +20%

          if (this.skillCount(m, 'wasteland') > 0) sp *= 1.2; // 落后追赶 buff

          var steps = this.catchupStepsOf(m);
          if (steps > 0) sp *= 1 + (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
            error: Error()
          }), VS) : VS).catchupStep * steps;
          return sp;
        }

        clawRadiusOf(m) {
          return (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).clawR * (1 + 0.3 * this.skillCount(m, 'claw')) * (1 + 0.1 * this.skillCount(m, 'aiClaw'));
        }

        lavaHit(x, y) {
          return this.terrain.lavaHit(x, y);
        }

        beltAt(y) {
          return this.terrain.beltAt(y);
        }

        magnetAt(x, y) {
          return this.terrain.magnetAt(x, y);
        }

        schedule(delay, fn) {
          this.pending.push({
            t: this.clock + Math.max(0, delay),
            fn
          });
        }

        addScore(m, v, x, y, silent) {
          if (silent === void 0) {
            silent = false;
          }

          if (this.over) return;
          v = Math.round(v);
          m.score += v;

          if (!silent) {
            this.sfx.coin();
            this.fx.float(x, y, '+$' + v, '#FFD24A', 20 + Math.min(14, v / 40));
          }
        }

        removeItem(it) {
          it.dead = true;
          it.g = null;
          if (it.node && it.node.isValid) it.node.destroy();
          it.node = null;
        }
        /** TNT 爆炸：半径内物品销毁（链式），钩爪烧退眩晕 */


        explode(x, y, srcMiner) {
          var _this = this;

          this.sfx.boom();
          this.fx.ring(x, y, '#FF8A4A', 130);
          this.fx.burst(x, y, '#FF8A4A', 26, 260, 5);
          this.fx.shake(8, 0.3);
          var destroyedValue = 0;

          var _loop = function _loop(it) {
            if (it.dead) return 0; // continue

            if ((_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
              error: Error()
            }), dist) : dist)(x, y, it.x, it.y) > (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).tntRadius + it.r) return 0; // continue

            destroyedValue += it.value;
            it.dead = true;

            _this.fx.burst(it.x, it.y, '#C8C8D8', 6, 120);

            if (it.node && it.node.isValid) it.node.destroy();
            it.node = null;
            it.g = null; // 连锁爆炸

            if (it.kind === 'tnt') {
              _this.schedule(0.12, () => _this.explode(it.x, it.y, srcMiner));
            } // 正被拉取的物品：钩爪空回


            for (var _h of _this.hooks) {
              if (_h.grabbed === it) {
                _h.grabbed = null;
                if (_h.state === 'pull') _h.state = 'empty';
              }
            }
          },
              _ret;

          for (var it of this.items) {
            _ret = _loop(it);
            if (_ret === 0) continue;
          } // 钩爪冲击


          for (var h of this.hooks) {
            var tp = (_crd && tipPosOf === void 0 ? (_reportPossibleCrUseOftipPosOf({
              error: Error()
            }), tipPosOf) : tipPosOf)(h);

            if ((_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
              error: Error()
            }), dist) : dist)(x, y, tp.x, tp.y) < (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).tntRadius) {
              if (h.state !== 'swing') h.emptyRetract();
              h.miner.stunT = Math.max(h.miner.stunT, (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).stunTime);
            }
          } // 爆破专家：折算价值


          var pl = this.playerMiner;
          var n = this.skillCount(pl, 'blaster');

          if (n > 0 && destroyedValue > 0) {
            this.addScore(pl, destroyedValue * Math.min(0.8, 0.4 * n), x, y - 70);
            this.fx.float(x, y - 100, '爆破回收!', '#FF8A4A', 20);
          } // 清理死物品引用


          this.items = this.items.filter(it => !it.dead);
        }
        /** 幸运袋结算 */


        grantBag(m, x, y) {
          this.fx.float(x, y + 10, '幸运袋!', '#FF9C42', 20);
          var pl = this.playerMiner;

          if (m.isPlayer && this.skillCount(pl, 'luck') > 0) {
            var v = this.rng.int(550, 800);
            this.addScore(m, v, x, y + 30);
            this.fx.float(x, y + 46, '大发财!', '#FFD24A', 22);
            return;
          }

          var total = (_crd && BAG_ROLLS === void 0 ? (_reportPossibleCrUseOfBAG_ROLLS({
            error: Error()
          }), BAG_ROLLS) : BAG_ROLLS).reduce((s, r) => s + r.w, 0);
          var r = this.rng.next() * total;
          var kind = 'money';

          for (var roll of _crd && BAG_ROLLS === void 0 ? (_reportPossibleCrUseOfBAG_ROLLS({
            error: Error()
          }), BAG_ROLLS) : BAG_ROLLS) {
            r -= roll.w;

            if (r <= 0) {
              kind = roll.kind;
              break;
            }
          }

          if (kind === 'money') {
            this.addScore(m, this.rng.int(200, 800), x, y + 30);
            return;
          }

          if (!m.isPlayer) {
            // AI 摸到道具折算现金
            this.addScore(m, 250, x, y + 30);
            if (this.rng.chance(0.5)) this.bubble(m, '就这? 😑');
            return;
          }

          if (kind === 'dyn') {
            m.props.dyn++;
            this.fx.float(x, y + 30, '获得 炸药 🧨', '#FFD24A', 20);
          } else if (kind === 'strength') {
            m.props.strength++;
            this.fx.float(x, y + 30, '获得 大力药水 💪', '#FFD24A', 20);
          } else if (kind === 'shield') {
            m.props.shield++;
            this.fx.float(x, y + 30, '获得 霸体护盾 🛡️', '#FFD24A', 20);
          } else {
            m.props.jammer++;
            this.fx.float(x, y + 30, '获得 电磁干扰器 📵', '#FFD24A', 20);
          }

          this.sfx.skill();
        }
        /** 打落结算：返回 true 表示打落成功 */


        onKnockAttempt(attacker, victim) {
          var vm = victim.miner;
          var blocked = vm.protectT > 0 || vm.shieldFires > 0 || victim.grabbed != null && this.skillCount(vm, 'unyield') > 0;
          var vtp = (_crd && tipPosOf === void 0 ? (_reportPossibleCrUseOftipPosOf({
            error: Error()
          }), tipPosOf) : tipPosOf)(victim);

          if (blocked) {
            if (vm.shieldFires > 0) vm.shieldFires--;
            this.sfx.clank();
            this.fx.float(vtp.x, vtp.y + 24, '格挡!', '#7AE8FF', 22);
            this.fx.burst(vtp.x, vtp.y, '#7AE8FF', 8, 140);
            return false;
          }

          var it = victim.grabbed;

          if (it) {
            victim.grabbed = null;
            it.x = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
              error: Error()
            }), clamp) : clamp)(vtp.x, this.left + 50, this.right - 50);
            it.y = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
              error: Error()
            }), clamp) : clamp)(vtp.y, this.bottom + 70, 100);
            if (it.kind === 'mole') it.vx = this.rng.chance(0.5) ? 80 : -80;
            if (it.node) it.node.setPosition(it.x, it.y, 0);
            it.dropped = true; // 打落标记（外观小圆点 + 拾荒者加成）
            // 顺手牵羊：接盘

            if (attacker.miner.isPlayer && this.skillCount(attacker.miner, 'snatch') > 0) {
              attacker.grabbed = it;
              attacker.state = 'pull';
              this.fx.float(it.x, it.y + 24, '顺手牵羊!', '#FFD24A', 20);
            } else {
              // 对抗规则：物品留原地，攻击者必须重新出钩
              var atkMiner = attacker.miner;

              if (atkMiner.isPlayer && this.skillCount(atkMiner, 'spoils') > 0) {
                // 战利品：直接折现 50%
                this.addScore(atkMiner, Math.round(it.value * 0.5), it.x, it.y - 26);
                this.fx.float(it.x, it.y + 24, '战利品!', '#FFD24A', 20);
              }

              attacker.emptyRetract();

              if (this.skillCount(atkMiner, 'gale') > 0) {
                attacker.wristFast = true; // 疾风回收：空钩收回翻倍
              }

              this.fx.float(it.x, it.y + 24, '被打落!', '#FF8A5A', 20);
            } // 恶意收购：打落当前第 1 名额外 +$150


            if (attacker.miner.isPlayer && this.skillCount(attacker.miner, 'hostile') > 0) {
              var leaderScore = 0;

              for (var x of this.miners) if (x.score > leaderScore) leaderScore = x.score;

              if (vm.score === leaderScore && leaderScore > 0) {
                this.addScore(attacker.miner, 150, it.x, it.y - 50);
                this.fx.float(it.x, it.y - 56, '恶意收购 +$150', '#FF8A5A', 18);
              }
            } // 破甲撞针：偷钱（仅玩家攻击时）


            var pn = this.skillCount(attacker.miner, 'pierce');

            if (attacker.miner.isPlayer && pn > 0 && vm.score >= 100) {
              vm.score -= 100;
              attacker.miner.score += 100;
              this.fx.float(vm.pivotX, vm.pivotY + 56, '偷取 $100', '#FF6A4A', 18);
            }
          }

          victim.state = 'empty';
          vm.stunT = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).stunTime; // 打落保护：荒野规则持有者减半

          var protect = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).protectTime;
          if (this.skillCount(vm, 'wasteland') > 0) protect *= 0.5;
          vm.protectT = protect; // 复仇窗口：被打落后 3 秒（复仇技能持有者由 extSpeedOf 消费）

          if (vm.revengeT !== undefined) vm.revengeT = 3;
          this.sfx.knock();
          this.fx.burst(vtp.x, vtp.y, '#FFFFFF', 10, 170);

          if (victim.miner.isPlayer) {
            this.fx.float(vm.pivotX, vm.pivotY + 66, '💢 被打落了!', '#FF6A4A', 22);
            if (!attacker.miner.isPlayer) this.bubble(attacker.miner, this.rng.pick((_crd && VS_BUBBLES === void 0 ? (_reportPossibleCrUseOfVS_BUBBLES({
              error: Error()
            }), VS_BUBBLES) : VS_BUBBLES).knock));
            this.fx.shake(5, 0.2);
          }

          return true;
        }
        /** ============ 玩家主动道具 ============ */


        useDynamite() {
          var m = this.playerMiner;
          if (m.props.dyn <= 0) return false;
          var h = this.playerHook;
          if (h.state !== 'pull' || !h.grabbed) return false;
          m.props.dyn--;
          var it = h.grabbed;
          h.grabbed = null;
          h.state = 'empty';
          it.dead = true;
          this.fx.burst(it.x, it.y, '#FF8A4A', 14, 180);
          this.fx.float(it.x, it.y + 20, '炸掉了!', '#FF8A4A', 20);
          this.sfx.boom();
          this.items = this.items.filter(i2 => !i2.dead);
          return true;
        }

        useStrength() {
          var m = this.playerMiner;
          if (m.props.strength <= 0) return false;
          m.props.strength--;
          m.strengthT = 15;
          this.fx.float(m.pivotX, m.pivotY + 60, '大力药水 💪 15s', '#FFD24A', 20);
          this.sfx.skill();
          return true;
        }

        useShield() {
          var m = this.playerMiner;
          if (m.props.shield <= 0) return false;
          m.props.shield--;
          m.shieldFires += 2;
          this.fx.float(m.pivotX, m.pivotY + 60, '霸体护盾 🛡️ x2', '#7AE8FF', 20);
          this.sfx.skill();
          return true;
        }

        useJammer() {
          var m = this.playerMiner;
          if (m.props.jammer <= 0) return false;
          m.props.jammer--;

          for (var c of this.aiCtrls) c.m.jamT = 3;

          this.fx.float(m.pivotX, m.pivotY + 60, '电磁干扰 📵 3s', '#D8A0FF', 20);

          for (var ai of this.aiCtrls) if (this.rng.chance(0.5)) this.bubble(ai.m, '信号不好... 📡');

          this.sfx.skill();
          return true;
        }

        firePlayer(target) {
          var h = this.playerHook;
          if (h.state !== 'swing' || this.playerMiner.stunT > 0) return false;
          var precise = this.preciseShotsLeft > 0;
          var theta = precise && target ? (_crd && angleTo === void 0 ? (_reportPossibleCrUseOfangleTo({
            error: Error()
          }), angleTo) : angleTo)(this.playerMiner.pivotX, this.playerMiner.pivotY, target.x, target.y) : h.theta;
          h.fire(this, theta, precise);
          var fired = this.playerHook.state === 'extend';

          if (fired) {
            if (precise) this.preciseShotsLeft--;
            if (this.run.adAimShotsLeft > 0) this.run.adAimShotsLeft--;
          }

          return fired;
        }

        hasAimAssist() {
          return this.run.adAimShotsLeft > 0 || this.preciseShotsLeft > 0;
        }

        hitParachute(x, y) {
          if (!this.parachuteNode || !this.parachuteNode.isValid || this.parachuteDone) return false;
          return Math.abs(x - this.parachuteX) <= 52 && Math.abs(y - this.parachuteY) <= 70;
        }

        claimParachute(rewarded) {
          if (this.parachuteDone) return;
          this.parachuteDone = true;
          this.clearParachute();

          if (rewarded) {
            this.preciseShotsLeft = 3;
            this.sfx.skill();
            this.fx.float(this.playerMiner.pivotX, this.playerMiner.pivotY + 62, '🎯 精准出钩 ×3 · 点击目标位置!', '#7AE8FF', 21);
          }
        }

        updateParachute(dt) {
          if (this.parachuteDone) return;

          if (!this.parachuteNode) {
            if (this.clock < this.parachuteSpawnAt || this.hasAimAssist()) return;
            this.parachuteX = this.rng.range(this.left + 100, this.right - 100);
            this.parachuteY = this.top - 65;
            this.parachuteNode = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).node(this.root, 'adParachute', this.parachuteX, this.parachuteY);
            var g = this.parachuteNode.addComponent(Graphics);
            g.moveTo(-38, 16);
            g.quadraticCurveTo(-30, 58, 0, 58);
            g.quadraticCurveTo(30, 58, 38, 16);
            g.close();
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#E86757');
            g.fill();
            g.lineWidth = 3;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#FFE0B2');
            g.stroke();

            for (var x of [-30, 30]) {
              g.moveTo(x, 14);
              g.lineTo(0, -20);
            }

            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#F4E7CE');
            g.lineWidth = 2;
            g.stroke();
            g.roundRect(-22, -44, 44, 32, 5);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#FFD24A');
            g.fill();
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#8A5428');
            g.stroke();
            g.rect(-4, -44, 8, 32);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#E86757');
            g.fill();
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(this.parachuteNode, 0, -62, '点击领取', 14, '#FFFFFF');
          }

          this.parachuteY -= 42 * dt;
          this.parachuteNode.setPosition(this.parachuteX, this.parachuteY, 0);

          if (this.parachuteY < this.bottom - 90) {
            this.parachuteDone = true;
            this.clearParachute();
          }
        }

        clearParachute() {
          if (this.parachuteNode && this.parachuteNode.isValid) this.parachuteNode.destroy();
          this.parachuteNode = null;
        }
        /** ============ 帧驱动 ============ */


        update(dt) {
          this.fx.update(dt);
          if (this.over) return;
          this.clock += dt; // 定时器

          for (var i = this.pending.length - 1; i >= 0; i--) {
            if (this.pending[i].t <= this.clock) {
              var fn = this.pending[i].fn;
              this.pending.splice(i, 1);
              fn();
            }
          }

          if (this.over) return;
          this.timeLeft -= dt;

          if (this.timeLeft <= 0) {
            this.timeLeft = 0;
            this.endReason = 'time';
            this.finishLevel();
            return;
          } // 地形


          this.terrain.sandLineY = this.sandLineY;
          this.terrain.update(dt, this.items);
          this.terrain.drawMagnetLines(this.items); // 特殊关更新（火箭飞越/道具动画/沙面下沉/墨汁/岩浆虫/陨石漂浮）

          this.updateSpecial(dt);
          this.updateParachute(dt); // 地鼠移动

          for (var it of this.items) {
            if (it.dead || it.kind !== 'mole' || it.vx === 0) continue;
            it.x += it.vx * dt;

            if (it.x < this.left + 42) {
              it.x = this.left + 42;
              it.vx = Math.abs(it.vx);
            }

            if (it.x > this.right - 42) {
              it.x = this.right - 42;
              it.vx = -Math.abs(it.vx);
            }
          }

          if (this.terrainKind === 'deepsea') this.updateDeepseaDrift(dt); // 太空：陨石漂浮 + 互相碰撞

          if (this.terrainKind === 'space') this.updateSpaceDrift(dt); // 物品位置/外观同步

          for (var _it of this.items) {
            if (_it.dead) continue;

            if (_it.node && _it.node.isValid) {
              _it.node.setPosition(_it.x, _it.y, 0);

              if (this.terrainKind === 'space' && _it.kind === 'diamond') _it.node.angle = this.clock * 55 + _it.id * 23;
            }

            var dk = (_crd && drawKeyOf === void 0 ? (_reportPossibleCrUseOfdrawKeyOf({
              error: Error()
            }), drawKeyOf) : drawKeyOf)(_it);
            if (dk !== _it.drawKey) (_crd && redrawItem === void 0 ? (_reportPossibleCrUseOfredrawItem({
              error: Error()
            }), redrawItem) : redrawItem)(_it);
          } // 钩爪


          for (var m of this.miners) {
            m.hook.update(dt, this);
          } // AI


          for (var c of this.aiCtrls) c.update(this, dt); // 计时器（复仇窗口）


          for (var _m2 of this.miners) {
            if (_m2.revengeT !== undefined && _m2.revengeT > 0) _m2.revengeT -= dt;
            if (_m2.overheatT !== undefined && _m2.overheatT > 0) _m2.overheatT -= dt;
            if (_m2.mummyT !== undefined && _m2.mummyT > 0) _m2.mummyT -= dt;
            if (_m2.bubbleT > 0) _m2.bubbleT -= dt;
          }

          if (this.inkT > 0) {
            this.inkT = Math.max(0, this.inkT - dt);
            if (this.inkT === 0) this.inkFadeT = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).inkFadeTime;
          } else if (this.inkFadeT > 0) {
            this.inkFadeT = Math.max(0, this.inkFadeT - dt);
          }

          if (this.magmaWormT > 0) this.magmaWormT -= dt; // 矿场挖空检测（打空也直接过关）

          this.checkLevelEnd(dt); // 运矿入场保护递减

          for (var _it2 of this.items) {
            if (_it2.spawnGuard !== undefined && _it2.spawnGuard > 0) _it2.spawnGuard -= dt;
          } // 清理死物品


          var hasDead = false;

          for (var _it3 of this.items) if (_it3.dead) {
            hasDead = true;
            break;
          }

          if (hasDead) this.items = this.items.filter(it => !it.dead);
        }
        /** 特殊关每帧更新：火箭飞越 / 道具位置动画 / 沙面下沉与遮蔽 / 道具重生 */


        updateSpecial(dt) {
          var kind = this.terrainKind; // 太空：火箭周期飞越（10~15 秒一班，右→左上弯抛物线，匀速）

          if (kind === 'space') {
            if (this.rocketActive) {
              this.rocketProg += (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).rocketSpeed * dt / (this.vw + 80);
              this.rocketX = this.right + 40 - (this.vw + 80) * this.rocketProg;
              var y = this.rocketY0 - 70 * 4 * this.rocketProg * (1 - this.rocketProg);
              this.moveProp('rocket', this.rocketX, y);

              if (this.rocketProg >= 1) {
                this.rocketActive = false;
                this.rocketT = this.rng.range((_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                  error: Error()
                }), SPECIAL) : SPECIAL).rocketIntervalMin, (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                  error: Error()
                }), SPECIAL) : SPECIAL).rocketIntervalMax);
                this.removeProp('rocket');
              }
            } else {
              this.rocketT -= dt;

              if (this.rocketT <= 0) {
                this.rocketActive = true;
                this.rocketProg = 0;
                this.rocketY0 = this.rng.range(-240, -60);
                this.spawnSpecialPropEntity('rocket');
              }
            }
          } // 常驻道具重生计时


          for (var i = this.propRespawn.length - 1; i >= 0; i--) {
            var r = this.propRespawn[i];
            r.t -= dt;

            if (r.t <= 0) {
              this.propRespawn.splice(i, 1);
              this.spawnSpecialPropEntity(r.propId);
            }
          } // 道具位置动画（章鱼/甲虫/岩浆虫/飞碟巡逻）


          this.updateSpecialPropMotion(dt); // 沙漠：沙面下沉 + 物品遮蔽

          if (kind === 'desert') {
            var t = Math.min(1, this.levelElapsed / (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).sandSinkTime);
            this.sandLineY = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).sandStartY + ((_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).sandEndY - (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).sandStartY) * t;

            for (var it of this.items) {
              if (it.dead || it.propId) continue;
              var vis = it.y >= this.sandLineY - it.r * 0.5;
              if (vis !== it.visible) it.visible = vis;
            }
          }
        }
        /** 特殊道具位置动画（在 items 里的 propId 实体） */


        updateSpecialPropMotion(dt) {
          for (var it of this.items) {
            if (it.dead || !it.propId) continue; // 被钩爪抓住的道具停止巡逻动画（由钩子拉着走）

            var held = false;

            for (var h of this.hooks) {
              if (h.grabbed === it) {
                held = true;
                break;
              }
            }

            if (held) continue;

            switch (it.propId) {
              case 'ufo':
                // 场上空缓慢巡逻
                it.x += (it.fvx || 60) * dt;

                if (it.x < this.left + 60) {
                  it.x = this.left + 60;
                  it.fvx = Math.abs(it.fvx || 60);
                } else if (it.x > this.right - 60) {
                  it.x = this.right - 60;
                  it.fvx = -Math.abs(it.fvx || 60);
                }

                break;

              case 'octopus':
                {
                  // 底部巡逻：走 1~1.5s 停 0.5~0.8s
                  it.ghostT += dt;
                  var walking = it.ghostT % 2.2 < 1.3;
                  if (it.node) it.node.setScale(1 + Math.sin(it.ghostT * 8) * 0.06, 1 - Math.sin(it.ghostT * 8) * 0.08, 1);
                  if (walking) it.x += (it.vx || 45) * dt;

                  if (it.x < this.left + 50) {
                    it.x = this.left + 50;
                    it.vx = Math.abs(it.vx || 45);
                  } else if (it.x > this.right - 50) {
                    it.x = this.right - 50;
                    it.vx = -Math.abs(it.vx || 45);
                  }

                  break;
                }

              case 'scarab':
                {
                  // 沙层中部横向巡逻
                  it.x += (it.vx || 70) * dt;

                  if (it.x < this.left + 50) {
                    it.x = this.left + 50;
                    it.vx = Math.abs(it.vx || 70);
                  } else if (it.x > this.right - 50) {
                    it.x = this.right - 50;
                    it.vx = -Math.abs(it.vx || 70);
                  }

                  it.y = -200 + Math.sin(this.clock * 2) * 15;
                  break;
                }

              case 'worm':
                {
                  // 岩浆层边缘蠕动
                  it.x += (it.vx || 40) * dt;

                  if (it.x < this.left + 50) {
                    it.x = this.left + 50;
                    it.vx = Math.abs(it.vx || 40);
                  } else if (it.x > this.right - 50) {
                    it.x = this.right - 50;
                    it.vx = -Math.abs(it.vx || 40);
                  }

                  it.y = this.bottom + 30 + Math.sin(this.clock * 3) * 10;
                  break;
                }

              case 'harpoon':
                {
                  // 弹出后沉底（fvy 弹跳物理）
                  if ((it.fvy || 0) !== 0) {
                    it.y += (it.fvy || 0) * dt;
                    it.fvy = (it.fvy || 0) + 300 * dt;

                    if ((it.fvy || 0) > 0 && it.y >= (it.restY || this.bottom + 70)) {
                      it.y = it.restY || this.bottom + 70;
                      it.fvy = 0;
                    }

                    if (it.node) it.node.setPosition(it.x, it.y, 0);
                  }

                  break;
                }

              default:
                break;
              // mummy 石棺 / transmute 悬浮：静止
            }
          }
        }
        /** 太空：陨石漂浮推进 + 圆-圆弹性碰撞 + 边界反弹 */


        updateSpaceDrift(dt) {
          var movable = this.items.filter(it => !it.dead && it.meteor && it.fvx !== undefined && it.fvy !== undefined && (it.fvx !== 0 || it.fvy !== 0));

          for (var it of movable) {
            it.x += (it.fvx || 0) * dt;
            it.y += (it.fvy || 0) * dt;
            var damp = Math.pow((_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).meteorDamp, dt * 60);
            it.fvx = (it.fvx || 0) * damp;
            it.fvy = (it.fvy || 0) * damp; // 边界反弹

            if (it.x < this.left + it.r + 10) {
              it.x = this.left + it.r + 10;
              it.fvx = Math.abs(it.fvx || 0);
            }

            if (it.x > this.right - it.r - 10) {
              it.x = this.right - it.r - 10;
              it.fvx = -Math.abs(it.fvx || 0);
            }

            if (it.y < this.bottom + it.r + 30) {
              it.y = this.bottom + it.r + 30;
              it.fvy = Math.abs(it.fvy || 0);
            }

            if (it.y > 150) {
              it.y = 150;
              it.fvy = -Math.abs(it.fvy || 0);
            }

            if (Math.hypot(it.fvx || 0, it.fvy || 0) < 6) {
              it.fvx = 0;
              it.fvy = 0;
            }
          } // 圆-圆弹性碰撞（陨石间 + 对所有物品）


          for (var i = 0; i < movable.length; i++) {
            var a = movable[i];

            for (var j = 0; j < this.items.length; j++) {
              var b = this.items[j];
              if (b === a || b.dead || !b.visible) continue;
              var dx = b.x - a.x,
                  dy = b.y - a.y;
              var rr = a.r + b.r;
              var d2 = dx * dx + dy * dy;
              if (d2 > rr * rr || d2 < 1) continue;
              var d = Math.sqrt(d2);
              var nx = dx / d,
                  ny = dy / d; // 推开重叠

              var overlap = rr - d;
              b.x += nx * overlap * 0.5;
              b.y += ny * overlap * 0.5;
              a.x -= nx * overlap * 0.5;
              a.y -= ny * overlap * 0.5;
              if (b.node) b.node.setPosition(b.x, b.y, 0); // 等质量圆-圆碰撞：恢复系数 0.9；非陨石视为静止障碍。

              var av = (a.fvx || 0) * nx + (a.fvy || 0) * ny;
              if (av < 0) continue; // 正在分离

              if (b.meteor) {
                if (b.fvx === undefined) {
                  b.fvx = 0;
                  b.fvy = 0;
                }

                var bv = (b.fvx || 0) * nx + (b.fvy || 0) * ny;
                var impulse = (av - bv) * 0.95;
                a.fvx = (a.fvx || 0) - nx * impulse;
                a.fvy = (a.fvy || 0) - ny * impulse;
                b.fvx = (b.fvx || 0) + nx * impulse;
                b.fvy = (b.fvy || 0) + ny * impulse;
              } else {
                a.fvx = (a.fvx || 0) - nx * av * 1.9;
                a.fvy = (a.fvy || 0) - ny * av * 1.9;
              }
            }
          }
        }

        /** 关卡结束检测：时间到或矿场挖空（纯闯关制，两者都过关） */
        checkLevelEnd(dt) {
          if (this.over) return;
          this.levelElapsed += dt; // 开局宽限，防止极端生成误判

          if (this.levelElapsed < (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
            error: Error()
          }), VS) : VS).graceTime) return;

          if (!this.fieldHasValuables()) {
            this.endReason = 'empty';
            this.fx.float(0, 40, '矿场已空！提前结算', '#FF9C42', 26);
            this.finishLevel();
          }
        }
        /** 场上是否还有可争夺的价值物品（含被钩爪持有中的） */


        fieldHasValuables() {
          var valuable = it => !it.dead && !it.propId && (it.value > 0 || it.kind === 'bag');

          for (var it of this.items) {
            if (valuable(it)) return true;
          } // 正被拉回的物品（含副钩）仍算在场


          for (var h of this.hooks) {
            if (h.grabbed && valuable(h.grabbed)) return true;
            if (h.side && h.side.grabbed && valuable(h.side.grabbed)) return true;
          }

          return false;
        }
        /** 关卡结算：无论分数一律过关，累计总分并快照 */


        finishLevel() {
          if (this.over) return;
          this.over = true;
          this.won = true;
          var scores = this.miners.map(m => m.score);

          for (var i = 0; i < 4; i++) this.run.totalScores[i] += scores[i];

          this.run.levelHistory.push(scores.slice());
          this.run.levelsCleared++;
          this.sfx.win();
          var isFinal = this.run.levelIndex + 1 >= (_crd && VS === void 0 ? (_reportPossibleCrUseOfVS({
            error: Error()
          }), VS) : VS).finalLevels;
          this.cb.onLevelClear(scores, isFinal);
        }

        destroy() {
          this.events.clear();
          this.root.destroy();
        }
        /** 岩浆烧毁物品：销毁 + 特效；爆破专家按比例折算 */


        lavaBurnItem(it) {
          if (it.dead) return;
          var v = it.value;
          this.releaseDestroyedItem(it);
          it.dead = true;
          this.fx.burst(it.x, it.y, '#E84A2A', 8, 140);
          this.fx.float(it.x, it.y, '烧毁!', '#FF8A5A', 16);
          if (it.node && it.node.isValid) it.node.destroy();
          it.node = null;
          it.g = null;
          var n = this.skillCount(this.playerMiner, 'blaster');
          if (n > 0 && v > 0) this.addScore(this.playerMiner, v * Math.min(0.8, 0.4 * n), it.x, it.y - 20);
        }
        /** 移动场上指定 propId 的道具实体 */


        moveProp(propId, x, y) {
          for (var it of this.items) {
            if (it.dead || it.propId !== propId) continue;
            it.x = x;
            it.y = y;
            if (it.node && it.node.isValid) it.node.setPosition(x, y, 0);
            return;
          }
        }
        /** 移除场上指定 propId 的道具实体 */


        removeProp(propId) {
          for (var it of this.items) {
            if (it.dead || it.propId !== propId) continue;
            this.removeItem(it);
            return;
          }
        }
        /** 岩浆改版：火柱熄灭后形成硬质熔岩柱（可打碎出钻石） */


        spawnLavaPillar(x) {
          // 场上最多 3 根：超过则最老的先碎（同样掉钻石）
          var pillars = this.items.filter(it => !it.dead && it.kind === 'lavaPillar');
          if (pillars.length >= (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
            error: Error()
          }), SPECIAL) : SPECIAL).lavaPillarMax) this.smashLavaPillar(pillars[0]);
          var def = (_crd && ITEMS === void 0 ? (_reportPossibleCrUseOfITEMS({
            error: Error()
          }), ITEMS) : ITEMS)['lavaPillar'];
          var it = {
            id: this.itemIdSeq++,
            kind: 'lavaPillar',
            x,
            y: this.bottom + 75,
            r: def.r,
            value: 0,
            weight: 0,
            frozen: false,
            vx: 0,
            home: -1,
            visible: true,
            ghostT: 0,
            goldTint: false,
            goldMole: false,
            dropped: false,
            dead: false,
            node: null,
            g: null,
            drawKey: ''
          };
          this.items.push(it);
          (_crd && makeItemNode === void 0 ? (_reportPossibleCrUseOfmakeItemNode({
            error: Error()
          }), makeItemNode) : makeItemNode)(this.itemsRoot, it);
          this.fx.float(x, this.bottom + 160, '熔岩柱硬化了！打碎拿钻石', '#FF8A5A', 18);
        }
        /** 飞碟光锥带走物品 */


        ufoTakeItem(it) {
          if (it.dead) return;
          this.fx.float(it.x, it.y, '被飞碟带走了!', '#BFE8D0', 16);
          this.releaseDestroyedItem(it);
          this.removeItem(it);
        }

        releaseDestroyedItem(it) {
          for (var h of this.hooks) {
            if (h.grabbed === it) h.emptyRetract();
            if (h.side && h.side.grabbed === it) h.side.emptyRetract();
          }
        }
        /** 传送带运来新矿：注册进世界并创建节点（返回实体） */


        beltSpawnItem(kind, x, y, vx) {
          var def = (_crd && ITEMS === void 0 ? (_reportPossibleCrUseOfITEMS({
            error: Error()
          }), ITEMS) : ITEMS)[kind];
          var it = {
            id: this.itemIdSeq++,
            kind,
            x,
            y,
            r: def.r,
            value: def.value,
            weight: def.weight,
            frozen: this.terrainKind === 'ice',
            vx: 0,
            home: -1,
            visible: true,
            ghostT: 0,
            goldTint: false,
            goldMole: false,
            dropped: false,
            spawnGuard: 1.0,
            // 运矿入场保护：1 秒内 AI 不选，玩家有先手窗口
            dead: false,
            node: null,
            g: null,
            drawKey: ''
          };
          this.items.push(it);
          (_crd && makeItemNode === void 0 ? (_reportPossibleCrUseOfmakeItemNode({
            error: Error()
          }), makeItemNode) : makeItemNode)(this.itemsRoot, it);
          this.fx.burst(x, y, '#FFD24A', 5, 80, 3, 0);
          return it;
        }
        /** ============ 特殊关卡道具（勾中即触发） ============ */

        /** 按地形生成正/负增益道具 */


        spawnSpecialProps() {
          var map = {
            space: ['ufo', 'rocket'],
            // ufo 常驻巡逻；rocket 周期飞越（不由这里生成）
            deepsea: ['octopus', 'harpoon'],
            // harpoon 藏进渔网包（不由这里生成）
            desert: ['mummy', 'scarab'],
            lava: ['worm', 'transmute']
          };
          var pair = map[this.terrainKind];
          if (!pair) return;
          if (pair[0]) this.spawnSpecialPropEntity(pair[0]); // harpoon 特殊：不直接生成，挂到某个渔网包上

          if (pair[1] && pair[1] !== 'harpoon') this.spawnSpecialPropEntity(pair[1]);
          if (this.terrainKind === 'deepsea') this.hideHarpoonInPack();
        }
        /** 生成一个特殊道具实体（常驻型/重生用） */


        spawnSpecialPropEntity(propId) {
          var def = (_crd && SPECIAL_PROPS === void 0 ? (_reportPossibleCrUseOfSPECIAL_PROPS({
            error: Error()
          }), SPECIAL_PROPS) : SPECIAL_PROPS)[propId];
          if (!def || this.items.some(it => !it.dead && it.propId === propId)) return;
          var it = {
            id: this.itemIdSeq++,
            kind: 'orb',
            x: 0,
            y: 0,
            r: def.r,
            value: def.aiValue,
            // 正增益 0：AI 不主动勾；负增益伪值：AI 会误触
            weight: def.weight,
            frozen: false,
            vx: def.id === 'octopus' ? 45 : def.id === 'scarab' ? 70 : def.id === 'worm' ? 40 : def.id === 'ufo' ? 60 : 0,
            home: -1,
            visible: true,
            ghostT: 0,
            goldTint: false,
            goldMole: false,
            dropped: false,
            propId,
            dead: false,
            node: null,
            g: null,
            drawKey: ''
          }; // 出现位置

          if (propId === 'rocket') {
            it.x = this.right + 40;
            it.y = this.rocketY0;
          } else if (propId === 'ufo') {
            it.x = this.rng.range(this.left + 120, this.right - 120);
            it.y = 120;
            it.fvx = 60;
          } else if (propId === 'octopus') {
            it.x = this.rng.range(this.left + 120, this.right - 120);
            it.y = this.bottom + 46;
          } else if (propId === 'harpoon') {
            it.x = this.rng.range(this.left + 120, this.right - 120);
            it.y = this.bottom + 70;
          } else if (propId === 'scarab') {
            it.x = this.rng.range(this.left + 120, this.right - 120);
            it.y = -200;
          } else if (propId === 'mummy') {
            it.x = this.rng.range(this.left + 150, this.right - 150);
            it.y = this.bottom + 150;
          } else if (propId === 'transmute') {
            it.x = this.rng.range(this.left + 120, this.right - 120);
            it.y = this.rng.range(this.bottom + 160, -60);
          } else if (propId === 'worm') {
            it.x = this.rng.range(this.left + 120, this.right - 120);
            it.y = this.bottom + 30;
          }

          it.drawKey = '';
          this.items.push(it);
          (_crd && makeItemNode === void 0 ? (_reportPossibleCrUseOfmakeItemNode({
            error: Error()
          }), makeItemNode) : makeItemNode)(this.specialRoot, it);
          this.fx.ring(it.x, it.y, def.positive ? '#5AE88A' : '#E86A5A', 60);
        }
        /** 深海：按矿位组成四张大网，每网包裹一组物品 */


        setupDeepseaNets() {
          var _this2 = this;

          this.terrain.deepseaNets = [];

          var _loop2 = function _loop2(home) {
            var group = _this2.items.filter(it => !it.dead && it.home === home && (it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL' || it.kind === 'rockS' || it.kind === 'rockL'));

            if (group.length === 0) return 1; // continue

            var cx = 0,
                cy = 0;

            for (var it of group) {
              cx += it.x;
              cy += it.y;
            }

            cx /= group.length;
            cy /= group.length;
            var ring = 42 + Math.max(0, group.length - 4) * 5;
            var net = {
              id: home,
              x: cx,
              y: cy,
              r: ring + 50,
              opened: false
            };

            _this2.terrain.deepseaNets.push(net);

            for (var i = 0; i < group.length; i++) {
              var _it4 = group[i];
              var a = i * Math.PI * 2 / group.length - Math.PI / 2;
              _it4.x = cx + Math.cos(a) * ring;
              _it4.y = cy + Math.sin(a) * ring * 0.68;
              _it4.netBundleId = home;
              _it4.frozen = true;
              _it4.wrapKind = 'net';
              if (_it4.node) _it4.node.setPosition(_it4.x, _it4.y, 0);
            }
          };

          for (var home = 0; home < 4; home++) {
            if (_loop2(home)) continue;
          }
        }
        /** 深海：整包拆开，物品按均匀角度向外散开 */


        openDeepseaNet(bundleId) {
          var net = this.terrain.deepseaNets.find(n => n.id === bundleId);
          if (!net || net.opened) return;
          net.opened = true;
          var group = this.items.filter(it => !it.dead && it.netBundleId === bundleId);

          for (var i = 0; i < group.length; i++) {
            var it = group[i];
            var a = i * Math.PI * 2 / group.length;
            it.frozen = false;
            it.wrapKind = undefined;
            it.floatAngle = a;
            it.floatT = 0;
            it.fvx = Math.cos(a) * 90;
            it.fvy = Math.sin(a) * 90;
          }

          this.fx.burst(net.x, net.y, '#A6E2D0', 18, 180, 4, 30);
          this.fx.ring(net.x, net.y, '#B5E3D5', net.r + 25);
        }
        /** 深海：破网初速逐渐衰减到 18px/s，方向缓慢变化并持续漂浮 */


        updateDeepseaDrift(dt) {
          for (var it of this.items) {
            if (it.dead || it.netBundleId === undefined || it.floatAngle === undefined || it.floatT === undefined) continue;
            it.floatT += dt;
            var speed = 18 + 72 * Math.exp(-it.floatT * 1.2);
            var angle = it.floatAngle + Math.sin(it.floatT * 0.65) * 0.65;
            var blend = Math.min(1, dt * 2.2);
            it.fvx = (it.fvx || 0) + (Math.cos(angle) * speed - (it.fvx || 0)) * blend;
            it.fvy = (it.fvy || 0) + (Math.sin(angle) * speed - (it.fvy || 0)) * blend;
            it.x += (it.fvx || 0) * dt;
            it.y += (it.fvy || 0) * dt;

            if (it.x < this.left + it.r + 10) {
              it.x = this.left + it.r + 10;
              it.fvx = Math.abs(it.fvx || 0);
              it.floatAngle = Math.atan2(it.fvy, it.fvx);
            } else if (it.x > this.right - it.r - 10) {
              it.x = this.right - it.r - 10;
              it.fvx = -Math.abs(it.fvx || 0);
              it.floatAngle = Math.atan2(it.fvy, it.fvx);
            }

            if (it.y < this.bottom + it.r + 30) {
              it.y = this.bottom + it.r + 30;
              it.fvy = Math.abs(it.fvy || 0);
              it.floatAngle = Math.atan2(it.fvy, it.fvx);
            } else if (it.y > 150) {
              it.y = 150;
              it.fvy = -Math.abs(it.fvy || 0);
              it.floatAngle = Math.atan2(it.fvy, it.fvx);
            }
          }
        }
        /** 深海：随机挑一个渔网包藏入鱼叉枪（破网时弹出） */


        hideHarpoonInPack() {
          var packs = this.items.filter(it => !it.dead && it.frozen && it.wrapKind === 'net');
          if (packs.length === 0) return;
          packs[this.rng.int(0, packs.length - 1)].harpoonPack = true;
        }
        /** 特殊道具触发分发 */


        onSpecialPropTriggered(m, propId, x, y) {
          var def = (_crd && SPECIAL_PROPS === void 0 ? (_reportPossibleCrUseOfSPECIAL_PROPS({
            error: Error()
          }), SPECIAL_PROPS) : SPECIAL_PROPS)[propId];
          if (!def) return;
          this.sfx.skill();
          this.fx.ring(x, y, def.positive ? '#5AE88A' : '#E86A5A', 70);

          switch (propId) {
            case 'rocket':
              m.rocketFuel = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).rocketFuelMax;
              this.rocketActive = false;
              this.rocketT = this.rng.range((_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).rocketIntervalMin, (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).rocketIntervalMax);
              this.fx.float(m.pivotX, m.pivotY + 62, '🚀 火箭燃料已加满!', '#7AE8FF', 20);
              break;

            case 'ufo':
              this.terrain.startUfoRaid(x, y);
              this.fx.float(x, y + 40, '🛸 飞碟苏醒，抢矿啦!', '#E86A5A', 20);
              break;

            case 'harpoon':
              m.harpoonLeft = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).harpoonTimes;
              this.fx.float(m.pivotX, m.pivotY + 62, '🔱 鱼叉 ×3', '#7AE8FF', 20);
              break;

            case 'octopus':
              this.inkT = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).inkTime;
              this.inkFadeT = 0;
              this.fx.float(this.left + this.vw / 2, 0, '🐙 墨汁遮蔽视野 5 秒!', '#8A90A0', 24);
              this.sfx.burn();
              break;

            case 'scarab':
              m.scarabLeft = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).scarabTimes;
              this.fx.float(m.pivotX, m.pivotY + 62, '🐞 金甲虫 ×3', '#FFD24A', 20);
              break;

            case 'mummy':
              for (var mn of this.miners) mn.mummyT = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).mummyTime;

              this.fx.float(this.left + this.vw / 2, 40, '🧟 全员被绷带缠住! 连点挣脱!', '#C8CCD8', 24);
              this.sfx.burn();
              break;

            case 'transmute':
              m.transmuteLeft = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).transmuteTimes;
              this.fx.float(m.pivotX, m.pivotY + 62, '💎 钻石之手 ×3', '#5AE0FF', 20);
              break;

            case 'worm':
              this.magmaWormT = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).wormTime;
              this.fx.float(this.left + this.vw / 2, 0, '🐛 岩浆虫！全员钩子蜿蜒 10 秒', '#FF8A5A', 24);
              break;
          } // 常驻型被勾走后排期重生；飞碟固定 20 秒，火箭走自己的周期。


          if (propId !== 'rocket') {
            var t = propId === 'ufo' ? (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).ufoRespawn : this.rng.range((_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).propRespawnMin, (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).propRespawnMax);
            this.propRespawn.push({
              propId,
              t
            });
          }
        }
        /** 深海：渔网包被扯开，藏有鱼叉枪则生成可勾道具（弹出+沉底动画） */


        onHarpoonPackOpened(it) {
          if (!it.harpoonPack) return;
          it.harpoonPack = false;
          var def = (_crd && SPECIAL_PROPS === void 0 ? (_reportPossibleCrUseOfSPECIAL_PROPS({
            error: Error()
          }), SPECIAL_PROPS) : SPECIAL_PROPS)['harpoon'];
          var prop = {
            id: this.itemIdSeq++,
            kind: 'orb',
            x: it.x,
            y: it.y,
            r: def.r,
            value: def.aiValue,
            weight: def.weight,
            frozen: false,
            vx: 0,
            home: -1,
            visible: true,
            ghostT: 0,
            goldTint: false,
            goldMole: false,
            dropped: false,
            propId: 'harpoon',
            spawnGuard: 0.5,
            fvy: -240,
            // 向上弹出约 90px，随后受重力沉底
            dead: false,
            node: null,
            g: null,
            drawKey: ''
          };
          prop.restY = this.bottom + 70;
          this.items.push(prop);
          (_crd && makeItemNode === void 0 ? (_reportPossibleCrUseOfmakeItemNode({
            error: Error()
          }), makeItemNode) : makeItemNode)(this.specialRoot, prop);
          this.fx.float(it.x, it.y - 30, '🔱 鱼叉枪弹出!', '#7AE8FF', 18);
        }
        /** 沙漠：木乃伊挣脱（玩家点击，只解自己；0.1s 防连点冷却由调用方控制） */


        struggle() {
          var pm = this.playerMiner;
          if (pm.mummyT === undefined || pm.mummyT <= 0) return false;
          pm.mummyT = Math.max(0, pm.mummyT - (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
            error: Error()
          }), SPECIAL) : SPECIAL).mummyClickCut);
          this.fx.burst(pm.pivotX, pm.pivotY - 20, '#F2EFE8', 4, 90, 2, 60);
          return true;
        }
        /** 熔岩柱被击碎：掉出钻石 */


        smashLavaPillar(pillar) {
          if (pillar.dead) return;
          pillar.dead = true;
          this.sfx.iceBreak();
          this.fx.burst(pillar.x, pillar.y, '#3A2420', 14, 200, 4, 200);
          this.fx.ring(pillar.x, pillar.y, '#FF8A4A', 60);
          if (pillar.node && pillar.node.isValid) pillar.node.destroy();
          pillar.node = null;
          pillar.g = null;
          var it = this.beltSpawnItem('diamond', pillar.x, pillar.y, 0);
          if (it) this.fx.float(it.x, it.y + 26, '💎 熔岩柱碎裂!', '#5AE0FF', 20);
        }
        /** ============ 物品生成（按矿位扇区均衡投放） ============ */


        genItems(counts) {
          var c = _extends({}, counts);

          if (this.run.adGoldActive) {
            for (var kind of ['goldS', 'goldM', 'goldL']) {
              if (c[kind]) c[kind] = c[kind] * 2;
            }
          } // 幸运眷顾：额外幸运袋


          var luckN = this.skillCount(this.playerMiner, 'luck');
          if (luckN > 0 && c.bag) c.bag += luckN;
          var seq = [];
          var kinds = Object.keys(c);

          for (var _k2 of kinds) {
            for (var i = 0; i < (c[_k2] || 0); i++) seq.push(_k2);
          } // 打散种类顺序，但保持矿位轮转均衡


          var global = 0;

          for (var _kind of seq) {
            var home = global % 4;
            global++;
            this.spawnItem(_kind, home);
          }
        }

        spawnItem(kind, home) {
          var def = (_crd && ITEMS === void 0 ? (_reportPossibleCrUseOfITEMS({
            error: Error()
          }), ITEMS) : ITEMS)[kind];
          var it = {
            id: this.itemIdSeq++,
            kind,
            x: 0,
            y: 0,
            r: def.r,
            value: def.value,
            weight: def.weight,
            frozen: false,
            vx: 0,
            home,
            visible: true,
            ghostT: this.rng.range(0, 4.8),
            goldTint: false,
            goldMole: false,
            dropped: false,
            dead: false,
            node: null,
            g: null,
            drawKey: ''
          }; // 叼钻地鼠

          if (kind === 'mole' && this.rng.chance(0.25)) {
            it.goldMole = true;
            it.value = 650;
            it.vx = this.rng.chance(0.5) ? 80 : -80;
          } else if (kind === 'mole') {
            it.vx = this.rng.chance(0.5) ? 80 : -80;
          } // 太空：金矿与石头呈陨石状


          if (this.terrainKind === 'space' && (kind === 'goldS' || kind === 'goldM' || kind === 'goldL' || kind === 'rockS' || kind === 'rockL')) {
            it.meteor = true;
          } // 冰封雪窟：高价值物品被冰封


          if (this.terrainKind === 'ice' && (kind === 'diamond' || kind === 'goldL' || kind === 'chest') && this.rng.chance(0.5)) {
            it.frozen = true;
            it.wrapKind = 'ice';
          } // 深海：全部金块与石头被渔网/破布包裹，第一钩扯网第二钩抓取


          if (this.terrainKind === 'deepsea' && (kind === 'goldS' || kind === 'goldM' || kind === 'goldL' || kind === 'rockS' || kind === 'rockL')) {
            it.frozen = true;
            it.wrapKind = 'net';
          } // 传送带：35% 物品直接刷在带上


          var placed = false;

          if (this.terrainKind === 'belt' && kind !== 'mole' && this.rng.chance(0.35)) {
            var b = this.terrain.belts[this.rng.int(0, this.terrain.belts.length - 1)];
            it.x = this.rng.range(b.x0 + 40, b.x1 - 40);
            it.y = b.y + this.rng.range(-8, 8);
            placed = true;
          }

          if (!placed) {
            // 在归属矿位的摆钩扇区内采样，保证每个矿位可及期望价值接近
            var m = this.miners[home];
            var ok = false;

            for (var tries = 0; tries < 24 && !ok; tries++) {
              var th = this.rng.range(-56 * Math.PI / 180, 56 * Math.PI / 180);
              var d = this.rng.range(300, 545);
              it.x = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(m.pivotX + Math.sin(th) * d, this.left + 50, this.right - 50);
              it.y = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(m.pivotY - Math.cos(th) * d, this.bottom + 80, 110);
              if (this.terrainKind === 'lava') it.y = Math.max(it.y, -230);
              ok = true;

              for (var other of this.items) {
                if (other.dead) continue;

                if ((_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
                  error: Error()
                }), dist) : dist)(it.x, it.y, other.x, other.y) < it.r + other.r + 12) {
                  ok = false;
                  break;
                }
              }
            }

            if (!ok) {
              it.x = this.rng.range(this.left + 60, this.right - 60);
              it.y = this.rng.range(this.bottom + 90, 90);
            }
          }

          this.items.push(it);
          (_crd && makeItemNode === void 0 ? (_reportPossibleCrUseOfmakeItemNode({
            error: Error()
          }), makeItemNode) : makeItemNode)(this.itemsRoot, it);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=b9403ae03b716e441a559af50f5b46cbecde1a69.js.map