System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Graphics, KeyCode, SKILLS, SPECIAL, TERRAIN_NAMES, HOOK, UiKit, ScreenBase, LevelState, tipPosOf, buildMinerView, drawCaveBackground, drawHookChain, drawMinerStatus, hookHeadKindOf, LevelScreen, _crd;

  function _reportPossibleCrUseOfSKILLS(extras) {
    _reporterNs.report("SKILLS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSPECIAL(extras) {
    _reporterNs.report("SPECIAL", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfTERRAIN_NAMES(extras) {
    _reporterNs.report("TERRAIN_NAMES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHOOK(extras) {
    _reporterNs.report("HOOK", "../data/Config", _context.meta, extras);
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

  function _reportPossibleCrUseOfLevelState(extras) {
    _reporterNs.report("LevelState", "../game/LevelState", _context.meta, extras);
  }

  function _reportPossibleCrUseOftipPosOf(extras) {
    _reporterNs.report("tipPosOf", "../game/Hook", _context.meta, extras);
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

  function _reportPossibleCrUseOfdrawMinerStatus(extras) {
    _reporterNs.report("drawMinerStatus", "./MinerView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfhookHeadKindOf(extras) {
    _reporterNs.report("hookHeadKindOf", "./MinerView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMinerViewParts(extras) {
    _reporterNs.report("MinerViewParts", "./MinerView", _context.meta, extras);
  }

  _export("LevelScreen", void 0);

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
      SKILLS = _unresolved_2.SKILLS;
      SPECIAL = _unresolved_2.SPECIAL;
      TERRAIN_NAMES = _unresolved_2.TERRAIN_NAMES;
      HOOK = _unresolved_2.HOOK;
    }, function (_unresolved_3) {
      UiKit = _unresolved_3.UiKit;
    }, function (_unresolved_4) {
      ScreenBase = _unresolved_4.ScreenBase;
    }, function (_unresolved_5) {
      LevelState = _unresolved_5.LevelState;
    }, function (_unresolved_6) {
      tipPosOf = _unresolved_6.tipPosOf;
    }, function (_unresolved_7) {
      buildMinerView = _unresolved_7.buildMinerView;
      drawCaveBackground = _unresolved_7.drawCaveBackground;
      drawHookChain = _unresolved_7.drawHookChain;
      drawMinerStatus = _unresolved_7.drawMinerStatus;
      hookHeadKindOf = _unresolved_7.hookHeadKindOf;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "272e2Ig8w9Hvbg3aRhu//qO", "LevelScreen", undefined);

      __checkObsolete__(['Graphics', 'Label', 'Node']);

      __checkObsolete__(['KeyCode']);

      /** 对局屏幕：HUD + 矿工渲染 + 过关结算 / 通关总分排行 */
      _export("LevelScreen", LevelScreen = class LevelScreen extends (_crd && ScreenBase === void 0 ? (_reportPossibleCrUseOfScreenBase({
        error: Error()
      }), ScreenBase) : ScreenBase) {
        constructor(ctx) {
          super(ctx);
          this.lv = void 0;
          this.hudRoot = void 0;
          this.chainsG = void 0;
          this.aimG = void 0;
          this.timerLabel = void 0;
          this.skillLabel = void 0;
          this.adBuffLabel = null;
          this.propLabels = [];
          this.muteLabel = null;
          this.minerViews = [];
          this.scoreNameLabels = [];
          this.scoreValueLabels = [];
          this.inkG = null;
          this.lastStruggleT = 0;
          this.ended = false;
          this.lastSkillStr = '';
          this.lastScoreStr = ['', '', '', ''];
          this.lastTimerStr = '';
          this.lastPropStr = ['', '', '', ''];
          this.toastNode = null;
        }

        enter() {
          const left = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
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
          }), UiKit) : UiKit).bottom(); // 背景占位节点（保持最底层渲染顺序，创建关卡后再绘制）

          const bgHolder = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'bg', 0, 0); // 世界（地形动态层/物品/特效）

          this.lv = new (_crd && LevelState === void 0 ? (_reportPossibleCrUseOfLevelState({
            error: Error()
          }), LevelState) : LevelState)(this.root, this.ctx.run, this.ctx.sfx, {
            onLevelClear: (_scores, isFinal) => this.showClear(isFinal)
          });
          this.lv.fx.shakeTarget = this.root; // 绘制静态背景（需要地形种类；bgHolder 是第 0 个子节点，渲染在最底）

          (_crd && drawCaveBackground === void 0 ? (_reportPossibleCrUseOfdrawCaveBackground({
            error: Error()
          }), drawCaveBackground) : drawCaveBackground)(bgHolder.addComponent(Graphics), left, right, top, bottom, this.lv.terrainKind); // 矿工视图

          for (const m of this.lv.miners) {
            this.minerViews.push((_crd && buildMinerView === void 0 ? (_reportPossibleCrUseOfbuildMinerView({
              error: Error()
            }), buildMinerView) : buildMinerView)(this.root, m));
          } // 钩链层


          this.chainsG = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(this.root, 0, 0);
          this.aimG = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(this.root, 0, 0); // 墨汁遮挡层（最上层，深海负增益触发时显示）

          this.inkG = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(this.root, 0, 0); // HUD

          this.hudRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'hud', 0, 0);

          if (this.lv.terrainKind === 'desert') {
            const hg = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).graphics(this.hudRoot, 0, 0);
            hg.rect(left, 300, right - left, 76);
            hg.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#382A28', 145);
            hg.fill();
          }

          this.buildScoreboard();
          this.timerLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.hudRoot, right - 150, 336, '⏱ 60', 22, '#FFFFFF');
          const muteBtn = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).button(this.hudRoot, this.btns, right - 84, 336, 36, 32, '🔊', 18, () => {
            const muted = this.ctx.sfx.toggleMute();
            if (this.muteLabel) this.muteLabel.string = muted ? '🔇' : '🔊';
          }, '#2E3346', '#FFFFFF', '#3E4A66');
          this.muteLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).labelOf(muteBtn);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).button(this.hudRoot, this.btns, right - 36, 336, 36, 32, '✖', 18, () => {
            this.ctx.sfx.click();
            this.ctx.goto('match');
          }, '#2E3346', '#FFFFFF', '#3E4A66'); // 技能栏

          this.skillLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.hudRoot, left + 150, bottom + 20, '技能: (暂无，过关后到祭坛勾选)', 16, '#B0B8C8');
          this.adBuffLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.hudRoot, left + 150, bottom + 50, '', 15, '#7AE8FF');
          this.adBuffLabel.node.active = false; // 道具栏

          const propDefs = [{
            cb: () => this.lv.useDynamite()
          }, {
            cb: () => this.lv.useStrength()
          }, {
            cb: () => this.lv.useShield()
          }, {
            cb: () => this.lv.useJammer()
          }];

          for (let i = 0; i < propDefs.length; i++) {
            const x = right - 330 + i * 92;
            const btn = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).button(this.hudRoot, this.btns, x, bottom + 26, 84, 32, '', 16, () => {
              if (propDefs[i].cb()) this.refreshProps(true);
            }, '#2E3346', '#FFFFFF', '#3E4A66');
            this.propLabels.push((_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).labelOf(btn));
          } // 开场提示


          const isFirst = this.ctx.run.levelIndex === 0;
          this.toast(isFirst ? `第${this.lv.levelNumber}关 · ${(_crd && TERRAIN_NAMES === void 0 ? (_reportPossibleCrUseOfTERRAIN_NAMES({
            error: Error()
          }), TERRAIN_NAMES) : TERRAIN_NAMES)[this.lv.terrainKind]} · 打满时长即过关，分数越高越好` : `第${this.lv.levelNumber}关 · ${(_crd && TERRAIN_NAMES === void 0 ? (_reportPossibleCrUseOfTERRAIN_NAMES({
            error: Error()
          }), TERRAIN_NAMES) : TERRAIN_NAMES)[this.lv.terrainKind]}`, 2.2);
        }

        buildScoreboard() {
          const left = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).left(),
                right = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).right(),
                top = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).top();
          const y = top - 30;
          const titlePanel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).panel(this.hudRoot, left + 107, y, 204, 44, '#151D2A', '#3B4B62', 236);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(titlePanel, 0, 8, `第${this.lv.levelNumber}关 · ${(_crd && TERRAIN_NAMES === void 0 ? (_reportPossibleCrUseOfTERRAIN_NAMES({
            error: Error()
          }), TERRAIN_NAMES) : TERRAIN_NAMES)[this.lv.terrainKind]}`, 16, '#F2F5FA');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(titlePanel, 0, -10, '1v3 乱斗', 10, '#8E9DB4');
          this.scoreNameLabels = [];
          this.scoreValueLabels = [];
          this.lastScoreStr = ['', '', '', ''];
          const scoreLeft = left + 224,
                scoreRight = right - 190,
                gap = 8;
          const cardW = (scoreRight - scoreLeft - gap * 3) / 4;

          for (const m of this.lv.miners) {
            const x = scoreLeft + cardW / 2 + m.slot * (cardW + gap);
            const panel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).panel(this.hudRoot, x, y, cardW, 44, m.isPlayer ? '#28251D' : '#111927', m.isPlayer ? '#C9A84C' : '#314159', 236);
            this.scoreNameLabels.push((_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(panel, 0, 8, '', 13, m.isPlayer ? '#FFD24A' : '#D7E0EC'));
            this.scoreValueLabels.push((_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(panel, 0, -10, '', 11, m.isPlayer ? '#FFE0A0' : '#AEBDD0'));
          }

          this.updateScoreboard();
        }

        updateScoreboard() {
          const rankOf = {};
          const ranked = this.lv.ranking();

          for (let i = 0; i < ranked.length; i++) rankOf[ranked[i].slot] = i;

          const totals = this.ctx.run.totalScores;

          for (const m of this.lv.miners) {
            const rank = rankOf[m.slot];
            const total = totals[m.slot] + m.score;
            const key = `${rank}|${m.score}|${total}`;
            if (key === this.lastScoreStr[m.slot]) continue;
            this.lastScoreStr[m.slot] = key;
            this.scoreNameLabels[m.slot].string = `${rank === 0 ? '👑' : `${rank + 1}.`} ${m.isPlayer ? '我' : m.name}`;
            this.scoreValueLabels[m.slot].string = `本关 $${m.score} · 累计 $${total}`;
          }
        }

        toast(msg, dur) {
          if (this.toastNode && this.toastNode.isValid) this.toastNode.destroy();
          this.toastNode = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).panel(this.root, 0, 120, 560, 46, '#16121E', '#3E4A66', 220);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.toastNode, 0, 0, msg, 20, '#FFD24A');
          this.delay(dur, () => {
            if (this.toastNode && this.toastNode.isValid) this.toastNode.destroy();
            this.toastNode = null;
          });
        }

        update(dt) {
          super.update(dt);
          if (!this.ended) this.lv.update(dt);
          this.updateScoreboard();
          const timerStr = '⏱ ' + Math.ceil(this.lv.timeLeft);

          if (timerStr !== this.lastTimerStr) {
            this.lastTimerStr = timerStr;
            this.timerLabel.string = timerStr;
            this.timerLabel.color = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color(this.lv.timeLeft < 10 ? '#FF6A4A' : '#FFFFFF');
          } // 矿工视图


          for (let i = 0; i < this.lv.miners.length; i++) {
            const m = this.lv.miners[i];
            const v = this.minerViews[i];
            (_crd && drawMinerStatus === void 0 ? (_reportPossibleCrUseOfdrawMinerStatus({
              error: Error()
            }), drawMinerStatus) : drawMinerStatus)(v.statusG, m);

            if (m.bubbleT > 0) {
              v.bubbleNode.active = true;
              if (v.bubbleLabel.string !== m.bubble) v.bubbleLabel.string = m.bubble;
            } else if (v.bubbleNode.active) {
              v.bubbleNode.active = false;
            }

            let buff = '';
            if (m.stunT > 0) buff = '💢 眩晕';else if (m.jamT > 0) buff = '📡 被干扰';else if (m.mummyT !== undefined && m.mummyT > 0) buff = `🧟 缠住 ${m.mummyT.toFixed(1)}s`;else if (m.overheatT !== undefined && m.overheatT > 0) buff = `🔥 过热 ${m.overheatT.toFixed(0)}s`;else if ((m.harpoonLeft || 0) > 0) buff = `🔱 x${m.harpoonLeft}`;else if ((m.scarabLeft || 0) > 0) buff = `🐞 x${m.scarabLeft}`;else if ((m.transmuteLeft || 0) > 0) buff = `💎 x${m.transmuteLeft}`;else if ((m.rocketFuel || 0) > 0) buff = `🚀 燃料 ${Math.round(m.rocketFuel)}%`;else if (m.strengthT > 0) buff = '💪 大力';else if (m.shieldFires > 0) buff = '🛡️ x' + m.shieldFires;else {
              const steps = this.lv.catchupStepsOf(m);
              if (steps > 0) buff = `🚀 追赶x${steps}`;
            }
            v.buffLabel.node.active = buff !== '';
            if (buff !== '' && v.buffLabel.string !== buff) v.buffLabel.string = buff;
          } // 钩链


          this.chainsG.clear();

          for (const m of this.lv.miners) {
            const h = m.hook;
            const kind = (_crd && hookHeadKindOf === void 0 ? (_reportPossibleCrUseOfhookHeadKindOf({
              error: Error()
            }), hookHeadKindOf) : hookHeadKindOf)(m.skills, m);
            const clawN = kind === 'claw' ? this.lv.skillCount(m, 'claw') : 0;
            (_crd && drawHookChain === void 0 ? (_reportPossibleCrUseOfdrawHookChain({
              error: Error()
            }), drawHookChain) : drawHookChain)(this.chainsG, h, m.color, kind, clawN, this.lv.clawRadiusOf(m), this.lv.magmaWormT > 0);
          }

          this.updateAdHud(); // 墨汁遮挡（深海负增益）

          if (this.inkG) {
            this.inkG.clear();

            if (this.lv.inkT > 0 || this.lv.inkFadeT > 0) {
              const cx = 0,
                    cy = 0;
              const r = 350;
              const fade = this.lv.inkT > 0 ? 1 : this.lv.inkFadeT / (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).inkFadeTime;

              for (let i = 6; i >= 0; i--) {
                this.inkG.circle(cx, cy, r + i * 26);
                const alpha = i === 0 ? 255 : Math.max(0, 140 - i * 24);
                this.inkG.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                  error: Error()
                }), UiKit) : UiKit).color('#04040A', Math.floor(alpha * fade));
                this.inkG.fill();
              } // 气泡感


              const t = this.lv.inkT % 1;
              this.inkG.circle(cx - 80 + t * 60, cy + 100 - t * 40, 8);
              this.inkG.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#2A2A3A', Math.floor(180 * fade));
              this.inkG.fill();
            }
          } // 技能栏


          const skStr = this.buildSkillStr();

          if (skStr !== this.lastSkillStr) {
            this.lastSkillStr = skStr;
            this.skillLabel.string = skStr;
          }

          this.refreshProps(false);
        }

        updateAdHud() {
          const g = this.aimG;
          g.clear();
          const run = this.ctx.run;
          const h = this.lv.playerHook;

          if (run.adAimShotsLeft > 0 && h.state === 'swing') {
            const start = (_crd && tipPosOf === void 0 ? (_reportPossibleCrUseOftipPosOf({
              error: Error()
            }), tipPosOf) : tipPosOf)(h);
            const dx = Math.sin(h.theta),
                  dy = -Math.cos(h.theta);
            let length = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).maxLen;
            if (dx > 1e-6) length = Math.min(length, (this.lv.right - 8 - start.x) / dx);else if (dx < -1e-6) length = Math.min(length, (this.lv.left + 8 - start.x) / dx);
            if (dy < -1e-6) length = Math.min(length, (this.lv.bottom + 16 - start.y) / dy);
            length = Math.max(0, length);

            for (let s = 12; s < length; s += 30) {
              const e = Math.min(s + 16, length);
              g.moveTo(start.x + dx * s, start.y + dy * s);
              g.lineTo(start.x + dx * e, start.y + dy * e);
            }

            g.lineWidth = 3;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#7AE8FF', 210);
            g.stroke();
          }

          const parts = [];
          if (run.adAimShotsLeft > 0) parts.push(`🎯 虚线瞄准 x${run.adAimShotsLeft}`);
          if (this.lv.preciseShotsLeft > 0) parts.push(`🎯 精准出钩 x${this.lv.preciseShotsLeft}（点击目标）`);
          if (run.adGoldActive) parts.push('💰 黄金数量 ×2');

          if (this.adBuffLabel) {
            this.adBuffLabel.node.active = parts.length > 0;
            this.adBuffLabel.string = parts.join(' · ');
          }
        }

        refreshProps(force) {
          const props = this.lv.playerMiner.props;
          const strs = [`🧨x${props.dyn} [1]`, `💪x${props.strength} [2]`, `🛡️x${props.shield} [3]`, `📵x${props.jammer} [4]`];

          for (let i = 0; i < 4; i++) {
            if (force || strs[i] !== this.lastPropStr[i]) {
              this.lastPropStr[i] = strs[i];
              if (this.propLabels[i]) this.propLabels[i].string = strs[i];
            }
          }
        }

        buildSkillStr() {
          const skills = this.lv.playerMiner.skills;
          if (skills.length === 0) return '技能: (暂无，过关后到祭坛勾选)';
          const cnt = {};

          for (const s of skills) cnt[s] = (cnt[s] || 0) + 1;

          const parts = [];

          for (const def of _crd && SKILLS === void 0 ? (_reportPossibleCrUseOfSKILLS({
            error: Error()
          }), SKILLS) : SKILLS) {
            if (cnt[def.id]) parts.push(`${def.emoji}${cnt[def.id] > 1 ? 'x' + cnt[def.id] : ''}`);
          }

          return '技能: ' + parts.join(' ');
        }
        /** 关卡结束：不论分数一律过关 */


        showClear(isFinal) {
          this.ended = true;
          const lv = this.lv;
          const reason = lv.endReason === 'empty' ? '矿场已挖空' : '时间到';

          if (isFinal) {
            // 通关：总分排行
            const ts = this.ctx.run.totalScores;
            const ranked = lv.miners.slice().sort((a, b) => ts[b.slot] - ts[a.slot]);
            const playerRank = ranked.indexOf(lv.playerMiner) + 1;
            const medals = ['🥇', '🥈', '🥉', '4.'];
            const panel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).panel(this.root, 0, 0, 640, 420, '#1A1420', '#FFD24A', 240);
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(panel, 0, 158, `🏆 通关！最终排名第 ${playerRank}`, 34, '#FFD24A');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(panel, 0, 108, `7 关总分 · 本关${reason}`, 18, '#8A90A0');

            for (let i = 0; i < ranked.length; i++) {
              const m = ranked[i];
              (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).label(panel, 0, 62 - i * 30, `${medals[i]} ${m.name}${m.isPlayer ? ' (你)' : ''} — 总分 $${ts[m.slot]}　(本关 $${m.score})`, 20, m.isPlayer ? '#FFD24A' : '#C8CCD8');
            }

            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).button(panel, this.btns, -110, -130, 200, 52, '🔄 再来一局', 22, () => {
              this.ctx.sfx.click();
              this.ctx.run.adAimManualNext = true;
              this.ctx.ads.showOffer({
                title: '下一局黄金翻倍',
                reward: '下一局所有关卡的黄金数量 ×2',
                detail: '仅增加小、中、大黄金的数量，不改变黄金价值\n包含该局的无尽关卡，跳过也可正常重开',
                skipText: '跳过，正常重开',
                onClose: rewarded => {
                  this.ctx.run.adGoldNext = rewarded;
                  this.ctx.goto('match');
                }
              });
            }, '#3AA060', '#FFFFFF', '#5AC88A');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).button(panel, this.btns, 110, -130, 200, 52, '🎮 无尽继续', 22, () => {
              this.ctx.sfx.click();
              this.ctx.goto('altar');
            }, '#2E3346', '#FFFFFF', '#3E4A66');
            return;
          }

          const ranked = lv.ranking();
          const medals = ['🥇', '🥈', '🥉', '4.'];
          const panel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).panel(this.root, 0, 0, 640, 360, '#122016', '#5AE88A', 235);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(panel, 0, 130, `✅ 第 ${lv.levelNumber} 关过关！（${reason}）`, 34, '#5AE88A');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(panel, 0, 70, '本关排名', 18, '#C8CCD8');

          for (let i = 0; i < ranked.length; i++) {
            const m = ranked[i];
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(panel, 0, 30 - i * 28, `${medals[i]} ${m.name}${m.isPlayer ? ' (你)' : ''} — $${m.score}`, 20, m.isPlayer ? '#FFD24A' : '#C8CCD8');
          }

          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(panel, 0, -110, '即将进入技能祭坛...', 18, '#8A90A0');
          this.delay(2.0, () => this.ctx.goto('altar'));
        }
        /** 出钩或挣脱（木乃伊缠住时点击=挣扎缩短时间） */


        fireOrStruggle(target) {
          const pm = this.lv.playerMiner;

          if (pm.mummyT !== undefined && pm.mummyT > 0) {
            const now = Date.now();
            if (now - this.lastStruggleT < 100) return; // 0.1s 冷却

            this.lastStruggleT = now;
            this.lv.struggle();
            return;
          }

          this.lv.firePlayer(target);
        }

        openParachuteOffer() {
          this.ctx.sfx.click();
          this.ctx.ads.showOffer({
            title: '降落伞精准礼包',
            reward: '本关获得 3 次精准出钩',
            detail: '点击地下目标位置，强制修正本次出钩初始方向\n不锁定物品，后续地形与对抗规则仍然生效',
            skipText: '放弃礼包',
            onClose: rewarded => this.lv.claimParachute(rewarded)
          });
        }

        touchStart(x, y) {
          if (super.touchStart(x, y)) return true;
          if (this.ended) return true;

          if (this.lv.hitParachute(x, y)) {
            this.openParachuteOffer();
            return true;
          }

          const pm = this.lv.playerMiner;
          if (this.lv.preciseShotsLeft > 0 && (pm.mummyT || 0) <= 0 && y >= 190) return true;
          this.fireOrStruggle(this.lv.preciseShotsLeft > 0 ? {
            x,
            y
          } : undefined);
          return true;
        }

        key(code) {
          if (this.ended) return;

          if (code === KeyCode.SPACE || code === KeyCode.ARROW_DOWN) {
            this.fireOrStruggle();
          } else if (code === KeyCode.ARROW_UP || code === KeyCode.DIGIT_1) {
            if (this.lv.useDynamite()) this.refreshProps(true);
          } else if (code === KeyCode.DIGIT_2) {
            if (this.lv.useStrength()) this.refreshProps(true);
          } else if (code === KeyCode.DIGIT_3) {
            if (this.lv.useShield()) this.refreshProps(true);
          } else if (code === KeyCode.DIGIT_4) {
            if (this.lv.useJammer()) this.refreshProps(true);
          } else if (code === KeyCode.ESCAPE) {
            this.ctx.goto('match');
          } else if (code === KeyCode.KEY_M) {
            this.ctx.sfx.toggleMute();
          }
        }

        exit() {
          if (this.lv) this.lv.destroy();
          super.exit();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=6adda045c6c51e28da24c4c4cef88901fa5f6263.js.map