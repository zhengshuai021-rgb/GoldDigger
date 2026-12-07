import { Color, Graphics, Node, UIOpacity } from 'cc';
import { UiKit } from '../ui/UiKit';
import { ItemEntity } from './Models';
import { SPECIAL_PROPS } from '../data/Config';

/** 物品外观：全部 Graphics 程序化绘制 */

function drawGold(g: Graphics, r: number): void {
    g.circle(0, 0, r);
    g.fillColor = UiKit.color('#FFD24A');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = UiKit.color('#C8920E');
    g.stroke();
    // 高光
    g.circle(-r * 0.35, r * 0.3, r * 0.25);
    g.fillColor = UiKit.color('#FFF2B8', 180);
    g.fill();
    // 金字招牌纹理
    g.circle(0, 0, r * 0.55);
    g.strokeColor = UiKit.color('#E8B830', 150);
    g.lineWidth = 2;
    g.stroke();
}

function drawRock(g: Graphics, r: number, goldTint: boolean): void {
    // 不规则七边形
    const pts: number[][] = [];
    const n = 7;
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.35;
        const rr = r * (0.82 + ((i * 37) % 10) / 40);
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.close();
    if (goldTint) {
        g.fillColor = UiKit.color('#FFD24A');
        g.fill();
        g.lineWidth = 3;
        g.strokeColor = UiKit.color('#C8920E');
    } else {
        g.fillColor = UiKit.color('#8A8A94');
        g.fill();
        g.lineWidth = 3;
        g.strokeColor = UiKit.color('#5C5C66');
    }
    g.stroke();
    // 裂纹
    g.moveTo(-r * 0.3, -r * 0.2);
    g.lineTo(r * 0.1, r * 0.15);
    g.lineWidth = 2;
    g.strokeColor = goldTint ? UiKit.color('#C8920E', 200) : UiKit.color('#6E6E78', 200);
    g.stroke();
}

function drawDiamond(g: Graphics, r: number): void {
    const s = r * 1.5;
    g.moveTo(0, s);
    g.lineTo(s * 0.8, 0);
    g.lineTo(0, -s);
    g.lineTo(-s * 0.8, 0);
    g.close();
    g.fillColor = UiKit.color('#5AE0FF');
    g.fill();
    g.lineWidth = 2.5;
    g.strokeColor = UiKit.color('#2AA8CC');
    g.stroke();
    g.moveTo(-s * 0.35, 0);
    g.lineTo(s * 0.35, 0);
    g.strokeColor = UiKit.color('#BFF4FF', 220);
    g.stroke();
}

function drawBag(g: Graphics, r: number): void {
    g.circle(0, 0, r);
    g.fillColor = UiKit.color('#FF9C42');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = UiKit.color('#C26A18');
    g.stroke();
    // 袋口
    g.circle(0, r * 0.72, r * 0.3);
    g.fillColor = UiKit.color('#C26A18');
    g.fill();
}

function drawMole(g: Graphics, r: number, goldMole: boolean): void {
    // 身体
    g.circle(0, 0, r);
    g.fillColor = goldMole ? UiKit.color('#C8920E') : UiKit.color('#8A5A33');
    g.fill();
    g.lineWidth = 2.5;
    g.strokeColor = UiKit.color('#5E3A1D');
    g.stroke();
    // 耳朵
    g.circle(-r * 0.5, r * 0.75, r * 0.3);
    g.circle(r * 0.5, r * 0.75, r * 0.3);
    g.fillColor = goldMole ? UiKit.color('#E8B830') : UiKit.color('#A8744A');
    g.fill();
    // 眼睛
    g.circle(-r * 0.35, r * 0.15, r * 0.14);
    g.circle(r * 0.35, r * 0.15, r * 0.14);
    g.fillColor = Color.BLACK.clone();
    g.fill();
    // 鼻子
    g.circle(0, -r * 0.3, r * 0.16);
    g.fillColor = UiKit.color('#E85D6B');
    g.fill();
    if (goldMole) {
        // 叼着的钻石
        const s = r * 0.7;
        g.moveTo(r * 0.9, r * 0.4 + s);
        g.lineTo(r * 0.9 + s * 0.7, r * 0.4);
        g.lineTo(r * 0.9, r * 0.4 - s);
        g.lineTo(r * 0.9 - s * 0.7, r * 0.4);
        g.close();
        g.fillColor = UiKit.color('#5AE0FF');
        g.fill();
        g.strokeColor = UiKit.color('#2AA8CC');
        g.lineWidth = 2;
        g.stroke();
    }
}

function drawTnt(g: Graphics, r: number): void {
    const w = r * 1.5, h = r * 1.7;
    g.rect(-w / 2, -h / 2, w, h);
    g.fillColor = UiKit.color('#D23B2E');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = UiKit.color('#8E1F14');
    g.stroke();
    // 白色炸药带
    g.rect(-w / 2, -h * 0.12, w, h * 0.26);
    g.fillColor = UiKit.color('#F2EFE8');
    g.fill();
    // 导火索
    g.moveTo(0, h / 2);
    g.lineTo(w * 0.25, h / 2 + r * 0.5);
    g.lineWidth = 3;
    g.strokeColor = UiKit.color('#C8A860');
    g.stroke();
}

