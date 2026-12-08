System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, HOOK, SPECIAL, clamp, dist, segPointDistSq, segSegIntersect, redrawItem, HookLogic, _crd;

  /** 钩头当前位置（直线或特殊道具路径 + 磁力偏移） */

  /** 相邻路径点之间使用三次贝塞尔曲线，控制点由前后路径点共同确定，保证连接处切线连续。 */

  /** A* 绕开非目标物体，再用视线简化折线路径；无路时保留直线作为兜底。 */
  function tipPosOf(h) {
    var m = h.miner;
    var hh = h;
    var ox = hh.magnetOffX || 0;
    var oy = hh.magnetOffY || 0;

    if (h.state !== 'swing' && hh.pathPoints && hh.pathPoints.length > 1) {
      var p = pointOnPath(hh.pathPoints, h.len);
      return {
        x: p.x + ox,
        y: p.y + oy
      };
    }

    var len = h.state === 'swing' ? (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
      error: Error()
    }), HOOK) : HOOK).armLen : h.len;
    return {
      x: m.pivotX + Math.sin(h.theta) * len + ox,
      y: m.pivotY - Math.cos(h.theta) * len + oy
    };
  }

  function dirOf(theta) {
    return {
      dx: Math.sin(theta),
      dy: -Math.cos(theta)
    };
  }

  function pointOnPath(points, length) {
    if (points.length === 0) return {
      x: 0,
      y: 0
    };
    if (length <= 0) return points[0];
    var remaining = length;

    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1],
          b = points[i];
      var seg = (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
        error: Error()
      }), dist) : dist)(a.x, a.y, b.x, b.y);
      if (seg <= 1e-6) continue;

      if (remaining <= seg) {
        var t = remaining / seg;
        return {
          x: a.x + (b.x - a.x) * t,
          y: a.y + (b.y - a.y) * t
        };
      }

      remaining -= seg;
    }

    return points[points.length - 1];
  }

  function measurePath(points) {
    var total = 0;

    for (var i = 1; i < points.length; i++) total += (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
      error: Error()
    }), dist) : dist)(points[i - 1].x, points[i - 1].y, points[i].x, points[i].y);

    return total;
  }

  function cubicPoint(a, b, c, d, t) {
    var u = 1 - t;
    var a3 = u * u * u,
        b3 = 3 * u * u * t,
        c3 = 3 * u * t * t,
        d3 = t * t * t;
    return {
      x: a.x * a3 + b.x * b3 + c.x * c3 + d.x * d3,
      y: a.y * a3 + b.y * b3 + c.y * c3 + d.y * d3
    };
  }

  function smoothBezierPath(points) {
    if (points.length < 2) return points.map(p => ({
      x: p.x,
      y: p.y
    }));
    var result = [{
      x: points[0].x,
      y: points[0].y
    }];

    for (var i = 0; i < points.length - 1; i++) {
      var p0 = points[Math.max(0, i - 1)];
      var p1 = points[i];
      var p2 = points[i + 1];
      var p3 = points[Math.min(points.length - 1, i + 2)];
      var c1 = {
        x: p1.x + (p2.x - p0.x) / 6,
        y: p1.y + (p2.y - p0.y) / 6
      };
      var c2 = {
        x: p2.x - (p3.x - p1.x) / 6,
        y: p2.y - (p3.y - p1.y) / 6
      };
      var steps = Math.max(4, Math.ceil((_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
        error: Error()
      }), dist) : dist)(p1.x, p1.y, p2.x, p2.y) / 8));

      for (var j = 1; j <= steps; j++) result.push(cubicPoint(p1, c1, c2, p2, j / steps));
    }

    return result;
  }

  function findScarabRoute(w, hook, start, end, target) {
    var clearance = w.clawRadiusOf(hook.miner) + 8;
    var blockers = w.items.filter(it => it !== target && !it.dead && !it.propId).map(it => ({
      it,
      rr: (it.r + clearance) * (it.r + clearance)
    }));

    var clear = (a, b) => {
      for (var blocker of blockers) {
        if ((_crd && segPointDistSq === void 0 ? (_reportPossibleCrUseOfsegPointDistSq({
          error: Error()
        }), segPointDistSq) : segPointDistSq)(a.x, a.y, b.x, b.y, blocker.it.x, blocker.it.y) <= blocker.rr) return false;
      }

      return true;
    };

    if (clear(start, end)) return [start, end];
    var minX = w.left + 12,
        maxX = w.right - 12;
    var minY = w.bottom + 16,
        maxY = hook.miner.pivotY;
    var cell = 46;
    var cols = Math.max(2, Math.ceil((maxX - minX) / cell) + 1);
    var rows = Math.max(2, Math.ceil((maxY - minY) / cell) + 1);

    var toCell = p => ({
      c: (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
        error: Error()
      }), clamp) : clamp)(Math.round((p.x - minX) / (maxX - minX) * (cols - 1)), 0, cols - 1),
      r: (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
        error: Error()
      }), clamp) : clamp)(Math.round((p.y - minY) / (maxY - minY) * (rows - 1)), 0, rows - 1)
    });

    var toPoint = (c, r) => ({
      x: minX + c / (cols - 1) * (maxX - minX),
      y: minY + r / (rows - 1) * (maxY - minY)
    });

    var startCell = toCell(start),
        endCell = toCell(end);
    var startIdx = startCell.r * cols + startCell.c;
    var endIdx = endCell.r * cols + endCell.c;
    var blocked = new Uint8Array(cols * rows);

    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var p = toPoint(c, r);

        for (var blocker of blockers) {
          var dx = p.x - blocker.it.x,
              dy = p.y - blocker.it.y;

          if (dx * dx + dy * dy <= blocker.rr) {
            blocked[r * cols + c] = 1;
            break;
          }
        }
      }
    }

    blocked[startIdx] = 0;
    blocked[endIdx] = 0;
    if (startIdx === endIdx) return [start, end];
    var count = cols * rows;
    var scores = new Float64Array(count);
    scores.fill(Infinity);
    scores[startIdx] = 0;
    var cameFrom = new Int32Array(count);
    cameFrom.fill(-1);
    var closed = new Uint8Array(count);
    var open = [startIdx];

    var heuristic = idx => {
      var c = idx % cols,
          r = Math.floor(idx / cols);
      var dc = Math.abs(c - endCell.c),
          dr = Math.abs(r - endCell.r);
      return Math.max(dc, dr) + (Math.SQRT2 - 1) * Math.min(dc, dr);
    };

    var neighbors = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
    var found = false;

    while (open.length > 0) {
      var bestOpen = 0;
      var bestScore = Infinity;

      for (var i = 0; i < open.length; i++) {
        var score = scores[open[i]] + heuristic(open[i]);

        if (score < bestScore) {
          bestScore = score;
          bestOpen = i;
        }
      }

      var current = open.splice(bestOpen, 1)[0];

      if (current === endIdx) {
        found = true;
        break;
      }

      closed[current] = 1;
      var cc = current % cols,
          cr = Math.floor(current / cols);

      for (var [dc, dr] of neighbors) {
        var nc = cc + dc,
            nr = cr + dr;
        if (nc < 0 || nc >= cols || nr < 0 || nr >= rows) continue;
        var next = nr * cols + nc;
        if (blocked[next] || closed[next]) continue;
        if (dc !== 0 && dr !== 0 && (blocked[cr * cols + nc] || blocked[nr * cols + cc])) continue;
        var tentative = scores[current] + (dc !== 0 && dr !== 0 ? Math.SQRT2 : 1);
        if (tentative >= scores[next]) continue;
        scores[next] = tentative;
        cameFrom[next] = current;
        if (open.indexOf(next) < 0) open.push(next);
      }
    }

    if (!found) return [start, end];
    var cells = [endIdx];

    for (var at = endIdx; at !== startIdx;) {
      at = cameFrom[at];
      if (at < 0) return [start, end];
      cells.push(at);
    }

    cells.reverse();
    var route = [start];

    for (var _i = 1; _i < cells.length - 1; _i++) {
      route.push(toPoint(cells[_i] % cols, Math.floor(cells[_i] / cols)));
    }

    route.push(end);
    var simplified = [route[0]];
    var from = 0;

    while (from < route.length - 1) {
      var to = route.length - 1;

      while (to > from + 1 && !clear(route[from], route[to])) to--;

      simplified.push(route[to]);
      from = to;
    }

    return simplified;
  }
  /**
   * 钩爪状态机：swing → extend → pull/empty → swing
   * 所有钩爪交互（打落/对撞/抓取/TNT/冰/磁力/锯链）都在 extend 阶段的连续碰撞里处理。
   */


  function _reportPossibleCrUseOfHOOK(extras) {
    _reporterNs.report("HOOK", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSPECIAL(extras) {
    _reporterNs.report("SPECIAL", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfclamp(extras) {
    _reporterNs.report("clamp", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdist(extras) {
    _reporterNs.report("dist", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfsegPointDistSq(extras) {
    _reporterNs.report("segPointDistSq", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfsegSegIntersect(extras) {
    _reporterNs.report("segSegIntersect", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHook(extras) {
    _reporterNs.report("Hook", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHookPathKind(extras) {
    _reporterNs.report("HookPathKind", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHookPathPoint(extras) {
    _reporterNs.report("HookPathPoint", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItemEntity(extras) {
    _reporterNs.report("ItemEntity", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMiner(extras) {
    _reporterNs.report("Miner", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfWorld(extras) {
    _reporterNs.report("World", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfredrawItem(extras) {
    _reporterNs.report("redrawItem", "./ItemView", _context.meta, extras);
  }

  _export({
    tipPosOf: tipPosOf,
    pointOnPath: pointOnPath,
    HookLogic: void 0
  });

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      HOOK = _unresolved_2.HOOK;
      SPECIAL = _unresolved_2.SPECIAL;
    }, function (_unresolved_3) {
      clamp = _unresolved_3.clamp;
      dist = _unresolved_3.dist;
      segPointDistSq = _unresolved_3.segPointDistSq;
      segSegIntersect = _unresolved_3.segSegIntersect;
    }, function (_unresolved_4) {
      redrawItem = _unresolved_4.redrawItem;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9f5bfw4PTVPaILTmn7zthHq", "Hook", undefined);

      _export("HookLogic", HookLogic = class HookLogic {
        constructor(m) {
          this.miner = void 0;
          this.state = 'swing';
          this.theta = 0;
          this.len = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).armLen;
          this.dirx = 0;
          this.diry = -1;
          this.grabbed = null;
          this.side = null;
          this.isSide = false;
          this.drillLeft = 0;
          this.wristFast = false;

          /** 磁力地形对钩头的位置偏移（金属被磁心吸引），离开磁区后衰减归零 */
          this.magnetOffX = 0;
          this.magnetOffY = 0;

          /** 外观动画计时（钻头/锯片旋转） */
          this.tick = 0;

          /** 特殊道具路径：移动、碰撞和绘制共用，伸出与拉回均沿此路径 */
          this.pathPoints = [];
          this.pathKind = null;
          this.fixedPathLength = 0;

          /** 金甲虫寻的目标 */
          this.homingTarget = null;

          /** 鱼叉本次出钩是否已折射 */
          this.harpoonUsed = false;
          this.harpoonActive = false;
          this.scarabActive = false;
          this.tag = 'hook';
          this.miner = m;
          m.hook = this;
        }
        /** 出钩（玩家与 AI 共用入口） */


        fire(w, theta, forceDirection) {
          if (forceDirection === void 0) {
            forceDirection = false;
          }

          if (this.state !== 'swing' || this.miner.stunT > 0) return; // 设备过热：3 秒内不能出钩

          if (this.miner.overheatT !== undefined && this.miner.overheatT > 0) {
            w.fx.float(this.miner.pivotX, this.miner.pivotY + 58, '🔥 设备过热!', '#FF8A5A', 18);
            return;
          } // 被木乃伊绷带缠住：不能出钩（玩家连点挣脱，见 LevelScreen）


          if (this.miner.mummyT !== undefined && this.miner.mummyT > 0) return;
          var amp = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).swingAmp;
          this.theta = forceDirection ? theta : (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
            error: Error()
          }), clamp) : clamp)(theta, -amp * 0.99, amp * 0.99);
          var d = dirOf(this.theta);
          this.dirx = d.dx;
          this.diry = d.dy;
          this.len = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).armLen;
          this.state = 'extend';
          this.wristFast = false;
          this.drillLeft = w.skillCount(this.miner, 'drill') > 0 ? 1 : 0;
          this.magnetOffX = 0;
          this.magnetOffY = 0;
          this.tick = 0;
          this.harpoonUsed = false;
          this.homingTarget = null;
          this.pathPoints = [];
          this.pathKind = null;
          this.fixedPathLength = 0; // 鱼叉每次出钩消耗一次；本次即使没有可折射目标也按普通钩抓取。

          this.harpoonActive = (this.miner.harpoonLeft || 0) > 0;
          if (this.harpoonActive) this.miner.harpoonLeft = (this.miner.harpoonLeft || 1) - 1;
          this.scarabActive = false; // 金甲虫优先寻找最近金矿，沙层遮蔽不影响锁定；无金矿时退化为最近有价值物体。

          if ((this.miner.scarabLeft || 0) > 0) {
            var best = this.selectScarabTarget(w);

            if (best) {
              this.scarabActive = true;
              this.homingTarget = best;
              this.setFixedPath('scarab', this.buildScarabPath(w, best));
              w.fx.float(this.miner.pivotX, this.miner.pivotY + 58, '🐞 甲虫出动!', '#FFD24A', 18);
            }
          } // 岩浆虫只在发射时确定一次规则波浪，途中不叠加随机偏转。


          if (!this.homingTarget && w.magmaWormT > 0) {
            this.setFixedPath('worm', this.buildWormPath());
          }

          if (this.pathPoints.length > 1) this.updatePathDirection(); // 霸体护盾：消耗一次充能

          if (!this.isSide && this.miner.shieldFires > 0) {
            this.miner.shieldFires--;
          }

          if (!this.isSide) {
            w.sfx.fire();
            w.events.emit('fire', {
              pivotX: this.miner.pivotX,
              pivotY: this.miner.pivotY,
              dirx: this.dirx,
              diry: this.diry,
              extSpeed: w.extSpeedOf(this.miner),
              hook: this
            });
          }
        }

        selectScarabTarget(w) {
          var available = [];

          for (var it of w.items) {
            if (it.dead || it.propId || it.frozen || it.value <= 0) continue;
            var held = false;

            for (var hk of w.hooks) {
              if (hk !== this && (hk.grabbed === it || hk.side && hk.side.grabbed === it)) {
                held = true;
                break;
              }
            }

            if (!held) available.push(it);
          }

          var gold = available.filter(it => it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL');
          var candidates = gold.length > 0 ? gold : available;
          var best = null;
          var bestDist = Infinity;

          for (var _it of candidates) {
            var d = (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
              error: Error()
            }), dist) : dist)(this.miner.pivotX, this.miner.pivotY, _it.x, _it.y);

            if (d < bestDist) {
              bestDist = d;
              best = _it;
            }
          }

          return best;
        }

        buildScarabPath(w, target) {
          var pivot = {
            x: this.miner.pivotX,
            y: this.miner.pivotY
          };
          var armTip = {
            x: pivot.x + this.dirx * (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen,
            y: pivot.y + this.diry * (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen
          };
          var route = findScarabRoute(w, this, armTip, {
            x: target.x,
            y: target.y
          }, target);
          return smoothBezierPath([pivot, ...route]);
        }

        buildWormPath() {
          var dx = this.dirx,
              dy = this.diry;
          var nx = -dy,
              ny = dx;
          var steps = Math.ceil((_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).maxLen / 6);
          var points = [];

          for (var i = 0; i <= steps; i++) {
            var s = i / steps * (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).maxLen;
            var phase = (s - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) / (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).wormWavelength * Math.PI * 2;
            var ramp = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
              error: Error()
            }), clamp) : clamp)((s - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) / 80, 0, 1);
            var off = Math.sin(phase) * (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).wormAmplitude * ramp;
            points.push({
              x: this.miner.pivotX + dx * s + nx * off,
              y: this.miner.pivotY + dy * s + ny * off
            });
          }

          return points;
        }

        setFixedPath(kind, points) {
          this.pathKind = kind;
          this.pathPoints = points;
          this.fixedPathLength = measurePath(points);
        }

        updatePathDirection() {
          if (this.pathPoints.length < 2) return;
          var a = pointOnPath(this.pathPoints, Math.max(0, this.len - 3));
          var b = pointOnPath(this.pathPoints, Math.min(this.fixedPathLength, this.len + 3));
          var dx = b.x - a.x,
              dy = b.y - a.y;
          var d = Math.hypot(dx, dy);
          if (d <= 1e-6) return;
          this.dirx = dx / d;
          this.diry = dy / d;
          this.theta = Math.atan2(this.dirx, -this.diry);
        }
        /** 空钩收回 */


        emptyRetract() {
          this.grabbed = null;
          this.state = 'empty';
          this.wristFast = false;
        }

        update(dt, w) {
          var m = this.miner; // 计时器

          if (m.stunT > 0) m.stunT -= dt;
          if (m.protectT > 0) m.protectT -= dt;
          if (m.strengthT > 0) m.strengthT -= dt;
          if (m.jamT > 0) m.jamT -= dt;

          if (this.state === 'swing') {
            if (m.stunT > 0 || (m.mummyT || 0) > 0) return; // 眩晕/绷带缠住时停摆

            m.swingT += dt;
            this.theta = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).swingAmp * Math.sin(m.swingOmega * m.swingT);
            this.decayMagnet(dt);
            return;
          }

          var moved = 0;

          if (this.state === 'extend') {
            var sp = w.extSpeedOf(m) * this.sandSlowFactor(w);
            moved = sp * dt;
            if (this.homingTarget) this.stepHoming(w, moved);else this.stepExtend(w, sp * dt);
          } else if (this.state === 'pull') {
            var _sp = w.pullSpeedOf(m, this.grabbed, this) * this.sandSlowFactor(w);

            moved = _sp * dt;
            this.len -= _sp * dt;

            if (this.grabbed) {
              var tp = tipPosOf(this);
              this.grabbed.x = tp.x;
              this.grabbed.y = tp.y;
            }

            if (this.len <= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) {
              this.deliver(w);
            }
          } else if (this.state === 'empty') {
            var _sp2 = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).emptyPullSpeed * (1 + 0.35 * w.skillCount(m, 'spring')) * (this.wristFast ? 2 : 1) * this.sandSlowFactor(w);

            moved = _sp2 * dt;
            this.len -= _sp2 * dt;

            if (this.len <= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) {
              this.len = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).armLen;
              this.state = 'swing';
              this.pathPoints = [];
              this.pathKind = null;
              this.fixedPathLength = 0;
            }
          }

          if (this.state !== 'swing' && this.pathPoints.length > 1) this.updatePathDirection();
          this.tick += dt;
          this.applyMagnet(dt, w); // 火箭燃料：按钩子走过的路程消耗（extend/pull/empty 都算）

          if ((m.rocketFuel || 0) > 0 && moved > 0) {
            m.rocketFuel = Math.max(0, (m.rocketFuel || 0) - moved * (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).rocketFuelPerPx);
          }
        }
        /** 沙漠沙阻：钩头在沙面之下时速度 ×0.6 */


        sandSlowFactor(w) {
          if (w.sandLineY !== 0 && this.state !== 'swing' && tipPosOf(this).y < w.sandLineY) {
            return (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).sandSlowMul;
          }

          return 1;
        }
        /** 磁力地形对钩头本体的吸引：钩爪是金属，在磁区内越靠近磁心吸力越强 */


        applyMagnet(dt, w) {
          if (this.state === 'swing') {
            this.decayMagnet(dt);
            return;
          }

          var tip = tipPosOf(this);
          var zone = w.magnetAt(tip.x, tip.y);

          if (!zone) {
            // 离开磁区：偏移快速归零（钩头回到摆臂直线）
            this.decayMagnet(dt);
            return;
          }

          var dx = zone.x - tip.x,
              dy = zone.y - tip.y;
          var d = Math.sqrt(dx * dx + dy * dy) || 1; // 越靠近吸力越强：边缘 0 → 中心 1

          var falloff = 1 - d / zone.r;
          var pull = 260 * (0.25 + 0.75 * falloff); // 边缘基础 65px/s，中心最高 260px/s

          this.magnetOffX += dx / d * pull * dt;
          this.magnetOffY += dy / d * pull * dt; // 偏移上限：防止钩头被完全吸死在磁心

          var off = Math.sqrt(this.magnetOffX * this.magnetOffX + this.magnetOffY * this.magnetOffY);
          var maxOff = 90;

          if (off > maxOff) {
            this.magnetOffX = this.magnetOffX / off * maxOff;
            this.magnetOffY = this.magnetOffY / off * maxOff;
          }
        }

        decayMagnet(dt) {
          var k = Math.max(0, 1 - 8 * dt); // 约 0.3s 收敛回直线

          this.magnetOffX *= k;
          this.magnetOffY *= k;

          if (Math.abs(this.magnetOffX) < 1 && Math.abs(this.magnetOffY) < 1) {
            this.magnetOffX = 0;
            this.magnetOffY = 0;
          }
        }
        /** 金甲虫沿预计算的贝塞尔路径推进，只对锁定目标做连续碰撞判定。 */


        stepHoming(w, move) {
          var tgt = this.homingTarget;
          var heldByOther = false;

          for (var hk of w.hooks) {
            if (hk !== this && (hk.grabbed === tgt || hk.side && hk.side.grabbed === tgt)) {
              heldByOther = true;
              break;
            }
          }

          if (tgt.dead || tgt.propId || heldByOther) {
            this.homingTarget = null;
            this.scarabActive = false;
            this.emptyRetract();
            return;
          }

          var prevTip = tipPosOf(this);
          this.len = Math.min(this.fixedPathLength, this.len + move);
          this.updatePathDirection();
          var tip = tipPosOf(this);
          var rr = tgt.r + w.clawRadiusOf(this.miner);

          if ((_crd && segPointDistSq === void 0 ? (_reportPossibleCrUseOfsegPointDistSq({
            error: Error()
          }), segPointDistSq) : segPointDistSq)(prevTip.x, prevTip.y, tip.x, tip.y, tgt.x, tgt.y) <= rr * rr) {
            this.grab(w, tgt);
            this.homingTarget = null;
            return;
          }

          if (this.len >= this.fixedPathLength - 1e-6) {
            this.homingTarget = null;
            this.scarabActive = false;
            this.emptyRetract();
          }
        }

        stepExtend(w, move) {
          var m = this.miner;
          var prevTip = tipPosOf(this);

          if (this.homingTarget) {
            this.stepHoming(w, move);
            return;
          }

          if (this.pathKind === 'worm' && this.pathPoints.length > 1) {
            this.len = Math.min((_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).maxLen, this.fixedPathLength, this.len + move);
            this.updatePathDirection();
          } else {
            this.len += move;
            if (this.len > (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).maxLen) this.len = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).maxLen;
          }

          var tip = tipPosOf(this); // 1) 岩浆改版：碰到火柱 → 设备过热 3 秒（不再烧断）

          if (w.lavaHit(tip.x, tip.y)) {
            if ((m.overheatT || 0) <= 0) {
              m.overheatT = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).overheatTime;
              w.sfx.burn();
              w.fx.burst(tip.x, tip.y, '#FF8A5A', 12, 140);
              w.fx.float(m.pivotX, m.pivotY + 58, '🔥 设备过热 3 秒!', '#FF8A5A', 20);
            }

            this.emptyRetract();
            return;
          } // 2) 磁力地形：钩道偏转（明显弯向磁心，需要预判）


          var zone = w.magnetAt(tip.x, tip.y);

          if (zone) {
            var zx = zone.x - tip.x,
                zy = zone.y - tip.y;
            var zd = Math.sqrt(zx * zx + zy * zy) || 1;
            this.dirx += zx / zd * 2.4 * (move / w.extSpeedOf(m));
            this.diry += zy / zd * 2.4 * (move / w.extSpeedOf(m));
            var nd = Math.sqrt(this.dirx * this.dirx + this.diry * this.diry) || 1;
            this.dirx /= nd;
            this.diry /= nd;
          } // 3) 磁力钩头技能：60px 内金属矿以 300px/s 拉向钩头（帧率无关）


          if (w.skillCount(m, 'magnetHook') > 0) {
            for (var i = 0; i < w.items.length; i++) {
              var it = w.items[i];
              if (it.dead || !it.visible) continue;
              var metal = it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL' || it.kind === 'diamond';
              if (!metal) continue;
              var d = (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
                error: Error()
              }), dist) : dist)(tip.x, tip.y, it.x, it.y);

              if (d < 60 && d > 6) {
                var pull = Math.min(300 * (move / w.extSpeedOf(m)), d - 4);
                it.x += (tip.x - it.x) / d * pull;
                it.y += (tip.y - it.y) / d * pull;
                if (it.node) it.node.setPosition(it.x, it.y, 0);
                if (Math.random() < 0.3) w.fx.burst(it.x, it.y, '#FFD24A', 1, 40, 2, 0);
              }
            }
          } // 4) 锯片钩爪：锯断途中碰到的铁链（对方眩晕 2 秒）


          if (w.skillCount(m, 'sawblade') > 0 && this.sawChains(w, prevTip, tip)) return; // 5) 物品碰撞（沿本帧扫过线段）

          if (this.grabItemAlong(w, prevTip.x, prevTip.y, tip.x, tip.y)) return; // 6) 钩爪互撞

          if (!this.isSide && this.hookHits(w, prevTip.x, prevTip.y, tip.x, tip.y)) return; // 7) 边界

          if (tip.y < w.bottom + 16 || tip.x < w.left + 8 || tip.x > w.right - 8 || this.len >= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).maxLen) {
            this.emptyRetract();
          }
        }
        /** 锯片：检测本帧扫过线段与其他钩爪的链线段相交，命中则锯断对方 */


        sawChains(w, from, to) {
          for (var i = 0; i < w.hooks.length; i++) {
            var other = w.hooks[i];
            if (other === this || other.isSide || other.miner === this.miner) continue;
            if (other.state === 'swing') continue; // 摆动中的短臂不锯

            var om = other.miner; // 对方链线段：矿工枢轴 → 钩头

            var oTip = tipPosOf(other);
            var hit = (_crd && segSegIntersect === void 0 ? (_reportPossibleCrUseOfsegSegIntersect({
              error: Error()
            }), segSegIntersect) : segSegIntersect)(from.x, from.y, to.x, to.y, om.pivotX, om.pivotY, oTip.x, oTip.y);
            if (!hit) continue; // 锯断：对方眩晕 2 秒，链断空回；拉回中的物品就地掉落

            var knockedIt = other.grabbed;

            if (knockedIt) {
              other.grabbed = null;
              knockedIt.x = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(oTip.x, w.left + 50, w.right - 50);
              knockedIt.y = (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
                error: Error()
              }), clamp) : clamp)(oTip.y, w.bottom + 70, 100);
              if (knockedIt.node) knockedIt.node.setPosition(knockedIt.x, knockedIt.y, 0);
              knockedIt.dropped = true;
            }

            other.emptyRetract();
            om.stunT = Math.max(om.stunT, 2);
            om.protectT = 1; // 被锯后也有短暂保护，防止连续锯

            w.sfx.clank();
            w.fx.burst(hit.x, hit.y, '#FFD24A', 14, 220, 3, 40);
            w.fx.sparks(hit.x, hit.y, '#FFC36B', 16, 260);
            w.fx.float(om.pivotX, om.pivotY + 60, '⚙️ 被锯断了! 眩晕 2s', '#FFD24A', 20);
            if (other.miner.isPlayer) this.miner && w.fx.shake(4, 0.15);
            return false; // 锯片不弹回，继续延伸
          }

          return false;
        }
        /** 返回 true 表示本次延伸已结束（抓取/爆炸/破冰/收回） */


        grabItemAlong(w, ax, ay, bx, by) {
          var m = this.miner;
          var clawR = w.clawRadiusOf(m);
          var segDx = bx - ax,
              segDy = by - ay;
          var segLen2 = segDx * segDx + segDy * segDy;
          var hits = [];

          for (var i = 0; i < w.items.length; i++) {
            var it = w.items[i];
            if (it.dead || !it.visible) continue; // 普通物品已被其他钩抓住时禁止二次抓取，让后续钩爪碰撞统一走打落结算。

            var heldByOther = false;

            for (var hk of w.hooks) {
              if (hk === this) continue;

              if (hk.grabbed === it || hk.side && hk.side.grabbed === it) {
                heldByOther = true;
                break;
              }
            }

            if (heldByOther) continue;
            if (this.grabbed === it) continue;
            var rr = it.r + clawR;
            var d2 = (_crd && segPointDistSq === void 0 ? (_reportPossibleCrUseOfsegPointDistSq({
              error: Error()
            }), segPointDistSq) : segPointDistSq)(ax, ay, bx, by, it.x, it.y); // 太空陨石双层判定：外壳（视觉轮廓）只触发漂浮，核心才可勾

            if (it.meteor) {
              var d = Math.sqrt(d2);
              var shellR = it.r + clawR + (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).meteorShellExpand;
              var coreR = Math.max(4, it.r - (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).meteorCoreShrink) + clawR * (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                error: Error()
              }), SPECIAL) : SPECIAL).meteorCoreClawMul;

              if (d <= shellR && d > coreR) {
                // 撞外壳：陨石获得 60~120px/s 的随机漂浮速度。
                if (!it.fvx && !it.fvy) {
                  var a = w.rng.range(0, Math.PI * 2);
                  var sp = (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                    error: Error()
                  }), SPECIAL) : SPECIAL).meteorDriftSpeed * w.rng.range(0.5, 1);
                  it.fvx = Math.cos(a) * sp;
                  it.fvy = Math.sin(a) * sp;
                } else {
                  var _a = w.rng.range(0, Math.PI * 2);

                  it.fvx = (it.fvx || 0) + Math.cos(_a) * 30;
                  it.fvy = (it.fvy || 0) + Math.sin(_a) * 30;
                }

                w.fx.float(it.x, it.y + it.r + 6, '💫', '#BFC8D8', 14);
                continue;
              }

              if (d > coreR) continue;
            } else if (d2 > rr * rr) {
              continue;
            }

            var u = segLen2 > 1e-6 ? (_crd && clamp === void 0 ? (_reportPossibleCrUseOfclamp({
              error: Error()
            }), clamp) : clamp)(((it.x - ax) * segDx + (it.y - ay) * segDy) / segLen2, 0, 1) : 0;
            hits.push({
              it,
              u
            });
          }

          if (hits.length === 0) return false;
          hits.sort((p, q) => p.u - q.u);

          for (var _i2 = 0; _i2 < hits.length; _i2++) {
            var _it2 = hits[_i2].it; // TNT：引爆

            if (_it2.kind === 'tnt') {
              w.explode(_it2.x, _it2.y, m);
              this.emptyRetract();
              return true;
            } // 熔岩柱：钩头撞上即打碎（内部钻石掉出），钩子弹回


            if (_it2.kind === 'lavaPillar') {
              w.smashLavaPillar(_it2);
              this.emptyRetract();
              return true;
            } // 冰封/渔网：第一钩破开


            if (_it2.frozen) {
              _it2.frozen = false;

              if (_it2.wrapKind === 'net') {
                w.sfx.iceBreak();
                w.fx.burst(_it2.x, _it2.y, '#8AC8B0', 12, 160);
                w.fx.float(_it2.x, _it2.y + _it2.r + 8, '扯开渔网!', '#8AC8B0', 18);
              } else {
                w.sfx.iceBreak();
                w.fx.burst(_it2.x, _it2.y, '#BEE9FF', 12, 160);
                w.fx.float(_it2.x, _it2.y + _it2.r + 8, '破冰!', '#BEE9FF', 18);
              } // 深海：这个包里藏着鱼叉枪 → 弹出成为可勾道具；整包同时散开


              if (_it2.harpoonPack) w.onHarpoonPackOpened(_it2);
              if (_it2.netBundleId !== undefined) w.openDeepseaNet(_it2.netBundleId);
              this.emptyRetract();
              return true;
            } // 鱼叉枪：命中折射，自动抓 120px 内另一个空闲物体


            if (this.harpoonActive && !this.harpoonUsed) {
              this.harpoonUsed = true;
              var best = null;
              var bd = 1e9;

              for (var o of w.items) {
                if (o === _it2 || o.dead || !o.visible || o.propId) continue;
                if (o.kind === 'tnt' || o.kind === 'lavaPillar' || o.frozen) continue;
                var _heldByOther = false;

                for (var _hk of w.hooks) {
                  if (_hk === this) continue;

                  if (_hk.grabbed === o || _hk.side && _hk.side.grabbed === o) {
                    _heldByOther = true;
                    break;
                  }
                }

                if (_heldByOther) continue;

                var _d = (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
                  error: Error()
                }), dist) : dist)(_it2.x, _it2.y, o.x, o.y);

                if (_d <= (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
                  error: Error()
                }), SPECIAL) : SPECIAL).harpoonSearchR && _d < bd) {
                  bd = _d;
                  best = o;
                }
              }

              w.fx.float(_it2.x, _it2.y + _it2.r + 8, best ? '🔱 折射!' : '🔱 直接抓取!', '#7AE8FF', 18);
              if (best) w.fx.flashPath([{
                x: ax,
                y: ay
              }, {
                x: _it2.x,
                y: _it2.y
              }, {
                x: best.x,
                y: best.y
              }], '#7AE8FF');
              this.grab(w, best || _it2);
              return true;
            } // 穿石钻头：每次出钩击碎一块岩石，产生火花并继续直取后方目标


            var isRock = _it2.kind === 'rockS' || _it2.kind === 'rockL';

            if (isRock && this.drillLeft > 0) {
              this.drillLeft--;
              w.removeItem(_it2);
              w.sfx.clank();
              w.fx.sparks(_it2.x, _it2.y, '#FFC36B', 16, 260);
              w.fx.burst(_it2.x, _it2.y, '#78838C', 10, 150, 4, 180);
              w.fx.float(_it2.x, _it2.y + _it2.r + 10, '🛠️ 击碎!', '#FFFFFF', 20);
              continue;
            }

            this.grab(w, _it2);
            return true;
          }

          return false;
        }
        /** 抓取物品 */


        grab(w, it) {
          var m = this.miner;

          if (this.scarabActive && this.homingTarget === it) {
            m.scarabLeft = Math.max(0, (m.scarabLeft || 0) - 1);
          } // 岩浆正增益「钻石之手」：成功抓到任意可抓物品都转化并消耗一次。


          if ((m.transmuteLeft || 0) > 0 && !it.propId && it.kind !== 'lavaPillar') {
            m.transmuteLeft = (m.transmuteLeft || 1) - 1;
            it.kind = 'diamond';
            it.r = 12;
            it.value = Math.max(360, Math.round(it.value * (_crd && SPECIAL === void 0 ? (_reportPossibleCrUseOfSPECIAL({
              error: Error()
            }), SPECIAL) : SPECIAL).transmuteMul));
            it.weight = 0.5;
            it.goldTint = false;
            it.goldMole = false;
            it.frozen = false;
            it.wrapKind = undefined;
            it.meteor = false;
            (_crd && redrawItem === void 0 ? (_reportPossibleCrUseOfredrawItem({
              error: Error()
            }), redrawItem) : redrawItem)(it);
            w.fx.float(it.x, it.y + it.r + 10, '💎 点石成钻!', '#5AE0FF', 20);
          } // 点石成金


          if ((it.kind === 'rockS' || it.kind === 'rockL') && it.goldTint === false && w.skillCount(m, 'midas') > 0 && w.rng.chance(0.5)) {
            it.goldTint = true;
            it.value = it.kind === 'rockS' ? 120 : 220;
            w.fx.float(it.x, it.y + it.r + 8, '点石成金!', '#FFD24A', 18);
          }

          it.vx = 0;
          this.grabbed = it;
          this.state = 'pull';
          w.sfx.grab();
          w.fx.burst(it.x, it.y, '#FFF2B8', 5, 90); // AI 抢矿气泡

          if (!m.isPlayer && (it.value >= 500 || it.goldMole)) {
            if (w.rng.chance(0.4)) w.bubble(m, '谢啦兄弟 😎');
          }
        }
        /** 上交结算 */


        deliver(w) {
          var m = this.miner;
          var it = this.grabbed;
          this.grabbed = null;
          this.state = 'empty';
          if (!it) return;
          var tp = tipPosOf(this);
          var v = it.value; // 特殊关卡道具：勾中即触发（不加分，与幸运袋同路径）

          if (it.propId) {
            w.removeItem(it);
            w.onSpecialPropTriggered(m, it.propId, tp.x, tp.y);
            return;
          }

          if (it.kind === 'bag') {
            w.removeItem(it);
            w.grantBag(m, tp.x, tp.y);
            return;
          }

          if (it.kind === 'diamond') {
            v = Math.round(v * Math.pow(1.35, w.skillCount(m, 'gemLover')));
          } // 拾荒者：掉落在地的物品价值 +25%/层


          if (it.dropped) {
            v = Math.round(v * (1 + 0.25 * w.skillCount(m, 'scavenger')));
          } // 幽灵宝库：现身期价值翻倍
          // 幽灵宝库：宝箱在现身状态被勾中带回 → 价值翻倍（仅幽灵关）


          if (it.kind === 'chest' && it.visible && w.ghostBonus) {
            v *= 2;
            w.fx.float(tp.x, tp.y + 52, '👻 现身奖励 ×2!', '#8AE8B0', 24);
          } // 暴击


          var critN = w.skillCount(m, 'crit');
          var crit = false;

          if (critN > 0 && w.rng.chance(Math.min(0.8, 0.2 * critN))) {
            v *= 2;
            crit = true;
          }

          w.removeItem(it);
          w.addScore(m, v, tp.x, tp.y);
          if (crit) w.fx.float(tp.x, tp.y + 30, '暴击 x2!', '#FF6A4A', 24); // AI 语气泡

          if (!m.isPlayer) {
            if (v <= 30 && w.rng.chance(0.3)) w.bubble(m, '救命太重了 😭');else if (v >= 500 && w.rng.chance(0.35)) w.bubble(m, '美滋滋 😝');
          }
        }
        /** 钩爪互撞检测（extend 的钩子攻击其他钩爪） */


        hookHits(w, ax, ay, bx, by) {
          var clawR = w.clawRadiusOf(this.miner);
          var atkR = clawR * (w.skillCount(this.miner, 'pierce') > 0 ? 1.4 : 1);

          for (var i = 0; i < w.hooks.length; i++) {
            var other = w.hooks[i];
            if (other === this || other.isSide) continue;
            if (other.state !== 'extend' && other.state !== 'pull' && other.state !== 'empty') continue; // 正在被自己副钩拉取的物品钩不在互撞考虑内（副钩不参与互撞）

            var otp = tipPosOf(other);
            var rr = atkR + clawR;
            if ((_crd && segPointDistSq === void 0 ? (_reportPossibleCrUseOfsegPointDistSq({
              error: Error()
            }), segPointDistSq) : segPointDistSq)(ax, ay, bx, by, otp.x, otp.y) > rr * rr) continue;

            if (other.state === 'extend') {
              // 双钩对撞：双方空钩弹回
              var mid = {
                x: (ax + bx) / 2,
                y: (ay + by) / 2
              };
              w.sfx.clank();
              w.fx.burst(mid.x, mid.y, '#FFFFFF', 12, 200, 3, 60);
              w.fx.float(mid.x, mid.y + 20, '铛!', '#FFFFFF', 22);
              if (w.skillCount(this.miner, 'wristband') > 0) this.wristFast = true;
              other.wristFast = w.skillCount(other.miner, 'wristband') > 0;
              this.emptyRetract();
              other.emptyRetract();
              return true;
            } // 对方拉回中：尝试打落


            var knocked = w.onKnockAttempt(this, other);

            if (!knocked) {
              // 被格挡：自己弹回
              this.emptyRetract();
              return true;
            } // 顺手牵羊已转为拉回；普通打落必须结束本次出钩，重新出钩才能拾取掉落物。


            if (this.state !== 'extend') return true;
            this.emptyRetract();
            return true;
          }

          return false;
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=70bd2ec61bd58d5755b34153a4db41e8759d86df.js.map