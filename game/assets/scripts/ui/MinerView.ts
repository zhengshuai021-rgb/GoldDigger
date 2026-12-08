import { Color, Graphics, Label, Node } from 'cc';
import { UiKit } from './UiKit';
import { SPECIAL, TerrainKind } from '../data/Config';
import { Hook, Miner } from '../game/Models';
import { tipPosOf } from '../game/Hook';
import { drawNormalLandscape, drawSpecialLandscape } from './SpecialScenery';

function minerPoly(g: Graphics, points: number[][], hex: string, alpha = 255): void {
    g.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
    g.close();
    g.fillColor = UiKit.color(hex, alpha);
    g.fill();
}

function minerLine(g: Graphics, points: number[][], hex: string | Color, width: number, alpha = 255): void {
    g.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
    g.lineWidth = width;
    g.strokeColor = typeof hex === 'string' ? UiKit.color(hex, alpha) : hex;
    g.stroke();
}

function minerCircle(g: Graphics, x: number, y: number, r: number, hex: string, alpha = 255): void {
    g.circle(x, y, r);
    g.fillColor = UiKit.color(hex, alpha);
    g.fill();
}

function minerEllipse(g: Graphics, x: number, y: number, rx: number, ry: number, hex: string, alpha = 255): void {
    g.ellipse(x, y, rx, ry);
    g.fillColor = UiKit.color(hex, alpha);
    g.fill();
}

/** 共用坐姿老矿工：白发、白胡子、彩色外套和绞盘，仅外套随矿位换色。 */
export function drawMinerFigure(g: Graphics, colorHex: string): void {
    const coat = UiKit.color(colorHex);
    const coatDark = new Color(coat.r * 0.58, coat.g * 0.58, coat.b * 0.58, 255);
    const skin = '#E8B98D';
    const skinDark = '#C88C64';
    const hair = '#F2F0E7';
    const hairShade = '#C9CDC5';
    const pants = '#465260';
    const boot = '#28323C';

    minerPoly(g, [[-22, -23], [-9, -24], [-2, -7], [-9, -3], [-19, -5]], pants);
    minerPoly(g, [[-9, -23], [1, -20], [5, -7], [-2, -4], [-10, -8]], '#3B4856');
    g.roundRect(-24, -7, 15, 6, 3);
    g.fillColor = UiKit.color(boot);
    g.fill();
    g.roundRect(-7, -7, 15, 6, 3);
    g.fill();
    minerLine(g, [[-22, -3], [-12, -3]], '#65717B', 1.4, 180);
    minerLine(g, [[-5, -3], [5, -3]], '#65717B', 1.4, 180);

    g.roundRect(-25, -32, 25, 23, 8);
    g.fillColor = coat;
    g.fill();
    g.lineWidth = 1.6;
    g.strokeColor = coatDark;
    g.stroke();
    minerPoly(g, [[-18, -31], [-11, -31], [-9, -24], [-15, -21]], '#E8E0CF');
    minerLine(g, [[-8, -29], [-6, -13]], coatDark, 1.3, 190);
    minerCircle(g, -10, -21, 1.3, '#E8D9B0');
    minerCircle(g, -11, -15, 1.3, '#E8D9B0');

    minerLine(g, [[-21, -27], [-14, -17], [-4, -13]], coatDark, 7);
    minerLine(g, [[-20, -28], [-13, -18], [-4, -14]], colorHex, 5);
    minerLine(g, [[-4, -14], [3, -13]], skin, 4);
    minerLine(g, [[-15, -28], [-8, -20], [3, -19]], coatDark, 6);
    minerLine(g, [[-15, -28], [-7, -20], [4, -19]], colorHex, 4);
    minerCircle(g, 4, -19, 2.8, skin);

    minerCircle(g, -19, -43, 7, hairShade);
    minerCircle(g, -15, -48, 7, hairShade);
    minerCircle(g, -8, -46, 6, hairShade);
    minerCircle(g, -12, -39, 9, skin);
    g.lineWidth = 1.2;
    g.strokeColor = UiKit.color(skinDark);
    g.stroke();
    minerCircle(g, -19, -43, 5.5, hair);
    minerCircle(g, -15, -48, 5.5, hair);
    minerCircle(g, -8, -46, 4.5, hair);
    minerCircle(g, -5, -40, 2.8, skinDark);
    minerEllipse(g, -3, -38, 4.2, 3, skin);
    minerCircle(g, -7, -42, 1.25, '#293038');
    minerLine(g, [[-10, -44], [-5, -44]], '#7A6858', 1.2);

    minerPoly(g, [[-8, -35], [-2, -30], [-5, -25], [-11, -24], [-18, -30], [-17, -35]], hair);
    minerPoly(g, [[-12, -34], [-6, -32], [-8, -28], [-13, -29]], hairShade, 170);
    minerEllipse(g, -4, -35, 5, 2.2, hair);
    minerLine(g, [[-7, -31], [-3, -31]], '#8B6654', 1.1);

    g.roundRect(-1, -13, 13, 13, 2);
    g.fillColor = UiKit.color('#283138');
    g.fill();
    g.lineWidth = 1.5;
    g.strokeColor = UiKit.color('#111A20');
    g.stroke();
    g.roundRect(1, -11, 9, 9, 1.5);
    g.fillColor = UiKit.color('#5E6B70');
    g.fill();
    minerCircle(g, 5.5, -6.5, 2.3, '#20292E');
    minerLine(g, [[10, -11], [15, -16], [18, -16]], '#37444B', 2.4);
    minerCircle(g, 18, -16, 2, '#77868C');
    minerLine(g, [[-18, -1], [-18, 4], [-12, 4]], '#49555D', 2);
}