function drawChest(g: Graphics, r: number): void {
    const w = r * 2, h = r * 1.4;
    g.roundRect(-w / 2, -h / 2, w, h, 6);
    g.fillColor = UiKit.color('#7A4A21');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = UiKit.color('#4E2E12');
    g.stroke();
    // 金箍
    g.rect(-w / 2, -h * 0.1, w, h * 0.2);
    g.fillColor = UiKit.color('#FFD24A');
    g.fill();
    // 锁
    g.circle(0, 0, r * 0.22);
    g.fillColor = UiKit.color('#FFD24A');
    g.fill();
}

function drawIceOverlay(g: Graphics, r: number): void {
    g.circle(0, 0, r + 6);
    g.fillColor = UiKit.color('#BEE9FF', 130);
    g.fill();
    g.lineWidth = 2;
    g.strokeColor = UiKit.color('#8FD4FF', 220);
    g.stroke();
    // 冰裂纹
    g.moveTo(-r * 0.5, 0);
    g.lineTo(r * 0.4, r * 0.3);
    g.moveTo(0, -r * 0.5);
    g.lineTo(-r * 0.2, r * 0.4);
    g.strokeColor = UiKit.color('#FFFFFF', 160);
    g.stroke();
}

function drawOrb(g: Graphics, r: number, tierHex: string): void {
    g.circle(0, 0, r);
    g.fillColor = UiKit.color(tierHex, 70);
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = UiKit.color(tierHex);
    g.stroke();
    g.circle(0, 0, r * 0.6);
    g.strokeColor = UiKit.color(tierHex, 120);
    g.stroke();
}

/** 太空陨石外观：不规则金色/岩石多边形 + 金属反光点 */
function drawMeteor(g: Graphics, r: number, golden: boolean): void {
    const n = 8;
    const pts: number[][] = [];
    for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + 0.2;
        const rr = r * (0.78 + ((i * 53) % 10) / 30);
        pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    g.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < n; i++) g.lineTo(pts[i][0], pts[i][1]);
    g.close();
    g.fillColor = golden ? UiKit.color('#E8B830') : UiKit.color('#7A7A88');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = golden ? UiKit.color('#A87810') : UiKit.color('#4E4E58');
    g.stroke();
    // 金属反光点
    g.circle(-r * 0.3, r * 0.25, r * 0.16);
    g.fillColor = golden ? UiKit.color('#FFF2B8', 200) : UiKit.color('#C8CCD8', 160);
    g.fill();
    g.circle(r * 0.25, -r * 0.3, r * 0.1);
    g.fillColor = UiKit.color('#FFFFFF', 120);
    g.fill();
}

/** 深海渔网外观：网眼纹理包裹 */
function drawNetOverlay(g: Graphics, r: number): void {
    g.circle(0, 0, r + 6);
    g.fillColor = UiKit.color('#8AC8B0', 100);
    g.fill();
    g.lineWidth = 2;
    g.strokeColor = UiKit.color('#5E9A80', 220);
    g.stroke();
    // 网眼斜线
    for (let k = -2; k <= 2; k++) {
        g.moveTo(-r + k * r * 0.4, r);
        g.lineTo(r + k * r * 0.4, -r);
        g.moveTo(r + k * r * 0.4, r);
        g.lineTo(-r + k * r * 0.4, -r);
    }
    g.lineWidth = 1.5;
    g.strokeColor = UiKit.color('#E8F8F0', 140);
    g.stroke();
}

/** 沙漠：半埋法老石棺，木乃伊上半身露出 */
function drawMummySarcophagus(g: Graphics, r: number): void {
    g.roundRect(-r * 0.75, -r * 1.25, r * 1.5, r * 2.1, 8);
    g.fillColor = UiKit.color('#8A6838');
    g.fill();
    g.lineWidth = 3;
    g.strokeColor = UiKit.color('#D8B060');
    g.stroke();
    g.circle(0, r * 0.45, r * 0.48);
    g.fillColor = UiKit.color('#D8B060');
    g.fill();
    g.moveTo(-r * 0.42, -r * 0.25);
    g.lineTo(r * 0.42, r * 0.18);
    g.moveTo(r * 0.42, -r * 0.25);
    g.lineTo(-r * 0.42, r * 0.18);
    g.strokeColor = UiKit.color('#F2EFE8');
    g.lineWidth = 5;
    g.stroke();
}

