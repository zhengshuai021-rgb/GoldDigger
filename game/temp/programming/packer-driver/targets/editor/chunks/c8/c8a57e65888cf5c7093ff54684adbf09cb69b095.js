System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Layers, Node, UITransform, ButtonList, ScreenBase, _crd;

  function _reportPossibleCrUseOfSfx(extras) {
    _reporterNs.report("Sfx", "../core/Sfx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRunState(extras) {
    _reporterNs.report("RunState", "../game/Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfButtonList(extras) {
    _reporterNs.report("ButtonList", "./UiKit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAdService(extras) {
    _reporterNs.report("AdService", "./AdService", _context.meta, extras);
  }

  _export("ScreenBase", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Layers = _cc.Layers;
      Node = _cc.Node;
      UITransform = _cc.UITransform;
    }, function (_unresolved_2) {
      ButtonList = _unresolved_2.ButtonList;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "efd946YqdxNbIamG9Rgu8T8", "Screens", undefined);

      __checkObsolete__(['Layers', 'Node', 'UITransform']);

      /** 屏幕上下文：由 Main 提供 */

      /** 屏幕基类：根节点 + 按钮命中 + 轻量定时器 */
      _export("ScreenBase", ScreenBase = class ScreenBase {
        constructor(ctx) {
          this.root = void 0;
          this.btns = new (_crd && ButtonList === void 0 ? (_reportPossibleCrUseOfButtonList({
            error: Error()
          }), ButtonList) : ButtonList)();
          this.ctx = void 0;
          this.timers = [];
          this.ctx = ctx;
          this.root = new Node('screen');
          this.root.layer = Layers.Enum.UI_2D;
          this.root.addComponent(UITransform);
          this.ctx.sceneRoot.addChild(this.root);
        }

        enter() {
          /* 子类实现 */
        }

        exit() {
          this.timers.length = 0;
          this.btns.clear();
          if (this.root && this.root.isValid) this.root.destroy();
        }

        delay(t, fn) {
          this.timers.push({
            t,
            fn
          });
        }

        update(dt) {
          for (let i = this.timers.length - 1; i >= 0; i--) {
            this.timers[i].t -= dt;

            if (this.timers[i].t <= 0) {
              const fn = this.timers[i].fn;
              this.timers.splice(i, 1);
              fn();
            }
          }
        }
        /** 命中按钮则消费事件；返回 true 表示事件已被按钮消费 */


        touchStart(x, y) {
          return this.btns.hitTest(x, y, true);
        }

        touchEnd(_x, _y) {
          /* 默认忽略 */
        }

        key(_code) {
          /* 默认忽略 */
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=c8a57e65888cf5c7093ff54684adbf09cb69b095.js.map