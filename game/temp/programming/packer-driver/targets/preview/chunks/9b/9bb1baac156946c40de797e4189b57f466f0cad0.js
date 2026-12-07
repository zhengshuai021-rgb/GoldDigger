System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Color, Graphics, UiKit, Effects, _crd;

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "../ui/UiKit", _context.meta, extras);
  }

  _export("Effects", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Color = _cc.Color;
      Graphics = _cc.Graphics;
    }, function (_unresolved_2) {
      UiKit = _unresolved_2.UiKit;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "aefad4WGLZA3Ksf9EFigIXC", "Effects", undefined);

      __checkObsolete__(['Color', 'Graphics', 'Label', 'Node']);

      /** 粒子 / 冲击环 / 飘字 / 屏幕震动：程序化特效，无图集 */
      _export("Effects", Effects = class Effects {
        constructor(parent) {
          this.root = void 0;
          this.g = void 0;
          this.parts = [];
          this.rings = [];
          this.paths = [];
          this.texts = [];
          this.textRoot = void 0;

          /** 震动 */
          this.shakeT = 0;
          this.shakeDur = 0;
          this.shakeAmp = 0;

          /** 挂载震动节点的目标（通常是屏幕根节点） */
          this.shakeTarget = null;
          this.root = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(parent, 'fx', 0, 0);
          this.g = this.root.addComponent(Graphics);
          this.textRoot = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.root, 'texts', 0, 0);
        }

        burst(x, y, hex, n, speed, r, grav) {
          if (n === void 0) {
            n = 10;
          }

          if (speed === void 0) {
            speed = 150;
          }

          if (r === void 0) {
            r = 4;
          }

          if (grav === void 0) {
            grav = 300;
          }

          for (var i = 0; i < n; i++) {
            var a = Math.random() * Math.PI * 2;
            var sp = speed * (0.4 + Math.random() * 0.8);
            this.parts.push({
              x,
              y,
              vx: Math.cos(a) * sp,
              vy: Math.sin(a) * sp,
              life: 0.45,
              maxLife: 0.45,
              r: r * (0.6 + Math.random() * 0.8),
              color: (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color(hex),
              grav
            });
          }
        }

        sparks(x, y, hex, n, speed) {
          if (n === void 0) {
            n = 12;
          }

          if (speed === void 0) {
            speed = 240;
          }

          for (var i = 0; i < n; i++) {
            var a = Math.random() * Math.PI * 2;
            var sp = speed * (0.55 + Math.random() * 0.65);
            var life = 0.22 + Math.random() * 0.14;
            this.parts.push({
              x,
              y,
              vx: Math.cos(a) * sp,
              vy: Math.sin(a) * sp,
              life,
              maxLife: life,
              r: 1.2 + Math.random() * 1.4,
              color: (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color(i % 3 === 0 ? '#FFF3C4' : hex),
              grav: 520,
              streak: true
            });
          }
        }

        ring(x, y, hex, maxR) {
          if (maxR === void 0) {
            maxR = 70;
          }

          this.rings.push({
            x,
            y,
            r: 6,
            maxR,
            life: 0.35,
            maxLife: 0.35,
            color: (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color(hex)
          });
        }

        flashPath(points, hex) {
          if (points.length >= 2) this.paths.push({
            points,
            color: (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color(hex),
            life: 0.28
          });
        }

        float(x, y, str, hex, size) {
          if (size === void 0) {
            size = 22;
          }

          var n = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).node(this.textRoot, 'ft', x, y);
          var lb = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).labelOn(n, str, size, hex);
          this.texts.push({
            label: lb,
            life: 1.0,
            maxLife: 1.0
          });
        }

        shake(amp, dur) {
          if (amp === void 0) {
            amp = 6;
          }

          if (dur === void 0) {
            dur = 0.25;
          }

          this.shakeAmp = Math.max(this.shakeAmp, amp);
          this.shakeDur = Math.max(this.shakeDur, dur);
          this.shakeT = Math.max(this.shakeT, dur);
        }

        update(dt) {
          // 震动
          if (this.shakeTarget) {
            if (this.shakeT > 0) {
              this.shakeT -= dt;
              var k = Math.max(0, this.shakeT / this.shakeDur);
              var a = this.shakeAmp * k;
              this.shakeTarget.setPosition((Math.random() * 2 - 1) * a, (Math.random() * 2 - 1) * a, 0);

              if (this.shakeT <= 0) {
                this.shakeTarget.setPosition(0, 0, 0);
                this.shakeAmp = 0;
                this.shakeDur = 0;
              }
            }
          } // 粒子


          for (var i = this.parts.length - 1; i >= 0; i--) {
            var p = this.parts[i];
            p.life -= dt;

            if (p.life <= 0) {
              this.parts.splice(i, 1);
              continue;
            }

            p.vy -= p.grav * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
          }

          for (var _i = this.rings.length - 1; _i >= 0; _i--) {
            var r = this.rings[_i];
            r.life -= dt;

            if (r.life <= 0) {
              this.rings.splice(_i, 1);
              continue;
            }

            r.r = 6 + (r.maxR - 6) * (1 - r.life / r.maxLife);
          }

          for (var _i2 = this.paths.length - 1; _i2 >= 0; _i2--) {
            this.paths[_i2].life -= dt;
            if (this.paths[_i2].life <= 0) this.paths.splice(_i2, 1);
          }

          for (var _i3 = this.texts.length - 1; _i3 >= 0; _i3--) {
            var t = this.texts[_i3];
            t.life -= dt;
            var node = t.label.node;
            node.setPosition(node.position.x, node.position.y + 40 * dt, 0);
            var alpha = Math.max(0, Math.min(255, 255 * (t.life / t.maxLife * 1.6)));
            t.label.color = new Color(t.label.color.r, t.label.color.g, t.label.color.b, alpha);

            if (t.life <= 0) {
              node.destroy();
              this.texts.splice(_i3, 1);
            }
          } // 重绘


          this.g.clear();

          for (var _i4 = 0; _i4 < this.parts.length; _i4++) {
            var _p = this.parts[_i4];

            var _alpha = Math.floor(255 * Math.min(1, _p.life / _p.maxLife * 1.5));

            if (_p.streak) {
              var tail = 0.035 * (_p.life / _p.maxLife);
              this.g.moveTo(_p.x, _p.y);
              this.g.lineTo(_p.x - _p.vx * tail, _p.y - _p.vy * tail);
              this.g.lineWidth = _p.r;
              this.g.strokeColor = new Color(_p.color.r, _p.color.g, _p.color.b, _alpha);
              this.g.stroke();
              continue;
            }

            this.g.circle(_p.x, _p.y, _p.r);
            this.g.fillColor = new Color(_p.color.r, _p.color.g, _p.color.b, _alpha);
            this.g.fill();
          }

          for (var _i5 = 0; _i5 < this.rings.length; _i5++) {
            var _r = this.rings[_i5];

            var _alpha2 = Math.floor(255 * Math.max(0, _r.life / _r.maxLife));

            this.g.circle(_r.x, _r.y, _r.r);
            this.g.lineWidth = 4;
            this.g.strokeColor = new Color(_r.color.r, _r.color.g, _r.color.b, _alpha2);
            this.g.stroke();
          }

          for (var path of this.paths) {
            var first = path.points[0];
            this.g.moveTo(first.x, first.y);

            for (var _i6 = 1; _i6 < path.points.length; _i6++) this.g.lineTo(path.points[_i6].x, path.points[_i6].y);

            this.g.lineWidth = 5;
            this.g.strokeColor = new Color(path.color.r, path.color.g, path.color.b, Math.floor(255 * path.life / 0.28));
            this.g.stroke();
          }
        }

        clearAll() {
          this.parts.length = 0;
          this.rings.length = 0;
          this.paths.length = 0;

          for (var i = 0; i < this.texts.length; i++) {
            this.texts[i].label.node.destroy();
          }

          this.texts.length = 0;
          this.g.clear();
          if (this.shakeTarget) this.shakeTarget.setPosition(0, 0, 0);
          this.shakeT = 0;
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=9bb1baac156946c40de797e4189b57f466f0cad0.js.map