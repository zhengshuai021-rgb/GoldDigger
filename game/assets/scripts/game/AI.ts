import { AIProfile, HOOK, SPECIAL, SPECIAL_PROPS } from '../data/Config';
import { angleTo, dist, rayCircle, swingTimeToReach } from '../core/Mathx';
import { Hook, ItemEntity, Miner, World } from './Models';

export interface FireSnapshot {
    pivotX: number;
    pivotY: number;
    dirx: number;
    diry: number;
    extSpeed: number;
    hook: Hook;
}

/**
 * AI 控制器：状态机 + 读指令拦截器。
 * - 常规挖矿：在可达扇区里按「价值 / 耗时」挑目标，摆到瞄准角就出钩
 * - 读指令：玩家出钩瞬间按难度概率触发，射线预判落点，可行则抢矿或半路撞击
 * - 拉回打落：玩家拉回高价值物品时连续解算拦截点，摆到拦截角出钩打落
 */
export class AIController {
    m: Miner;
    prof: AIProfile;
    private planTheta: number | null = null;
    private lastTheta = 0;
    private idleT: number;
    private replanT = 0;

    constructor(m: Miner, prof: AIProfile, firstIdle: number) {
        this.m = m;
        this.prof = prof;
        this.idleT = firstIdle;
    }

    reset(): void {
        this.planTheta = null;
        this.replanT = 0;
        this.idleT = 0.3;
    }

    /** 每帧调用（在钩爪 update 之后） */
    update(w: World, dt: number): void {
        const m = this.m;
        const h = m.hook as Hook;
        if (m.isPlayer) return;
        if (m.jamT > 0 || (m.mummyT || 0) > 0 || (m.overheatT || 0) > 0) {
            this.planTheta = null; // 被干扰、缠住或过热时无法瞄准
            this.lastTheta = h.theta;
            return;
        }
        if (h.state !== 'swing' || m.stunT > 0) {
            this.lastTheta = h.theta;
            return;
        }
        // 1) 已有计划：等待摆动穿过瞄准角
        if (this.planTheta !== null) {
            const a = this.lastTheta, b = h.theta, p = this.planTheta;
            const crossed = (a < p && b >= p) || (a > p && b <= p) || Math.abs(b - p) < 1e-4;
            this.lastTheta = h.theta;
            if (crossed) {
                const fireTheta = this.planTheta;
                this.planTheta = null;
                h.fire(w, fireTheta);
            }
            return;
        }
        this.lastTheta = h.theta;
        // 2) 拉回途中打落（策略 B）：低频重解算
        this.replanT -= dt;
        if (this.replanT <= 0) {
            this.replanT = 0.25;
            const knockTheta = this.solvePullIntercept(w);
            if (knockTheta !== null) {
                this.planTheta = knockTheta;
                return;
            }
        }
        // 3) 常规选矿
        this.idleT -= dt;
        if (this.idleT <= 0) {
            const aim = this.chooseTarget(w);
            if (aim !== null) {
                this.planTheta = aim;
            } else {
                this.idleT = 0.25;
            }
        }
    }

