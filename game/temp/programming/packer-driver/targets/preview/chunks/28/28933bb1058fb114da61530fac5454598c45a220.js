System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, HOOK, SPECIAL_PROPS, angleTo, dist, rayCircle, swingTimeToReach, AIController, _crd;

  function _reportPossibleCrUseOfAIProfile(extras) {
    _reporterNs.report("AIProfile", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHOOK(extras) {
    _reporterNs.report("HOOK", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfSPECIAL_PROPS(extras) {
    _reporterNs.report("SPECIAL_PROPS", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfangleTo(extras) {
    _reporterNs.report("angleTo", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdist(extras) {
    _reporterNs.report("dist", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfrayCircle(extras) {
    _reporterNs.report("rayCircle", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfswingTimeToReach(extras) {
    _reporterNs.report("swingTimeToReach", "../core/Mathx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfHook(extras) {
    _reporterNs.report("Hook", "./Models", _context.meta, extras);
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

  _export("AIController", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      HOOK = _unresolved_2.HOOK;
      SPECIAL_PROPS = _unresolved_2.SPECIAL_PROPS;
    }, function (_unresolved_3) {
      angleTo = _unresolved_3.angleTo;
      dist = _unresolved_3.dist;
      rayCircle = _unresolved_3.rayCircle;
      swingTimeToReach = _unresolved_3.swingTimeToReach;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "51e56joWKZP6opjhh3OAUy7", "AI", undefined);

      /**
       * AI 控制器：状态机 + 读指令拦截器。
       * - 常规挖矿：在可达扇区里按「价值 / 耗时」挑目标，摆到瞄准角就出钩
       * - 读指令：玩家出钩瞬间按难度概率触发，射线预判落点，可行则抢矿或半路撞击
       * - 拉回打落：玩家拉回高价值物品时连续解算拦截点，摆到拦截角出钩打落
       */
      _export("AIController", AIController = class AIController {
        constructor(m, prof, firstIdle) {
          this.m = void 0;
          this.prof = void 0;
          this.planTheta = null;
          this.lastTheta = 0;
          this.idleT = void 0;
          this.replanT = 0;
          this.m = m;
          this.prof = prof;
          this.idleT = firstIdle;
        }

        reset() {
          this.planTheta = null;
          this.replanT = 0;
          this.idleT = 0.3;
        }
        /** 每帧调用（在钩爪 update 之后） */


        update(w, dt) {
          var m = this.m;
          var h = m.hook;
          if (m.isPlayer) return;

          if (m.jamT > 0 || (m.mummyT || 0) > 0 || (m.overheatT || 0) > 0) {
            this.planTheta = null; // 被干扰、缠住或过热时无法瞄准

            this.lastTheta = h.theta;
            return;
          }

          if (h.state !== 'swing' || m.stunT > 0) {
            this.lastTheta = h.theta;
            return;
          } // 1) 已有计划：等待摆动穿过瞄准角


          if (this.planTheta !== null) {
            var a = this.lastTheta,
                b = h.theta,
                p = this.planTheta;
            var crossed = a < p && b >= p || a > p && b <= p || Math.abs(b - p) < 1e-4;
            this.lastTheta = h.theta;

            if (crossed) {
              var fireTheta = this.planTheta;
              this.planTheta = null;
              h.fire(w, fireTheta);
            }

            return;
          }

          this.lastTheta = h.theta; // 2) 拉回途中打落（策略 B）：低频重解算

          this.replanT -= dt;

          if (this.replanT <= 0) {
            this.replanT = 0.25;
            var knockTheta = this.solvePullIntercept(w);

            if (knockTheta !== null) {
              this.planTheta = knockTheta;
              return;
            }
          } // 3) 常规选矿


          this.idleT -= dt;

          if (this.idleT <= 0) {
            var aim = this.chooseTarget(w);

            if (aim !== null) {
              this.planTheta = aim;
            } else {
              this.idleT = 0.25;
            }
          }
        }
        /** 读指令：任何钩爪出钩时调用（对抗模式含 AI 互读；内部跳过自己） */


        onFireAny(w, snap) {
          var m = this.m;
          if (snap.hook.miner === m) return; // 不读自己的指令

          var h = m.hook;
          if (m.isPlayer || h.state !== 'swing' || m.jamT > 0 || m.stunT > 0 || (m.mummyT || 0) > 0 || (m.overheatT || 0) > 0) return;
          if (!w.rng.chance(this.prof.readProb)) return;
          if (this.planTheta !== null) return;
          var react = w.rng.range(this.prof.reactMin, this.prof.reactMax);
          w.schedule(react, () => {
            var hh = m.hook;
            if (m.jamT > 0 || hh.state !== 'swing' || m.stunT > 0 || (m.mummyT || 0) > 0 || (m.overheatT || 0) > 0) return; // 射线预判玩家落点

            var best = null;
            var bestT = 1e9;
            var clawR = w.clawRadiusOf(snap.hook.miner);

            for (var i = 0; i < w.items.length; i++) {
              var it = w.items[i];
              if (it.dead || !it.visible) continue;
              if (it.spawnGuard !== undefined && it.spawnGuard > 0) continue; // 入场保护不抢

              var t = (_crd && rayCircle === void 0 ? (_reportPossibleCrUseOfrayCircle({
                error: Error()
              }), rayCircle) : rayCircle)(snap.pivotX, snap.pivotY, snap.dirx, snap.diry, it.x, it.y, it.r + clawR);

              if (t >= 0 && t < bestT) {
                bestT = t;
                best = it;
              }
            }

            if (!best || best.value < this.prof.knockValue) return; // 策略 A：抢在玩家之前勾中 / 半路撞击

            var tHit = Math.max(0.05, (bestT - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) / snap.extSpeed);
            var thetaItem = (_crd && angleTo === void 0 ? (_reportPossibleCrUseOfangleTo({
              error: Error()
            }), angleTo) : angleTo)(m.pivotX, m.pivotY, best.x, best.y);

            if (Math.abs(thetaItem) < (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).swingAmp - 3 * Math.PI / 180) {
              var reach = (_crd && swingTimeToReach === void 0 ? (_reportPossibleCrUseOfswingTimeToReach({
                error: Error()
              }), swingTimeToReach) : swingTimeToReach)(m.swingOmega * m.swingT, (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).swingAmp, m.swingOmega, thetaItem);

              if (reach) {
                var extT = Math.max(0, (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
                  error: Error()
                }), dist) : dist)(m.pivotX, m.pivotY, best.x, best.y) - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                  error: Error()
                }), HOOK) : HOOK).armLen) / w.extSpeedOf(m);

                if (reach.time + extT <= tHit + 0.08) {
                  var err = w.rng.gauss(0, this.prof.interceptErrDeg * Math.PI / 180);
                  this.planTheta = thetaItem + err;
                  return;
                }
              }
            } // 够不到落点：尝试半路撞玩家钩子（沿线段前段取样）


            for (var s = 0.06; s < tHit; s += 0.06) {
              var px = snap.pivotX + snap.dirx * ((_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).armLen + snap.extSpeed * s);
              var py = snap.pivotY + snap.diry * ((_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).armLen + snap.extSpeed * s);
              var th = (_crd && angleTo === void 0 ? (_reportPossibleCrUseOfangleTo({
                error: Error()
              }), angleTo) : angleTo)(m.pivotX, m.pivotY, px, py);
              if (Math.abs(th) >= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).swingAmp - 3 * Math.PI / 180) continue;

              var _reach = (_crd && swingTimeToReach === void 0 ? (_reportPossibleCrUseOfswingTimeToReach({
                error: Error()
              }), swingTimeToReach) : swingTimeToReach)(m.swingOmega * m.swingT, (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).swingAmp, m.swingOmega, th);

              if (!_reach) continue;

              var _extT = Math.max(0, (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
                error: Error()
              }), dist) : dist)(m.pivotX, m.pivotY, px, py) - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).armLen) / w.extSpeedOf(m);

              if (_reach.time + _extT <= s + 0.05) {
                var _err = w.rng.gauss(0, this.prof.interceptErrDeg * Math.PI / 180);

                this.planTheta = th + _err;
                return;
              }
            }
          });
        }
        /** 策略 B：解算对所有拉回中钩爪的拦截角（1v3 互斗，AI 之间也互相打落） */


        solvePullIntercept(w) {
          var m = this.m;
          var victims = w.hooks.filter(h => h !== m.hook && !h.isSide);

          for (var ph of victims) {
            var theta = this.solveVictim(w, ph);
            if (theta !== null) return theta;
          }

          return null;
        }

        solveVictim(w, ph) {
          var m = this.m;
          if (ph.state !== 'pull' || !ph.grabbed) return null;
          if (ph.grabbed.value < this.prof.knockValue) return null; // 霸体/护盾目标不打（避免白费）

          var vm = ph.miner;
          if (vm.protectT > 0 || vm.shieldFires > 0 || w.skillCount(vm, 'unyield') > 0) return null;
          var pullSp = w.pullSpeedOf(vm, ph.grabbed, ph);

          for (var t = 0.05; t <= 3.0; t += 0.05) {
            var lenP = Math.max((_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen, ph.len - pullSp * t);
            var px = vm.pivotX + ph.dirx * lenP;
            var py = vm.pivotY + ph.diry * lenP;
            var th = (_crd && angleTo === void 0 ? (_reportPossibleCrUseOfangleTo({
              error: Error()
            }), angleTo) : angleTo)(m.pivotX, m.pivotY, px, py);
            if (Math.abs(th) >= (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).swingAmp - 2 * Math.PI / 180) continue;
            var reach = (_crd && swingTimeToReach === void 0 ? (_reportPossibleCrUseOfswingTimeToReach({
              error: Error()
            }), swingTimeToReach) : swingTimeToReach)(m.swingOmega * m.swingT, (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).swingAmp, m.swingOmega, th);
            if (!reach) continue;
            var extT = Math.max(0, (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
              error: Error()
            }), dist) : dist)(m.pivotX, m.pivotY, px, py) - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) / w.extSpeedOf(m);

            if (reach.time + extT <= t + 0.06) {
              return th + w.rng.gauss(0, this.prof.interceptErrDeg * Math.PI / 180);
            }
          }

          return null;
        }
        /** 常规选矿：返回瞄准角或 null */


        chooseTarget(w) {
          var m = this.m;
          var amp = (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
            error: Error()
          }), HOOK) : HOOK).swingAmp;
          var cands = [];
          var mistake = w.rng.chance(this.prof.mistakeRate);

          for (var i = 0; i < w.items.length; i++) {
            var _ref;

            var it = w.items[i];
            if (it.dead || !it.visible) continue; // 运矿入场保护：新矿 1 秒内 AI 不选，留给玩家先手窗口

            if (it.spawnGuard !== undefined && it.spawnGuard > 0) continue;
            var isBad = it.kind === 'tnt' || it.kind === 'rockS' || it.kind === 'rockL' || it.kind === 'lavaPillar'; // 正增益道具 AI 不主动勾（留给玩家），负增益伪价值会自然吸引 AI 误触

            if (it.propId && (_ref = (_crd && SPECIAL_PROPS === void 0 ? (_reportPossibleCrUseOfSPECIAL_PROPS({
              error: Error()
            }), SPECIAL_PROPS) : SPECIAL_PROPS)[it.propId]) != null && _ref.positive) continue;
            if (isBad && !mistake) continue;
            if (!isBad && mistake) continue; // 已被任何钩抓住的物品（含副钩）不再作为目标

            var taken = false;

            for (var k = 0; k < w.hooks.length; k++) {
              var hk = w.hooks[k];

              if (hk.grabbed === it || hk.side && hk.side.grabbed === it) {
                taken = true;
                break;
              }
            }

            if (taken) continue; // 预判提前量（地鼠 / 带上物品）

            var tx = it.x;

            if (it.vx !== 0) {
              var d0 = (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
                error: Error()
              }), dist) : dist)(m.pivotX, m.pivotY, it.x, it.y);
              var lead = Math.max(0, d0 - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
                error: Error()
              }), HOOK) : HOOK).armLen) / w.extSpeedOf(m);
              tx = it.x + it.vx * lead;
            }

            var th = (_crd && angleTo === void 0 ? (_reportPossibleCrUseOfangleTo({
              error: Error()
            }), angleTo) : angleTo)(m.pivotX, m.pivotY, tx, it.y);
            if (Math.abs(th) >= amp - 4 * Math.PI / 180) continue;
            var d = (_crd && dist === void 0 ? (_reportPossibleCrUseOfdist({
              error: Error()
            }), dist) : dist)(m.pivotX, m.pivotY, tx, it.y);
            var tExt = Math.max(0.05, d - (_crd && HOOK === void 0 ? (_reportPossibleCrUseOfHOOK({
              error: Error()
            }), HOOK) : HOOK).armLen) / w.extSpeedOf(m);
            var tPull = d / w.pullSpeedOf(m, it, m.hook);
            var val = it.value;
            if (it.frozen) val *= 0.5;
            if (it.kind === 'bag') val = 320;
            if (it.kind === 'chest') val = 900;
            var score = val / (tExt + tPull + 0.5);
            cands.push({
              it,
              theta: th,
              score
            });
          }

          if (cands.length === 0) return null;
          var chosen = cands[0];

          if (this.prof.greedy >= 0.8) {
            for (var c of cands) if (c.score > chosen.score) chosen = c;
          } else if (this.prof.greedy >= 0.4) {
            cands.sort((a, b) => b.score - a.score);
            chosen = cands[Math.min(cands.length - 1, Math.floor(w.rng.next() * 3))];
          } else {
            // 低难度：按分数加权随机
            var sum = 0;

            for (var _c of cands) sum += _c.score;

            var r = w.rng.next() * sum;

            for (var _c2 of cands) {
              r -= _c2.score;

              if (r <= 0) {
                chosen = _c2;
                break;
              }
            }
          }

          var wormMul = w.magmaWormT > 0 ? 2 : 1; // 岩浆虫：AI 瞄准误差翻倍作为等效惩罚

          var err = w.rng.gauss(0, this.prof.aimErrDeg * wormMul * Math.PI / 180);
          return chosen.theta + err;
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=28933bb1058fb114da61530fac5454598c45a220.js.map