/** 钩头外观类型：由矿工已装备的技能决定 */
export type HookHeadKind = 'normal' | 'claw' | 'drill' | 'saw' | 'rocket' | 'harpoon' | 'scarab' | 'transmute';

export function hookHeadKindOf(skills: string[], m?: Miner): HookHeadKind {
    if (m) {
        const h = m.hook as Hook | null;
        if (h && h.state !== 'swing' && h.harpoonActive) return 'harpoon';
        if (h && h.state !== 'swing' && h.scarabActive) return 'scarab';
        if ((m.rocketFuel || 0) > 0) return 'rocket';
        if ((m.harpoonLeft || 0) > 0) return 'harpoon';
        if ((m.scarabLeft || 0) > 0) return 'scarab';
        if ((m.transmuteLeft || 0) > 0) return 'transmute';
    }
    if (skills.indexOf('sawblade') >= 0) return 'saw';
    if (skills.indexOf('drill') >= 0) return 'drill';
    if (skills.indexOf('claw') >= 0) return 'claw';
    return 'normal';
}

/** 钩头绘制（普通/巨钳/钻头/锯片/鱼叉/甲虫/钻石之手） */
export function drawHookHead(g: Graphics, h: Hook, tip: { x: number, y: number }, headKind: HookHeadKind, clawLayers: number, clawBase = 12): void {
    const headR = 7 * (1 + 0.3 * Math.max(0, clawLayers));
    const clawR = h.state === 'swing' ? clawBase * (1 + 0.3 * Math.max(0, clawLayers)) : headR * 1.6;
    const dx = tip.x - h.miner.pivotX, dy = tip.y - h.miner.pivotY;
    const axisLength = Math.hypot(dx, dy);
    const ux = axisLength > 0 ? dx / axisLength : 0;
    const uy = axisLength > 0 ? dy / axisLength : 1;
    const nx = -uy, ny = ux;
    const point = (forward: number, side: number): number[] => [
        tip.x + ux * forward + nx * side,
        tip.y + uy * forward + ny * side,
    ];
    const poly = (points: number[][], hex: string, outline = '#26343E', width = 1.6, scale = 1): void => {
        const pts = points.map(p => point(p[0] * scale, p[1] * scale));
        minerPoly(g, pts, hex);
        if (width > 0) minerLine(g, pts.concat([pts[0]]), outline, width);
    };
    const line = (points: number[][], hex: string, width: number, scale = 1): void => {
        minerLine(g, points.map(p => point(p[0] * scale, p[1] * scale)), hex, width);
    };

    if (headKind === 'saw') {
        // 锯片：定向钢齿、金属盘体、轴心和固定孔
        const R = 16 + clawLayers * 2;
        const rot = (h as any).tick ? (h as any).tick * 8 : 0;
        const teeth = 20;
        minerCircle(g, tip.x, tip.y, R * 0.84, '#657985');
        for (let i = 0; i < teeth; i++) {
            const a = rot + i * Math.PI * 2 / teeth;
            const step = Math.PI * 2 / teeth;
            const pts = [
                [tip.x + Math.cos(a - step * 0.42) * R * 0.78, tip.y + Math.sin(a - step * 0.42) * R * 0.78],
                [tip.x + Math.cos(a) * R, tip.y + Math.sin(a) * R],
                [tip.x + Math.cos(a + step * 0.36) * R * 0.78, tip.y + Math.sin(a + step * 0.36) * R * 0.78],
            ];
            minerPoly(g, pts, '#C5D1D8');
            minerLine(g, pts.concat([pts[0]]), '#43545F', 1.1);
        }
        minerCircle(g, tip.x, tip.y, R * 0.74, '#D4DEE4');
        g.circle(tip.x, tip.y, R * 0.65);
        g.lineWidth = 1.3;
        g.strokeColor = UiKit.color('#8B9CA6');
        g.stroke();
        for (let i = 0; i < 6; i++) {
            const a = rot + i * Math.PI / 3;
            minerCircle(g, tip.x + Math.cos(a) * R * 0.45, tip.y + Math.sin(a) * R * 0.45, 1.5, '#536773');
        }
        minerCircle(g, tip.x, tip.y, R * 0.23, '#435762');
        minerCircle(g, tip.x, tip.y, R * 0.14, '#E2E9EC');
        minerCircle(g, tip.x, tip.y, R * 0.06, '#71838D');
    } else if (headKind === 'rocket') {
        // 火箭推进钩头：箭体、舷窗、尾翼和随燃料喷射的动态尾焰
        const tick = (h as any).tick || 0;
        if (h.state === 'extend' && (h.miner.rocketFuel || 0) > 0) {
            const flameLen = 27 + Math.sin(tick * 42) * 4 + Math.sin(tick * 19 + 1.2) * 2;
            poly([[-13, -5], [-21, -4], [-17, -1], [-13 - flameLen, 0], [-21, 4], [-17, 1], [-13, 5]], '#FF6B24', '#D84A1B', 1);
            poly([[-13, -3.5], [-18, -2.5], [-13 - flameLen * 0.72, 0], [-18, 2.5], [-13, 3.5]], '#FFB52E', '', 0);
            poly([[-13, -2], [-16, -1.2], [-13 - flameLen * 0.42, 0], [-16, 1.2], [-13, 2]], '#FFF5C4', '', 0);
            for (let i = 0; i < 3; i++) {
                const travel = (tick * 85 + i * 11) % 28;
                const side = Math.sin(tick * 23 + i * 2.1) * 4;
                const p = point(-22 - travel, side);
                minerCircle(g, p[0], p[1], 1.6 - i * 0.25, i % 2 ? '#FFB52E' : '#FF6B24');
            }
        }
        for (const sign of [-1, 1]) {
            poly([[-5, sign * 5], [-13, sign * 12], [-15, sign * 4]], '#39AFC8', '#164A5C', 1.5);
        }
        poly([[20, 0], [6, -6], [-10, -5], [-14, -3], [-14, 3], [-10, 5], [6, 6]], '#D9F3F4', '#164A5C', 1.8);
        poly([[20, 0], [6, -6], [6, 6]], '#55D7EB', '#164A5C', 1.2);
        line([[-6, -5], [-6, 5]], '#77BCC9', 1.5);
        poly([[-15, -4], [-10, -4], [-10, 4], [-15, 4]], '#354B58', '#172C36', 1.2);
        const windowPos = point(4, 0);
        minerCircle(g, windowPos[0], windowPos[1], 3.5, '#164A5C');
        minerCircle(g, windowPos[0], windowPos[1], 2.2, '#B9F4FF');
        const glint = point(3, -1);
        minerCircle(g, glint[0], glint[1], 0.9, '#FFFFFF');
    } else if (headKind === 'harpoon') {
        // 鱼叉：中央长矛、双侧倒刺叉齿、横档和绑绳
        line([[-23, 0], [-2, 0]], '#26343E', 7);
        line([[-22, 0], [-2, 0]], '#8B9DA6', 3.5);
        line([[-1, -15], [-1, 15]], '#26343E', 6);
        line([[-1, -14], [-1, 14]], '#B8C8D0', 3);
        poly([[27, 0], [2, -5], [-3, 0], [2, 5]], '#D6E1E6');
        poly([[25, 0], [2, -5], [4, 0]], '#F1F5F6', '', 0);
        for (const sign of [-1, 1]) {
            poly([
                [-2, sign * 9], [9, sign * 9], [19, sign * 6],
                [14, sign * 12], [8, sign * 15], [1, sign * 15],
            ], '#AFC0C9');
            line([[0, sign * 12], [10, sign * 12]], '#E4ECEF', 1.3);
        }
        for (const x of [-17, -13, -9]) line([[x, -4], [x + 2, 4]], '#B68A52', 2.2);
    } else if (headKind === 'scarab') {
        // 金甲虫：金色椭圆 + 壳纹
        g.circle(tip.x, tip.y, 11);
        g.fillColor = UiKit.color('#FFD24A');
        g.fill();
        g.lineWidth = 2;
        g.strokeColor = UiKit.color('#A87810');
        g.stroke();
        g.moveTo(tip.x, tip.y - 9);
        g.lineTo(tip.x, tip.y + 9);
        g.stroke();
        g.circle(tip.x - 4, tip.y - 4, 1.5);
        g.circle(tip.x + 4, tip.y - 4, 1.5);
        g.fillColor = UiKit.color('#5E3A1D');
        g.fill();
    } else if (headKind === 'transmute') {
        // 钻石之手：青色菱形钻钩
        const s = 12;
        g.moveTo(tip.x, tip.y - s);
        g.lineTo(tip.x + s * 0.7, tip.y);
        g.lineTo(tip.x, tip.y + s);
        g.lineTo(tip.x - s * 0.7, tip.y);
        g.close();
        g.fillColor = UiKit.color('#5AE0FF');
        g.fill();
        g.lineWidth = 2;
        g.strokeColor = UiKit.color('#2AA8CC');
        g.stroke();
    } else if (headKind === 'drill') {
        // 钻头：旋转钻柄、锥形钻体和螺旋刃纹
        const rot = (h as any).tick ? (h as any).tick * 22 : 0;
        poly([[-22, -10], [-14, -10], [-14, 10], [-22, 10]], '#596D79');
        line([[-20, -11], [-20, 11]], '#C3D0D7', 2);
        line([[-15, -12], [-15, 12]], '#2A3943', 3);
        for (let i = 0; i < 2; i++) {
            const a = rot + i * Math.PI / 2;
            line([
                [-18 + Math.cos(a) * 4, Math.sin(a) * 4],
                [-18 - Math.cos(a) * 4, -Math.sin(a) * 4],
            ], '#E1E9ED', 1.4);
        }
        poly([[-14, -12], [7, -7], [27, 0], [7, 7], [-14, 12]], '#91A4AF', '#26343E', 2);
        poly([[-13, -10], [7, -6], [25, 0], [-13, 0]], '#D7E1E6', '', 0);
        for (let i = 0; i < 4; i++) {
            const x = -11 + i * 7;
            const w = 11 - i * 2.1;
            const sweep = Math.sin(rot + i * 0.9) * w * 0.65;
            line([[x - 3, -w], [x + 3 + sweep, w]], '#3B4D58', 3.2);
            line([[x - 2, -w + 1], [x + 4 + sweep, w - 1]], '#E2E9EC', 1.1);
        }
        line([[18, -2], [26, 0]], '#F2F5F6', 1.5);
    } else {
        // 普通/巨钳：锻造钳臂、钳轴、铆钉和加厚握柄
        const scale = headKind === 'claw' ? 1.18 + Math.max(0, clawLayers) * 0.12 : 0.9;
        const spread = (headKind === 'claw' ? 12 : 9) + Math.max(0, clawLayers) * 1.6;
        const reach = (headKind === 'claw' ? 24 : 20) + Math.max(0, clawLayers) * 1.4;
        const openness = h.grabbed ? 0.32 : (h.state === 'extend' ? 1 : 0.65);
        const jaw = (sign: number): number[][] => [
            [-10, sign * 3 * openness], [-3, sign * (spread - 3) * openness],
            [6, sign * (spread + 2) * openness], [reach - 2, sign * (spread + 1) * openness],
            [reach + 2, sign * (spread - 4) * openness], [reach - 4, sign * (spread - 6) * openness],
            [reach - 8, sign * (spread - 7) * openness], [6, sign * (spread - 6) * openness], [-2, sign * 5 * openness],
        ];
        line([[-16, 0], [-2, 0]], '#202D36', 7 * scale, scale);
        line([[-15, 0], [-2, 0]], '#8D9DA7', 3.5 * scale, scale);
        line([[-12, -4], [-12, 4]], '#D2DCE1', 2 * scale, scale);
        for (const sign of [-1, 1]) {
            poly(jaw(sign), '#687B87', '#202D36', 2.2, scale);
            poly([
                [-3, sign * (spread - 2) * openness], [6, sign * spread * openness],
                [reach - 3, sign * (spread - 1) * openness], [reach - 6, sign * (spread - 3) * openness],
                [6, sign * (spread - 4) * openness],
            ], '#B8C6CE', '', 0, scale);
        }
        minerCircle(g, tip.x, tip.y, 6 * scale, '#202D36');
        minerCircle(g, tip.x, tip.y, 4.2 * scale, '#81939D');
        minerCircle(g, tip.x, tip.y, 1.8 * scale, '#E0E8EC');
        if (clawLayers > 0 && h.state === 'extend') {
            g.circle(tip.x, tip.y, clawR);
            g.lineWidth = 1.5;
            g.strokeColor = UiKit.color('#7AE8FF', 90);
            g.stroke();
        }
    }
}

