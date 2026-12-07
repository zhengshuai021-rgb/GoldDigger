System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, UiKit, _crd;

  function color(hex, alpha) {
    if (alpha === void 0) {
      alpha = 255;
    }

    return (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
      error: Error()
    }), UiKit) : UiKit).color(hex, alpha);
  }

  function rect(g, x, y, w, h, hex, alpha) {
    if (alpha === void 0) {
      alpha = 255;
    }

    g.rect(x, y, w, h);
    g.fillColor = color(hex, alpha);
    g.fill();
  }

  function circle(g, x, y, r, hex, alpha) {
    if (alpha === void 0) {
      alpha = 255;
    }

    g.circle(x, y, r);
    g.fillColor = color(hex, alpha);
    g.fill();
  }

  function ellipse(g, x, y, rx, ry, hex, alpha) {
    if (alpha === void 0) {
      alpha = 255;
    }

    g.ellipse(x, y, rx, ry);
    g.fillColor = color(hex, alpha);
    g.fill();
  }

  function polygon(g, points, hex, alpha) {
    if (alpha === void 0) {
      alpha = 255;
    }

    if (points.length < 3) return;
    g.moveTo(points[0][0], points[0][1]);

    for (var i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);

    g.close();
    g.fillColor = color(hex, alpha);
    g.fill();
  }

  function path(g, points, hex, width, alpha) {
    if (width === void 0) {
      width = 2;
    }

    if (alpha === void 0) {
      alpha = 255;
    }

    if (points.length < 2) return;
    g.moveTo(points[0][0], points[0][1]);

    for (var i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);

    g.lineWidth = width;
    g.strokeColor = color(hex, alpha);
    g.stroke();
  }

  function ring(g, x, y, r, hex, width, alpha) {
    if (width === void 0) {
      width = 2;
    }

    if (alpha === void 0) {
      alpha = 255;
    }

    g.circle(x, y, r);
    g.lineWidth = width;
    g.strokeColor = color(hex, alpha);
    g.stroke();
  }

  function drawSpace(g, left, right, top, bottom) {
    var w = right - left;
    var ground = 200;
    rect(g, left, bottom, w, top - bottom, '#060A17');
    rect(g, left, bottom, w, top * 0.55, '#0B1025', 180);
    rect(g, left, bottom, w, 260, '#11152C', 170);
    ellipse(g, left + w * 0.24, 80, 260, 105, '#25305C', 45);
    ellipse(g, left + w * 0.28, 65, 185, 68, '#59436E', 35);
    ellipse(g, left + w * 0.76, -170, 300, 120, '#173D54', 45);
    ellipse(g, left + w * 0.72, -150, 190, 68, '#326477', 28);

    for (var i = 0; i < 105; i++) {
      var x = left + (i * 149 + 47) % w;
      var y = bottom + 24 + (i * 83 + 29) % (top - bottom - 36);
      var r = 0.65 + i % 4 * 0.38;
      circle(g, x, y, r, i % 7 === 0 ? '#A8D8FF' : '#FFF5D6', 90 + i % 5 * 28);

      if (i % 13 === 0) {
        path(g, [[x - 4, y], [x + 4, y]], '#D8ECFF', 1, 130);
        path(g, [[x, y - 4], [x, y + 4]], '#D8ECFF', 1, 130);
      }
    }

    var px = right - 176,
        py = 72;
    ellipse(g, px, py, 94, 23, '#6678A8', 55);
    circle(g, px, py, 57, '#334663');
    circle(g, px - 15, py + 14, 48, '#526B8B', 190);
    ellipse(g, px - 19, py + 18, 13, 8, '#293B55', 150);
    ellipse(g, px + 17, py - 12, 10, 6, '#293B55', 140);
    ellipse(g, px, py, 94, 23, '#8DA2C8', 0);
    g.ellipse(px, py, 94, 23);
    g.lineWidth = 5;
    g.strokeColor = color('#8295BE', 150);
    g.stroke();
    path(g, [[px - 82, py + 14], [px + 80, py - 13]], '#B3C4DF', 3, 110);
    circle(g, left + 155, -178, 34, '#242E48');
    circle(g, left + 145, -168, 27, '#445575');
    circle(g, left + 133, -158, 5, '#26334D');
    circle(g, left + 153, -185, 7, '#2D3B58');

    for (var _i = 0; _i < 12; _i++) {
      var _x = left + 45 + _i * 227 % (w - 90);

      var _y = bottom + 70 + _i * 137 % 400;

      var _r = 11 + _i % 4 * 7;

      polygon(g, [[_x - _r, _y], [_x - _r * 0.4, _y + _r * 0.8], [_x + _r * 0.6, _y + _r * 0.65], [_x + _r, _y - _r * 0.2], [_x + _r * 0.2, _y - _r]], '#263047', 100);
      path(g, [[_x - _r * 0.5, _y + _r * 0.2], [_x + _r * 0.25, _y + _r * 0.45]], '#56627B', 1.5, 85);
    }

    for (var _i2 = 0; _i2 < 18; _i2++) {
      var _x2 = left + 25 + _i2 * 191 % (w - 50);

      var _y2 = bottom + 36 + _i2 * 109 % 390;

      var _r2 = 20 + _i2 % 5 * 8;

      polygon(g, [[_x2 - _r2, _y2 - _r2 * 0.2], [_x2 - _r2 * 0.5, _y2 + _r2 * 0.7], [_x2 + _r2 * 0.4, _y2 + _r2], [_x2 + _r2, _y2 + _r2 * 0.1], [_x2 + _r2 * 0.6, _y2 - _r2 * 0.8], [_x2 - _r2 * 0.2, _y2 - _r2]], '#171E32', 150);
      circle(g, _x2 - _r2 * 0.25, _y2 + _r2 * 0.25, _r2 * 0.17, '#33415C', 100);
    }

    for (var sx of [left + 16, right - 26]) {
      path(g, [[sx, bottom + 20], [sx, ground]], '#39465D', 5, 190);
      path(g, [[sx + 10, bottom + 20], [sx + 10, ground]], '#202B40', 3, 190);

      for (var _y3 = bottom + 40; _y3 < ground - 20; _y3 += 55) {
        path(g, [[sx, _y3], [sx + 10, _y3 + 28], [sx, _y3 + 55]], '#4C5B70', 2, 150);
      }
    }

    var stW = Math.min(390, w * 0.34);
    rect(g, left + 34, ground + 58, stW, 34, '#3B4B63');
    rect(g, left + 34, ground + 86, stW, 7, '#8295AA');

    for (var _x3 = left + 45; _x3 < left + 34 + stW - 20; _x3 += 52) {
      rect(g, _x3, ground + 65, 38, 20, '#536A80');
      rect(g, _x3 + 6, ground + 70, 26, 7, '#A7D4D9', 140);
      circle(g, _x3 + 4, ground + 66, 2, '#D4E3E6');
    }

    rect(g, left + 70, ground + 40, 12, 22, '#4C5B70');
    rect(g, left + 34 + stW - 82, ground + 40, 12, 22, '#4C5B70');
    rect(g, left, ground, w, 52, '#242D40');
    rect(g, left, ground + 42, w, 10, '#52647E');
    rect(g, left, ground + 46, w, 3, '#9FB4C9', 210);

    for (var _x4 = left; _x4 < right; _x4 += 80) {
      rect(g, _x4 + 3, ground + 4, 74, 34, '#303B50');
      path(g, [[_x4 + 4, ground + 4], [_x4 + 76, ground + 4]], '#141B2A', 2);
      circle(g, _x4 + 12, ground + 13, 2.2, '#8295AA');
      circle(g, _x4 + 68, ground + 13, 2.2, '#8295AA');
      rect(g, _x4 + 31, ground + 34, 18, 3, '#5CE0E6', 150);
    }
  }

  function drawCoral(g, x, y, scale, hex) {
    var branches = [[[x, y], [x - 4 * scale, y + 42 * scale], [x - 18 * scale, y + 65 * scale]], [[x - 3 * scale, y + 32 * scale], [x + 19 * scale, y + 52 * scale], [x + 25 * scale, y + 75 * scale]], [[x, y + 18 * scale], [x - 27 * scale, y + 30 * scale], [x - 35 * scale, y + 49 * scale]], [[x + 12 * scale, y + 46 * scale], [x + 2 * scale, y + 70 * scale]]];

    for (var branch of branches) path(g, branch, hex, 5 * scale, 220);

    circle(g, x - 18 * scale, y + 65 * scale, 3.5 * scale, '#FFD0B0', 180);
    circle(g, x + 25 * scale, y + 75 * scale, 3.5 * scale, '#FFD0B0', 180);
  }

  function drawDeepsea(g, left, right, top, bottom) {
    var w = right - left;
    var ground = 200;
    rect(g, left, bottom, w, top - bottom, '#073B4C');
    rect(g, left, bottom, w, top - bottom - 110, '#0A5A6C', 145);
    rect(g, left, bottom, w, 310, '#0B6F78', 125);
    rect(g, left, bottom, w, 150, '#0E8082', 105);

    for (var i = 0; i < 6; i++) {
      var x = left + 50 + i * 235;
      polygon(g, [[x, top], [x + 55, top], [x + 175, bottom + 90], [x + 85, bottom + 90]], '#8FE8E0', 15 + i % 2 * 7);
    }

    for (var _sx of [left + 105, right - 145]) {
      polygon(g, [[_sx - 105, ground + 52], [_sx + 85, ground + 52], [_sx + 58, ground + 88], [_sx - 72, ground + 82]], '#173F46', 190);
      path(g, [[_sx - 48, ground + 73], [_sx - 55, ground + 124], [_sx + 25, ground + 88]], '#204D50', 5, 180);
      path(g, [[_sx - 55, ground + 114], [_sx + 45, ground + 105]], '#285C5C', 3, 160);
    }

    for (var _i3 = 0; _i3 < 3; _i3++) {
      var cx = left + 72 + _i3 * 48;
      rect(g, cx, bottom + 68, 24, 125 - _i3 * 18, '#245B58', 190);
      rect(g, cx - 5, bottom + 184 - _i3 * 18, 34, 11, '#36766A', 180);
    }

    var rx = right - 315,
        ry = bottom + 92;
    rect(g, rx - 125, ry, 260, 22, '#183F4B');
    rect(g, rx - 112, ry + 20, 235, 16, '#28545B');

    for (var _i4 = 0; _i4 < 4; _i4++) {
      var _x5 = rx - 92 + _i4 * 63;

      rect(g, _x5, ry + 34, 25, 128 + _i4 % 2 * 26, '#244B53');
      rect(g, _x5 - 5, ry + 155 + _i4 % 2 * 26, 35, 12, '#315F62');
      rect(g, _x5 - 4, ry + 29, 33, 10, '#162F3C');
      path(g, [[_x5 + 7, ry + 42], [_x5 + 7, ry + 147]], '#4B7370', 2, 130);
    }

    polygon(g, [[rx - 135, ry + 182], [rx, ry + 236], [rx + 143, ry + 182]], '#244B53');
    polygon(g, [[rx - 104, ry + 184], [rx, ry + 218], [rx + 108, ry + 184]], '#315D61');
    ring(g, rx, ry + 183, 18, '#5E8980', 3, 150);
    var sx = left + 260,
        sy = bottom + 105;
    polygon(g, [[sx - 150, sy + 42], [sx + 142, sy + 42], [sx + 92, sy - 16], [sx - 104, sy - 24]], '#172D38');
    polygon(g, [[sx - 135, sy + 39], [sx + 120, sy + 39], [sx + 87, sy + 4], [sx - 104, sy]], '#36505A');
    path(g, [[sx - 104, sy + 7], [sx + 82, sy + 14]], '#79908A', 2, 130);

    for (var _i5 = 0; _i5 < 5; _i5++) ring(g, sx - 85 + _i5 * 43, sy + 25, 7, '#8A9E8C', 2, 150);

    path(g, [[sx - 20, sy + 40], [sx - 36, sy + 174], [sx + 35, sy + 107]], '#233E48', 8);
    path(g, [[sx - 32, sy + 145], [sx + 55, sy + 130]], '#2D4C53', 5);
    polygon(g, [[sx - 27, sy + 137], [sx + 42, sy + 126], [sx - 23, sy + 82]], '#426B6D', 90);
    ellipse(g, 0, bottom + 25, w * 0.55, 50, '#315C58');

    for (var _i6 = 0; _i6 < 18; _i6++) {
      var _x6 = left + 30 + _i6 * 173 % (w - 60);

      var y = bottom + 25 + _i6 % 3 * 7;
      ellipse(g, _x6, y, 18 + _i6 % 4 * 7, 8 + _i6 % 3 * 3, _i6 % 2 ? '#416C61' : '#294E50');
    }

    drawCoral(g, left + 90, bottom + 38, 1.1, '#E77878');
    drawCoral(g, left + 460, bottom + 32, 0.8, '#E9A45D');
    drawCoral(g, right - 105, bottom + 36, 1.25, '#D8688C');
    drawCoral(g, right - 480, bottom + 28, 0.65, '#6EC7A5');

    for (var _i7 = 0; _i7 < 8; _i7++) {
      var _x7 = left + 160 + _i7 * 143;

      ellipse(g, _x7, bottom + 42, 7, 4, '#D6C9A0', 160);
      path(g, [[_x7 - 5, bottom + 42], [_x7 + 5, bottom + 42]], '#8E9178', 1, 160);
    }

    rect(g, left, ground, w, 52, '#293E48');
    rect(g, left, ground + 42, w, 10, '#53747A');

    for (var _x8 = left; _x8 < right; _x8 += 96) {
      rect(g, _x8 + 3, ground + 4, 88, 34, '#334F57');
      ring(g, _x8 + 46, ground + 21, 10, '#89A9A4', 3, 190);
      circle(g, _x8 + 46, ground + 21, 6, '#70C5C9', 85);
      circle(g, _x8 + 12, ground + 12, 2, '#9AB5AB');
      circle(g, _x8 + 80, ground + 12, 2, '#9AB5AB');
    }
  }

  function drawPalm(g, x, y, scale) {
    path(g, [[x, y], [x - 5 * scale, y + 36 * scale], [x + 3 * scale, y + 78 * scale]], '#73502F', 8 * scale);

    for (var i = 0; i < 7; i++) {
      var a = -Math.PI * 0.92 + i * Math.PI * 0.3;
      var ex = x + Math.cos(a) * 48 * scale;
      var ey = y + 78 * scale + Math.sin(a) * 27 * scale;
      path(g, [[x + 3 * scale, y + 78 * scale], [(x + ex) / 2, ey + 12 * scale], [ex, ey]], '#356448', 5 * scale);
    }

    circle(g, x - 4 * scale, y + 73 * scale, 4 * scale, '#7C5633');
    circle(g, x + 5 * scale, y + 73 * scale, 4 * scale, '#7C5633');
  }

  function drawCamel(g, x, y, scale) {
    ellipse(g, x, y + 16 * scale, 23 * scale, 12 * scale, '#68462F');
    circle(g, x - 8 * scale, y + 27 * scale, 10 * scale, '#68462F');
    circle(g, x + 9 * scale, y + 27 * scale, 10 * scale, '#68462F');
    path(g, [[x + 20 * scale, y + 18 * scale], [x + 29 * scale, y + 38 * scale], [x + 36 * scale, y + 39 * scale]], '#68462F', 7 * scale);
    circle(g, x + 38 * scale, y + 39 * scale, 5 * scale, '#68462F');
    path(g, [[x - 14 * scale, y + 9 * scale], [x - 16 * scale, y - 12 * scale]], '#68462F', 4 * scale);
    path(g, [[x + 12 * scale, y + 9 * scale], [x + 15 * scale, y - 12 * scale]], '#68462F', 4 * scale);
  }

  function drawDesert(g, left, right, top, bottom) {
    var w = right - left;
    var ground = 200;
    rect(g, left, bottom, w, top - bottom, '#C79550');
    rect(g, left, ground, w, top - ground, '#EFC98B');
    rect(g, left, ground + 70, w, top - ground - 70, '#E8B783', 150);
    circle(g, right - 175, top - 80, 66, '#FFD77C', 35);
    circle(g, right - 175, top - 80, 47, '#FFE08A', 75);
    circle(g, right - 175, top - 80, 32, '#FFE29A');
    ellipse(g, left + 260, top - 80, 90, 12, '#F7DFB9', 90);
    ellipse(g, left + 350, top - 120, 60, 8, '#F7DFB9', 65);
    polygon(g, [[left, ground + 10], [left + 170, ground + 82], [left + 360, ground + 22], [left + 560, ground + 75], [left + 760, ground + 10]], '#D9A966', 180);
    polygon(g, [[left + 410, ground + 10], [left + 680, ground + 90], [left + 900, ground + 18], [right, ground + 64], [right, ground]], '#C89354', 190);
    var px = left + 295,
        py = ground + 4;
    polygon(g, [[px - 145, py], [px, py + 170], [px + 145, py]], '#D9AB60');
    polygon(g, [[px, py + 170], [px + 145, py], [px + 38, py]], '#AE7B42');
    path(g, [[px, py + 170], [px + 38, py]], '#E8C27B', 2, 150);

    for (var i = 1; i < 7; i++) {
      var yy = py + i * 23;
      var half = 145 * (1 - i / 8);
      path(g, [[px - half, yy], [px + half * 0.55, yy]], '#9E743F', 1.3, 90);
    }

    var ox = left + 510;
    rect(g, ox, ground, 20, 98, '#B67D43');
    polygon(g, [[ox - 5, ground + 98], [ox + 10, ground + 125], [ox + 25, ground + 98]], '#D5A45C');
    path(g, [[ox + 5, ground + 25], [ox + 15, ground + 25], [ox + 5, ground + 44], [ox + 15, ground + 44]], '#7D5836', 2, 170);
    drawCamel(g, left + 665, ground + 58, 0.75);
    drawCamel(g, left + 735, ground + 56, 0.58);
    drawPalm(g, right - 120, ground + 52, 0.9);
    drawPalm(g, right - 230, ground + 52, 0.65);

    for (var _i8 = 0; _i8 < 8; _i8++) {
      var y = ground - 42 - _i8 * 66;
      var pts = [[left, y]];

      for (var x = left; x <= right; x += 90) pts.push([x, y + Math.sin(x * 0.019 + _i8 * 1.7) * 10]);

      pts.push([right, y - 60], [left, y - 60]);
      polygon(g, pts, _i8 % 2 ? '#B88443' : '#D1A055', 45);
      path(g, pts.slice(0, -2), '#8E653A', 1.3, 75);
    }

    for (var _i9 = 0; _i9 < 75; _i9++) {
      var _x9 = left + (_i9 * 127 + 31) % w;

      var _y4 = bottom + 20 + (_i9 * 71 + 17) % (ground - bottom - 28);

      ellipse(g, _x9, _y4, 1.5 + _i9 % 3, 1 + _i9 % 2, _i9 % 4 ? '#875F37' : '#E8C681', 80);
    }

    var tx = right - 270,
        ty = bottom + 55;
    rect(g, tx - 120, ty, 250, 18, '#91613A', 160);

    for (var _i10 = 0; _i10 < 3; _i10++) {
      rect(g, tx - 95 + _i10 * 82, ty + 17, 32, 118 - _i10 * 18, '#AE7C49', 150);
      rect(g, tx - 101 + _i10 * 82, ty + 125 - _i10 * 18, 44, 10, '#D2A261', 150);
      path(g, [[tx - 86 + _i10 * 82, ty + 35], [tx - 72 + _i10 * 82, ty + 47], [tx - 87 + _i10 * 82, ty + 60]], '#67452F', 2, 150);
    }

    var vx = left + 210,
        vy = bottom + 78;
    ellipse(g, vx, vy, 24, 10, '#76513A');
    rect(g, vx - 19, vy, 38, 35, '#986341');
    ellipse(g, vx, vy + 35, 19, 7, '#C0804D');
    ellipse(g, vx, vy + 35, 11, 4, '#5D4132');
    path(g, [[vx - 17, vy + 13], [vx + 17, vy + 13]], '#D6A15F', 3, 170);
    path(g, [[left + 340, bottom + 64], [left + 370, bottom + 77], [left + 399, bottom + 65]], '#E1C28B', 5, 170);

    for (var _i11 = 0; _i11 < 4; _i11++) circle(g, left + 345 + _i11 * 17, bottom + 67 + _i11 % 2 * 7, 5, '#E1C28B', 170);

    for (var bx of [left + 115, left + 390, right - 420]) {
      for (var row = 0; row < 3; row++) {
        for (var col = 0; col < 4 - row; col++) {
          rect(g, bx + col * 26 + row % 2 * 12, bottom + 80 + row * 14, 23, 11, '#986A3A', 175);
          path(g, [[bx + col * 26 + row % 2 * 12, bottom + 91 + row * 14], [bx + col * 26 + 22 + row % 2 * 12, bottom + 91 + row * 14]], '#D0A05A', 1, 110);
        }
      }
    }

    var coffinX = left + 270,
        coffinY = bottom + 48;
    polygon(g, [[coffinX - 60, coffinY], [coffinX - 48, coffinY + 29], [coffinX + 58, coffinY + 29], [coffinX + 65, coffinY + 4]], '#72563A', 220);
    polygon(g, [[coffinX - 49, coffinY + 5], [coffinX - 41, coffinY + 22], [coffinX + 48, coffinY + 22], [coffinX + 53, coffinY + 8]], '#B3935D', 220);

    for (var _i12 = 0; _i12 < 5; _i12++) path(g, [[coffinX - 35 + _i12 * 16, coffinY + 7], [coffinX - 30 + _i12 * 16, coffinY + 20]], '#E2C894', 3, 200);

    polygon(g, [[left, bottom], [left + 220, bottom + 105], [left + 420, bottom + 30], [left + 580, bottom]], '#D7AC5D', 190);
    polygon(g, [[right - 520, bottom], [right - 260, bottom + 115], [right, bottom + 45], [right, bottom]], '#E2B968', 190);
    rect(g, left, ground, w, 52, '#80603D');
    rect(g, left, ground + 41, w, 11, '#C7A164');

    for (var _x10 = left; _x10 < right; _x10 += 88) {
      rect(g, _x10 + 3, ground + 4, 80, 33, '#967446');
      path(g, [[_x10 + 4, ground + 5], [_x10 + 81, ground + 5]], '#5E462F', 2);
      circle(g, _x10 + 14, ground + 14, 2.2, '#D6B879');
      circle(g, _x10 + 70, ground + 14, 2.2, '#D6B879');
    }
  }

  function drawLava(g, left, right, top, bottom) {
    var w = right - left;
    var ground = 200;
    rect(g, left, bottom, w, top - bottom, '#21181D');
    rect(g, left, ground, w, top - ground, '#302127');
    rect(g, left, ground + 65, w, top - ground - 65, '#48292A', 150);
    ellipse(g, left + 250, top - 28, 280, 70, '#713C35', 35);
    ellipse(g, right - 230, top - 70, 240, 90, '#151A24', 120);
    var vx = left + 265,
        vy = ground;
    polygon(g, [[vx - 230, vy], [vx - 70, vy + 132], [vx + 65, vy + 132], [vx + 225, vy]], '#241D24');
    polygon(g, [[vx - 70, vy + 132], [vx - 15, vy + 170], [vx + 65, vy + 132]], '#38252A');
    ellipse(g, vx - 2, vy + 133, 68, 13, '#F06A36', 190);
    ellipse(g, vx - 2, vy + 134, 43, 7, '#FFC05C', 230);
    polygon(g, [[vx - 25, vy + 130], [vx + 3, vy + 75], [vx + 17, vy + 127]], '#E55A2D');
    path(g, [[vx + 3, vy + 116], [vx + 10, vy + 56], [vx + 40, vy + 12]], '#FF9A3D', 5, 190);

    for (var i = 0; i < 7; i++) {
      circle(g, vx - 25 + i * 15, vy + 180 + i % 3 * 25, 27 + i % 3 * 9, '#29232B', 190);
    }

    for (var _i13 = 0; _i13 < 8; _i13++) {
      var y = ground - 42 - _i13 * 63;
      var pts = [[left, y]];

      for (var x = left; x <= right; x += 85) pts.push([x, y + Math.sin(x * 0.023 + _i13) * 8]);

      pts.push([right, y - 58], [left, y - 58]);
      polygon(g, pts, _i13 % 2 ? '#3B2728' : '#51312C', 70);
      path(g, pts.slice(0, -2), '#17171D', 2, 170);
    }

    for (var _i14 = 0; _i14 < 10; _i14++) {
      var _x11 = left + 85 + _i14 * 257 % (w - 150);

      var _y5 = bottom + 100 + _i14 * 97 % 320;

      path(g, [[_x11 - 35, _y5 + 30], [_x11 - 8, _y5 + 8], [_x11 + 4, _y5 - 10], [_x11 + 34, _y5 - 34]], '#D84B2C', 5, 75);
      path(g, [[_x11 - 35, _y5 + 30], [_x11 - 8, _y5 + 8], [_x11 + 4, _y5 - 10], [_x11 + 34, _y5 - 34]], '#FF8B3D', 1.5, 175);
    }

    for (var _i15 = 0; _i15 < 16; _i15++) {
      var _x12 = left + 30 + _i15 * 163 % (w - 60);

      var _y6 = bottom + 70 + _i15 * 113 % 390;

      var r = 10 + _i15 % 4 * 6;
      polygon(g, [[_x12 - r, _y6], [_x12 - r * 0.5, _y6 + r], [_x12 + r * 0.6, _y6 + r * 0.7], [_x12 + r, _y6 - r * 0.4], [_x12, _y6 - r]], '#191A20', 220);
      path(g, [[_x12 - r * 0.4, _y6 + r * 0.5], [_x12 + r * 0.3, _y6 + r * 0.3]], '#6B3B31', 2, 150);
    }

    for (var _i16 = 0; _i16 < 7; _i16++) {
      var _x13 = right - 180 + _i16 * 20;

      var h = 80 + _i16 % 4 * 30;
      rect(g, _x13, bottom + 55, 18, h, '#242027');
      polygon(g, [[_x13, bottom + 55 + h], [_x13 + 9, bottom + 63 + h], [_x13 + 18, bottom + 55 + h]], '#3A2B2D');
    }

    for (var fx of [left + 145, right - 310]) {
      ellipse(g, fx, bottom + 82, 75, 18, '#6E2C25', 140);
      polygon(g, [[fx - 30, bottom + 82], [fx - 15, bottom + 150], [fx - 3, bottom + 115], [fx + 11, bottom + 185], [fx + 26, bottom + 83]], '#D94B29', 155);
      polygon(g, [[fx - 16, bottom + 82], [fx - 5, bottom + 142], [fx + 8, bottom + 105], [fx + 14, bottom + 82]], '#FFB43C', 180);

      for (var _i17 = 0; _i17 < 4; _i17++) circle(g, fx - 25 + _i17 * 18, bottom + 220 + _i17 % 2 * 28, 24 + _i17 * 4, '#403335', 85);
    }

    for (var _x14 = left; _x14 < right; _x14 += 38) {
      var _h = 14 + (_x14 - left) % 5 * 3;

      polygon(g, [[_x14, ground + 3], [_x14 + 6, ground + _h], [_x14 + 27, ground + _h + 3], [_x14 + 38, ground + 2], [_x14 + 29, ground - 3], [_x14 + 10, ground - 4]], '#30292D', 240);
      path(g, [[_x14 + 6, ground + _h], [_x14 + 27, ground + _h + 3]], '#665047', 1.5, 170);
    }

    rect(g, left, bottom, w, 62, '#8F3026');
    rect(g, left, bottom, w, 30, '#E45428', 190);
    var lavaTop = bottom + 52;
    path(g, [[left, lavaTop], [left + 120, lavaTop + 9], [left + 260, lavaTop - 4], [left + 430, lavaTop + 8], [left + 640, lavaTop - 5], [left + 830, lavaTop + 7], [left + 1010, lavaTop - 3], [right, lavaTop + 6]], '#FF7A2F', 9, 190);
    path(g, [[left, lavaTop - 4], [left + 180, lavaTop + 3], [left + 350, lavaTop - 5], [left + 550, lavaTop + 5], [left + 760, lavaTop - 2], [left + 970, lavaTop + 4], [right, lavaTop - 2]], '#FFC34D', 2.5, 210);
    rect(g, left, ground, w, 52, '#35272A');
    rect(g, left, ground + 42, w, 10, '#6F4437');

    for (var _x15 = left; _x15 < right; _x15 += 82) {
      rect(g, _x15 + 3, ground + 4, 74, 34, '#473234');
      path(g, [[_x15 + 4, ground + 5], [_x15 + 75, ground + 5]], '#1C191E', 2);
      circle(g, _x15 + 13, ground + 13, 2.2, '#A36B4B');
      circle(g, _x15 + 66, ground + 13, 2.2, '#A36B4B');
      rect(g, _x15 + 30, ground + 33, 20, 3, '#E16A37', 110);
    }
  }

  function drawClassicLandscape(g, left, right, top, bottom) {
    var w = right - left,
        ground = 200;
    rect(g, left, ground, w, top - ground, '#A9DCE8');
    rect(g, left, bottom, w, ground - bottom, '#A66D2D');

    for (var i = 0; i < 7; i++) {
      var y = ground - 20 - i * 78;
      var pts = [[left, y]];

      for (var x = left; x <= right; x += 70) pts.push([x, y + Math.sin(x * 0.025 + i) * 7]);

      path(g, pts, i % 2 ? '#85501F' : '#D59A45', i % 2 ? 5 : 3, 95);
    }

    for (var _i18 = 0; _i18 < 130; _i18++) {
      var _x16 = left + (_i18 * 97 + 19) % w;

      var _y7 = bottom + 25 + (_i18 * 61 + 37) % (ground - bottom - 35);

      ellipse(g, _x16, _y7, 1.5 + _i18 % 4, 1 + _i18 % 2, _i18 % 3 ? '#7F4D20' : '#D5A34D', 70);
    }

    for (var cx of [left + 210, right - 235]) {
      rect(g, cx - 8, bottom + 38, 16, 310, '#6C411F');
      rect(g, cx - 105, bottom + 195, 210, 15, '#765027');
      rect(g, cx - 105, bottom + 72, 210, 14, '#765027');
      rect(g, cx - 5, bottom + 42, 10, 300, '#A87536', 170);
      path(g, [[cx - 95, bottom + 78], [cx + 94, bottom + 190]], '#70451F', 12);
      path(g, [[cx - 94, bottom + 78], [cx + 93, bottom + 190]], '#A87536', 5, 180);

      for (var yy of [bottom + 76, bottom + 199]) {
        rect(g, cx - 14, yy - 5, 28, 22, '#5E3B20');
        circle(g, cx, yy + 6, 3, '#C39A59');
      }
    }

    for (var ry of [bottom + 72, bottom + 260]) {
      path(g, [[left, ry], [right, ry]], '#4A4B48', 5);
      path(g, [[left, ry + 7], [right, ry + 7]], '#85867C', 2);

      for (var _x17 = left + 8; _x17 < right; _x17 += 22) rect(g, _x17, ry - 3, 4, 12, '#3A3C3B');
    }

    for (var _cx of [left + 105, left + 355, right - 145]) {
      var cy = bottom + 265;
      polygon(g, [[_cx - 23, cy], [_cx + 23, cy], [_cx + 17, cy + 17], [_cx - 17, cy + 17]], '#3C4A4E');
      path(g, [[_cx - 23, cy], [_cx + 23, cy]], '#839398', 2);
      circle(g, _cx - 13, cy + 20, 4, '#242B2E');
      circle(g, _cx + 13, cy + 20, 4, '#242B2E');
    }

    rect(g, left, ground, w, 52, '#5E3B1E');
    rect(g, left, ground + 42, w, 7, '#D49B4D');

    for (var p of [[left + 150, bottom + 43, 23], [left + 410, bottom + 42, 18], [right - 90, bottom + 44, 25]]) {
      polygon(g, [[p[0] - p[2], p[1]], [p[0] - p[2] * 0.4, p[1] + p[2] * 0.8], [p[0] + p[2] * 0.65, p[1] + p[2] * 0.5], [p[0] + p[2], p[1] - p[2] * 0.3], [p[0] + p[2] * 0.2, p[1] - p[2] * 0.7]], '#666A67');
      path(g, [[p[0] - p[2] * 0.5, p[1] + p[2] * 0.4], [p[0] + p[2] * 0.4, p[1] + p[2] * 0.2]], '#929A94', 2, 170);
    }
  }

  function drawBeltLandscape(g, left, right, top, bottom) {
    var w = right - left,
        ground = 200;
    rect(g, left, ground, w, top - ground, '#D8CBA4');
    rect(g, left, bottom, w, ground - bottom, '#65401F');

    for (var i = 0; i < 8; i++) {
      var y = bottom + 35 + i * 66;
      var pts = [[left, y]];

      for (var x = left; x <= right; x += 72) pts.push([x, y + Math.sin(x * 0.02 + i) * 8]);

      path(g, pts, '#382719', 10, 130);
      path(g, pts, '#98602B', 3, 130);
    }

    rect(g, left, ground - 12, w, 24, '#39291B');

    for (var cx of [left + 245, right - 260]) {
      rect(g, cx - 10, bottom + 60, 20, 340, '#5B3A21');
      rect(g, cx - 7, bottom + 62, 8, 336, '#986536', 190);
      rect(g, cx - 120, ground - 48, 240, 18, '#684524');
      path(g, [[cx - 105, ground - 48], [cx + 100, ground - 125]], '#53341D', 14);
      circle(g, cx, ground - 40, 4, '#B08A54');
    }

    for (var _cx2 of [left + 335, right - 340]) {
      rect(g, _cx2 - 5, bottom + 75, 10, 245, '#5B6465');
      path(g, [[_cx2 - 45, bottom + 80], [_cx2 + 45, bottom + 180], [_cx2 - 45, bottom + 180], [_cx2 + 45, bottom + 80]], '#667172', 5, 210);

      for (var yy of [bottom + 92, bottom + 166, bottom + 240]) circle(g, _cx2, yy, 3, '#A0AA9F');
    }

    rect(g, left, ground, w, 52, '#3B2B20');
    rect(g, left, ground + 42, w, 5, '#A77539');

    for (var _i19 = 0; _i19 < 25; _i19++) {
      var _x18 = left + 25 + _i19 * 149 % (w - 50);

      var _y8 = bottom + 25 + _i19 % 3 * 12;

      polygon(g, [[_x18 - 7, _y8], [_x18 - 2, _y8 + 7], [_x18 + 8, _y8 + 2], [_x18 + 4, _y8 - 5]], '#48433B', 180);
    }
  }

  function drawIceLandscape(g, left, right, top, bottom) {
    var w = right - left,
        ground = 200;
    rect(g, left, bottom, w, top - bottom, '#0B4D85');
    rect(g, left, bottom, w, top - bottom - 90, '#0B67A2', 170);
    rect(g, left, bottom, w, 280, '#0C76AE', 140);

    for (var i = 0; i < 13; i++) {
      var x = left + i * w / 12;
      polygon(g, [[x - 75, ground - 10], [x - 30, ground - 115], [x + 35, ground - 210], [x + 70, ground - 310], [x + 95, ground - 30]], i % 2 ? '#0A568B' : '#0B649C', 150);
      path(g, [[x - 30, ground - 115], [x + 35, ground - 210]], '#59B9D7', 4, 90);
    }

    for (var _i20 = 0; _i20 < 20; _i20++) {
      var _x19 = left + 15 + _i20 * (w - 30) / 19;

      var h = 24 + _i20 * 37 % 75;
      polygon(g, [[_x19 - 10, ground + 4], [_x19 + 11, ground + 4], [_x19 + 2, ground - h]], '#B7EAF5', 230);
      polygon(g, [[_x19 - 6, ground + 4], [_x19 + 2, ground - h], [_x19 + 6, ground + 4]], '#E5FAFF', 170);
    }

    for (var _i21 = 0; _i21 < 15; _i21++) {
      var _x20 = left + 15 + _i21 * (w - 30) / 14;

      var _h2 = 18 + _i21 * 29 % 52;

      polygon(g, [[_x20 - 8, bottom + 30], [_x20 + 8, bottom + 30], [_x20, bottom + 30 + _h2]], '#91D4EA', 210);
    }

    for (var _i22 = 0; _i22 < 7; _i22++) {
      var _x21 = left + 110 + _i22 * 175;

      var y = bottom + 34 + _i22 % 2 * 14;
      rect(g, _x21, y, 95, 55, '#90D8EE', 65);
      path(g, [[_x21, y + 50], [_x21 + 34, y + 25], [_x21 + 63, y + 45], [_x21 + 93, y + 10]], '#D5F7FF', 2, 180);
      path(g, [[_x21 + 18, y + 4], [_x21 + 41, y + 30], [_x21 + 20, y + 51]], '#BEEFFF', 1.5, 160);
    }

    rect(g, left, ground, w, 52, '#D6F4FA');
    rect(g, left, ground + 42, w, 5, '#75BEDC');

    for (var _i23 = 0; _i23 < 45; _i23++) {
      var _x22 = left + (_i23 * 157 + 31) % w;

      var _y9 = bottom + 30 + _i23 * 83 % (ground - bottom - 40);

      circle(g, _x22, _y9, 1.2 + _i23 % 3 * 0.5, '#C8F3FF', 90);
    }
  }

  function drawMagnetLandscape(g, left, right, top, bottom) {
    var w = right - left,
        ground = 200;
    rect(g, left, ground, w, top - ground, '#D5E0D7');
    rect(g, left, bottom, w, ground - bottom, '#745022');

    for (var i = 0; i < 6; i++) {
      var y = bottom + 30 + i * 82;
      var pts = [[left, y]];

      for (var x = left; x <= right; x += 65) pts.push([x, y + Math.sin(x * 0.023 + i) * 9]);

      path(g, pts, '#4D331C', 8, 140);
      path(g, pts, '#9D6B2F', 2.5, 140);
    }

    for (var cx of [left + w * 0.28, left + w * 0.72]) {
      ellipse(g, cx, -190, 142, 104, '#4B321D');
      ellipse(g, cx, -190, 126, 90, '#2A2925');

      for (var _i24 = 0; _i24 < 12; _i24++) {
        var a = _i24 * Math.PI * 2 / 12;

        var _x23 = cx + Math.cos(a) * 135;

        var _y10 = -190 + Math.sin(a) * 98;

        circle(g, _x23, _y10, 7 + _i24 % 3, '#82613A', 170);
      }
    }

    for (var _cx3 of [left + 140, right - 150]) {
      rect(g, _cx3 - 5, ground + 8, 10, 72, '#596365');
      circle(g, _cx3, ground + 80, 6, '#A6B2AF');
      rect(g, _cx3 - 100, ground + 72, 200, 14, '#556164');

      for (var _i25 = 0; _i25 < 8; _i25++) circle(g, _cx3 - 88 + _i25 * 25, ground + 79, 2.5, '#B4C0BC');
    }

    var gx = right - 112;
    rect(g, gx - 38, ground + 12, 76, 55, '#39454A');

    for (var _i26 = 0; _i26 < 6; _i26++) rect(g, gx - 29, ground + 20 + _i26 * 6, 58, 2, '#75858A');

    path(g, [[gx - 28, ground + 68], [gx - 60, ground + 95], [gx - 105, ground + 75]], '#1F282C', 5);
    rect(g, left, ground, w, 52, '#4D3422');
    rect(g, left, ground + 42, w, 5, '#B07B38');
  }

  function drawGhostLandscape(g, left, right, top, bottom) {
    var w = right - left,
        ground = 200;
    rect(g, left, bottom, w, top - bottom, '#08161B');
    rect(g, left, bottom, w, 320, '#0D2226', 160);
    ellipse(g, 0, 80, 300, 250, '#244239', 30);

    for (var cx of [left + 130, left + 350, right - 350, right - 130]) {
      rect(g, cx - 28, bottom + 60, 56, 365, '#10262A');
      rect(g, cx - 38, bottom + 45, 76, 18, '#1A3234');
      rect(g, cx - 38, bottom + 420, 76, 18, '#172E31');

      for (var i = 0; i < 5; i++) rect(g, cx - 22 + i * 9, bottom + 72, 3, 330, '#25403E', 130);
    }

    var daisY = bottom + 65;
    ellipse(g, 0, daisY, 190, 45, '#7C6E2F', 65);
    ellipse(g, 0, daisY, 145, 29, '#B59B3C', 75);

    for (var _i27 = 0; _i27 < 16; _i27++) {
      var a = _i27 * Math.PI * 2 / 16;
      var x = Math.cos(a) * 150,
          y = daisY + Math.sin(a) * 31;
      circle(g, x, y, 3, '#D5B74B', 100);
    }

    path(g, [[left, bottom + 42], [right, bottom + 42]], '#314341', 4, 180);

    for (var _x24 = left; _x24 < right; _x24 += 72) path(g, [[_x24, bottom + 42], [_x24 + 35, bottom + 68], [_x24 + 70, bottom + 42]], '#213431', 2, 150);

    rect(g, left, ground, w, 52, '#1D2C2C');

    for (var _x25 = left + 5; _x25 < right; _x25 += 52) {
      rect(g, _x25, ground + 2, 46, 9, '#31433D');
      circle(g, _x25 + 8, ground + 6, 1.5, '#6B7659', 160);
    }

    rect(g, left, ground + 42, w, 4, '#586044');

    for (var tx of [left + 70, right - 70]) {
      path(g, [[tx, bottom + 170], [tx, bottom + 230]], '#3D3B2D', 5);
      ellipse(g, tx, bottom + 164, 12, 7, '#4D4530');
    }
  }

  function drawNormalLandscape(g, terrain, left, right, top, bottom) {
    if (terrain === 'classic') drawClassicLandscape(g, left, right, top, bottom);else if (terrain === 'belt') drawBeltLandscape(g, left, right, top, bottom);else if (terrain === 'ice') drawIceLandscape(g, left, right, top, bottom);else if (terrain === 'magnet') drawMagnetLandscape(g, left, right, top, bottom);else if (terrain === 'ghost') drawGhostLandscape(g, left, right, top, bottom);else return false;
    return true;
  }

  function drawNormalAmbient(g, terrain, time, left, right, bottom) {
    var w = right - left;

    if (terrain === 'classic') {
      for (var i = 0; i < 18; i++) {
        var x = left + (i * 137 + time * 7) % w;
        var y = bottom + 45 + i * 83 % 460;
        circle(g, x, y, 1.2, '#E4B75B', 55);
      }
    } else if (terrain === 'belt') {
      for (var _i28 = 0; _i28 < 12; _i28++) {
        var _x26 = left + 45 + _i28 * 197 % (w - 90);

        var _y11 = bottom + 50 + _i28 * 61 % 390;

        circle(g, _x26, _y11, 1.5, '#C39555', 65);
      }
    } else if (terrain === 'ice') {
      for (var _i29 = 0; _i29 < 45; _i29++) {
        var _x27 = left + (_i29 * 103 + Math.sin(time * 0.7 + _i29) * 35 + w) % w;

        var _y12 = 340 - (time * (20 + _i29 % 6) + _i29 * 67) % 680;

        circle(g, _x27, _y12, 1.2 + _i29 % 3 * 0.55, '#E1FAFF', 115);
      }
    } else if (terrain === 'magnet') {
      for (var _i30 = 0; _i30 < 16; _i30++) {
        var _x28 = left + (_i30 * 173 + time * 12) % w;

        var _y13 = bottom + 45 + _i30 * 91 % 430;

        path(g, [[_x28 - 3, _y13], [_x28 + 3, _y13 + 2]], '#77E8EF', 1.2, 80);
      }
    } else if (terrain === 'ghost') {
      for (var _i31 = 0; _i31 < 7; _i31++) {
        var _x29 = left - 80 + (_i31 * 230 + time * 11) % (w + 160);

        var _y14 = bottom + 45 + _i31 % 3 * 45;

        ellipse(g, _x29, _y14, 95, 20, '#6E8580', 16);
      }

      for (var tx of [left + 70, right - 70]) {
        var sway = Math.sin(time * 7 + tx) * 4;
        polygon(g, [[tx - 8, bottom + 165], [tx + sway, bottom + 195], [tx + 8, bottom + 165]], '#FFB43C', 230);
        circle(g, tx, bottom + 165, 8, '#FF6B2E', 200);
        circle(g, tx + sway * 0.3, bottom + 177, 4, '#FFE58A', 240);
      }
    }
  }

  function drawSpecialLandscape(g, terrain, left, right, top, bottom) {
    if (terrain === 'space') drawSpace(g, left, right, top, bottom);else if (terrain === 'deepsea') drawDeepsea(g, left, right, top, bottom);else if (terrain === 'desert') drawDesert(g, left, right, top, bottom);else if (terrain === 'lava') drawLava(g, left, right, top, bottom);else return false;
    return true;
  }

  function drawSpecialAmbient(g, terrain, time, left, right, bottom) {
    drawNormalAmbient(g, terrain, time, left, right, bottom);
    var w = right - left;

    if (terrain === 'space') {
      for (var i = 0; i < 22; i++) {
        var x = left + (i * 173 + 61) % w;
        var y = bottom + 40 + i * 107 % 500;
        var pulse = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.3 + i));
        circle(g, x, y, 1.2 + i % 3 * 0.5, '#C4E8FF', Math.floor(150 * pulse));
      }

      var cycle = time % 14;

      if (cycle < 1.1) {
        var _x30 = right - 100 - cycle * 350;

        var _y15 = 135 - cycle * 65;

        path(g, [[_x30, _y15], [_x30 + 100, _y15 + 20]], '#B7E6FF', 3, Math.floor(220 * (1 - cycle / 1.1)));
        circle(g, _x30, _y15, 3, '#FFFFFF', 220);
      }
    } else if (terrain === 'deepsea') {
      for (var _i32 = 0; _i32 < 8; _i32++) {
        var dir = _i32 % 2 === 0 ? 1 : -1;
        var fx = left + (_i32 * 211 + time * (18 + _i32 * 2) * dir + w * 5) % w;
        var fy = 110 - _i32 * 48 + Math.sin(time * 1.2 + _i32) * 13;
        ellipse(g, fx, fy, 13, 6, _i32 % 3 ? '#69A9B5' : '#8AC5C2', 115);
        polygon(g, [[fx - dir * 10, fy], [fx - dir * 22, fy + 8], [fx - dir * 22, fy - 8]], '#6EA6AF', 105);
        circle(g, fx + dir * 7, fy + 1, 1.4, '#D8F4ED', 180);
      }

      for (var _i33 = 0; _i33 < 26; _i33++) {
        var _x31 = left + 25 + _i33 * 137 % (w - 50) + Math.sin(time * 1.4 + _i33) * 9;

        var _y16 = bottom + 35 + (time * (17 + _i33 % 5) + _i33 * 59) % 500;

        ring(g, _x31, _y16, 2 + _i33 % 4, '#A2E4E4', 1.2, 90);
      }

      for (var _i34 = 0; _i34 < 4; _i34++) {
        var _x32 = left + 180 + _i34 * 275 + Math.sin(time * 0.4 + _i34) * 35;

        var _y17 = 40 + _i34 % 2 * 95 + Math.sin(time * 0.9 + _i34) * 18;

        ellipse(g, _x32, _y17, 15, 11, '#80C8D0', 60);

        for (var k = -1; k <= 1; k++) {
          path(g, [[_x32 + k * 7, _y17 - 5], [_x32 + k * 8 + Math.sin(time * 2 + _i34 + k) * 5, _y17 - 24], [_x32 + k * 9, _y17 - 37]], '#80C8D0', 1.5, 65);
        }
      }

      for (var _i35 = 0; _i35 < 13; _i35++) {
        var _x33 = left + 40 + _i35 * 97;

        var sway = Math.sin(time * 1.2 + _i35) * 12;
        path(g, [[_x33, bottom + 30], [_x33 + sway * 0.4, bottom + 65], [_x33 + sway, bottom + 98]], '#397C67', 4, 130);
      }
    } else if (terrain === 'desert') {
      for (var _i36 = 0; _i36 < 24; _i36++) {
        var _x34 = left + (_i36 * 151 + time * (18 + _i36 % 4)) % w;

        var _y18 = bottom + 60 + _i36 * 83 % 460 + Math.sin(time + _i36) * 7;

        ellipse(g, _x34, _y18, 2.5 + _i36 % 3, 1.2, '#F4D79C', 65);
      }

      for (var _i37 = 0; _i37 < 4; _i37++) {
        var _x35 = left + 120 + (time * 14 + _i37 * 190) % (w - 240);

        var _y19 = 300 - _i37 * 18 + Math.sin(time + _i37) * 8;

        path(g, [[_x35 - 9, _y19], [_x35, _y19 - 5], [_x35 + 9, _y19]], '#765D49', 2, 130);
      }
    } else if (terrain === 'lava') {
      for (var _i38 = 0; _i38 < 32; _i38++) {
        var _x36 = left + (_i38 * 149 + Math.sin(time * 0.7 + _i38) * 28 + w) % w;

        var _y20 = 260 - (time * (24 + _i38 % 7) + _i38 * 47) % 590;

        circle(g, _x36, _y20, 1.2 + _i38 % 3 * 0.6, _i38 % 4 ? '#9B6C54' : '#FF9B48', 95 + _i38 % 3 * 35);
      }

      for (var _i39 = 0; _i39 < 13; _i39++) {
        var _x37 = left + _i39 * w / 12;

        var _y21 = bottom + 34 + Math.sin(time * 2.3 + _i39 * 0.8) * 9;

        circle(g, _x37, _y21, 14 + _i39 % 3 * 5, '#F36A2C', 150);
        circle(g, _x37 - 3, _y21 + 5, 5, '#FFC15A', 170);
      }

      for (var _i40 = 0; _i40 < 7; _i40++) {
        var _x38 = left + 90 + _i40 * 180;

        var p = (time * 0.45 + _i40 * 0.37) % 1;
        ring(g, _x38, bottom + 38 + p * 25, 4 + p * 13, '#FFC05A', 2, Math.floor(190 * (1 - p)));
      }
    }
  }

  function _reportPossibleCrUseOfTerrainKind(extras) {
    _reporterNs.report("TerrainKind", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "./UiKit", _context.meta, extras);
  }

  _export({
    drawNormalLandscape: drawNormalLandscape,
    drawSpecialLandscape: drawSpecialLandscape,
    drawSpecialAmbient: drawSpecialAmbient
  });

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
    }, function (_unresolved_2) {
      UiKit = _unresolved_2.UiKit;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "75bc1CxLsxI6rmxwLJv0Kdo", "SpecialScenery", undefined);

      __checkObsolete__(['Graphics']);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=346834d1bfc62c66e206803c3f4aa592936d74cb.js.map