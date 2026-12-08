import { Graphics, Label, Node } from 'cc';
import { KeyCode } from 'cc';
import { AI_PROFILES, HOOK, SkillDef, SKILLS, Tier } from '../data/Config';
import { angleTo, clamp, rayCircle, DEG } from '../core/Mathx';
import { Rng } from '../core/Rng';
import { UiKit } from './UiKit';
import { Ctx, ScreenBase } from './Screens';
import { Effects } from '../game/Effects';
import { buildMinerView, drawCaveBackground, drawHookChain, MinerViewParts } from './MinerView';
import { Miner } from '../game/Models';

const TIER_COLORS: { [k in Tier]: string } = { common: '#BFC8D8', rare: '#5AB0FF', epic: '#C88CFF' };

interface AltarOrb {
    skill: SkillDef;
    baseX: number;
    baseY: number;
    x: number;
    y: number;
    ph: number;
    taken: boolean;
    owner: number;
    node: Node;
}

interface AiGrab {
    slot: number;
    orb: AltarOrb;
    t: number;
    extDur: number;
    pullDur: number;
    phase: 0 | 1 | 2;
    fromX: number;
    fromY: number;
}

/** 技能祭坛：四个共享技能球，每人最多钩选一个；正常未获得技能时不补发，广告补救除外 */
export class AltarScreen extends ScreenBase {
    private rng: Rng;
    private fx: Effects;
    private chainsG: Graphics;
    private miners: Miner[] = [];
    private views: MinerViewParts[] = [];
    private orbs: AltarOrb[] = [];
    private aiGrabs: AiGrab[] = [];
    private chosenSlots = new Set<number>();
    private playerAimedOrb: AltarOrb | null = null;
    private playerDone = false;
    private transitioning = false;
    private timeoutHandled = false;
    private altarT = 15;
    private timerLabel: Label | null = null;
    private hookState: 'swing' | 'extend' | 'pull' | 'empty' = 'swing';
    private hookTheta = 0;
    private hookLen = HOOK.armLen;
    private hookDirx = 0;
    private hookDiry = -1;
    private grabbed: AltarOrb | null = null;
    private swingT = 0;
    private remedyOffered = false;
    private remedyResolved = false;
    private remedyPanel: Node | null = null;

    constructor(ctx: Ctx) {
        super(ctx);
        this.rng = new Rng((Date.now() & 0xffff) ^ 0xa17a);
    }