/** 钩链与钩头（每帧重绘）。clawLayers：宽口巨钳层数（钩头大小随之变大） */
export function drawHookChain(g: Graphics, h: Hook, colorHex: string, headKind: HookHeadKind = 'normal', clawLayers = 0, clawBase = 12, wormActive = false): void {
    const m = h.miner;
    const tip = tipPosOf(h);
    // 特殊道具直接描绘钩头实际经过的路径，伸出和拉回都不会切换成假曲线或直线。
    const hh = h as any;
    const path = hh.pathPoints as { x: number, y: number }[] | undefined;
    if (h.state !== 'swing' && path && path.length > 1) {
        let remaining = h.len;
        g.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length && remaining > 0; i++) {
            const a = path[i - 1], b = path[i];
            const dx = b.x - a.x, dy = b.y - a.y;
            const seg = Math.hypot(dx, dy);
            if (seg <= 1e-6) continue;
            if (remaining < seg) {
                const t = remaining / seg;
                g.lineTo(a.x + dx * t, a.y + dy * t);
                remaining = 0;
            } else {
                g.lineTo(b.x, b.y);
                remaining -= seg;
            }
        }
        g.lineTo(tip.x, tip.y);
        const wormPath = hh.pathKind ? hh.pathKind === 'worm' : wormActive;
        g.lineWidth = 2.5;
        g.strokeColor = UiKit.color(wormPath ? '#FF8A5A' : '#FFD24A');
        g.stroke();
        drawHookHead(g, h, tip, headKind, clawLayers, clawBase);
    } else {
        g.moveTo(m.pivotX, m.pivotY);
        g.lineTo(tip.x, tip.y);
        g.lineWidth = 2.5;
        g.strokeColor = UiKit.color('#C8CCD8');
        g.stroke();
        drawHookHead(g, h, tip, headKind, clawLayers, clawBase);
    }
    // 矿工手上的臂
    const ax = m.pivotX + Math.sin(h.theta) * 16;
    const ay = m.pivotY - Math.cos(h.theta) * 16;
    g.moveTo(m.pivotX, m.pivotY);
    g.lineTo(ax, ay);
    g.lineWidth = 5;
    g.strokeColor = UiKit.color(colorHex);
    g.stroke();
}

