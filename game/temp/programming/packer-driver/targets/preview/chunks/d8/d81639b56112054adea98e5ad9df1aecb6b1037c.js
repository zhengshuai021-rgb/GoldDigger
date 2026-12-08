System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Graphics, KeyCode, AI_PROFILES, HOOK, SKILLS, clamp, rayCircle, Rng, UiKit, ScreenBase, Effects, buildMinerView, drawCaveBackground, drawHookChain, AltarScreen, _crd, TIER_COLORS;

  function _reportPossibleCrUseOfAI_PROFILES(extras) {
    _reporterNs.report("AI_PROFILES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHOOK(extras) {
    _reporterNs.report("HOOK", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSkillDef(extras) {
    _reporterNs.report("SkillDef", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSKILLS(extras) {
    _reporterNs.report("SKILLS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfTier(extras) {
    _reporterNs.report("Tier", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfclamp(extras) {
    _reporterNs.report("clamp", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfrayCircle(extras) {
    _reporterNs.report("rayCircle", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRng(extras) {
    _reporterNs.report("Rng", "../core/Rng", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "./UiKit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCtx(extras) {
    _reporterNs.report("Ctx", "./Screens", _context.meta, extras);
  }

  function _reportPossibleCrUseOfScreenBase(extras) {
    _reporterNs.report("ScreenBase", "./Screens", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEffects(extras) {
    _reporterNs.report("Effects", "../game/Effects", _context.meta, extras);
  }

  function _reportPossibleCrUseOfbuildMinerView(extras) {
    _reporterNs.report("buildMinerView", "./MinerView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdrawCaveBackground(extras) {
    _reporterNs.report("drawCaveBackground", "./MinerView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdrawHookChain(extras) {
    _reporterNs.report("drawHookChain", "./MinerView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMinerViewParts(extras) {
    _reporterNs.report("MinerViewParts", "./MinerView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMiner(extras) {
    _reporterNs.report("Miner", "../game/Models", _context.meta, extras);
  }

  _export("AltarScreen", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Graphics = _cc.Graphics;
      KeyCode = _cc.KeyCode;
    }, function (_unresolved_2) {
      AI_PROFILES = _unresolved_2.AI_PROFILES;
      HOOK = _unresolved_2.HOOK;
      SKILLS = _unresolved_2.SKILLS;
    }, function (_unresolved_3) {
      clamp = _unresolved_3.clamp;
      rayCircle = _unresolved_3.rayCircle;
    }, function (_unresolved_4) {
      Rng = _unresolved_4.Rng;
    }, function (_unresolved_5) {
      UiKit = _unresolved_5.UiKit;
    }, function (_unresolved_6) {
      ScreenBase = _unresolved_6.ScreenBase;
    }, function (_unresolved_7) {
      Effects = _unresolved_7.Effects;
    }, function (_unresolved_8) {
      buildMinerView = _unresolved_8.buildMinerView;
      drawCaveBackground = _unresolved_8.drawCaveBackground;
      drawHookChain = _unresolved_8.drawHookChain;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b67cfsFFHlJcqBUuowaVvxl", "AltarScreen", undefined);

      __checkObsolete__(['Graphics', 'Label', 'Node']);

      __checkObsolete__(['KeyCode']);

      TIER_COLORS = {
        common: '#BFC8D8',
        rare: '#5AB0FF',
        epic: '#C88CFF'
      };

      /** 技能祭坛：四个共享技能球，每人最多钩选一个，未获得技能时不补发 */
      _export("AltarScreen", AltarScreen = class AltarScreen extends (_crd && ScreenBase === void 0 ? (_reportPossibleCrUseOfScreenBase({
        error: Error()
      }), ScreenBase) : ScreenBase) {
        constructor(ctx) {
          super(ctx);
          this.rng = void 0;
          this.fx = void 0;
          this.chainsG = void 0;
          this.miners = [];
          this.views = [];
          this.orbs = [];
          this.aiGrabs = [];
          this.chosenSlots = new Set();
          this.playerAimedOrb = null;
          this.playerDone = false;
          this.transitioning = false;
          this.timeoutHandled = false;
          this.altarT = 15;
          this.timerLabel = null;
          this.hookState = 'swing';
          this.hookTheta = 0;
          this.hookLen = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).armLen;
          this.hookDirx = 0;
          this.hookDiry = -1;
          this.grabbed = null;
          this.swingT = 0;
          this.remedyOffered = false;
          this.remedyResolved = false;
          this.remedyPanel = null;
          this.rng = new (_crd && Rng === void 0 ? (_reportPossibleCrUseOfRng({
            error: Error()
          }), Rng) : Rng)(Date.now() & 0xffff ^ 0xa17a);
        }

        enter() {
          var _this = this;

          var left = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).left(),
              right = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).right(),
              top = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).top(),
              bottom = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).bottom();
          var run = this.ctx.run;

          for (var k = 0; k < 4; k++) {
            var isPlayer = k === run.playerSlot;
            var m = {
              slot: k,
              isPlayer,
              name: isPlayer ? '你' : run.aiNames[k - (k > run.playerSlot ? 1 : 0)] || 'AI' + k,
              color: ['#4A90E8', '#FFD24A', '#50C878', '#E8874A'][k],
              pivotX: left + 100 + ((_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).vw() - 200) * (k + 0.5) / 4,
              pivotY: 250,
              score: 0,
              swingT: this.rng.range(0, Math.PI * 2),
              swingOmega: 1.6 + 0.1 * k,
              stunT: 0,
              protectT: 0,
              shieldFires: 0,
              strengthT: 0,
              jamT: 0,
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
            this.miners.push(m);
            this.views.push((_crd && buildMinerView === void 0 ? (_reportPossibleCrUseOfbuildMinerView({
              error: Error()
            }), buildMinerView) : buildMinerView)(this.root, m));
          }

          (_crd && drawCaveBackground === void 0 ? (_reportPossibleCrUseOfdrawCaveBackground({
            error: Error()
          }), drawCaveBackground) : drawCaveBackground)(this.root.addComponent(Graphics), left, right, top, bottom, 'altar');
          var starG = this.root.addComponent(Graphics);

          for (var i = 0; i < 40; i++) {
            var x = this.rng.range(left + 20, right - 20);
            var y = this.rng.range(120, top - 40);
            starG.circle(x, y, this.rng.range(1, 2.5));
            starG.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#FFF8E0', 120);
            starG.fill();
          }

          this.fx = new (_crd && Effects === void 0 ? (_reportPossibleCrUseOfEffects({
            error: Error()
          }), Effects) : Effects)(this.root);
          this.fx.shakeTarget = this.root;
          this.chainsG = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(this.root, 0, 0);
          var prof = (_crd && AI_PROFILES === void 0 ? (_reportPossibleCrUseOfAI_PROFILES({
            error: Error()
          }), AI_PROFILES) : AI_PROFILES)[run.difficulty];
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.root, 0, top - 40, '🔮 技能祭坛 —— 4 个技能球，每人限选一个', 26, '#C88CFF');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.root, 0, top - 74, '先出钩有更多选择 · 超时未获得技能不补发', 15, '#8A90A0');

          if (prof.altarStealProb > 0) {
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(this.root, 0, top - 100, '⚠️ 高难度：AI 可能优先抢走你瞄准的技能', 16, '#FF8A5A');
          }

          this.timerLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.root, right - 130, 336, '⏱ 15', 22, '#FFFFFF');
          var pool = (_crd && SKILLS === void 0 ? (_reportPossibleCrUseOfSKILLS({
            error: Error()
          }), SKILLS) : SKILLS).filter(s => s.stackable || run.playerSkills.indexOf(s.id) < 0);
          var chosen = [];

          var _loop = function _loop() {
            var r = _this.rng.next();

            var tier = r < 0.58 ? 'common' : r < 0.88 ? 'rare' : 'epic';
            var cands = pool.filter(s => s.tier === tier);
            if (cands.length === 0) cands = pool;

            var def = cands[_this.rng.int(0, cands.length - 1)];

            chosen.push(def);
            pool.splice(pool.indexOf(def), 1);
          };

          for (var _i = 0; _i < 4 && pool.length > 0; _i++) {
            _loop();
          }

          var orbRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'orbs', 0, 0);

          for (var _i2 = 0; _i2 < chosen.length; _i2++) {
            var def = chosen[_i2];
            var bx = left + 150 + (right - left - 300) * (_i2 + 0.5) / chosen.length + this.rng.range(-30, 30);
            var by = this.rng.range(-100, -210);
            var node = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).node(orbRoot, 'orb' + _i2, bx, by);
            var g = node.addComponent(Graphics);
            g.circle(0, 0, 26);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color(TIER_COLORS[def.tier], 60);
            g.fill();
            g.lineWidth = 3.5;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color(TIER_COLORS[def.tier]);
            g.stroke();
            g.circle(0, 0, 16);
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color(TIER_COLORS[def.tier], 110);
            g.stroke();
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(node, 0, 2, def.emoji, 24, '#FFFFFF');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(node, 0, 40, def.name, 15, TIER_COLORS[def.tier]);
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(node, 0, 58, def.desc.length > 14 ? def.desc.substring(0, 13) + '…' : def.desc, 12, '#8A90A0');
            this.orbs.push({
              skill: def,
              baseX: bx,
              baseY: by,
              x: bx,
              y: by,
              ph: this.rng.range(0, Math.PI * 2),
              taken: false,
              owner: -1,
              node
            });
          }

          var _loop2 = function _loop2(_m) {
            if (_m.isPlayer) return 1; // continue

            _this.delay(_this.rng.range(2.5, 7.5), () => _this.fireAi(_m));
          };

          for (var _m of this.miners) {
            if (_loop2(_m)) continue;
          }
        }

        get playerMiner() {
          return this.miners[this.ctx.run.playerSlot];
        }

        fire() {
          if (this.transitioning || this.timeoutHandled || this.playerDone || this.hookState !== 'swing') return;
          var pm = this.playerMiner;
          var dx = Math.sin(this.hookTheta),
              dy = -Math.cos(this.hookTheta);
          this.hookDirx = dx;
          this.hookDiry = dy;
          this.hookLen = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).armLen;
          this.hookState = 'extend';
          this.playerAimedOrb = null;
          var bestT = 1e9;

          for (var o of this.orbs) {
            if (o.taken) continue;
            var t = (_crd && rayCircle === void 0 ? (_reportPossibleCrUseOfrayCircle({
              error: Error()
            }), rayCircle) : rayCircle)(pm.pivotX, pm.pivotY, dx, dy, o.x, o.y, 26 + 12);

            if (t >= 0 && t < bestT) {
              bestT = t;
              this.playerAimedOrb = o;
            }
          }

          this.ctx.sfx.fire();
        }

        fireAi(m) {
          if (this.transitioning || this.timeoutHandled || this.chosenSlots.has(m.slot)) return;
          var free = this.orbs.filter(o => !o.taken);
          if (free.length === 0) return;
          var prof = (_crd && AI_PROFILES === void 0 ? (_reportPossibleCrUseOfAI_PROFILES({
            error: Error()
          }), AI_PROFILES) : AI_PROFILES)[this.ctx.run.difficulty];
          var orb = null;

          if (prof.altarStealProb > 0 && this.playerAimedOrb && !this.playerAimedOrb.taken && this.rng.chance(prof.altarStealProb)) {
            orb = this.playerAimedOrb;
          } else {
            orb = free[this.rng.int(0, free.length - 1)];
          }

          orb.taken = true;
          orb.owner = m.slot;
          orb.baseX = orb.x;
          orb.baseY = orb.y;
          this.aiGrabs.push({
            slot: m.slot,
            orb,
            t: 0,
            extDur: 0.5,
            pullDur: 0.55,
            phase: 0,
            fromX: orb.x,
            fromY: orb.y
          });
        }

        grant(skill) {
          if (this.playerDone || this.transitioning) return;
          this.playerDone = true;
          this.chosenSlots.add(this.ctx.run.playerSlot);
          this.ctx.run.playerSkills.push(skill.id);
          this.ctx.sfx.skill();
          var pm = this.playerMiner;
          this.fx.float(pm.pivotX, pm.pivotY - 72, "\u2728 \u83B7\u5F97 " + skill.name, TIER_COLORS[skill.tier], 22);
          this.checkAllChosen();
        }

        completeAiGrab(grab) {
          if (this.chosenSlots.has(grab.slot)) return;
          grab.phase = 2;
          this.chosenSlots.add(grab.slot);
          var idx = this.aiOrdinal(grab.slot);
          if (idx >= 0) this.ctx.run.aiSkills[idx].push(grab.orb.skill.id);
          if (grab.orb.node && grab.orb.node.isValid) grab.orb.node.destroy();
          var m = this.miners[grab.slot];
          this.ctx.sfx.skill();
          this.fx.burst(m.pivotX, m.pivotY - 20, '#7AE8FF', 8, 120);
          var view = this.views[grab.slot];

          if (view) {
            view.bubbleNode.active = true;
            view.bubbleLabel.string = "\u83B7\u5F97\u4E86 [" + grab.orb.skill.name + "]";
            this.delay(2.2, () => {
              if (view.bubbleNode.isValid) view.bubbleNode.active = false;
            });
          }

          this.checkAllChosen();
        }

        checkAllChosen() {
          if (this.transitioning) return;

          if (this.timeoutHandled) {
            if (!this.playerDone && this.hookState !== 'swing') return;
            if (this.aiGrabs.some(g => g.phase < 2)) return;

            if (!this.playerDone) {
              if (!this.remedyOffered) this.offerRemedy();
              if (!this.remedyResolved) return;
            }
          } else if (this.chosenSlots.size < 4) return;

          this.transitioning = true;
          this.delay(1.7, () => {
            this.ctx.run.levelIndex++;
            this.ctx.goto('level');
          });
        }

        finishMissingChoices() {
          if (this.timeoutHandled || this.transitioning) return;
          this.timeoutHandled = true;
          this.checkAllChosen();
        }

        offerRemedy() {
          this.remedyOffered = true;
          this.ctx.ads.showOffer({
            title: '技能祭坛补救',
            reward: '获得一次额外技能选择机会',
            detail: '广告完成后由你从 3 个候选技能中主动选择 1 个\n不自动随机补发，跳过则本关保持无技能',
            skipText: '放弃补选',
            onClose: rewarded => {
              if (rewarded) this.showRemedyChoices();else {
                this.remedyResolved = true;
                this.checkAllChosen();
              }
            }
          });
        }

        showRemedyChoices() {
          var _this2 = this;

          var pool = (_crd && SKILLS === void 0 ? (_reportPossibleCrUseOfSKILLS({
            error: Error()
          }), SKILLS) : SKILLS).filter(s => s.stackable || this.ctx.run.playerSkills.indexOf(s.id) < 0);

          if (pool.length === 0) {
            this.remedyResolved = true;
            this.checkAllChosen();
            return;
          }

          var choices = [];

          while (choices.length < 3 && pool.length > 0) {
            var index = this.rng.int(0, pool.length - 1);
            choices.push(pool.splice(index, 1)[0]);
          }

          this.btns.clear();
          this.remedyPanel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).panel(this.root, 0, 0, 820, 400, '#211A32', '#C88CFF', 252);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.remedyPanel, 0, 156, '✨ 广告奖励：技能补选', 30, '#E2B8FF');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.remedyPanel, 0, 112, '主动选择 1 个技能 · 从下一关生效', 18, '#C8CCD8');

          var _loop3 = function _loop3() {
            var skill = choices[i];
            var x = -260 + i * 260;
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(_this2.remedyPanel, x, 66, skill.emoji + " " + skill.name, 21, TIER_COLORS[skill.tier]);
            var desc = skill.desc.length > 18 ? skill.desc.substring(0, 17) + '…' : skill.desc;
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(_this2.remedyPanel, x, 30, desc, 14, '#AFA8C0');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).button(_this2.remedyPanel, _this2.btns, x, -40, 220, 52, "\u9009\u62E9 " + skill.name, 18, () => {
              _this2.closeRemedyChoices();

              _this2.remedyResolved = true;

              _this2.grant(skill);
            }, '#544078', '#FFFFFF', '#A67AD0');
          };

          for (var i = 0; i < choices.length; i++) {
            _loop3();
          }

          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).button(this.remedyPanel, this.btns, 0, -150, 220, 42, '明确放弃技能', 17, () => {
            this.closeRemedyChoices();
            this.remedyResolved = true;
            this.checkAllChosen();
          }, '#383143', '#C8CCD8', '#61566F');
        }

        closeRemedyChoices() {
          this.btns.clear();
          if (this.remedyPanel && this.remedyPanel.isValid) this.remedyPanel.destroy();
          this.remedyPanel = null;
        }

        countSkill(skills, id) {
          var n = 0;

          for (var s of skills) if (s === id) n++;

          return n;
        }

        update(dt) {
          super.update(dt);
          this.fx.update(dt);

          if (this.transitioning) {
            this.drawChains();
            return;
          }

          if (!this.timeoutHandled) {
            this.altarT -= dt;

            if (this.timerLabel && this.timerLabel.isValid) {
              this.timerLabel.string = '⏱ ' + Math.max(0, this.altarT).toFixed(1);
              this.timerLabel.color = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color(this.altarT < 5 ? '#FF6A4A' : '#FFFFFF');
            }

            if (this.altarT <= 0) this.finishMissingChoices();
          }

          var t = this.altarT;

          for (var o of this.orbs) {
            if (o.taken) continue;
            o.x = o.baseX + Math.sin(t * 0.9 + o.ph) * 24;
            o.y = o.baseY + Math.cos(t * 1.1 + o.ph) * 12;
            if (o.node && o.node.isValid) o.node.setPosition(o.x, o.y, 0);
          }

          for (var grab of this.aiGrabs) {
            if (grab.phase === 2) continue;
            grab.t += dt;

            if (grab.phase === 0 && grab.t >= grab.extDur) {
              grab.phase = 1;
              grab.t = 0;
            } else if (grab.phase === 1 && grab.t >= grab.pullDur) {
              this.completeAiGrab(grab);
            }
          }

          if (!this.playerDone) this.updatePlayerHook(dt);
          this.checkAllChosen();
          this.drawChains();
        }

        updatePlayerHook(dt) {
          var pm = this.playerMiner;

          if (this.hookState === 'swing') {
            this.swingT += dt;
            this.hookTheta = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).swingAmp * Math.sin(pm.swingOmega * this.swingT);
          } else if (this.hookState === 'extend') {
            var prevX = pm.pivotX + this.hookDirx * this.hookLen;
            var prevY = pm.pivotY + this.hookDiry * this.hookLen;
            var sp = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).extSpeed * (1 + 0.35 * this.countSkill(this.ctx.run.playerSkills, 'spring'));
            this.hookLen += sp * dt;
            var tipX = pm.pivotX + this.hookDirx * this.hookLen;
            var tipY = pm.pivotY + this.hookDiry * this.hookLen;
            var hit = null;
            var bestU = 1e9;

            for (var o of this.orbs) {
              if (o.taken) continue;
              var rr = 26 + 14;
              var dx = tipX - prevX,
                  dy = tipY - prevY;
              var l2 = dx * dx + dy * dy;
              var uu = 0;
              if (l2 > 1e-6) uu = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(((o.x - prevX) * dx + (o.y - prevY) * dy) / l2, 0, 1);
              var cx = prevX + dx * uu,
                  cy = prevY + dy * uu;
              var ex = o.x - cx,
                  ey = o.y - cy;
              var d2 = ex * ex + ey * ey;

              if (d2 <= rr * rr && uu < bestU) {
                hit = o;
                bestU = uu;
              }
            }

            if (hit) {
              hit.taken = true;
              hit.owner = pm.slot;
              hit.baseX = hit.x;
              hit.baseY = hit.y;
              this.grabbed = hit;
              this.hookState = 'pull';
              this.ctx.sfx.grab();
            } else if (tipY < (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).bottom() + 16 || tipX < (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).left() + 8 || tipX > (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).right() - 8) {
              this.hookState = 'empty';
            }
          } else if (this.hookState === 'pull') {
            this.hookLen -= 720 * dt;

            if (this.grabbed) {
              var _tipX = pm.pivotX + this.hookDirx * this.hookLen;

              var _tipY = pm.pivotY + this.hookDiry * this.hookLen;

              this.grabbed.x = _tipX;
              this.grabbed.y = _tipY;
              if (this.grabbed.node && this.grabbed.node.isValid) this.grabbed.node.setPosition(_tipX, _tipY, 0);
            }

            if (this.hookLen <= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) {
              var orb = this.grabbed;
              this.grabbed = null;
              this.hookState = 'empty';

              if (orb) {
                if (orb.node && orb.node.isValid) orb.node.destroy();
                this.fx.burst(pm.pivotX, pm.pivotY - 30, '#C88CFF', 14, 180);
                this.grant(orb.skill);
              }
            }
          } else if (this.hookState === 'empty') {
            this.hookLen -= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).emptyPullSpeed * dt;

            if (this.hookLen <= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) {
              this.hookLen = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).armLen;
              this.hookState = 'swing';
            }
          }
        }

        aiOrdinal(slot) {
          var idx = 0;

          for (var m of this.miners) {
            if (m.isPlayer) continue;
            if (m.slot === slot) return idx;
            idx++;
          }

          return -1;
        }

        drawChains() {
          var g = this.chainsG;
          g.clear();
          var pm = this.playerMiner;
          var fake = {
            miner: pm,
            state: this.hookState,
            theta: this.hookTheta,
            len: this.hookLen
          };
          (_crd && drawHookChain === void 0 ? (_reportPossibleCrUseOfdrawHookChain({
            error: Error()
          }), drawHookChain) : drawHookChain)(g, fake, pm.color);

          for (var grab of this.aiGrabs) {
            if (grab.phase === 2) continue;
            var m = this.miners[grab.slot];
            var ex = grab.fromX,
                ey = grab.fromY;

            if (grab.phase === 0) {
              var p = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(grab.t / grab.extDur, 0, 1);
              ex = m.pivotX + (grab.fromX - m.pivotX) * p;
              ey = m.pivotY + (grab.fromY - m.pivotY) * p;
            } else {
              var _p = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(grab.t / grab.pullDur, 0, 1);

              ex = grab.fromX + (m.pivotX - grab.fromX) * _p;
              ey = grab.fromY + (m.pivotY - grab.fromY) * _p;

              if (grab.orb && grab.orb.node && grab.orb.node.isValid) {
                grab.orb.node.setPosition(ex, ey, 0);
              }
            }

            g.moveTo(m.pivotX, m.pivotY);
            g.lineTo(ex, ey);
            g.lineWidth = 2;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#8A90A0', 200);
            g.stroke();
            g.circle(ex, ey, 5);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#C8CCD8');
            g.fill();
          }
        }

        touchStart(x, y) {
          if (super.touchStart(x, y)) return true;
          this.fire();
          return true;
        }

        key(code) {
          if (code === KeyCode.SPACE || code === KeyCode.ARROW_DOWN) this.fire();else if (code === KeyCode.ESCAPE) this.ctx.goto('match');
        }

        exit() {
          if (this.fx) this.fx.clearAll();
          super.exit();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=d81639b56112054adea98e5ad9df1aecb6b1037c.js.map