    enter(): void {
        const left = UiKit.left(), right = UiKit.right(), top = UiKit.top(), bottom = UiKit.bottom();
        const run = this.ctx.run;
        for (let k = 0; k < 4; k++) {
            const isPlayer = k === run.playerSlot;
            const m: Miner = {
                slot: k,
                isPlayer,
                name: isPlayer ? '你' : (run.aiNames[k - (k > run.playerSlot ? 1 : 0)] || 'AI' + k),
                color: ['#4A90E8', '#FFD24A', '#50C878', '#E8874A'][k],
                pivotX: left + 100 + (UiKit.vw() - 200) * (k + 0.5) / 4,
                pivotY: 250,
                score: 0,
                swingT: this.rng.range(0, Math.PI * 2),
                swingOmega: 1.6 + 0.1 * k,
                stunT: 0,
                protectT: 0,
                shieldFires: 0,
                strengthT: 0,
                jamT: 0,
                skills: [],
                props: { dyn: 0, strength: 0, shield: 0, jammer: 0 },
                hook: null,
                bubble: '',
                bubbleT: 0,
            };
            this.miners.push(m);
            this.views.push(buildMinerView(this.root, m));
        }
        drawCaveBackground(this.root.addComponent(Graphics), left, right, top, bottom, 'altar');
        const starG = this.root.addComponent(Graphics);
        for (let i = 0; i < 40; i++) {
            const x = this.rng.range(left + 20, right - 20);
            const y = this.rng.range(120, top - 40);
            starG.circle(x, y, this.rng.range(1, 2.5));
            starG.fillColor = UiKit.color('#FFF8E0', 120);
            starG.fill();
        }
        this.fx = new Effects(this.root);
        this.fx.shakeTarget = this.root;
        this.chainsG = UiKit.graphics(this.root, 0, 0);
        const prof = AI_PROFILES[run.difficulty];
        UiKit.label(this.root, 0, top - 40, '🔮 技能祭坛 —— 4 个技能球，每人限选一个', 26, '#C88CFF');
        UiKit.label(this.root, 0, top - 74, '先出钩有更多选择 · 超时未获得技能不补发', 15, '#8A90A0');
        if (prof.altarStealProb > 0) {
            UiKit.label(this.root, 0, top - 100, '⚠️ 高难度：AI 可能优先抢走你瞄准的技能', 16, '#FF8A5A');
        }
        this.timerLabel = UiKit.label(this.root, right - 130, 336, '⏱ 15', 22, '#FFFFFF');
        const pool = SKILLS.filter(s => s.stackable || run.playerSkills.indexOf(s.id) < 0);
        const chosen: SkillDef[] = [];
        for (let i = 0; i < 4 && pool.length > 0; i++) {
            const r = this.rng.next();
            const tier: Tier = r < 0.58 ? 'common' : (r < 0.88 ? 'rare' : 'epic');
            let cands = pool.filter(s => s.tier === tier);
            if (cands.length === 0) cands = pool;
            const def = cands[this.rng.int(0, cands.length - 1)];
            chosen.push(def);
            pool.splice(pool.indexOf(def), 1);
        }
        const orbRoot = UiKit.node(this.root, 'orbs', 0, 0);
        for (let i = 0; i < chosen.length; i++) {
            const def = chosen[i];
            const bx = left + 150 + (right - left - 300) * (i + 0.5) / chosen.length + this.rng.range(-30, 30);
            const by = this.rng.range(-100, -210);
            const node = UiKit.node(orbRoot, 'orb' + i, bx, by);
            const g = node.addComponent(Graphics);
            g.circle(0, 0, 26);
            g.fillColor = UiKit.color(TIER_COLORS[def.tier], 60);
            g.fill();
            g.lineWidth = 3.5;
            g.strokeColor = UiKit.color(TIER_COLORS[def.tier]);
            g.stroke();
            g.circle(0, 0, 16);
            g.strokeColor = UiKit.color(TIER_COLORS[def.tier], 110);
            g.stroke();
            UiKit.label(node, 0, 2, def.emoji, 24, '#FFFFFF');
            UiKit.label(node, 0, 40, def.name, 15, TIER_COLORS[def.tier]);
            UiKit.label(node, 0, 58, def.desc.length > 14 ? def.desc.substring(0, 13) + '…' : def.desc, 12, '#8A90A0');
            this.orbs.push({
                skill: def,
                baseX: bx, baseY: by,
                x: bx, y: by,
                ph: this.rng.range(0, Math.PI * 2),
                taken: false,
                owner: -1,
                node,
            });
        }
        for (const m of this.miners) {
            if (m.isPlayer) continue;
            this.delay(this.rng.range(2.5, 7.5), () => this.fireAi(m));
        }
    }

    private get playerMiner(): Miner {
        return this.miners[this.ctx.run.playerSlot];
    }

    private fire(): void {
        if (this.transitioning || this.timeoutHandled || this.playerDone || this.hookState !== 'swing') return;
        const pm = this.playerMiner;
        const dx = Math.sin(this.hookTheta), dy = -Math.cos(this.hookTheta);
        this.hookDirx = dx;
        this.hookDiry = dy;
        this.hookLen = HOOK.armLen;
        this.hookState = 'extend';
        this.playerAimedOrb = null;
        let bestT = 1e9;
        for (const o of this.orbs) {
            if (o.taken) continue;
            const t = rayCircle(pm.pivotX, pm.pivotY, dx, dy, o.x, o.y, 26 + 12);
            if (t >= 0 && t < bestT) { bestT = t; this.playerAimedOrb = o; }
        }
        this.ctx.sfx.fire();
    }

