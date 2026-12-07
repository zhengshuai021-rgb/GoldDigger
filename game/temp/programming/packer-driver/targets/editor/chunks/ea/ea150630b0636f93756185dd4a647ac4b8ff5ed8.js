System.register(["cc"], function (_export, _context) {
  "use strict";

  var _cclegacy, _crd, DEG;

  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }
  /** 点 P 到线段 AB 的最短距离平方 */


  function segPointDistSq(ax, ay, bx, by, px, py) {
    const dx = bx - ax,
          dy = by - ay;
    const len2 = dx * dx + dy * dy;
    let t = 0;

    if (len2 > 1e-6) {
      t = ((px - ax) * dx + (py - ay) * dy) / len2;
      t = clamp(t, 0, 1);
    }

    const cx = ax + dx * t,
          cy = ay + dy * t;
    const ex = px - cx,
          ey = py - cy;
    return ex * ex + ey * ey;
  }
  /**
   * 射线 (origin o, 单位方向 d) 与圆 (p, r) 求交。
   * 返回沿射线的参数 t（进入点，>=0），不相交返回 -1。
   */


  function rayCircle(ox, oy, dx, dy, px, py, r) {
    const ex = px - ox,
          ey = py - oy;
    const proj = ex * dx + ey * dy;
    const d2 = ex * ex + ey * ey;

    if (proj < 0) {
      return d2 <= r * r ? 0 : -1;
    }

    const perp2 = d2 - proj * proj;
    const r2 = r * r;
    if (perp2 > r2) return -1;
    const t = proj - Math.sqrt(r2 - perp2);
    return t >= 0 ? t : -1;
  }
  /** 钩爪起点 → 目标点的出钩角度（竖直向下为 0，向右为正） */


  function angleTo(fx, fy, tx, ty) {
    return Math.atan2(tx - fx, fy - ty);
  }

  function dist(ax, ay, bx, by) {
    const dx = bx - ax,
          dy = by - ay;
    return Math.sqrt(dx * dx + dy * dy);
  }

  function distSq(ax, ay, bx, by) {
    const dx = bx - ax,
          dy = by - ay;
    return dx * dx + dy * dy;
  }
  /** 线段 AB 与线段 CD 是否相交，相交返回交点 */


  function segSegIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
    const rX = bx - ax,
          rY = by - ay;
    const sX = dx - cx,
          sY = dy - cy;
    const denom = rX * sY - rY * sX;
    if (Math.abs(denom) < 1e-9) return null; // 平行

    const t = ((cx - ax) * sY - (cy - ay) * sX) / denom;
    const u = ((cx - ax) * rY - (cy - ay) * rX) / denom;
    if (t < 0 || t > 1 || u < 0 || u > 1) return null;
    return {
      x: ax + rX * t,
      y: ay + rY * t
    };
  }
  /**
   * 摆动相位求解：已知当前相位 x = ω·t（弧度制，θ = A·sin(x)），
   * 求最少再经过多少时间（秒）后 θ 首次到达 θTarget。
   * 返回 { time, branchPhase }，time 为正数；不可达（|θTarget| > A）返回 null。
   */


  function swingTimeToReach(curPhase, amp, omega, thetaTarget) {
    if (Math.abs(thetaTarget) >= amp) return null;
    const k = Math.asin(clamp(thetaTarget / amp, -1, 1)); // 两个解分支（上升/下降路径各一个）

    const TWO_PI = Math.PI * 2;
    let x = curPhase % TWO_PI;
    if (x < 0) x += TWO_PI;
    const z1 = (k + TWO_PI) % TWO_PI;
    const z2 = (Math.PI - k + TWO_PI) % TWO_PI;
    const t1 = ((z1 - x) % TWO_PI + TWO_PI) % TWO_PI / omega;
    const t2 = ((z2 - x) % TWO_PI + TWO_PI) % TWO_PI / omega;
    if (t1 <= t2) return {
      time: t1,
      branchPhase: z1
    };
    return {
      time: t2,
      branchPhase: z2
    };
  }

  _export({
    clamp: clamp,
    lerp: lerp,
    segPointDistSq: segPointDistSq,
    rayCircle: rayCircle,
    angleTo: angleTo,
    dist: dist,
    distSq: distSq,
    segSegIntersect: segSegIntersect,
    swingTimeToReach: swingTimeToReach
  });

  return {
    setters: [function (_cc) {
      _cclegacy = _cc.cclegacy;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "e00e4Ew0atIHLHF+gGMLrhg", "Mathx", undefined);

      /**
       * 数学工具：角度、射线/线段与圆求交等
       * 坐标约定：钩爪角度以「竖直向下为 0，向右为正」（弧度）
       */
      _export("DEG", DEG = Math.PI / 180);

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=ea150630b0636f93756185dd4a647ac4b8ff5ed8.js.map