/** 岩浆硬质熔岩柱（高 140px，内含钻石亮光） */
function drawLavaPillar(g: Graphics, r: number): void {
    g.rect(-r * 0.6, -75, r * 1.2, 140);
    g.fillColor = UiKit.color('#3A2420');
    g.fill();
    g.lineWidth = 2.5;
    g.strokeColor = UiKit.color('#E86A3A', 200);
    g.stroke();
    g.moveTo(-r * 0.35, -r);
    g.lineTo(r * 0.2, -r * 0.1);
    g.strokeColor = UiKit.color('#E86A3A', 150);
    g.lineWidth = 1.5;
    g.stroke();
    const glow = 0.5 + 0.5 * Math.sin(Date.now() * 0.004);
    g.rect(-r * 0.3, -r * 0.5, r * 0.6, r * 0.9);
    g.fillColor = UiKit.color('#5AE0FF', 130 + Math.floor(glow * 100));
    g.fill();
}

export function drawItem(g: Graphics, it: ItemEntity, tierHex?: string): void {
    g.clear();
    // 特殊关卡道具：外圈（正绿负红）+ emoji 由节点上的 Label 呈现
    if (it.propId) {
        const def = SPECIAL_PROPS[it.propId as keyof typeof SPECIAL_PROPS];
        const hex = def ? (def.positive ? '#5AE88A' : '#E86A5A') : '#BFC8D8';
        if (it.propId === 'mummy') drawMummySarcophagus(g, it.r);
        g.circle(0, 0, it.r + 6);
        g.fillColor = UiKit.color(hex, 60);
        g.fill();
        g.lineWidth = 3;
        g.strokeColor = UiKit.color(hex);
        g.stroke();
        g.circle(0, 0, it.r + 12 + Math.sin(Date.now() * 0.005) * 3);
        g.strokeColor = UiKit.color(hex, 110);
        g.lineWidth = 1.5;
        g.stroke();
        return;
    }
    if (it.kind === 'lavaPillar') {
        drawLavaPillar(g, it.r);
        return;
    }
    switch (it.kind) {
        case 'goldS': it.meteor ? drawMeteor(g, it.r, true) : drawGold(g, it.r); break;
        case 'goldM': it.meteor ? drawMeteor(g, it.r, true) : drawGold(g, it.r); break;
        case 'goldL': it.meteor ? drawMeteor(g, it.r, true) : drawGold(g, it.r); break;
        case 'rockS': it.meteor ? drawMeteor(g, it.r, false) : drawRock(g, it.r, it.goldTint); break;
        case 'rockL': it.meteor ? drawMeteor(g, it.r, false) : drawRock(g, it.r, it.goldTint); break;
        case 'diamond': drawDiamond(g, it.r); break;
        case 'bag': drawBag(g, it.r); break;
        case 'mole': drawMole(g, it.r, it.goldMole); break;
        case 'tnt': drawTnt(g, it.r); break;
        case 'chest': drawChest(g, it.r); break;
        case 'orb': drawOrb(g, it.r, tierHex || '#5AE0FF'); break;
    }
    if (it.frozen && it.netBundleId === undefined) {
        if (it.wrapKind === 'net') drawNetOverlay(g, it.r);
        else drawIceOverlay(g, it.r);
    }
    // 掉落标记（对抗模式拾荒者可见性）：右下角小圆点
    if (it.dropped) {
        const mx = it.r * 0.75, my = it.r * 0.75;
        g.circle(mx, -my, 4.5);
        g.fillColor = UiKit.color('#FF9C42', 230);
        g.fill();
        g.lineWidth = 1.5;
        g.strokeColor = UiKit.color('#8E4A10');
        g.stroke();
    }
}

/** 创建物品节点 */
export function makeItemNode(parent: Node, it: ItemEntity, tierHex?: string): Node {
    const n = UiKit.node(parent, 'item_' + it.kind + '_' + it.id, it.x, it.y);
    const g = n.addComponent(Graphics);
    n.addComponent(UIOpacity);
    it.node = n;
    it.g = g;
    it.drawKey = drawKeyOf(it);
    drawItem(g, it, tierHex);
    applyGhostAlpha(it);
    // 特殊道具：emoji 标签
    if (it.propId) {
        const def = SPECIAL_PROPS[it.propId as keyof typeof SPECIAL_PROPS];
        if (def) {
            const lb = UiKit.label(n, 0, 2, def.emoji, 22, '#FFFFFF');
            (it as any).__emojiLabel = lb;
        }
    }
    return n;
}

/** 幽灵隐身透明度 */
export function applyGhostAlpha(it: ItemEntity): void {
    const op = it.node.getComponent(UIOpacity) as UIOpacity;
    if (op) op.opacity = it.visible ? 255 : 60;
}

export function drawKeyOf(it: ItemEntity): string {
    return `${it.kind}|${it.frozen ? 1 : 0}|${it.goldTint ? 1 : 0}|${it.visible ? 1 : 0}|${it.goldMole ? 1 : 0}|${it.dropped ? 1 : 0}|${it.wrapKind || ''}|${it.meteor ? 1 : 0}|${it.propId || ''}`;
}

/** 状态变化时重绘 */
export function redrawItem(it: ItemEntity, tierHex?: string): void {
    if (!it.g) return;
    drawItem(it.g, it, tierHex);
    it.drawKey = drawKeyOf(it);
    applyGhostAlpha(it);
}