    private fireAi(m: Miner): void {
        if (this.transitioning || this.timeoutHandled || this.chosenSlots.has(m.slot)) return;
        const free = this.orbs.filter(o => !o.taken);
        if (free.length === 0) return;
        const prof = AI_PROFILES[this.ctx.run.difficulty];
        let orb: AltarOrb | null = null;
        if (prof.altarStealProb > 0 && this.playerAimedOrb && !this.playerAimedOrb.taken
            && this.rng.chance(prof.altarStealProb)) {
            orb = this.playerAimedOrb;
        } else {
            orb = free[this.rng.int(0, free.length - 1)];
        }
        orb.taken = true;
        orb.owner = m.slot;
        orb.baseX = orb.x;
        orb.baseY = orb.y;
        this.aiGrabs.push({
            slot: m.slot,
            orb,
            t: 0,
            extDur: 0.5,
            pullDur: 0.55,
            phase: 0,
            fromX: orb.x,
            fromY: orb.y,
        });
    }

    private grant(skill: SkillDef): void {
        if (this.playerDone || this.transitioning) return;
        this.playerDone = true;
        this.chosenSlots.add(this.ctx.run.playerSlot);
        this.ctx.run.playerSkills.push(skill.id);
        this.ctx.sfx.skill();
        const pm = this.playerMiner;
        this.fx.float(pm.pivotX, pm.pivotY - 72, `✨ 获得 ${skill.name}`, TIER_COLORS[skill.tier], 22);
        this.checkAllChosen();
    }

    private completeAiGrab(grab: AiGrab): void {
        if (this.chosenSlots.has(grab.slot)) return;
        grab.phase = 2;
        this.chosenSlots.add(grab.slot);
        const idx = this.aiOrdinal(grab.slot);
        if (idx >= 0) this.ctx.run.aiSkills[idx].push(grab.orb.skill.id);
        if (grab.orb.node && grab.orb.node.isValid) grab.orb.node.destroy();
        const m = this.miners[grab.slot];
        this.ctx.sfx.skill();
        this.fx.burst(m.pivotX, m.pivotY - 20, '#7AE8FF', 8, 120);
        const view = this.views[grab.slot];
        if (view) {
            view.bubbleNode.active = true;
            view.bubbleLabel.string = `获得了 [${grab.orb.skill.name}]`;
            this.delay(2.2, () => {
                if (view.bubbleNode.isValid) view.bubbleNode.active = false;
            });
        }
        this.checkAllChosen();
    }

    private checkAllChosen(): void {
        if (this.transitioning) return;
        if (this.timeoutHandled) {
            if (!this.playerDone && this.hookState !== 'swing') return;
            if (this.aiGrabs.some(g => g.phase < 2)) return;
            if (!this.playerDone) {
                if (!this.remedyOffered) this.offerRemedy();
                if (!this.remedyResolved) return;
            }
        } else if (this.chosenSlots.size < 4) return;
        this.transitioning = true;
        this.delay(1.7, () => {
            this.ctx.run.levelIndex++;
            this.ctx.goto('level');
        });
    }

    private finishMissingChoices(): void {
        if (this.timeoutHandled || this.transitioning) return;
        this.timeoutHandled = true;
        this.checkAllChosen();
    }

    private offerRemedy(): void {
        this.remedyOffered = true;
        this.ctx.ads.showOffer({
            title: '技能祭坛补救',
            reward: '获得一次额外技能选择机会',
            detail: '广告完成后由你从 3 个候选技能中主动选择 1 个\n不自动随机补发，跳过则本关保持无技能',
            skipText: '放弃补选',
            onClose: (rewarded) => {
                if (rewarded) this.showRemedyChoices();
                else {
                    this.remedyResolved = true;
                    this.checkAllChosen();
                }
            },
        });
    }