/** 火箭燃料条与木乃伊绷带（矿工局部坐标） */
export function drawMinerStatus(g: Graphics, m: Miner): void {
    g.clear();
    if ((m.rocketFuel || 0) > 0) {
        g.roundRect(-38, -78, 76, 7, 3);
        g.fillColor = UiKit.color('#18242E', 220);
        g.fill();
        const width = 72 * Math.min(1, (m.rocketFuel || 0) / SPECIAL.rocketFuelMax);
        if (width > 0) {
            g.roundRect(-36, -76, width, 3, 1.5);
            g.fillColor = UiKit.color('#7AE8FF');
            g.fill();
        }
    }
    if ((m.mummyT || 0) > 0) {
        g.lineWidth = 4;
        g.strokeColor = UiKit.color('#F2EFE8');
        for (let i = 0; i < 4; i++) {
            const y = -36 + i * 10;
            g.moveTo(-15, y - 4);
            g.lineTo(15, y + 4);
        }
        g.stroke();
    }
}

/** 矿工节点组：造型 + 名字 + 玩家箭头 + 对话气泡 */
export interface MinerViewParts {
    root: Node;
    bubbleNode: Node;
    bubbleLabel: Label;
    buffLabel: Label;
    statusG: Graphics;
}

export function buildMinerView(parent: Node, m: Miner): MinerViewParts {
    const root = UiKit.node(parent, 'miner' + m.slot, m.pivotX, m.pivotY);
    const figureNode = UiKit.node(root, 'figure', 0, -4);
    figureNode.setScale(1, -1, 1);
    const bodyG = figureNode.addComponent(Graphics);
    drawMinerFigure(bodyG, m.color);
    const statusG = UiKit.graphics(root, 0, -4);
    statusG.node.setScale(1, -1, 1);
    if (!m.isPlayer) UiKit.label(root, 0, -48, m.name, 17, '#C8CCD8');
    // 玩家位置标记
    if (m.isPlayer) {
        UiKit.label(root, 0, -48, '▲ 我', 16, '#FFD24A');
    }
    // Buff 标签
    const buffLabel = UiKit.label(root, 0, -86, '', 14, '#FF9C42');
    buffLabel.node.active = false;
    // 对话气泡：浅色框体、深色文字和指向人物的尾巴
    const bubbleNode = UiKit.panel(root, 92, -14, 132, 38, '#FFF3D6', '#6B4B2A', 250);
    const tailG = UiKit.graphics(bubbleNode, 0, 0);
    tailG.moveTo(-66, -7);
    tailG.lineTo(-78, 0);
    tailG.lineTo(-66, 7);
    tailG.close();
    tailG.fillColor = UiKit.color('#FFF3D6');
    tailG.fill();
    tailG.lineWidth = 1.5;
    tailG.strokeColor = UiKit.color('#6B4B2A');
    tailG.stroke();
    const bubbleLabel = UiKit.label(bubbleNode, 0, 0, '', 14, '#2A2320');
    bubbleNode.active = false;
    return { root, bubbleNode, bubbleLabel, buffLabel, statusG };
}

