System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, UiKit, redrawItem, drawSpecialAmbient, TerrainManager, _crd;

  function _reportPossibleCrUseOfTerrainKind(extras) {
    _reporterNs.report("TerrainKind", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRng(extras) {
    _reporterNs.report("Rng", "../core/Rng", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItemEntity(extras) {
    _reporterNs.report("ItemEntity", "./Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "../ui/UiKit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfredrawItem(extras) {
    _reporterNs.report("redrawItem", "./ItemView", _context.meta, extras);
  }

  function _reportPossibleCrUseOfdrawSpecialAmbient(extras) {
    _reporterNs.report("drawSpecialAmbient", "../ui/SpecialScenery", _context.meta, extras);
  }

  _export("TerrainManager", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
    }, function (_unresolved_2) {
      UiKit = _unresolved_2.UiKit;
    }, function (_unresolved_3) {
      redrawItem = _unresolved_3.redrawItem;
    }, function (_unresolved_4) {
      drawSpecialAmbient = _unresolved_4.drawSpecialAmbient;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "7920eUngthJqpTsd86tmGro", "Terrain", undefined);

      __checkObsolete__(['Graphics', 'Node']);

      /** 地形给宿主的回调：烧毁物品折算、物品注册等 */

      /**
       * 地形行为：传送带 / 熔岩 / 磁力 / 幽灵（冰封在生成时决定冻结，无运行时行为）
       * 静态背景由 LevelScreen 绘制，这里只负责动态层与查询接口。
       */
      _export("TerrainManager", TerrainManager = class TerrainManager {
        constructor(kind, parent, rng, left, right, bottom) {
          this.kind = void 0;
          this.belts = [];
          this.magnets = [];
          this.gDyn = void 0;
          this.gSand = null;
          this.gDeepNet = null;
          this.deepseaNets = [];
          this.rng = void 0;
          this.left = void 0;
          this.right = void 0;
          this.bottom = void 0;
          this.time = 0;
          this.host = null;

          /** 沙漠：沙面 y（由 LevelState 每帧同步，用于绘制沙层遮罩） */
          this.sandLineY = 0;
          // 熔岩状态机（改版：火柱过热 → 熄灭形成熔岩柱）
          this.lavaState = 'idle';
          this.lavaT = 1.0;
          this.lavaX = 0;
          this.lavaH = 0;
          this.lavaMaxH = 180;
          this.lavaBurned = false;
          this.lavaPillarT = 0;
          // 传送带运矿计时
          this.beltSpawnT = 2.5;
          // 飞碟状态（space）：patrol 巡逻 / beam 锁定 / lift 带走上升 / gone 等待重现
          this.ufoState = 'patrol';
          this.ufoX = 0;
          this.ufoY = 130;
          this.ufoT = 0;
          this.ufoBeamX = 0;
          this.ufoBeamY = 0;
          this.ufoItems = [];
          this.kind = kind;
          this.rng = rng;
          this.left = left;
          this.right = right;
          this.bottom = bottom;
          this.gDyn = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(parent, 0, 0);

          if (kind === 'belt') {
            const vx = rng.chance(0.5) ? 45 : -45;
            this.belts.push({
              y: -60,
              h: 56,
              vx,
              x0: left + 60,
              x1: right - 60
            }); // 双带必开：两条方向相反的传送带是本关标志

            this.belts.push({
              y: -190,
              h: 56,
              vx: -vx,
              x0: left + 60,
              x1: right - 60
            });
            this.beltSpawnT = 1.0; // 开局快点来第一车矿
          }

          if (kind === 'magnet') {
            const n = 2;

            for (let i = 0; i < n; i++) {
              this.magnets.push({
                x: left + (right - left) * (0.28 + 0.44 * i) + rng.range(-60, 60),
                y: rng.range(-150, -270),
                r: 105
              });
            }
          }

          if (kind === 'lava') {
            this.lavaX = rng.range(left + 120, right - 120);
          }
        }

        update(dt, items) {
          this.time += dt; // 传送带

          for (let i = 0; i < this.belts.length; i++) {
            const b = this.belts[i];

            for (let j = 0; j < items.length; j++) {
              const it = items[j];
              if (it.dead) continue;
              const onBelt = Math.abs(it.y - b.y) < b.h / 2 + 6;

              if (onBelt && it.kind !== 'mole') {
                it.x += b.vx * dt; // 到带尽头：掉落到带旁地面，仍可勾取

                if (it.x < b.x0 + it.r || it.x > b.x1 - it.r) {
                  it.x = Math.max(b.x0 + it.r, Math.min(b.x1 - it.r, it.x));
                  it.y = b.y + b.h / 2 + 34;
                  if (it.node) it.node.setPosition(it.x, it.y, 0);
                } else if (it.node) {
                  it.node.setPosition(it.x, it.y, 0);
                }
              }
            }
          } // 传送带运矿：每 2~3 秒运来一个新矿


          if (this.kind === 'belt' && this.belts.length > 0 && this.host) {
            this.beltSpawnT -= dt;

            if (this.beltSpawnT <= 0) {
              this.beltSpawnT = this.rng.range(2, 3);
              const b = this.belts[this.rng.int(0, this.belts.length - 1)]; // 带上矿太多就先不运

              let onBelt = 0;

              for (const it of items) {
                if (!it.dead && Math.abs(it.y - b.y) < b.h / 2 + 6) onBelt++;
              }

              if (onBelt < 8) {
                const roll = this.rng.next();
                const kind = roll < 0.62 ? 'goldS' : roll < 0.92 ? 'goldM' : 'diamond';
                const x = b.vx > 0 ? b.x0 + 34 : b.x1 - 34; // y 精确压在带中心线：生成即随带移动

                this.host.onBeltSpawnItem(kind, x, b.y, b.vx);
              }
            }
          } // 岩浆改版状态机（idle → warn 1s → rise 0.6s → hold 1.2s → fall 0.4s → pillar 硬柱 8s）


          if (this.kind === 'lava') {
            this.lavaT -= dt;

            if (this.lavaT <= 0) {
              if (this.lavaState === 'idle') {
                this.lavaState = 'warn';
                this.lavaT = 1.0;
                this.lavaX = this.rng.range(this.left + 120, this.right - 120);
                this.lavaBurned = false;
              } else if (this.lavaState === 'warn') {
                this.lavaState = 'rise';
                this.lavaT = 0.6;
              } else if (this.lavaState === 'rise') {
                this.lavaState = 'hold';
                this.lavaT = 1.2;
              } else if (this.lavaState === 'hold') {
                this.lavaState = 'fall';
                this.lavaT = 0.4;
              } else if (this.lavaState === 'fall') {
                // 火柱熄灭 → 形成硬质熔岩柱（内含钻石）
                this.lavaState = 'pillar';
                this.lavaT = 8;
                if (this.host) this.host.onLavaPillarFormed(this.lavaX);
              } else {
                this.lavaState = 'idle';
                this.lavaT = this.rng.range(0.8, 1.6);
              }
            }

            if (this.lavaState === 'warn') this.lavaH = 0;else if (this.lavaState === 'rise') this.lavaH = this.lavaMaxH * (1 - this.lavaT / 0.6);else if (this.lavaState === 'hold') this.lavaH = this.lavaMaxH;else if (this.lavaState === 'fall') this.lavaH = this.lavaMaxH * (this.lavaT / 0.4);else this.lavaH = 0; // 喷发（hold）阶段：烧毁柱顶正上方小范围物品（一次性）

            if (this.lavaState === 'hold' && this.lavaH > 120 && !this.lavaBurned && this.host) {
              this.lavaBurned = true;

              for (const it of items) {
                if (it.dead || it.propId) continue;
                const dx = Math.abs(it.x - this.lavaX);
                const dy = Math.abs(it.y - (this.bottom + this.lavaMaxH * 0.8));

                if (dx < 40 && dy < 50) {
                  this.host.onLavaBurnItem(it);
                }
              }
            }
          } // 飞碟（space）：巡逻 / 被唤醒后的锁定光锥 / 打包带走 / 离场重现


          if (this.kind === 'space') {
            this.updateUfo(dt, items);
          } // 磁力区：金属矿强吸 70px/s，石头轻微排斥


          if (this.kind === 'magnet') {
            for (let j = 0; j < items.length; j++) {
              const it = items[j];
              if (it.dead) continue;
              const isGold = it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL';
              const isRock = it.kind === 'rockS' || it.kind === 'rockL';
              if (!isGold && !isRock) continue;

              for (let k = 0; k < this.magnets.length; k++) {
                const z = this.magnets[k];
                const dx = z.x - it.x,
                      dy = z.y - it.y;
                const d2 = dx * dx + dy * dy;

                if (d2 < z.r * z.r && d2 > 100) {
                  const d = Math.sqrt(d2);
                  const falloff = 1 - d / z.r;

                  if (isGold) {
                    const pull = 70 * (0.4 + 0.6 * falloff) * dt;
                    it.x += dx / d * pull;
                    it.y += dy / d * pull;
                  } else {
                    // 石头被排斥（推离磁心）
                    const push = 30 * falloff * dt;
                    it.x -= dx / d * push;
                    it.y -= dy / d * push;
                  }

                  if (it.node) it.node.setPosition(it.x, it.y, 0);
                }
              }
            }
          } // 幽灵宝箱相位


          if (this.kind === 'ghost') {
            for (let j = 0; j < items.length; j++) {
              const it = items[j];
              if (it.dead || it.kind !== 'chest') continue;
              it.ghostT += dt;
              const vis = it.ghostT % 4.8 < 3.2;

              if (vis !== it.visible) {
                it.visible = vis;
                (_crd && redrawItem === void 0 ? (_reportPossibleCrUseOfredrawItem({
                  error: Error()
                }), redrawItem) : redrawItem)(it);
              }
            }
          }

          this.redrawDynamic();
        }

        gDiAMarker(x, y) {
          this.gDyn.circle(x, y, 12);
          this.gDyn.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).color('#FFD24A', 90);
          this.gDyn.fill();
        }
        /** 钩头是否被岩浆烧到 */


        lavaHit(x, y) {
          if (this.kind !== 'lava' || this.lavaH <= 2) return false;
          return Math.abs(x - this.lavaX) < 36 && y < this.bottom + this.lavaH && y > this.bottom - 20;
        }

        beltAt(y) {
          for (let i = 0; i < this.belts.length; i++) {
            const b = this.belts[i];
            if (Math.abs(y - b.y) < b.h / 2 + 6) return b;
          }

          return null;
        }

        magnetAt(x, y) {
          for (let i = 0; i < this.magnets.length; i++) {
            const z = this.magnets[i];
            const dx = x - z.x,
                  dy = y - z.y;
            if (dx * dx + dy * dy < z.r * z.r) return z;
          }

          return null;
        }
        /** 飞碟被勾中唤醒：锁定金矿密集点 → 光锥 → 打包带走 → 离场 → 20 秒后重现 */


        startUfoRaid(fromX, fromY) {
          if (this.kind !== 'space') return;
          this.ufoState = 'beam';
          this.ufoX = fromX;
          this.ufoY = fromY;
          this.ufoT = 0;
          this.ufoBeamX = 0;
          this.ufoBeamY = 0;
          this.ufoItems = [];
        }

        updateUfo(dt, items) {
          // 巡逻本体由 LevelState 的可勾道具绘制，这里只处理唤醒后的光锥与搬运。
          if (this.ufoState === 'patrol' || this.ufoState === 'gone') return;
          this.ufoT += dt;

          if (this.ufoState === 'beam') {
            if (this.ufoBeamX === 0 && this.ufoBeamY === 0) this.chooseUfoTarget(items); // 飞往锁定的矿簇上方，同时展开牵引光锥。

            this.ufoX += (this.ufoBeamX - this.ufoX) * Math.min(1, dt * 5);
            this.ufoY += (this.ufoBeamY + 170 - this.ufoY) * Math.min(1, dt * 5);

            if (this.ufoT >= 0.6) {
              this.ufoItems = items.filter(it => {
                if (it.dead || it.propId) return false;
                const isVal = it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL' || it.kind === 'diamond';
                const dx = it.x - this.ufoBeamX,
                      dy = it.y - this.ufoBeamY;
                return isVal && dx * dx + dy * dy < 150 * 150;
              });
              this.ufoState = 'lift';
              this.ufoT = 0;
            }
          } else if (this.ufoState === 'lift') {
            if (this.ufoT < 1.5) {
              for (const it of this.ufoItems) {
                if (it.dead) continue;
                it.y -= 400 * dt;
                it.x += (this.ufoX - it.x) * 3 * dt;
                if (it.node) it.node.setPosition(it.x, it.y, 0);
              }
            } else if (this.ufoT >= 1.5 && this.ufoItems.length > 0) {
              if (this.host) for (const it of this.ufoItems) this.host.onUfoTakeItem(it);
              this.ufoItems = [];
            }

            if (this.ufoT >= 2.2) {
              this.ufoState = 'gone';
              this.ufoT = 0;
              this.ufoBeamX = 0;
              this.ufoBeamY = 0;
            }
          }
        }

        chooseUfoTarget(items) {
          let bx = 0,
              by = this.bottom + 160,
              bv = -1;

          for (let sx = this.left + 150; sx <= this.right - 150; sx += 120) {
            let v = 0,
                cy = 0,
                n = 0;

            for (const it of items) {
              if (it.dead || !it.visible || it.propId) continue;
              const isVal = it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL' || it.kind === 'diamond';
              if (!isVal || Math.abs(it.x - sx) >= 150) continue;
              v += it.value;
              cy += it.y;
              n++;
            }

            if (v > bv && n > 0) {
              bv = v;
              bx = sx;
              by = cy / n;
            }
          }

          this.ufoBeamX = bx;
          this.ufoBeamY = by;
        }

        redrawDynamic() {
          const g = this.gDyn;
          g.clear();
          (_crd && drawSpecialAmbient === void 0 ? (_reportPossibleCrUseOfdrawSpecialAmbient({
            error: Error()
          }), drawSpecialAmbient) : drawSpecialAmbient)(g, this.kind, this.time, this.left, this.right, this.bottom); // 传送带：底带 + 动态箭头 + 洞口标记

          for (let i = 0; i < this.belts.length; i++) {
            const b = this.belts[i];
            g.rect(b.x0, b.y - b.h / 2, b.x1 - b.x0, b.h);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#263138');
            g.fill();
            g.lineWidth = 3;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#7A898D');
            g.stroke();
            g.rect(b.x0 + 4, b.y - b.h / 2 + 5, b.x1 - b.x0 - 8, b.h - 10);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#172126');
            g.fill();

            for (let x = b.x0 + 75; x < b.x1 - 30; x += 230) {
              g.moveTo(x, b.y - b.h / 2);
              g.lineTo(x - 22, b.y - b.h / 2 - 48);
              g.lineTo(x + 22, b.y - b.h / 2 - 48);
              g.lineTo(x, b.y - b.h / 2);
              g.lineWidth = 4;
              g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#59676B', 210);
              g.stroke();
            }

            const spacing = 46;
            const w = b.x1 - b.x0;
            const n = Math.floor(w / spacing);
            const off = this.time * Math.abs(b.vx) % spacing * Math.sign(b.vx);

            for (let k = 0; k <= n; k++) {
              const cx = b.x0 + k * spacing + off;
              if (cx < b.x0 + 6 || cx > b.x1 - 6) continue;
              const dir = Math.sign(b.vx) || 1;
              g.circle(cx, b.y, 12);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#44545A');
              g.fill();
              g.lineWidth = 2;
              g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#A2B0B2', 220);
              g.stroke();
              g.circle(cx, b.y, 4);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#172126');
              g.fill();
              g.moveTo(cx - 8 * dir, b.y - 10);
              g.lineTo(cx + 8 * dir, b.y);
              g.lineTo(cx - 8 * dir, b.y + 10);
              g.lineWidth = 3;
              g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#8A8494', 190);
              g.stroke();
            } // 矿洞口（运矿侧）发光标记


            const mouth = b.vx > 0 ? b.x0 : b.x1;
            const pulse = 0.5 + 0.5 * Math.sin(this.time * 3);
            g.circle(mouth, b.y, 16 + pulse * 5);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#3A2E18');
            g.fill();
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#FFD24A', 100 + Math.floor(pulse * 120));
            g.lineWidth = 2.5;
            g.stroke();
          } // 磁力区：呼吸双环 + 牵引线（金属矿→磁心）


          for (let i = 0; i < this.magnets.length; i++) {
            const z = this.magnets[i];
            const pulse = 0.5 + 0.5 * Math.sin(this.time * 2.2 + i * 2);
            g.circle(z.x, z.y, z.r);
            g.lineWidth = 3;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#39DDEA', 90 + Math.floor(pulse * 80));
            g.stroke();
            g.circle(z.x, z.y, z.r * (0.45 + 0.25 * pulse));
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#7DF8FF', 70 + Math.floor(pulse * 90));
            g.stroke();
            g.circle(z.x, z.y, 8);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#E8C0FF', 200);
            g.fill();
          } // 岩浆改版：预警 / 火柱


          if (this.kind === 'lava') {
            // 预警：地面红光脉冲
            if (this.lavaState === 'warn') {
              const pulse = 0.5 + 0.5 * Math.sin(this.time * 14);
              g.rect(this.lavaX - 40, this.bottom, 80, 34);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#E84A2A', 60 + Math.floor(pulse * 120));
              g.fill();
              g.circle(this.lavaX, this.bottom + 8, 8 + pulse * 4);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#FFC84A', 200);
              g.fill();
            }

            if (this.lavaH > 0) {
              const x = this.lavaX,
                    top = this.bottom + this.lavaH;
              g.rect(x - 36, this.bottom - 20, 72, this.lavaH + 20);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#E84A2A');
              g.fill();
              g.rect(x - 36, top - 14, 72, 16);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#FFC84A');
              g.fill();
              const bub = this.time * 6 % 1;
              g.circle(x - 20 + 40 * bub, this.bottom + this.lavaH * (0.3 + 0.5 * bub), 5);
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#FF8A4A', 200);
              g.fill();
            }
          } // 太空：飞碟本体 + 光锥


          if (this.kind === 'space' && (this.ufoState === 'beam' || this.ufoState === 'lift')) {
            const ux = this.ufoX,
                  uy = this.ufoY; // 本体

            g.circle(ux, uy, 20);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#9AB0C8');
            g.fill();
            g.lineWidth = 2.5;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#5A6A80');
            g.stroke();
            g.circle(ux, uy + 4, 10);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#BFE8D0', 200);
            g.fill(); // 光锥

            if (this.ufoState === 'lift' || this.ufoState === 'beam') {
              const prog = this.ufoState === 'beam' ? this.ufoT / 0.6 : Math.min(1, this.ufoT / 1.5);
              const by = this.ufoBeamY;
              const spread = this.ufoState === 'beam' ? 40 * prog : 150;
              g.moveTo(ux - 10, uy - 10);
              g.lineTo(ux + 10, uy - 10);
              g.lineTo(ux + spread, by);
              g.lineTo(ux - spread, by);
              g.close();
              g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#7AE8C8', 60 + Math.floor(prog * 90));
              g.fill();
              g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#B0FFE0', 150);
              g.lineWidth = 2;
              g.stroke();
            }
          } // 沙面绘制到遮罩层（gSand 在物品之上）


          if (this.gSand && this.kind === 'desert') {
            const sg = this.gSand;
            sg.clear();
            const width = this.right - this.left;

            const wave = x => this.sandLineY + Math.sin(x * 0.018 + this.time * 0.8) * 5 + Math.sin(x * 0.041) * 2;

            sg.moveTo(this.left, wave(this.left));

            for (let x = this.left + 24; x <= this.right; x += 24) sg.lineTo(x, wave(x));

            sg.lineTo(this.right, this.bottom - 40);
            sg.lineTo(this.left, this.bottom - 40);
            sg.close();
            sg.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#C99C50');
            sg.fill(); // 沙层剖面：多组起伏沉积纹与明暗砂粒，而不是单色挡板。

            for (let band = 0; band < 7; band++) {
              const baseY = this.sandLineY - 28 - band * 45;
              if (baseY < this.bottom) continue;
              sg.moveTo(this.left, baseY);

              for (let x = this.left; x <= this.right; x += 45) {
                sg.lineTo(x, baseY + Math.sin(x * 0.016 + band * 1.4) * 7);
              }

              sg.lineWidth = band % 2 ? 9 : 5;
              sg.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color(band % 2 ? '#AD7C3E' : '#E2B96B', 45);
              sg.stroke();
            }

            for (let i = 0; i < 95; i++) {
              const sx = this.left + (i * 173 + Math.floor(this.time * 10)) % width;
              const sy = this.sandLineY - 8 - i * 97 % Math.max(1, this.sandLineY - this.bottom - 10);
              sg.ellipse(sx, sy, 1.5 + i % 3, 0.8 + i % 2 * 0.5);
              sg.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color(i % 4 ? '#936735' : '#F0D18B', 85);
              sg.fill();
            }

            sg.moveTo(this.left, wave(this.left));

            for (let x = this.left + 24; x <= this.right; x += 24) sg.lineTo(x, wave(x));

            sg.lineWidth = 5;
            sg.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#F2D48F');
            sg.stroke();
            sg.lineWidth = 2;
            sg.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#9E733E', 150);
            sg.stroke();

            for (let i = 0; i < 10; i++) {
              const sx = this.left + (i * 137 + Math.floor(this.time * 60)) % width;
              sg.circle(sx, this.sandLineY - 4 - (this.time * 40 + i * 30) % 30, 1.5 + i % 2);
              sg.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                error: Error()
              }), UiKit) : UiKit).color('#F4D99C', 180);
              sg.fill();
            }
          }

          this.redrawDeepseaNets();
        }
        /** 沙漠：创建沙面遮罩层（宿主在物品层之后调用，保证盖在物品上方） */


        addSandOverlay(parent) {
          this.gSand = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(parent, 0, 0);
        }
        /** 磁力牵引线（宿主每帧调用）：金属矿 → 磁心 */


        drawMagnetLines(items) {
          if (this.kind !== 'magnet') return;
          const g = this.gDyn;

          for (const it of items) {
            if (it.dead) continue;
            const isGold = it.kind === 'goldS' || it.kind === 'goldM' || it.kind === 'goldL';
            if (!isGold) continue;

            for (const z of this.magnets) {
              const dx = it.x - z.x,
                    dy = it.y - z.y;

              if (dx * dx + dy * dy < z.r * z.r) {
                g.moveTo(it.x, it.y);
                g.lineTo(z.x, z.y);
                g.lineWidth = 1.5;
                g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
                  error: Error()
                }), UiKit) : UiKit).color('#7DF8FF', 120);
                g.stroke();
              }
            }
          }
        }

        addDeepseaNetOverlay(parent) {
          if (this.kind === 'deepsea') this.gDeepNet = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
            error: Error()
          }), UiKit) : UiKit).graphics(parent, 0, 0);
        }

        redrawDeepseaNets() {
          if (!this.gDeepNet || this.kind !== 'deepsea') return;
          const g = this.gDeepNet;
          g.clear();

          for (const net of this.deepseaNets) {
            if (net.opened) continue;
            g.circle(net.x, net.y, net.r);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#8AD8C8', 28);
            g.fill();
            g.lineWidth = 3;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#B5E3D5', 220);
            g.stroke();

            for (let k = -4; k <= 4; k++) {
              const off = k * net.r / 4.5;
              const half = Math.sqrt(Math.max(0, net.r * net.r - off * off));
              g.moveTo(net.x - half, net.y + off);
              g.lineTo(net.x + half, net.y + off);
              g.moveTo(net.x + off, net.y - half);
              g.lineTo(net.x + off, net.y + half);
            }

            g.lineWidth = 1.4;
            g.strokeColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#D5F2E8', 145);
            g.stroke();
            g.circle(net.x, net.y + net.r * 0.65, 6);
            g.fillColor = (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).color('#89B9A5');
            g.fill();
          }
        }

        invalidate() {
          this.gDyn.clear();
          if (this.gDeepNet) this.gDeepNet.clear();
        }

      });

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=5beecb67c3d7b00b04f376dee3bc7bd58a656e1a.js.map