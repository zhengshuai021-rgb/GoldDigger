System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, AI_NAMES, DIFFICULTY_NAMES, RANK_EMOJI, Rng, UiKit, ScreenBase, MatchScreen, _crd;

  function _reportPossibleCrUseOfAI_NAMES(extras) {
    _reporterNs.report("AI_NAMES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfDifficulty(extras) {
    _reporterNs.report("Difficulty", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfDIFFICULTY_NAMES(extras) {
    _reporterNs.report("DIFFICULTY_NAMES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRANK_EMOJI(extras) {
    _reporterNs.report("RANK_EMOJI", "../data/Config", _context.meta, extras);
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

  _export("MatchScreen", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
    }, function (_unresolved_2) {
      AI_NAMES = _unresolved_2.AI_NAMES;
      DIFFICULTY_NAMES = _unresolved_2.DIFFICULTY_NAMES;
      RANK_EMOJI = _unresolved_2.RANK_EMOJI;
    }, function (_unresolved_3) {
      Rng = _unresolved_3.Rng;
    }, function (_unresolved_4) {
      UiKit = _unresolved_4.UiKit;
    }, function (_unresolved_5) {
      ScreenBase = _unresolved_5.ScreenBase;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "ee99bYAEW5BHKWOd69WoVWe", "MatchScreen", undefined);

      __checkObsolete__(['Label', 'Node']);

      /** 匹配界面：选难度即开始匹配 → 假匹配动画 → 揭晓对手/矿位 → 进入对局 */
      _export("MatchScreen", MatchScreen = class MatchScreen extends (_crd && ScreenBase === void 0 ? (_reportPossibleCrUseOfScreenBase({
        error: Error()
      }), ScreenBase) : ScreenBase) {
        constructor(ctx) {
          super(ctx);
          this.phase = 'select';
          this.rng = new (_crd && Rng === void 0 ? (_reportPossibleCrUseOfRng({
            error: Error()
          }), Rng) : Rng)(Date.now() & 0xffff);
          this.selectRoot = null;
          this.matchRoot = null;
          this.statusLabel = null;
          this.countLabel = null;
        }

        enter() {
          this.phase = 'select';
          this.ctx.run.reset();
          this.showSelect();
        }

        showSelect() {
          var _this = this;

          if (this.selectRoot && this.selectRoot.isValid) this.selectRoot.destroy();
          this.btns.clear();
          var top = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).top(),
              bottom = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).bottom();
          this.selectRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'select', 0, 0);
          var r = this.selectRoot;
          var run = this.ctx.run; // 标题

          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, top - 110, '⛏️ 四人黄金矿工', 52, '#FFD24A');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, top - 160, '—— 1v3 乱斗 · 各自为战 ——', 24, '#C8CCD8');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, top - 204, '伪联机单机 · Roguelike 勾选技能 · 3 个 AI 对手会抢你的矿、打落你的钩', 17, '#8A90A0'); // 难度（点选即开始匹配）

          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, top - 268, '选择 AI 难度，立即开始匹配', 22, '#FFFFFF');
          var diffs = ['low', 'mid', 'high'];

          var _loop = function _loop() {
            var d = diffs[i];
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).button(r, _this.btns, -280 + i * 280, top - 336, 250, 64, (_crd && DIFFICULTY_NAMES === void 0 ? (_reportPossibleCrUseOfDIFFICULTY_NAMES({
              error: Error()
            }), DIFFICULTY_NAMES) : DIFFICULTY_NAMES)[d], 18, () => {
              run.difficulty = d;

              _this.ctx.sfx.click();

              _this.prepareMatching();
            }, '#3A4F7A', '#FFFFFF', '#5A7AC8');
          };

          for (var i = 0; i < diffs.length; i++) {
            _loop();
          }

          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, top - 412, '每关打满时长即过关，不论分数都能继续 · 7 关后按总分排行 · 落后有追赶加速', 16, '#E8A04A');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, top - 440, '高难度下 AI 读指令更准、打落更频繁，还会在祭坛抢你的技能球', 15, '#E8874A');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(r, 0, bottom + 40, '本地单机 · 无需网络 · 空格/↓ 出钩 · ↑ 炸药 · 1~4 道具 · Esc 退出对局', 15, '#6A7080');

          if (run.adGoldActive) {
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(r, 0, bottom + 108, '💰 下一局黄金数量 ×2 已激活', 18, '#FFD24A');
          }

          if (run.adAimShotsLeft > 0) {
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(r, 0, bottom + 78, "\uD83C\uDFAF \u5F00\u5C40\u865A\u7EBF\u7784\u51C6\u5DF2\u751F\u6548\uFF1A\u524D " + run.adAimShotsLeft + " \u6B21\u51FA\u94A9", 17, '#7AE8FF');
          }

          if (run.adAimManualNext) {
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).button(r, this.btns, (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).right() - 145, bottom + 76, 250, 48, '📺 开局增益', 19, () => {
              this.ctx.sfx.click();
              this.offerAiming(() => this.showSelect());
            }, '#365B70', '#FFFFFF', '#65BFD0');
          }
        }

        prepareMatching() {
          var run = this.ctx.run;

          if (run.adAimManualNext) {
            run.adAimManualNext = false;
            this.startMatching();
            return;
          }

          if (run.adAimShotsLeft > 0) {
            this.startMatching();
            return;
          }

          this.offerAiming(() => this.startMatching());
        }

        offerAiming(after) {
          this.ctx.ads.showOffer({
            title: '开局瞄准辅助',
            reward: '本局前 3 次出钩显示虚线瞄准',
            detail: '仅提示当前出钩方向，不自动修正角度\n每次实际出钩消耗一次，跳过也可正常游戏',
            skipText: '跳过，不要奖励',
            onClose: rewarded => {
              if (rewarded) {
                this.ctx.run.adAimShotsLeft = 3;
                this.ctx.run.adAimManualNext = false;
                this.ctx.sfx.skill();
              }

              after();
            }
          });
        }

        startMatching() {
          var _this2 = this;

          this.phase = 'matching';
          if (this.selectRoot && this.selectRoot.isValid) this.selectRoot.destroy();
          this.btns.clear();
          var run = this.ctx.run; // 随机矿位与 AI 名字

          run.playerSlot = this.rng.int(0, 3);
          var names = (_crd && AI_NAMES === void 0 ? (_reportPossibleCrUseOfAI_NAMES({
            error: Error()
          }), AI_NAMES) : AI_NAMES).slice();
          run.aiNames = [];

          for (var i = 0; i < 3; i++) {
            var idx = this.rng.int(0, names.length - 1);
            run.aiNames.push(names.splice(idx, 1)[0]);
          } // 匹配动画


          var top = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).top();
          this.matchRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'matching', 0, 0);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.matchRoot, 0, top - 140, '⚔️ 对抗匹配中...', 36, '#FFD24A');
          this.statusLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.matchRoot, 0, top - 220, '正在寻找实力相近的对手...', 20, '#8A90A0');

          if (run.adAimShotsLeft > 0) {
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(this.matchRoot, 0, top - 270, "\uD83C\uDFAF \u865A\u7EBF\u7784\u51C6 \xD7" + run.adAimShotsLeft + " \u5DF2\u6FC0\u6D3B", 18, '#7AE8FF');
          }

          var delays = [1.5, 2.2, 2.9];

          var _loop2 = function _loop2(_i) {
            _this2.delay(delays[_i], () => {
              if (_this2.phase !== 'matching') return;

              _this2.ctx.sfx.click();

              if (_this2.statusLabel) _this2.statusLabel.string = "\u5DF2\u5339\u914D " + (_i + 1) + "/3 \u540D\u5BF9\u624B...";
              var card = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).panel(_this2.matchRoot, -240 + _i * 240, top - 340, 210, 110, '#232838', '#3E4A66');
              (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).label(card, 0, 18, run.aiNames[_i], 21, '#FF9C6A');
              (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).label(card, 0, -12, _this2.rng.pick(_crd && RANK_EMOJI === void 0 ? (_reportPossibleCrUseOfRANK_EMOJI({
                error: Error()
              }), RANK_EMOJI) : RANK_EMOJI), 16, '#C8CCD8');
              (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).label(card, 0, -36, 'AI 对手', 13, '#6A7080');
            });
          };

          for (var _i = 0; _i < 3; _i++) {
            _loop2(_i);
          }

          this.delay(delays[2] + 0.8, () => {
            if (this.phase !== 'matching') return;
            var slotCard = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).panel(this.matchRoot, 0, top - 500, 460, 74, '#3A2E18', '#FFD24A');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(slotCard, 0, 14, "\u2728 \u4F60\u7684\u77FF\u4F4D\uFF1AP" + (run.playerSlot + 1) + "\uFF08\u6BCF\u5C40\u968F\u673A\u5206\u914D\uFF09", 22, '#FFD24A');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(slotCard, 0, -16, '高价值矿脉按矿位扇区均衡投放，谁快归谁', 14, '#C8CCD8');
            this.ctx.sfx.skill();
          });
          this.delay(delays[2] + 2.0, () => {
            if (this.phase !== 'matching') return;
            this.phase = 'countdown';
            this.countLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(this.matchRoot, 0, 0, '3', 90, '#FFFFFF');
            var seq = ['2', '1', 'GO!'];

            var _loop3 = function _loop3(_i2) {
              _this2.delay(0.7 * (_i2 + 1), () => {
                if (_this2.countLabel && _this2.countLabel.isValid) {
                  _this2.countLabel.string = seq[_i2];
                  _this2.countLabel.color = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                    error: Error()
                  }), UiKit) : UiKit).color(_i2 === 2 ? '#5AE88A' : '#FFFFFF');

                  _this2.ctx.sfx.click();
                }
              });
            };

            for (var _i2 = 0; _i2 < seq.length; _i2++) {
              _loop3(_i2);
            }

            this.delay(0.7 * 4, () => {
              this.ctx.goto('level');
            });
          });
        }

        key(code) {
          if (code === 27
          /* Esc */
          ) return;

          if (this.phase === 'matching') {
            this.phase = 'countdown';
            this.ctx.goto('level');
          }
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=121ac107c4254681d956d3ad129b6859b4121d25.js.map