import { Color, Graphics, Label, Node } from 'cc';
import { UiKit } from '../ui/UiKit';

interface Particle {
    x: number; y: number; vx: number; vy: number;
    life: number; maxLife: number; r: number; color: Color; grav: number;
    streak?: boolean;
}

interface RingFx {
    x: number; y: number; r: number; maxR: number;
    life: number; maxLife: number; color: Color;
}

interface FloatText {
    label: Label;
    life: number;
    maxLife: number;
}

interface PathFx {
    points: { x: number, y: number }[];
    color: Color;
    life: number;
}

/** 粒子 / 冲击环 / 飘字 / 屏幕震动：程序化特效，无图集 */
export class Effects {
    root: Node;
    private g: Graphics;
    private parts: Particle[] = [];
    private rings: RingFx[] = [];
    private paths: PathFx[] = [];
    private texts: FloatText[] = [];
    private textRoot: Node;
    /** 震动 */
    private shakeT = 0;
    private shakeDur = 0;
    private shakeAmp = 0;
    /** 挂载震动节点的目标（通常是屏幕根节点） */
    shakeTarget: Node | null = null;

    constructor(parent: Node) {
        this.root = UiKit.node(parent, 'fx', 0, 0);
        this.g = this.root.addComponent(Graphics);
        this.textRoot = UiKit.node(this.root, 'texts', 0, 0);
    }

    burst(x: number, y: number, hex: string, n = 10, speed = 150, r = 4, grav = 300): void {
        for (let i = 0; i < n; i++) {
            const a = Math.random() * Math.PI * 2;
            const sp = speed * (0.4 + Math.random() * 0.8);
            this.parts.push({
                x, y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                life: 0.45, maxLife: 0.45,
                r: r * (0.6 + Math.random() * 0.8),
                color: UiKit.color(hex),
                grav,
            });
        }
    }

    sparks(x: number, y: number, hex: string, n = 12, speed = 240): void {
        for (let i = 0; i < n; i++) {
            const a = Math.random() * Math.PI * 2;
            const sp = speed * (0.55 + Math.random() * 0.65);
            const life = 0.22 + Math.random() * 0.14;
            this.parts.push({
                x, y,
                vx: Math.cos(a) * sp,
                vy: Math.sin(a) * sp,
                life, maxLife: life,
                r: 1.2 + Math.random() * 1.4,
                color: UiKit.color(i % 3 === 0 ? '#FFF3C4' : hex),
                grav: 520,
                streak: true,
            });
        }
    }

    ring(x: number, y: number, hex: string, maxR = 70): void {
        this.rings.push({ x, y, r: 6, maxR, life: 0.35, maxLife: 0.35, color: UiKit.color(hex) });
    }

    flashPath(points: { x: number, y: number }[], hex: string): void {
        if (points.length >= 2) this.paths.push({ points, color: UiKit.color(hex), life: 0.28 });
    }

    float(x: number, y: number, str: string, hex: string, size = 22): void {
        const n = UiKit.node(this.textRoot, 'ft', x, y);
        const lb = UiKit.labelOn(n, str, size, hex);
        this.texts.push({ label: lb, life: 1.0, maxLife: 1.0 });
    }

    shake(amp = 6, dur = 0.25): void {
        this.shakeAmp = Math.max(this.shakeAmp, amp);
        this.shakeDur = Math.max(this.shakeDur, dur);
        this.shakeT = Math.max(this.shakeT, dur);
    }

    update(dt: number): void {
        // 震动
        if (this.shakeTarget) {
            if (this.shakeT > 0) {
                this.shakeT -= dt;
                const k = Math.max(0, this.shakeT / this.shakeDur);
                const a = this.shakeAmp * k;
                this.shakeTarget.setPosition((Math.random() * 2 - 1) * a, (Math.random() * 2 - 1) * a, 0);
                if (this.shakeT <= 0) {
                    this.shakeTarget.setPosition(0, 0, 0);
                    this.shakeAmp = 0;
                    this.shakeDur = 0;
                }
            }
        }
        // 粒子
        for (let i = this.parts.length - 1; i >= 0; i--) {
            const p = this.parts[i];
            p.life -= dt;
            if (p.life <= 0) { this.parts.splice(i, 1); continue; }
            p.vy -= p.grav * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
        }
        for (let i = this.rings.length - 1; i >= 0; i--) {
            const r = this.rings[i];
            r.life -= dt;
            if (r.life <= 0) { this.rings.splice(i, 1); continue; }
            r.r = 6 + (r.maxR - 6) * (1 - r.life / r.maxLife);
        }
        for (let i = this.paths.length - 1; i >= 0; i--) {
            this.paths[i].life -= dt;
            if (this.paths[i].life <= 0) this.paths.splice(i, 1);
        }
        for (let i = this.texts.length - 1; i >= 0; i--) {
            const t = this.texts[i];
            t.life -= dt;
            const node = t.label.node;
            node.setPosition(node.position.x, node.position.y + 40 * dt, 0);
            const alpha = Math.max(0, Math.min(255, 255 * (t.life / t.maxLife * 1.6)));
            t.label.color = new Color(t.label.color.r, t.label.color.g, t.label.color.b, alpha);
            if (t.life <= 0) {
                node.destroy();
                this.texts.splice(i, 1);
            }
        }
        // 重绘
        this.g.clear();
        for (let i = 0; i < this.parts.length; i++) {
            const p = this.parts[i];
            const alpha = Math.floor(255 * Math.min(1, p.life / p.maxLife * 1.5));
            if (p.streak) {
                const tail = 0.035 * (p.life / p.maxLife);
                this.g.moveTo(p.x, p.y);
                this.g.lineTo(p.x - p.vx * tail, p.y - p.vy * tail);
                this.g.lineWidth = p.r;
                this.g.strokeColor = new Color(p.color.r, p.color.g, p.color.b, alpha);
                this.g.stroke();
                continue;
            }
            this.g.circle(p.x, p.y, p.r);
            this.g.fillColor = new Color(p.color.r, p.color.g, p.color.b, alpha);
            this.g.fill();
        }
        for (let i = 0; i < this.rings.length; i++) {
            const r = this.rings[i];
            const alpha = Math.floor(255 * Math.max(0, r.life / r.maxLife));
            this.g.circle(r.x, r.y, r.r);
            this.g.lineWidth = 4;
            this.g.strokeColor = new Color(r.color.r, r.color.g, r.color.b, alpha);
            this.g.stroke();
        }
        for (const path of this.paths) {
            const first = path.points[0];
            this.g.moveTo(first.x, first.y);
            for (let i = 1; i < path.points.length; i++) this.g.lineTo(path.points[i].x, path.points[i].y);
            this.g.lineWidth = 5;
            this.g.strokeColor = new Color(path.color.r, path.color.g, path.color.b, Math.floor(255 * path.life / 0.28));
            this.g.stroke();
        }
    }

    clearAll(): void {
        this.parts.length = 0;
        this.rings.length = 0;
        this.paths.length = 0;
        for (let i = 0; i < this.texts.length; i++) {
            this.texts[i].label.node.destroy();
        }
        this.texts.length = 0;
        this.g.clear();
        if (this.shakeTarget) this.shakeTarget.setPosition(0, 0, 0);
        this.shakeT = 0;
    }
}