    private showRemedyChoices(): void {
        const pool = SKILLS.filter(s => s.stackable || this.ctx.run.playerSkills.indexOf(s.id) < 0);
        if (pool.length === 0) {
            this.remedyResolved = true;
            this.checkAllChosen();
            return;
        }
        const choices: SkillDef[] = [];
        while (choices.length < 3 && pool.length > 0) {
            const index = this.rng.int(0, pool.length - 1);
            choices.push(pool.splice(index, 1)[0]);
        }
        this.btns.clear();
        this.remedyPanel = UiKit.panel(this.root, 0, 0, 820, 400, '#211A32', '#C88CFF', 252);
        UiKit.label(this.remedyPanel, 0, 156, '✨ 广告奖励：技能补选', 30, '#E2B8FF');
        UiKit.label(this.remedyPanel, 0, 112, '主动选择 1 个技能 · 从下一关生效', 18, '#C8CCD8');
        for (let i = 0; i < choices.length; i++) {
            const skill = choices[i];
            const x = -260 + i * 260;
            UiKit.label(this.remedyPanel, x, 66, `${skill.emoji} ${skill.name}`, 21, TIER_COLORS[skill.tier]);
            const desc = skill.desc.length > 18 ? skill.desc.substring(0, 17) + '…' : skill.desc;
            UiKit.label(this.remedyPanel, x, 30, desc, 14, '#AFA8C0');
            UiKit.button(this.remedyPanel, this.btns, x, -40, 220, 52, `选择 ${skill.name}`, 18, () => {
                this.closeRemedyChoices();
                this.remedyResolved = true;
                this.grant(skill);
            }, '#544078', '#FFFFFF', '#A67AD0');
        }
        UiKit.button(this.remedyPanel, this.btns, 0, -150, 220, 42, '明确放弃技能', 17, () => {
            this.closeRemedyChoices();
            this.remedyResolved = true;
            this.checkAllChosen();
        }, '#383143', '#C8CCD8', '#61566F');
    }

    private closeRemedyChoices(): void {
        this.btns.clear();
        if (this.remedyPanel && this.remedyPanel.isValid) this.remedyPanel.destroy();
        this.remedyPanel = null;
    }

    private countSkill(skills: string[], id: string): number {
        let n = 0;
        for (const s of skills) if (s === id) n++;
        return n;
    }

    update(dt: number): void {
        super.update(dt);
        this.fx.update(dt);
        if (this.transitioning) {
            this.drawChains();
            return;
        }
        if (!this.timeoutHandled) {
            this.altarT -= dt;
            if (this.timerLabel && this.timerLabel.isValid) {
                this.timerLabel.string = '⏱ ' + Math.max(0, this.altarT).toFixed(1);
                this.timerLabel.color = UiKit.color(this.altarT < 5 ? '#FF6A4A' : '#FFFFFF');
            }
            if (this.altarT <= 0) this.finishMissingChoices();
        }
        const t = this.altarT;
        for (const o of this.orbs) {
            if (o.taken) continue;
            o.x = o.baseX + Math.sin(t * 0.9 + o.ph) * 24;
            o.y = o.baseY + Math.cos(t * 1.1 + o.ph) * 12;
            if (o.node && o.node.isValid) o.node.setPosition(o.x, o.y, 0);
        }
        for (const grab of this.aiGrabs) {
            if (grab.phase === 2) continue;
            grab.t += dt;
            if (grab.phase === 0 && grab.t >= grab.extDur) {
                grab.phase = 1;
                grab.t = 0;
            } else if (grab.phase === 1 && grab.t >= grab.pullDur) {
                this.completeAiGrab(grab);
            }
        }
        if (!this.playerDone) this.updatePlayerHook(dt);
        this.checkAllChosen();
        this.drawChains();
    }