    /** 读指令：任何钩爪出钩时调用（对抗模式含 AI 互读；内部跳过自己） */
    onFireAny(w: World, snap: FireSnapshot): void {
        const m = this.m;
        if (snap.hook.miner === m) return; // 不读自己的指令
        const h = m.hook as Hook;
        if (m.isPlayer || h.state !== 'swing' || m.jamT > 0 || m.stunT > 0 || (m.mummyT || 0) > 0 || (m.overheatT || 0) > 0) return;
        if (!w.rng.chance(this.prof.readProb)) return;
        if (this.planTheta !== null) return;
        const react = w.rng.range(this.prof.reactMin, this.prof.reactMax);
        w.schedule(react, () => {
            const hh = m.hook as Hook;
            if (m.jamT > 0 || hh.state !== 'swing' || m.stunT > 0 || (m.mummyT || 0) > 0 || (m.overheatT || 0) > 0) return;
            // 射线预判玩家落点
            let best: ItemEntity | null = null;
            let bestT = 1e9;
            const clawR = w.clawRadiusOf(snap.hook.miner);
            for (let i = 0; i < w.items.length; i++) {
                const it = w.items[i];
                if (it.dead || !it.visible) continue;
                if (it.spawnGuard !== undefined && it.spawnGuard > 0) continue; // 入场保护不抢
                const t = rayCircle(snap.pivotX, snap.pivotY, snap.dirx, snap.diry, it.x, it.y, it.r + clawR);
                if (t >= 0 && t < bestT) {
                    bestT = t;
                    best = it;
                }
            }
            if (!best || best.value < this.prof.knockValue) return;
            // 策略 A：抢在玩家之前勾中 / 半路撞击
            const tHit = Math.max(0.05, (bestT - HOOK.armLen) / snap.extSpeed);
            const thetaItem = angleTo(m.pivotX, m.pivotY, best.x, best.y);
            if (Math.abs(thetaItem) < HOOK.swingAmp - 3 * Math.PI / 180) {
                const reach = swingTimeToReach(m.swingOmega * m.swingT, HOOK.swingAmp, m.swingOmega, thetaItem);
                if (reach) {
                    const extT = Math.max(0, dist(m.pivotX, m.pivotY, best.x, best.y) - HOOK.armLen) / w.extSpeedOf(m);
                    if (reach.time + extT <= tHit + 0.08) {
                        const err = w.rng.gauss(0, this.prof.interceptErrDeg * Math.PI / 180);
                        this.planTheta = thetaItem + err;
                        return;
                    }
                }
            }
            // 够不到落点：尝试半路撞玩家钩子（沿线段前段取样）
            for (let s = 0.06; s < tHit; s += 0.06) {
                const px = snap.pivotX + snap.dirx * (HOOK.armLen + snap.extSpeed * s);
                const py = snap.pivotY + snap.diry * (HOOK.armLen + snap.extSpeed * s);
                const th = angleTo(m.pivotX, m.pivotY, px, py);
                if (Math.abs(th) >= HOOK.swingAmp - 3 * Math.PI / 180) continue;
                const reach = swingTimeToReach(m.swingOmega * m.swingT, HOOK.swingAmp, m.swingOmega, th);
                if (!reach) continue;
                const extT = Math.max(0, dist(m.pivotX, m.pivotY, px, py) - HOOK.armLen) / w.extSpeedOf(m);
                if (reach.time + extT <= s + 0.05) {
                    const err = w.rng.gauss(0, this.prof.interceptErrDeg * Math.PI / 180);
                    this.planTheta = th + err;
                    return;
                }
            }
        });
    }

    /** 策略 B：解算对所有拉回中钩爪的拦截角（1v3 互斗，AI 之间也互相打落） */
    private solvePullIntercept(w: World): number | null {
        const m = this.m;
        const victims: Hook[] = w.hooks.filter(h => h !== (m.hook as Hook) && !h.isSide);
        for (const ph of victims) {
            const theta = this.solveVictim(w, ph);
            if (theta !== null) return theta;
        }
        return null;
    }

    private solveVictim(w: World, ph: Hook): number | null {
        const m = this.m;
        if (ph.state !== 'pull' || !ph.grabbed) return null;
        if (ph.grabbed.value < this.prof.knockValue) return null;
        // 霸体/护盾目标不打（避免白费）
        const vm = ph.miner;
        if (vm.protectT > 0 || vm.shieldFires > 0 || w.skillCount(vm, 'unyield') > 0) return null;
        const pullSp = w.pullSpeedOf(vm, ph.grabbed, ph);
        for (let t = 0.05; t <= 3.0; t += 0.05) {
            const lenP = Math.max(HOOK.armLen, ph.len - pullSp * t);
            const px = vm.pivotX + ph.dirx * lenP;
            const py = vm.pivotY + ph.diry * lenP;
            const th = angleTo(m.pivotX, m.pivotY, px, py);
            if (Math.abs(th) >= HOOK.swingAmp - 2 * Math.PI / 180) continue;
            const reach = swingTimeToReach(m.swingOmega * m.swingT, HOOK.swingAmp, m.swingOmega, th);
            if (!reach) continue;
            const extT = Math.max(0, dist(m.pivotX, m.pivotY, px, py) - HOOK.armLen) / w.extSpeedOf(m);
            if (reach.time + extT <= t + 0.06) {
                return th + w.rng.gauss(0, this.prof.interceptErrDeg * Math.PI / 180);
            }
        }
        return null;
    }

