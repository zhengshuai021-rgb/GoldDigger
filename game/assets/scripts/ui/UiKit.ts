import { Color, Graphics, Label, Layers, Node, UITransform, view } from 'cc';

export interface BtnDef {
    node: Node;
    x: number;
    y: number;
    w: number;
    h: number;
    cb: () => void;
}

/**
 * 极简 UI 工具：全部代码化创建（无任何美术资源）。
 * 按钮用矩形命中测试，避免依赖引擎事件传播细节。
 */
export class UiKit {
    static node(parent: Node, name: string, x: number, y: number): Node {
        const n = new Node(name);
        n.layer = Layers.Enum.UI_2D;
        n.addComponent(UITransform);
        n.setPosition(x, y, 0);
        parent.addChild(n);
        return n;
    }

    static label(parent: Node, x: number, y: number, str: string, size: number, color: string | Color, align: number = 0): Label {
        const n = this.node(parent, 'lb', x, y);
        return this.labelOn(n, str, size, color, align);
    }

    static labelOn(n: Node, str: string, size: number, color: string | Color, align: number = 0): Label {
        const lb = n.addComponent(Label);
        lb.useSystemFont = true;
        lb.fontSize = size;
        lb.lineHeight = size + 6;
        lb.string = str;
        lb.color = typeof color === 'string' ? UiKit.color(color) : color;
        lb.horizontalAlign = align;
        return lb;
    }

    static graphics(parent: Node, x: number, y: number): Graphics {
        const n = this.node(parent, 'gfx', x, y);
        return n.addComponent(Graphics);
    }

    static color(hex: string, alpha = 255): Color {
        const c = new Color();
        const h = hex.replace('#', '');
        const r = parseInt(h.substring(0, 2), 16);
        const g = parseInt(h.substring(2, 4), 16);
        const b = parseInt(h.substring(4, 6), 16);
        Color.fromHEX(c, h.length === 8 ? h : h + 'FF');
        c.a = alpha;
        if (isNaN(r) || isNaN(g) || isNaN(b)) {
            return Color.WHITE.clone();
        }
        c.r = r; c.g = g; c.b = b;
        return c;
    }

    static vw(): number { return view.getVisibleSize().width; }
    static vh(): number { return view.getVisibleSize().height; }
    static left(): number { return -this.vw() / 2; }
    static right(): number { return this.vw() / 2; }
    static top(): number { return this.vh() / 2; }
    static bottom(): number { return -this.vh() / 2; }

    /** 画一个圆角按钮（中心对齐），并注册命中区域 */
    static button(parent: Node, list: ButtonList, x: number, y: number, w: number, h: number,
                  text: string, fontSize: number, cb: () => void, bgHex = '#3A3F52', fgHex = '#FFFFFF', borderHex = '#5A6478'): Node {
        const n = this.node(parent, 'btn', x, y);
        const g = n.addComponent(Graphics);
        drawPanel(g, w, h, bgHex, borderHex);
        // 文字放子节点：同节点上 Graphics + Label 会被批处理排序盖住
        const ln = this.node(n, 'btnLabel', 0, 0);
        this.labelOn(ln, text, fontSize, fgHex);
        list.push({ node: n, x, y, w, h, cb });
        return n;
    }

    /** 取按钮上的文字 Label（用于动态改文案） */
    static labelOf(btn: Node): Label | null {
        for (const ch of btn.children) {
            if (ch.name === 'btnLabel') return ch.getComponent(Label);
        }
        return null;
    }

    /** 画一个面板（中心对齐） */
    static panel(parent: Node, x: number, y: number, w: number, h: number, bgHex = '#232838', borderHex = '#3E4A66', alpha = 255): Node {
        const n = this.node(parent, 'panel', x, y);
        const g = n.addComponent(Graphics);
        drawPanel(g, w, h, bgHex, borderHex, alpha);
        return n;
    }
}

export function drawPanel(g: Graphics, w: number, h: number, bgHex: string, borderHex: string, alpha = 255): void {
    g.roundRect(-w / 2, -h / 2, w, h, Math.min(10, h / 2));
    g.fillColor = UiKit.color(bgHex, alpha);
    g.fill();
    g.lineWidth = 2;
    g.strokeColor = UiKit.color(borderHex, alpha);
    g.stroke();
}

/** 每屏一个按钮列表，屏幕触摸事件转发给 handleTouchStart / handleTouchEnd */
export class ButtonList {
    private btns: BtnDef[] = [];

    push(b: BtnDef): void {
        this.btns.push(b);
    }

    clear(): void {
        this.btns.length = 0;
    }

    /** 返回 true 表示命中按钮（事件被消费） */
    hitTest(x: number, y: number, onDown: boolean): boolean {
        for (let i = this.btns.length - 1; i >= 0; i--) {
            const b = this.btns[i];
            if (!b.node || !b.node.isValid) continue;
            if (Math.abs(x - b.x) <= b.w / 2 && Math.abs(y - b.y) <= b.h / 2) {
                if (onDown) {
                    b.cb();
                }
                return true;
            }
        }
        return false;
    }
}
