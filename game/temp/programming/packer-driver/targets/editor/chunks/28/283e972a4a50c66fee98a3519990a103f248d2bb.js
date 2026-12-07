System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, EventBus, _crd;

  _export("EventBus", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "6f424z6195JA6NyTdR1wtnB", "Events", undefined);

      /** 极简事件总线：AI 读指令通过它订阅玩家出钩 */
      _export("EventBus", EventBus = class EventBus {
        constructor() {
          this.map = new Map();
        }

        on(ev, fn) {
          let list = this.map.get(ev);

          if (!list) {
            list = [];
            this.map.set(ev, list);
          }

          if (list.indexOf(fn) < 0) list.push(fn);
        }

        off(ev, fn) {
          const list = this.map.get(ev);
          if (!list) return;
          const i = list.indexOf(fn);
          if (i >= 0) list.splice(i, 1);
        }

        emit(ev, data) {
          const list = this.map.get(ev);
          if (!list) return;

          for (let i = 0; i < list.length; i++) {
            try {
              list[i](data);
            } catch (e) {
              console.error('[EventBus]', ev, e);
            }
          }
        }

        clear() {
          this.map.clear();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=283e972a4a50c66fee98a3519990a103f248d2bb.js.map