/** 矿洞静态背景（每关一次） */
export function drawCaveBackground(g: Graphics, left: number, right: number, top: number, bottom: number, terrain: string): void {
    if (drawSpecialLandscape(g, terrain as TerrainKind, left, right, top, bottom)) return;
    if (drawNormalLandscape(g, terrain as TerrainKind, left, right, top, bottom)) return;
    const groundY = 200;
    // 上部背景（按地形）
    if (terrain === 'space') {
        // 深空 + 星云
        g.rect(left, bottom, right - left, top - bottom);
        g.fillColor = UiKit.color('#0A0A18');
        g.fill();
        for (let i = 0; i < 3; i++) {
            const cx = left + 200 + i * 350;
            const cy = top - 180 - (i % 2) * 90;
            g.circle(cx, cy, 70);
            g.fillColor = UiKit.color(['#2A1A4A', '#1A2A4A', '#3A1A3A'][i], 130);
            g.fill();
        }
        for (let i = 0; i < 70; i++) {
            const sx = left + ((i * 137) % (right - left));
            const sy = top - ((i * 71) % (top - groundY - 30));
            g.circle(sx, sy, (i % 3) * 0.6 + 0.8);
            g.fillColor = UiKit.color('#FFF8E0', 140 + (i % 4) * 30);
            g.fill();
        }
    } else if (terrain === 'deepsea') {
        // 海底：深蓝渐变 + 沉船剪影
        g.rect(left, bottom, right - left, top - bottom);
        g.fillColor = UiKit.color('#0A2438');
        g.fill();
        g.rect(left, bottom, right - left, 240);
        g.fillColor = UiKit.color('#0E3350', 180);
        g.fill();
        // 沉船
        const sx = left + 320, sy = bottom + 150;
        g.moveTo(sx - 130, sy);
        g.lineTo(sx + 120, sy);
        g.lineTo(sx + 80, sy + 70);
        g.lineTo(sx - 90, sy + 70);
        g.close();
        g.fillColor = UiKit.color('#2A3448', 200);
        g.fill();
        g.rect(sx - 30, sy - 90, 14, 90);
        g.fillColor = UiKit.color('#2A3448', 200);
        g.fill();
    } else if (terrain === 'desert') {
        // 上部：沙漠地表（天空 + 金字塔 + 骆驼 + 椰枣树）
        g.rect(left, groundY, right - left, top - groundY);
        g.fillColor = UiKit.color('#F2D8A0');
        g.fill();
        // 太阳
        g.circle(right - 200, top - 90, 34);
        g.fillColor = UiKit.color('#FFC84A', 200);
        g.fill();
        // 金字塔
        g.moveTo(left + 260, groundY);
        g.lineTo(left + 380, groundY - 190);
        g.lineTo(left + 500, groundY);
        g.close();
        g.fillColor = UiKit.color('#D8B060');
        g.fill();
        g.moveTo(left + 380, groundY - 190);
        g.lineTo(left + 500, groundY);
        g.lineTo(left + 420, groundY);
        g.close();
        g.fillColor = UiKit.color('#B89048');
        g.fill();
        // 骆驼剪影
        const cx = left + 640, cy = groundY - 46;
        g.circle(cx, cy - 24, 12);
        g.fillColor = UiKit.color('#8A6838');
        g.fill();
        g.roundRect(cx - 26, cy - 16, 56, 20, 8);
        g.fill();
        g.rect(cx - 22, cy + 2, 5, 26);
        g.rect(cx + 14, cy + 2, 5, 26);
        g.fill();
        // 椰枣树
        for (let i = 0; i < 2; i++) {
            const px = left + 900 + i * 260, py = groundY;
            g.rect(px - 4, py - 70, 8, 70);
            g.fillColor = UiKit.color('#8A6838');
            g.fill();
            for (let k = 0; k < 5; k++) {
                const a = -Math.PI / 2 + (k - 2) * 0.42;
                g.moveTo(px, py - 70);
                g.lineTo(px + Math.cos(a) * 40, py - 70 + Math.sin(a) * 40);
                g.lineWidth = 5;
                g.strokeColor = UiKit.color('#4E8A3A');
                g.stroke();
            }
        }
    } else {
        // 其他：洞顶
        g.rect(left, groundY, right - left, top - groundY);
        g.fillColor = UiKit.color('#221E2E');
        g.fill();
    }
    if (terrain !== 'space') {
        // 矿场平台（太空无地面，悬浮矿场）
        g.rect(left, groundY, right - left, 52);
        g.fillColor = UiKit.color('#5E4630');
        g.fill();
        g.lineWidth = 2;
        g.strokeColor = UiKit.color('#463322');
        g.stroke();
        for (let x = left; x < right; x += 64) {
            g.moveTo(x, groundY);
            g.lineTo(x, groundY + 52);
            g.stroke();
        }
    } else {
        // 太空矿场平台：金属悬浮板
        g.rect(left, groundY, right - left, 52);
        g.fillColor = UiKit.color('#3A4054');
        g.fill();
        g.lineWidth = 2;
        g.strokeColor = UiKit.color('#5A6A8A');
        g.stroke();
        for (let x = left; x < right; x += 64) {
            g.moveTo(x, groundY);
            g.lineTo(x, groundY + 52);
            g.strokeColor = UiKit.color('#2A2E3E');
            g.stroke();
        }
    }
    // 矿层（按地形着色）
    const dirt: { [k: string]: string } = {
        classic: '#3A2E22',
        belt: '#2E2A33',
        ice: '#23384A',
        lava: '#33201E',
        magnet: '#262033',
        ghost: '#1E2A24',
        space: '#181830',
        deepsea: '#0E3350',
        desert: '#B89048',
        altar: '#171428',
    };
    g.rect(left, bottom, right - left, groundY - bottom);
    g.fillColor = UiKit.color(dirt[terrain] || '#3A2E22');
    g.fill();
    // 岩层纹理
    g.strokeColor = UiKit.color('#000000', 40);
    g.lineWidth = 2;
    for (let y = groundY - 60; y > bottom; y -= 60) {
        g.moveTo(left, y);
        g.lineTo(right, y);
        g.stroke();
    }
    // 底部基岩
    g.rect(left, bottom, right - left, 26);
    g.fillColor = UiKit.color('#1A161E');
    g.fill();
    // 地形点缀
    if (terrain === 'ice') {
        for (let i = 0; i < 10; i++) {
            const x = left + 80 + (i * 137) % (right - left - 160);
            const y = bottom + 40 + (i * 53) % 120;
            g.moveTo(x, y - 14);
            g.lineTo(x + 10, y + 8);
            g.lineTo(x - 10, y + 8);
            g.close();
            g.fillColor = UiKit.color('#8FD4FF', 90);
            g.fill();
        }
    } else if (terrain === 'lava') {
        // 火山：泥土层理 + 底部流动岩浆 + 火山剪影
        g.rect(left, bottom, right - left, 60);
        g.fillColor = UiKit.color('#E84A2A', 70);
        g.fill();
        g.circle(left + 900, groundY - 20, 90);
        g.fillColor = UiKit.color('#4A2818', 160);
        g.fill();
        g.circle(left + 900, groundY - 40, 40);
        g.fillColor = UiKit.color('#E84A2A', 120);
        g.fill();
    } else if (terrain === 'ghost') {
        for (let i = 0; i < 8; i++) {
            const x = left + 100 + (i * 173) % (right - left - 200);
            const y = bottom + 60 + (i * 67) % 140;
            g.circle(x, y, 26 + (i % 3) * 10);
            g.fillColor = UiKit.color('#8AE8B0', 22);
            g.fill();
        }
    } else if (terrain === 'magnet') {
        for (let i = 0; i < 14; i++) {
            const x = left + 60 + (i * 151) % (right - left - 120);
            const y = bottom + 40 + (i * 71) % 130;
            g.circle(x, y, 3);
            g.fillColor = UiKit.color('#D8A0FF', 110);
            g.fill();
        }
    } else if (terrain === 'deepsea') {
        // 珊瑚
        for (let i = 0; i < 6; i++) {
            const x = left + 130 + (i * 210) % (right - left - 260);
            const y = bottom + 40;
            g.moveTo(x, y);
            g.lineTo(x, y - 40);
            g.moveTo(x - 12, y);
            g.lineTo(x - 8, y - 28);
            g.moveTo(x + 12, y);
            g.lineTo(x + 8, y - 30);
            g.lineWidth = 4;
            g.strokeColor = UiKit.color(['#E86A8A', '#E8A04A', '#8AE8B0'][i % 3], 160);
            g.stroke();
        }
        // 气泡
        for (let i = 0; i < 10; i++) {
            const x = left + 90 + (i * 233) % (right - left - 180);
            const y = bottom + 60 + (i * 97) % 200;
            g.circle(x, y, 4 + (i % 3));
            g.fillColor = UiKit.color('#BFE8F8', 70);
            g.fill();
        }
    } else if (terrain === 'desert') {
        // 沙层剖面纹理
        for (let i = 0; i < 24; i++) {
            const x = left + 50 + (i * 149) % (right - left - 100);
            const y = groundY - 40 + (i * 53) % 240;
            g.circle(x, y, 2.5);
            g.fillColor = UiKit.color('#8A6838', 90);
            g.fill();
        }
    } else {
        // 经典/传送带：木支架
        for (let i = 0; i < 6; i++) {
            const x = left + 120 + (i * 213) % (right - left - 240);
            g.rect(x, bottom + 26, 8, groundY - bottom - 26);
            g.fillColor = UiKit.color('#4E3A26', 140);
            g.fill();
        }
    }
}
