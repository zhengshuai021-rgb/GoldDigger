System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Graphics, ButtonList, UiKit, AdService, _crd;

  function _reportPossibleCrUseOfButtonList(extras) {
    _reporterNs.report("ButtonList", "./UiKit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "./UiKit", _context.meta, extras);
  }

  _export("AdService", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Graphics = _cc.Graphics;
    }, function (_unresolved_2) {
      ButtonList = _unresolved_2.ButtonList;
      UiKit = _unresolved_2.UiKit;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "b8f478OL0pMVp5lnRsMj3ox", "AdService", undefined);

      __checkObsolete__(['Graphics', 'Label', 'Node']);

      _export("AdService", AdService = class AdService {
        constructor(parent) {
          this.isOpen = false;
          this.parent = void 0;
          this.root = null;
          this.panel = null;
          this.buttons = new (_crd && ButtonList === void 0 ? (_reportPossibleCrUseOfButtonList({
            error: Error()
          }), ButtonList) : ButtonList)();
          this.countdownLabel = null;
          this.simulatedRemaining = 0;
          this.simulated = false;
          this.closeCallback = null;
          this.finishing = false;
          this.panelY = 90;
          this.parent = parent;
        }

        showOffer(options) {
          if (this.isOpen) return;
          this.isOpen = true;
          this.finishing = false;
          this.simulated = false;
          this.closeCallback = options.onClose;
          this.buttons.clear();
          this.root = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.parent, 'rewardedAd', 0, 0);
          const shade = this.root.addComponent(Graphics);
          shade.rect((_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).left(), (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).bottom(), (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).vw(), (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).vh());
          shade.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).color('#05070D', 205);
          shade.fill();
          this.panel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).panel(this.root, 0, this.panelY, 640, 420, '#182235', '#6A86B8', 252);
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, 164, '可选奖励 · 不强制观看', 16, '#8EA4C8');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, 112, options.title, 30, '#FFD24A');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, 48, options.reward, 22, '#FFFFFF');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, -22, options.detail, 17, '#B8C6DC');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).button(this.panel, this.buttons, 0, -105, 300, 56, '📺 观看广告领取', 21, () => this.startPlayback(), '#357A55', '#FFFFFF', '#65C98D');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).button(this.panel, this.buttons, 0, -170, 260, 42, options.skipText, 17, () => this.finish(false), '#303B50', '#D6DEEB', '#53627C');
        }

        startPlayback() {
          if (!this.isOpen || this.finishing) return;
          this.buttons.clear();
          if (this.panel && this.panel.isValid) this.panel.destroy();
          this.panel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).panel(this.root, 0, this.panelY, 640, 330, '#101722', '#4E668C', 252);
          const adapter = window.__gdShowRewardedAd;

          if (typeof adapter === 'function') {
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(this.panel, 0, 82, '激励广告播放中', 28, '#FFFFFF');
            (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).label(this.panel, 0, 28, '完整观看后自动发放本次奖励', 18, '#B8C6DC');

            try {
              adapter(rewarded => this.finish(rewarded === true));
            } catch (_error) {
              this.finish(false);
            }

            return;
          }

          this.simulated = true;
          this.simulatedRemaining = 3;
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, 98, '模拟激励广告', 30, '#7AE8FF');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, 48, '本地未接入广告 SDK · 倒计时结束模拟完整观看', 17, '#B8C6DC');
          this.countdownLabel = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).label(this.panel, 0, -8, '3.0', 44, '#FFD24A');
          (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).button(this.panel, this.buttons, 0, -105, 260, 46, '中途退出（无奖励）', 18, () => this.finish(false), '#4A3542', '#F2D7E0', '#87576B');
        }

        update(dt) {
          if (!this.isOpen || !this.simulated || this.finishing) return;
          this.simulatedRemaining = Math.max(0, this.simulatedRemaining - dt);

          if (this.countdownLabel && this.countdownLabel.isValid) {
            this.countdownLabel.string = this.simulatedRemaining.toFixed(1);
          }

          if (this.simulatedRemaining <= 0) this.finish(true);
        }

        touchStart(x, y) {
          if (!this.isOpen) return false;
          this.buttons.hitTest(x, y - this.panelY, true);
          return true;
        }

        finish(rewarded) {
          if (!this.isOpen || this.finishing) return;
          this.finishing = true;
          const callback = this.closeCallback;
          this.closeCallback = null;
          this.simulated = false;
          this.buttons.clear();
          this.countdownLabel = null;
          if (this.root && this.root.isValid) this.root.destroy();
          this.root = null;
          this.panel = null;
          this.isOpen = false;
          if (callback) callback(rewarded);
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=9359d76a23dd905ea0755c661ebef16ba10bbb30.js.map