    private updatePlayerHook(dt: number): void {
        const pm = this.playerMiner;
        if (this.hookState === 'swing') {
            this.swingT += dt;
            this.hookTheta = HOOK.swingAmp * Math.sin(pm.swingOmega * this.swingT);
        } else if (this.hookState === 'extend') {
            const prevX = pm.pivotX + this.hookDirx * this.hookLen;
            const prevY = pm.pivotY + this.hookDiry * this.hookLen;
            const sp = HOOK.extSpeed * (1 + 0.35 * this.countSkill(this.ctx.run.playerSkills, 'spring'));
            this.hookLen += sp * dt;
            const tipX = pm.pivotX + this.hookDirx * this.hookLen;
            const tipY = pm.pivotY + this.hookDiry * this.hookLen;
            let hit: AltarOrb | null = null;
            let bestU = 1e9;
            for (const o of this.orbs) {
                if (o.taken) continue;
                const rr = 26 + 14;
                const dx = tipX - prevX, dy = tipY - prevY;
                const l2 = dx * dx + dy * dy;
                let uu = 0;
                if (l2 > 1e-6) uu = clamp(((o.x - prevX) * dx + (o.y - prevY) * dy) / l2, 0, 1);
                const cx = prevX + dx * uu, cy = prevY + dy * uu;
                const ex = o.x - cx, ey = o.y - cy;
                const d2 = ex * ex + ey * ey;
                if (d2 <= rr * rr && uu < bestU) { hit = o; bestU = uu; }
            }
            if (hit) {
                hit.taken = true;
                hit.owner = pm.slot;
                hit.baseX = hit.x;
                hit.baseY = hit.y;
                this.grabbed = hit;
                this.hookState = 'pull';
                this.ctx.sfx.grab();
            } else if (tipY < UiKit.bottom() + 16 || tipX < UiKit.left() + 8 || tipX > UiKit.right() - 8) {
                this.hookState = 'empty';
            }
        } else if (this.hookState === 'pull') {
            this.hookLen -= 720 * dt;
            if (this.grabbed) {
                const tipX = pm.pivotX + this.hookDirx * this.hookLen;
                const tipY = pm.pivotY + this.hookDiry * this.hookLen;
                this.grabbed.x = tipX;
                this.grabbed.y = tipY;
                if (this.grabbed.node && this.grabbed.node.isValid) this.grabbed.node.setPosition(tipX, tipY, 0);
            }
            if (this.hookLen <= HOOK.armLen) {
                const orb = this.grabbed;
                this.grabbed = null;
                this.hookState = 'empty';
                if (orb) {
                    if (orb.node && orb.node.isValid) orb.node.destroy();
                    this.fx.burst(pm.pivotX, pm.pivotY - 30, '#C88CFF', 14, 180);
                    this.grant(orb.skill);
                }
            }
        } else if (this.hookState === 'empty') {
            this.hookLen -= HOOK.emptyPullSpeed * dt;
            if (this.hookLen <= HOOK.armLen) {
                this.hookLen = HOOK.armLen;
                this.hookState = 'swing';
            }
        }
    }

    private aiOrdinal(slot: number): number {
        let idx = 0;
        for (const m of this.miners) {
            if (m.isPlayer) continue;
            if (m.slot === slot) return idx;
            idx++;
        }
        return -1;
    }

    private drawChains(): void {
        const g = this.chainsG;
        g.clear();
        const pm = this.playerMiner;
        const fake: any = {
            miner: pm,
            state: this.hookState,
            theta: this.hookTheta,
            len: this.hookLen,
        };
        drawHookChain(g, fake, pm.color);
        for (const grab of this.aiGrabs) {
            if (grab.phase === 2) continue;
            const m = this.miners[grab.slot];
            let ex = grab.fromX, ey = grab.fromY;
            if (grab.phase === 0) {
                const p = clamp(grab.t / grab.extDur, 0, 1);
                ex = m.pivotX + (grab.fromX - m.pivotX) * p;
                ey = m.pivotY + (grab.fromY - m.pivotY) * p;
            } else {
                const p = clamp(grab.t / grab.pullDur, 0, 1);
                ex = grab.fromX + (m.pivotX - grab.fromX) * p;
                ey = grab.fromY + (m.pivotY - grab.fromY) * p;
                if (grab.orb && grab.orb.node && grab.orb.node.isValid) {
                    grab.orb.node.setPosition(ex, ey, 0);
                }
            }
            g.moveTo(m.pivotX, m.pivotY);
            g.lineTo(ex, ey);
            g.lineWidth = 2;
            g.strokeColor = UiKit.color('#8A90A0', 200);
            g.stroke();
            g.circle(ex, ey, 5);
            g.fillColor = UiKit.color('#C8CCD8');
            g.fill();
        }
    }

    touchStart(x: number, y: number): boolean {
        if (super.touchStart(x, y)) return true;
        this.fire();
        return true;
    }

    key(code: number): void {
        if (code === KeyCode.SPACE || code === KeyCode.ARROW_DOWN) this.fire();
        else if (code === KeyCode.ESCAPE) this.ctx.goto('match');
    }

    exit(): void {
        if (this.fx) this.fx.clearAll();
        super.exit();
    }
}
