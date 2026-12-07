System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, Color, Graphics, UIOpacity, UiKit, SPECIAL_PROPS, _crd;

  /** 物品外观：全部 Graphics 程序化绘制 */

  /** 太空陨石外观：不规则金色/岩石多边形 + 金属反光点 */

  /** 深海渔网外观：网眼纹理包裹 */

  /** 沙漠：半埋法老石棺，木乃伊上半身露出 */

  /** 岩浆硬质熔岩柱（高 140px，内含钻石亮光） */

  /** 创建物品节点 */

  /** 幽灵隐身透明度 */

  /** 状态变化时重绘 */
  function drawGold(g, r) {
    g.circle(0, 0, r);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFD24A');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C8920E');
    g.stroke(); // 高光

    g.circle(-r * 0.35, r * 0.3, r * 0.25);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFF2B8', 180);
    g.fill(); // 金字招牌纹理

    g.circle(0, 0, r * 0.55);
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E8B830', 150);
    g.lineWidth = 2;
    g.stroke();
  }

  function drawRock(g, r, goldTint) {
    // 不规则七边形
    var pts = [];
    var n = 7;

    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2 + 0.35;
      var rr = r * (0.82 + i * 37 % 10 / 40);
      pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }

    g.moveTo(pts[0][0], pts[0][1]);

    for (var _i = 1; _i < n; _i++) g.lineTo(pts[_i][0], pts[_i][1]);

    g.close();

    if (goldTint) {
      g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#FFD24A');
      g.fill();
      g.lineWidth = 3;
      g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#C8920E');
    } else {
      g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#8A8A94');
      g.fill();
      g.lineWidth = 3;
      g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#5C5C66');
    }

    g.stroke(); // 裂纹

    g.moveTo(-r * 0.3, -r * 0.2);
    g.lineTo(r * 0.1, r * 0.15);
    g.lineWidth = 2;
    g.strokeColor = goldTint ? (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C8920E', 200) : (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#6E6E78', 200);
    g.stroke();
  }

  function drawDiamond(g, r) {
    var s = r * 1.5;
    g.moveTo(0, s);
    g.lineTo(s * 0.8, 0);
    g.lineTo(0, -s);
    g.lineTo(-s * 0.8, 0);
    g.close();
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#5AE0FF');
    g.fill();
    g.lineWidth = 2.5;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#2AA8CC');
    g.stroke();
    g.moveTo(-s * 0.35, 0);
    g.lineTo(s * 0.35, 0);
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#BFF4FF', 220);
    g.stroke();
  }

  function drawBag(g, r) {
    g.circle(0, 0, r);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FF9C42');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C26A18');
    g.stroke(); // 袋口

    g.circle(0, r * 0.72, r * 0.3);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C26A18');
    g.fill();
  }

  function drawMole(g, r, goldMole) {
    // 身体
    g.circle(0, 0, r);
    g.fillColor = goldMole ? (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C8920E') : (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#8A5A33');
    g.fill();
    g.lineWidth = 2.5;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#5E3A1D');
    g.stroke(); // 耳朵

    g.circle(-r * 0.5, r * 0.75, r * 0.3);
    g.circle(r * 0.5, r * 0.75, r * 0.3);
    g.fillColor = goldMole ? (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E8B830') : (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#A8744A');
    g.fill(); // 眼睛

    g.circle(-r * 0.35, r * 0.15, r * 0.14);
    g.circle(r * 0.35, r * 0.15, r * 0.14);
    g.fillColor = Color.BLACK.clone();
    g.fill(); // 鼻子

    g.circle(0, -r * 0.3, r * 0.16);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E85D6B');
    g.fill();

    if (goldMole) {
      // 叼着的钻石
      var s = r * 0.7;
      g.moveTo(r * 0.9, r * 0.4 + s);
      g.lineTo(r * 0.9 + s * 0.7, r * 0.4);
      g.lineTo(r * 0.9, r * 0.4 - s);
      g.lineTo(r * 0.9 - s * 0.7, r * 0.4);
      g.close();
      g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#5AE0FF');
      g.fill();
      g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#2AA8CC');
      g.lineWidth = 2;
      g.stroke();
    }
  }

  function drawTnt(g, r) {
    var w = r * 1.5,
        h = r * 1.7;
    g.rect(-w / 2, -h / 2, w, h);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#D23B2E');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#8E1F14');
    g.stroke(); // 白色炸药带

    g.rect(-w / 2, -h * 0.12, w, h * 0.26);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#F2EFE8');
    g.fill(); // 导火索

    g.moveTo(0, h / 2);
    g.lineTo(w * 0.25, h / 2 + r * 0.5);
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C8A860');
    g.stroke();
  }

  function drawChest(g, r) {
    var w = r * 2,
        h = r * 1.4;
    g.roundRect(-w / 2, -h / 2, w, h, 6);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#7A4A21');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#4E2E12');
    g.stroke(); // 金箍

    g.rect(-w / 2, -h * 0.1, w, h * 0.2);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFD24A');
    g.fill(); // 锁

    g.circle(0, 0, r * 0.22);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFD24A');
    g.fill();
  }

  function drawIceOverlay(g, r) {
    g.circle(0, 0, r + 6);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#BEE9FF', 130);
    g.fill();
    g.lineWidth = 2;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#8FD4FF', 220);
    g.stroke(); // 冰裂纹

    g.moveTo(-r * 0.5, 0);
    g.lineTo(r * 0.4, r * 0.3);
    g.moveTo(0, -r * 0.5);
    g.lineTo(-r * 0.2, r * 0.4);
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFFFFF', 160);
    g.stroke();
  }

  function drawOrb(g, r, tierHex) {
    g.circle(0, 0, r);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color(tierHex, 70);
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color(tierHex);
    g.stroke();
    g.circle(0, 0, r * 0.6);
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color(tierHex, 120);
    g.stroke();
  }

  function drawMeteor(g, r, golden) {
    var n = 8;
    var pts = [];

    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2 + 0.2;
      var rr = r * (0.78 + i * 53 % 10 / 30);
      pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }

    g.moveTo(pts[0][0], pts[0][1]);

    for (var _i2 = 1; _i2 < n; _i2++) g.lineTo(pts[_i2][0], pts[_i2][1]);

    g.close();
    g.fillColor = golden ? (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E8B830') : (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#7A7A88');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = golden ? (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#A87810') : (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#4E4E58');
    g.stroke(); // 金属反光点

    g.circle(-r * 0.3, r * 0.25, r * 0.16);
    g.fillColor = golden ? (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFF2B8', 200) : (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#C8CCD8', 160);
    g.fill();
    g.circle(r * 0.25, -r * 0.3, r * 0.1);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#FFFFFF', 120);
    g.fill();
  }

  function drawNetOverlay(g, r) {
    g.circle(0, 0, r + 6);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#8AC8B0', 100);
    g.fill();
    g.lineWidth = 2;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#5E9A80', 220);
    g.stroke(); // 网眼斜线

    for (var k = -2; k <= 2; k++) {
      g.moveTo(-r + k * r * 0.4, r);
      g.lineTo(r + k * r * 0.4, -r);
      g.moveTo(r + k * r * 0.4, r);
      g.lineTo(-r + k * r * 0.4, -r);
    }

    g.lineWidth = 1.5;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E8F8F0', 140);
    g.stroke();
  }

  function drawMummySarcophagus(g, r) {
    g.roundRect(-r * 0.75, -r * 1.25, r * 1.5, r * 2.1, 8);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#8A6838');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#D8B060');
    g.stroke();
    g.circle(0, r * 0.45, r * 0.48);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#D8B060');
    g.fill();
    g.moveTo(-r * 0.42, -r * 0.25);
    g.lineTo(r * 0.42, r * 0.18);
    g.moveTo(r * 0.42, -r * 0.25);
    g.lineTo(-r * 0.42, r * 0.18);
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#F2EFE8');
    g.lineWidth = 5;
    g.stroke();
  }

  function drawLavaPillar(g, r) {
    g.rect(-r * 0.6, -75, r * 1.2, 140);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#3A2420');
    g.fill();
    g.lineWidth = 2.5;
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E86A3A', 200);
    g.stroke();
    g.moveTo(-r * 0.35, -r);
    g.lineTo(r * 0.2, -r * 0.1);
    g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#E86A3A', 150);
    g.lineWidth = 1.5;
    g.stroke();
    var glow = 0.5 + 0.5 * Math.sin(Date.now() * 0.004);
    g.rect(-r * 0.3, -r * 0.5, r * 0.6, r * 0.9);
    g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color('#5AE0FF', 130 + Math.floor(glow * 100));
    g.fill();
  }

  function drawItem(g, it, tierHex) {
    g.clear(); // 特殊关卡道具：外圈（正绿负红）+ emoji 由节点上的 Label 呈现

    if (it.propId) {
      var def = (_crd && SPECIAL_PROPS === void 0 ? (_reportPossibleCrUseOfSPECIAL_PROPS({
        error: Error()
      }), SPECIAL_PROPS) : SPECIAL_PROPS)[it.propId];
      var hex = def ? def.positive ? '#5AE88A' : '#E86A5A' : '#BFC8D8';
      if (it.propId === 'mummy') drawMummySarcophagus(g, it.r);
      g.circle(0, 0, it.r + 6);
      g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color(hex, 60);
      g.fill();
      g.lineWidth = 3;
      g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color(hex);
      g.stroke();
      g.circle(0, 0, it.r + 12 + Math.sin(Date.now() * 0.005) * 3);
      g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color(hex, 110);
      g.lineWidth = 1.5;
      g.stroke();
      return;
    }

    if (it.kind === 'lavaPillar') {
      drawLavaPillar(g, it.r);
      return;
    }

    switch (it.kind) {
      case 'goldS':
        it.meteor ? drawMeteor(g, it.r, true) : drawGold(g, it.r);
        break;

      case 'goldM':
        it.meteor ? drawMeteor(g, it.r, true) : drawGold(g, it.r);
        break;

      case 'goldL':
        it.meteor ? drawMeteor(g, it.r, true) : drawGold(g, it.r);
        break;

      case 'rockS':
        it.meteor ? drawMeteor(g, it.r, false) : drawRock(g, it.r, it.goldTint);
        break;

      case 'rockL':
        it.meteor ? drawMeteor(g, it.r, false) : drawRock(g, it.r, it.goldTint);
        break;

      case 'diamond':
        drawDiamond(g, it.r);
        break;

      case 'bag':
        drawBag(g, it.r);
        break;

      case 'mole':
        drawMole(g, it.r, it.goldMole);
        break;

      case 'tnt':
        drawTnt(g, it.r);
        break;

      case 'chest':
        drawChest(g, it.r);
        break;

      case 'orb':
        drawOrb(g, it.r, tierHex || '#5AE0FF');
        break;
    }

    if (it.frozen && it.netBundleId === undefined) {
      if (it.wrapKind === 'net') drawNetOverlay(g, it.r);else drawIceOverlay(g, it.r);
    } // 掉落标记（对抗模式拾荒者可见性）：右下角小圆点


    if (it.dropped) {
      var mx = it.r * 0.75,
          my = it.r * 0.75;
      g.circle(mx, -my, 4.5);
      g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#FF9C42', 230);
      g.fill();
      g.lineWidth = 1.5;
      g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
        error: Error()
      }), UiKit) : UiKit).color('#8E4A10');
      g.stroke();
    }
  }

  function makeItemNode(parent, it, tierHex) {
    var n = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).node(parent, 'item_' + it.kind + '_' + it.id, it.x, it.y);
    var g = n.addComponent(Graphics);
    n.addComponent(UIOpacity);
    it.node = n;
    it.g = g;
    it.drawKey = drawKeyOf(it);
    drawItem(g, it, tierHex);
    applyGhostAlpha(it); // 特殊道具：emoji 标签

    if (it.propId) {
      var def = (_crd && SPECIAL_PROPS === void 0 ? (_reportPossibleCrUseOfSPECIAL_PROPS({
        error: Error()
      }), SPECIAL_PROPS) : SPECIAL_PROPS)[it.propId];

      if (def) {
        var lb = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
          error: Error()
        }), UiKit) : UiKit).label(n, 0, 2, def.emoji, 22, '#FFFFFF');
        it.__emojiLabel = lb;
      }
    }

    return n;
  }

  function applyGhostAlpha(it) {
    var op = it.node.getComponent(UIOpacity);
    if (op) op.opacity = it.visible ? 255 : 60;
  }

  function drawKeyOf(it) {
    return it.kind + "|" + (it.frozen ? 1 : 0) + "|" + (it.goldTint ? 1 : 0) + "|" + (it.visible ? 1 : 0) + "|" + (it.goldMole ? 1 : 0) + "|" + (it.dropped ? 1 : 0) + "|" + (it.wrapKind || '') + "|" + (it.meteor ? 1 : 0) + "|" + (it.propId || '');
  }

  function redrawItem(it, tierHex) {
    if (!it.g) return;
    drawItem(it.g, it, tierHex);
    it.drawKey = drawKeyOf(it);
    applyGhostAlpha(it);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "../ui/UiKit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItemEntity(extras) {
    _reporterNs.report("ItemEntity", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSPECIAL_PROPS(extras) {
    _reporterNs.report("SPECIAL_PROPS", "../data/Config", _context.meta, extras);
  }

  _export({
    drawItem: drawItem,
    makeItemNode: makeItemNode,
    applyGhostAlpha: applyGhostAlpha,
    drawKeyOf: drawKeyOf,
    redrawItem: redrawItem
  });

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      Color = _cc.Color;
      Graphics = _cc.Graphics;
      UIOpacity = _cc.UIOpacity;
    }, function (_unresolved_2) {
      UiKit = _unresolved_2.UiKit;
    }, function (_unresolved_3) {
      SPECIAL_PROPS = _unresolved_3.SPECIAL_PROPS;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9ee21mZrV1Bm6BFWW6eIpuT", "ItemView", undefined);

      __checkObsolete__(['Color', 'Graphics', 'Node', 'UIOpacity']);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=0e6d866dc8bb55df6dd4391338e36d2f552dcaef.js.map