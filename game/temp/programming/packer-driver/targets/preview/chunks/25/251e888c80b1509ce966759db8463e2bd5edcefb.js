System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Color, Graphics, Label, Layers, Node, UITransform, view, UiKit, ButtonList, _crd;

  function drawPanel(g, w, h, bgHex, borderHex, alpha) {
    if (alpha === void 0) {
      alpha = 255;
    }

    g.roundRect(-w / 2, -h / 2, w, h, Math.min(10, h / 2));
    g.fillColor = UiKit.color(bgHex, alpha);
    g.fill();
    g.lineWidth = 2;
    g.strokeColor = UiKit.color(borderHex, alpha);
    g.stroke();
  }
  /** 每屏一个按钮列表，屏幕触摸事件转发给 handleTouchStart / handleTouchEnd */


  _export({
    UiKit: void 0,
    drawPanel: drawPanel,
    ButtonList: void 0
  });

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Color = _cc.Color;
      Graphics = _cc.Graphics;
      Label = _cc.Label;
      Layers = _cc.Layers;
      Node = _cc.Node;
      UITransform = _cc.UITransform;
      view = _cc.view;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9aeedyzIOpLabGWu0mPBYzs", "UiKit", undefined);

      __checkObsolete__(['Color', 'Graphics', 'Label', 'Layers', 'Node', 'UITransform', 'view']);

      /**
       * 极简 UI 工具：全部代码化创建（无任何美术资源）。
       * 按钮用矩形命中测试，避免依赖引擎事件传播细节。
       */
      _export("UiKit", UiKit = class UiKit {
        static node(parent, name, x, y) {
          var n = new Node(name);
          n.layer = Layers.Enum.UI_2D;
          n.addComponent(UITransform);
          n.setPosition(x, y, 0);
          parent.addChild(n);
          return n;
        }

        static label(parent, x, y, str, size, color, align) {
          if (align === void 0) {
            align = 0;
          }

          var n = this.node(parent, 'lb', x, y);
          return this.labelOn(n, str, size, color, align);
        }

        static labelOn(n, str, size, color, align) {
          if (align === void 0) {
            align = 0;
          }

          var lb = n.addComponent(Label);
          lb.useSystemFont = true;
          lb.fontSize = size;
          lb.lineHeight = size + 6;
          lb.string = str;
          lb.color = typeof color === 'string' ? UiKit.color(color) : color;
          lb.horizontalAlign = align;
          return lb;
        }

        static graphics(parent, x, y) {
          var n = this.node(parent, 'gfx', x, y);
          return n.addComponent(Graphics);
        }

        static color(hex, alpha) {
          if (alpha === void 0) {
            alpha = 255;
          }

          var c = new Color();
          var h = hex.replace('#', '');
          var r = parseInt(h.substring(0, 2), 16);
          var g = parseInt(h.substring(2, 4), 16);
          var b = parseInt(h.substring(4, 6), 16);
          Color.fromHEX(c, h.length === 8 ? h : h + 'FF');
          c.a = alpha;

          if (isNaN(r) || isNaN(g) || isNaN(b)) {
            return Color.WHITE.clone();
          }

          c.r = r;
          c.g = g;
          c.b = b;
          return c;
        }

        static vw() {
          return view.getVisibleSize().width;
        }

        static vh() {
          return view.getVisibleSize().height;
        }

        static left() {
          return -this.vw() / 2;
        }

        static right() {
          return this.vw() / 2;
        }

        static top() {
          return this.vh() / 2;
        }

        static bottom() {
          return -this.vh() / 2;
        }
        /** 画一个圆角按钮（中心对齐），并注册命中区域 */


        static button(parent, list, x, y, w, h, text, fontSize, cb, bgHex, fgHex, borderHex) {
          if (bgHex === void 0) {
            bgHex = '#3A3F52';
          }

          if (fgHex === void 0) {
            fgHex = '#FFFFFF';
          }

          if (borderHex === void 0) {
            borderHex = '#5A6478';
          }

          var n = this.node(parent, 'btn', x, y);
          var g = n.addComponent(Graphics);
          drawPanel(g, w, h, bgHex, borderHex); // 文字放子节点：同节点上 Graphics + Label 会被批处理排序盖住

          var ln = this.node(n, 'btnLabel', 0, 0);
          this.labelOn(ln, text, fontSize, fgHex);
          list.push({
            node: n,
            x,
            y,
            w,
            h,
            cb
          });
          return n;
        }
        /** 取按钮上的文字 Label（用于动态改文案） */


        static labelOf(btn) {
          for (var ch of btn.children) {
            if (ch.name === 'btnLabel') return ch.getComponent(Label);
          }

          return null;
        }
        /** 画一个面板（中心对齐） */


        static panel(parent, x, y, w, h, bgHex, borderHex, alpha) {
          if (bgHex === void 0) {
            bgHex = '#232838';
          }

          if (borderHex === void 0) {
            borderHex = '#3E4A66';
          }

          if (alpha === void 0) {
            alpha = 255;
          }

          var n = this.node(parent, 'panel', x, y);
          var g = n.addComponent(Graphics);
          drawPanel(g, w, h, bgHex, borderHex, alpha);
          return n;
        }

      });

      _export("ButtonList", ButtonList = class ButtonList {
        constructor() {
          this.btns = [];
        }

        push(b) {
          this.btns.push(b);
        }

        clear() {
          this.btns.length = 0;
        }
        /** 返回 true 表示命中按钮（事件被消费） */


        hitTest(x, y, onDown) {
          for (var i = this.btns.length - 1; i >= 0; i--) {
            var b = this.btns[i];
            if (!b.node || !b.node.isValid) continue;

            if (Math.abs(x - b.x) <= b.w / 2 && Math.abs(y - b.y) <= b.h / 2) {
              if (onDown) {
                b.cb();
              }

              return true;
            }
          }

          return false;
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=251e888c80b1509ce966759db8463e2bd5edcefb.js.map