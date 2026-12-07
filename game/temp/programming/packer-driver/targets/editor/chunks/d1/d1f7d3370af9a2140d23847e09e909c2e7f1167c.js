System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, Rng, _crd;

  _export("Rng", void 0);

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "a2101qbnSRB1KVnVx/BvAsV", "Rng", undefined);

      /** mulberry32 带种子随机数，便于复现问题与自动化测试 */
      _export("Rng", Rng = class Rng {
        constructor(seed) {
          this.s = void 0;
          this.s = seed >>> 0;
        }

        next() {
          this.s = this.s + 0x6D2B79F5 | 0;
          let t = this.s;
          t = Math.imul(t ^ t >>> 15, t | 1);
          t ^= t + Math.imul(t ^ t >>> 7, t | 61);
          return ((t ^ t >>> 14) >>> 0) / 4294967296;
        }

        range(a, b) {
          return a + this.next() * (b - a);
        }
        /** 整数 [a, b] 闭区间 */


        int(a, b) {
          return Math.floor(this.range(a, b + 0.999999));
        }

        pick(arr) {
          return arr[Math.floor(this.next() * arr.length) % arr.length];
        }

        chance(p) {
          return this.next() < p;
        }
        /** 简易高斯感误差：两次均匀采样取均值再归一 */


        gauss(center, spread) {
          return center + (this.next() + this.next() - 1) * spread;
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=d1f7d3370af9a2140d23847e09e909c2e7f1167c.js.map