    /** 常规选矿：返回瞄准角或 null */
    private chooseTarget(w: World): number | null {
        const m = this.m;
        const amp = HOOK.swingAmp;
        const cands: { it: ItemEntity, theta: number, score: number }[] = [];
        let mistake = w.rng.chance(this.prof.mistakeRate);
        for (let i = 0; i < w.items.length; i++) {
            const it = w.items[i];
            if (it.dead || !it.visible) continue;
            // 运矿入场保护：新矿 1 秒内 AI 不选，留给玩家先手窗口
            if (it.spawnGuard !== undefined && it.spawnGuard > 0) continue;
            const isBad = it.kind === 'tnt' || it.kind === 'rockS' || it.kind === 'rockL' || it.kind === 'lavaPillar';
            // 正增益道具 AI 不主动勾（留给玩家），负增益伪价值会自然吸引 AI 误触
            if (it.propId && SPECIAL_PROPS[it.propId as keyof typeof SPECIAL_PROPS]?.positive) continue;
            if (isBad && !mistake) continue;
            if (!isBad && mistake) continue;
            // 已被任何钩抓住的物品（含副钩）不再作为目标
            let taken = false;
            for (let k = 0; k < w.hooks.length; k++) {
                const hk = w.hooks[k];
                if (hk.grabbed === it || (hk.side && hk.side.grabbed === it)) { taken = true; break; }
            }
            if (taken) continue;
            // 预判提前量（地鼠 / 带上物品）
            let tx = it.x;
            if (it.vx !== 0) {
                const d0 = dist(m.pivotX, m.pivotY, it.x, it.y);
                const lead = Math.max(0, d0 - HOOK.armLen) / w.extSpeedOf(m);
                tx = it.x + it.vx * lead;
            }
            const th = angleTo(m.pivotX, m.pivotY, tx, it.y);
            if (Math.abs(th) >= amp - 4 * Math.PI / 180) continue;
            const d = dist(m.pivotX, m.pivotY, tx, it.y);
            const tExt = Math.max(0.05, d - HOOK.armLen) / w.extSpeedOf(m);
            const tPull = d / w.pullSpeedOf(m, it, m.hook as Hook);
            let val = it.value;
            if (it.frozen) val *= 0.5;
            if (it.kind === 'bag') val = 320;
            if (it.kind === 'chest') val = 900;
            const score = val / (tExt + tPull + 0.5);
            cands.push({ it, theta: th, score });
        }
        if (cands.length === 0) return null;
        let chosen = cands[0];
        if (this.prof.greedy >= 0.8) {
            for (const c of cands) if (c.score > chosen.score) chosen = c;
        } else if (this.prof.greedy >= 0.4) {
            cands.sort((a, b) => b.score - a.score);
            chosen = cands[Math.min(cands.length - 1, Math.floor(w.rng.next() * 3))];
        } else {
            // 低难度：按分数加权随机
            let sum = 0;
            for (const c of cands) sum += c.score;
            let r = w.rng.next() * sum;
            for (const c of cands) {
                r -= c.score;
                if (r <= 0) { chosen = c; break; }
            }
        }
        const wormMul = w.magmaWormT > 0 ? 2 : 1; // 岩浆虫：AI 瞄准误差翻倍作为等效惩罚
        const err = w.rng.gauss(0, this.prof.aimErrDeg * wormMul * Math.PI / 180);
        return chosen.theta + err;
    }
}
