import { Layers, Node, UITransform } from 'cc';
import { Sfx } from '../core/Sfx';
import { RunState } from '../game/Models';
import { ButtonList } from './UiKit';
import { AdService } from './AdService';

/** 屏幕上下文：由 Main 提供 */
export interface Ctx {
    sceneRoot: Node;
    run: RunState;
    sfx: Sfx;
    ads: AdService;
    goto: (name: ScreenName) => void;
}

export type ScreenName = 'match' | 'level' | 'altar';

export interface Screen {
    enter(): void;
    exit(): void;
    update(dt: number): void;
    touchStart(x: number, y: number): boolean;
    touchEnd(x: number, y: number): void;
    key(code: number): void;
}

/** 屏幕基类：根节点 + 按钮命中 + 轻量定时器 */
export abstract class ScreenBase implements Screen {
    root: Node;
    btns = new ButtonList();
    protected ctx: Ctx;
    private timers: { t: number, fn: () => void }[] = [];

    constructor(ctx: Ctx) {
        this.ctx = ctx;
        this.root = new Node('screen');
        this.root.layer = Layers.Enum.UI_2D;
        this.root.addComponent(UITransform);
        this.ctx.sceneRoot.addChild(this.root);
    }

    enter(): void { /* 子类实现 */ }

    exit(): void {
        this.timers.length = 0;
        this.btns.clear();
        if (this.root && this.root.isValid) this.root.destroy();
    }

    protected delay(t: number, fn: () => void): void {
        this.timers.push({ t, fn });
    }

    update(dt: number): void {
        for (let i = this.timers.length - 1; i >= 0; i--) {
            this.timers[i].t -= dt;
            if (this.timers[i].t <= 0) {
                const fn = this.timers[i].fn;
                this.timers.splice(i, 1);
                fn();
            }
        }
    }

    /** 命中按钮则消费事件；返回 true 表示事件已被按钮消费 */
    touchStart(x: number, y: number): boolean {
        return this.btns.hitTest(x, y, true);
    }

    touchEnd(_x: number, _y: number): void { /* 默认忽略 */ }

    key(_code: number): void { /* 默认忽略 */ }
}
