import { Graphics } from 'cc';
import { TerrainKind } from '../data/Config';
import { UiKit } from './UiKit';

function color(hex: string, alpha = 255) { return UiKit.color(hex, alpha); }

function rect(g: Graphics, x: number, y: number, w: number, h: number, hex: string, alpha = 255): void {
    g.rect(x, y, w, h);
    g.fillColor = color(hex, alpha);
    g.fill();
}

function circle(g: Graphics, x: number, y: number, r: number, hex: string, alpha = 255): void {
    g.circle(x, y, r);
    g.fillColor = color(hex, alpha);
    g.fill();
}

function ellipse(g: Graphics, x: number, y: number, rx: number, ry: number, hex: string, alpha = 255): void {
    g.ellipse(x, y, rx, ry);
    g.fillColor = color(hex, alpha);
    g.fill();
}

function polygon(g: Graphics, points: number[][], hex: string, alpha = 255): void {
    if (points.length < 3) return;
    g.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
    g.close();
    g.fillColor = color(hex, alpha);
    g.fill();
}

function path(g: Graphics, points: number[][], hex: string, width = 2, alpha = 255): void {
    if (points.length < 2) return;
    g.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) g.lineTo(points[i][0], points[i][1]);
    g.lineWidth = width;
    g.strokeColor = color(hex, alpha);
    g.stroke();
}

function ring(g: Graphics, x: number, y: number, r: number, hex: string, width = 2, alpha = 255): void {
    g.circle(x, y, r);
    g.lineWidth = width;
    g.strokeColor = color(hex, alpha);
    g.stroke();
}

function drawSpace(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left;
    const ground = 200;
    rect(g, left, bottom, w, top - bottom, '#060A17');
    rect(g, left, bottom, w, top * 0.55, '#0B1025', 180);
    rect(g, left, bottom, w, 260, '#11152C', 170);

    ellipse(g, left + w * 0.24, 80, 260, 105, '#25305C', 45);
    ellipse(g, left + w * 0.28, 65, 185, 68, '#59436E', 35);
    ellipse(g, left + w * 0.76, -170, 300, 120, '#173D54', 45);
    ellipse(g, left + w * 0.72, -150, 190, 68, '#326477', 28);

    for (let i = 0; i < 105; i++) {
        const x = left + ((i * 149 + 47) % w);
        const y = bottom + 24 + ((i * 83 + 29) % (top - bottom - 36));
        const r = 0.65 + (i % 4) * 0.38;
        circle(g, x, y, r, i % 7 === 0 ? '#A8D8FF' : '#FFF5D6', 90 + (i % 5) * 28);
        if (i % 13 === 0) {
            path(g, [[x - 4, y], [x + 4, y]], '#D8ECFF', 1, 130);
            path(g, [[x, y - 4], [x, y + 4]], '#D8ECFF', 1, 130);
        }
    }

    const px = right - 176, py = 72;
    ellipse(g, px, py, 94, 23, '#6678A8', 55);
    circle(g, px, py, 57, '#334663');
    circle(g, px - 15, py + 14, 48, '#526B8B', 190);
    ellipse(g, px - 19, py + 18, 13, 8, '#293B55', 150);
    ellipse(g, px + 17, py - 12, 10, 6, '#293B55', 140);
    ellipse(g, px, py, 94, 23, '#8DA2C8', 0);
    g.ellipse(px, py, 94, 23);
    g.lineWidth = 5;
    g.strokeColor = color('#8295BE', 150);
    g.stroke();
    path(g, [[px - 82, py + 14], [px + 80, py - 13]], '#B3C4DF', 3, 110);

    circle(g, left + 155, -178, 34, '#242E48');
    circle(g, left + 145, -168, 27, '#445575');
    circle(g, left + 133, -158, 5, '#26334D');
    circle(g, left + 153, -185, 7, '#2D3B58');

    for (let i = 0; i < 12; i++) {
        const x = left + 45 + ((i * 227) % (w - 90));
        const y = bottom + 70 + ((i * 137) % 400);
        const r = 11 + (i % 4) * 7;
        polygon(g, [[x - r, y], [x - r * 0.4, y + r * 0.8], [x + r * 0.6, y + r * 0.65], [x + r, y - r * 0.2], [x + r * 0.2, y - r]], '#263047', 100);
        path(g, [[x - r * 0.5, y + r * 0.2], [x + r * 0.25, y + r * 0.45]], '#56627B', 1.5, 85);
    }

    for (let i = 0; i < 18; i++) {
        const x = left + 25 + ((i * 191) % (w - 50));
        const y = bottom + 36 + ((i * 109) % 390);
        const r = 20 + (i % 5) * 8;
        polygon(g, [[x - r, y - r * 0.2], [x - r * 0.5, y + r * 0.7], [x + r * 0.4, y + r], [x + r, y + r * 0.1], [x + r * 0.6, y - r * 0.8], [x - r * 0.2, y - r]], '#171E32', 150);
        circle(g, x - r * 0.25, y + r * 0.25, r * 0.17, '#33415C', 100);
    }

    for (const sx of [left + 16, right - 26]) {
        path(g, [[sx, bottom + 20], [sx, ground]], '#39465D', 5, 190);
        path(g, [[sx + 10, bottom + 20], [sx + 10, ground]], '#202B40', 3, 190);
        for (let y = bottom + 40; y < ground - 20; y += 55) {
            path(g, [[sx, y], [sx + 10, y + 28], [sx, y + 55]], '#4C5B70', 2, 150);
        }
    }
    const stW = Math.min(390, w * 0.34);
    rect(g, left + 34, ground + 58, stW, 34, '#3B4B63');
    rect(g, left + 34, ground + 86, stW, 7, '#8295AA');
    for (let x = left + 45; x < left + 34 + stW - 20; x += 52) {
        rect(g, x, ground + 65, 38, 20, '#536A80');
        rect(g, x + 6, ground + 70, 26, 7, '#A7D4D9', 140);
        circle(g, x + 4, ground + 66, 2, '#D4E3E6');
    }
    rect(g, left + 70, ground + 40, 12, 22, '#4C5B70');
    rect(g, left + 34 + stW - 82, ground + 40, 12, 22, '#4C5B70');
    rect(g, left, ground, w, 52, '#242D40');
    rect(g, left, ground + 42, w, 10, '#52647E');
    rect(g, left, ground + 46, w, 3, '#9FB4C9', 210);
    for (let x = left; x < right; x += 80) {
        rect(g, x + 3, ground + 4, 74, 34, '#303B50');
        path(g, [[x + 4, ground + 4], [x + 76, ground + 4]], '#141B2A', 2);
        circle(g, x + 12, ground + 13, 2.2, '#8295AA');
        circle(g, x + 68, ground + 13, 2.2, '#8295AA');
        rect(g, x + 31, ground + 34, 18, 3, '#5CE0E6', 150);
    }
}

function drawCoral(g: Graphics, x: number, y: number, scale: number, hex: string): void {
    const branches = [
        [[x, y], [x - 4 * scale, y + 42 * scale], [x - 18 * scale, y + 65 * scale]],
        [[x - 3 * scale, y + 32 * scale], [x + 19 * scale, y + 52 * scale], [x + 25 * scale, y + 75 * scale]],
        [[x, y + 18 * scale], [x - 27 * scale, y + 30 * scale], [x - 35 * scale, y + 49 * scale]],
        [[x + 12 * scale, y + 46 * scale], [x + 2 * scale, y + 70 * scale]],
    ];
    for (const branch of branches) path(g, branch, hex, 5 * scale, 220);
    circle(g, x - 18 * scale, y + 65 * scale, 3.5 * scale, '#FFD0B0', 180);
    circle(g, x + 25 * scale, y + 75 * scale, 3.5 * scale, '#FFD0B0', 180);
}

function drawDeepsea(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left;
    const ground = 200;
    rect(g, left, bottom, w, top - bottom, '#073B4C');
    rect(g, left, bottom, w, top - bottom - 110, '#0A5A6C', 145);
    rect(g, left, bottom, w, 310, '#0B6F78', 125);
    rect(g, left, bottom, w, 150, '#0E8082', 105);

    for (let i = 0; i < 6; i++) {
        const x = left + 50 + i * 235;
        polygon(g, [[x, top], [x + 55, top], [x + 175, bottom + 90], [x + 85, bottom + 90]], '#8FE8E0', 15 + (i % 2) * 7);
    }
    for (const sx of [left + 105, right - 145]) {
        polygon(g, [[sx - 105, ground + 52], [sx + 85, ground + 52], [sx + 58, ground + 88], [sx - 72, ground + 82]], '#173F46', 190);
        path(g, [[sx - 48, ground + 73], [sx - 55, ground + 124], [sx + 25, ground + 88]], '#204D50', 5, 180);
        path(g, [[sx - 55, ground + 114], [sx + 45, ground + 105]], '#285C5C', 3, 160);
    }
    for (let i = 0; i < 3; i++) {
        const cx = left + 72 + i * 48;
        rect(g, cx, bottom + 68, 24, 125 - i * 18, '#245B58', 190);
        rect(g, cx - 5, bottom + 184 - i * 18, 34, 11, '#36766A', 180);
    }

    const rx = right - 315, ry = bottom + 92;
    rect(g, rx - 125, ry, 260, 22, '#183F4B');
    rect(g, rx - 112, ry + 20, 235, 16, '#28545B');
    for (let i = 0; i < 4; i++) {
        const x = rx - 92 + i * 63;
        rect(g, x, ry + 34, 25, 128 + (i % 2) * 26, '#244B53');
        rect(g, x - 5, ry + 155 + (i % 2) * 26, 35, 12, '#315F62');
        rect(g, x - 4, ry + 29, 33, 10, '#162F3C');
        path(g, [[x + 7, ry + 42], [x + 7, ry + 147]], '#4B7370', 2, 130);
    }
    polygon(g, [[rx - 135, ry + 182], [rx, ry + 236], [rx + 143, ry + 182]], '#244B53');
    polygon(g, [[rx - 104, ry + 184], [rx, ry + 218], [rx + 108, ry + 184]], '#315D61');
    ring(g, rx, ry + 183, 18, '#5E8980', 3, 150);

    const sx = left + 260, sy = bottom + 105;
    polygon(g, [[sx - 150, sy + 42], [sx + 142, sy + 42], [sx + 92, sy - 16], [sx - 104, sy - 24]], '#172D38');
    polygon(g, [[sx - 135, sy + 39], [sx + 120, sy + 39], [sx + 87, sy + 4], [sx - 104, sy]], '#36505A');
    path(g, [[sx - 104, sy + 7], [sx + 82, sy + 14]], '#79908A', 2, 130);
    for (let i = 0; i < 5; i++) ring(g, sx - 85 + i * 43, sy + 25, 7, '#8A9E8C', 2, 150);
    path(g, [[sx - 20, sy + 40], [sx - 36, sy + 174], [sx + 35, sy + 107]], '#233E48', 8);
    path(g, [[sx - 32, sy + 145], [sx + 55, sy + 130]], '#2D4C53', 5);
    polygon(g, [[sx - 27, sy + 137], [sx + 42, sy + 126], [sx - 23, sy + 82]], '#426B6D', 90);

    ellipse(g, 0, bottom + 25, w * 0.55, 50, '#315C58');
    for (let i = 0; i < 18; i++) {
        const x = left + 30 + ((i * 173) % (w - 60));
        const y = bottom + 25 + (i % 3) * 7;
        ellipse(g, x, y, 18 + (i % 4) * 7, 8 + (i % 3) * 3, i % 2 ? '#416C61' : '#294E50');
    }
    drawCoral(g, left + 90, bottom + 38, 1.1, '#E77878');
    drawCoral(g, left + 460, bottom + 32, 0.8, '#E9A45D');
    drawCoral(g, right - 105, bottom + 36, 1.25, '#D8688C');
    drawCoral(g, right - 480, bottom + 28, 0.65, '#6EC7A5');
    for (let i = 0; i < 8; i++) {
        const x = left + 160 + i * 143;
        ellipse(g, x, bottom + 42, 7, 4, '#D6C9A0', 160);
        path(g, [[x - 5, bottom + 42], [x + 5, bottom + 42]], '#8E9178', 1, 160);
    }

    rect(g, left, ground, w, 52, '#293E48');
    rect(g, left, ground + 42, w, 10, '#53747A');
    for (let x = left; x < right; x += 96) {
        rect(g, x + 3, ground + 4, 88, 34, '#334F57');
        ring(g, x + 46, ground + 21, 10, '#89A9A4', 3, 190);
        circle(g, x + 46, ground + 21, 6, '#70C5C9', 85);
        circle(g, x + 12, ground + 12, 2, '#9AB5AB');
        circle(g, x + 80, ground + 12, 2, '#9AB5AB');
    }
}

function drawPalm(g: Graphics, x: number, y: number, scale: number): void {
    path(g, [[x, y], [x - 5 * scale, y + 36 * scale], [x + 3 * scale, y + 78 * scale]], '#73502F', 8 * scale);
    for (let i = 0; i < 7; i++) {
        const a = -Math.PI * 0.92 + i * Math.PI * 0.3;
        const ex = x + Math.cos(a) * 48 * scale;
        const ey = y + 78 * scale + Math.sin(a) * 27 * scale;
        path(g, [[x + 3 * scale, y + 78 * scale], [(x + ex) / 2, ey + 12 * scale], [ex, ey]], '#356448', 5 * scale);
    }
    circle(g, x - 4 * scale, y + 73 * scale, 4 * scale, '#7C5633');
    circle(g, x + 5 * scale, y + 73 * scale, 4 * scale, '#7C5633');
}

function drawCamel(g: Graphics, x: number, y: number, scale: number): void {
    ellipse(g, x, y + 16 * scale, 23 * scale, 12 * scale, '#68462F');
    circle(g, x - 8 * scale, y + 27 * scale, 10 * scale, '#68462F');
    circle(g, x + 9 * scale, y + 27 * scale, 10 * scale, '#68462F');
    path(g, [[x + 20 * scale, y + 18 * scale], [x + 29 * scale, y + 38 * scale], [x + 36 * scale, y + 39 * scale]], '#68462F', 7 * scale);
    circle(g, x + 38 * scale, y + 39 * scale, 5 * scale, '#68462F');
    path(g, [[x - 14 * scale, y + 9 * scale], [x - 16 * scale, y - 12 * scale]], '#68462F', 4 * scale);
    path(g, [[x + 12 * scale, y + 9 * scale], [x + 15 * scale, y - 12 * scale]], '#68462F', 4 * scale);
}

function drawDesert(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left;
    const ground = 200;
    rect(g, left, bottom, w, top - bottom, '#C79550');
    rect(g, left, ground, w, top - ground, '#EFC98B');
    rect(g, left, ground + 70, w, top - ground - 70, '#E8B783', 150);
    circle(g, right - 175, top - 80, 66, '#FFD77C', 35);
    circle(g, right - 175, top - 80, 47, '#FFE08A', 75);
    circle(g, right - 175, top - 80, 32, '#FFE29A');

    ellipse(g, left + 260, top - 80, 90, 12, '#F7DFB9', 90);
    ellipse(g, left + 350, top - 120, 60, 8, '#F7DFB9', 65);
    polygon(g, [[left, ground + 10], [left + 170, ground + 82], [left + 360, ground + 22], [left + 560, ground + 75], [left + 760, ground + 10]], '#D9A966', 180);
    polygon(g, [[left + 410, ground + 10], [left + 680, ground + 90], [left + 900, ground + 18], [right, ground + 64], [right, ground]], '#C89354', 190);

    const px = left + 295, py = ground + 4;
    polygon(g, [[px - 145, py], [px, py + 170], [px + 145, py]], '#D9AB60');
    polygon(g, [[px, py + 170], [px + 145, py], [px + 38, py]], '#AE7B42');
    path(g, [[px, py + 170], [px + 38, py]], '#E8C27B', 2, 150);
    for (let i = 1; i < 7; i++) {
        const yy = py + i * 23;
        const half = 145 * (1 - i / 8);
        path(g, [[px - half, yy], [px + half * 0.55, yy]], '#9E743F', 1.3, 90);
    }
    const ox = left + 510;
    rect(g, ox, ground, 20, 98, '#B67D43');
    polygon(g, [[ox - 5, ground + 98], [ox + 10, ground + 125], [ox + 25, ground + 98]], '#D5A45C');
    path(g, [[ox + 5, ground + 25], [ox + 15, ground + 25], [ox + 5, ground + 44], [ox + 15, ground + 44]], '#7D5836', 2, 170);

    drawCamel(g, left + 665, ground + 58, 0.75);
    drawCamel(g, left + 735, ground + 56, 0.58);
    drawPalm(g, right - 120, ground + 52, 0.9);
    drawPalm(g, right - 230, ground + 52, 0.65);

    for (let i = 0; i < 8; i++) {
        const y = ground - 42 - i * 66;
        const pts = [[left, y]];
        for (let x = left; x <= right; x += 90) pts.push([x, y + Math.sin(x * 0.019 + i * 1.7) * 10]);
        pts.push([right, y - 60], [left, y - 60]);
        polygon(g, pts, i % 2 ? '#B88443' : '#D1A055', 45);
        path(g, pts.slice(0, -2), '#8E653A', 1.3, 75);
    }
    for (let i = 0; i < 75; i++) {
        const x = left + ((i * 127 + 31) % w);
        const y = bottom + 20 + ((i * 71 + 17) % (ground - bottom - 28));
        ellipse(g, x, y, 1.5 + (i % 3), 1 + (i % 2), i % 4 ? '#875F37' : '#E8C681', 80);
    }

    const tx = right - 270, ty = bottom + 55;
    rect(g, tx - 120, ty, 250, 18, '#91613A', 160);
    for (let i = 0; i < 3; i++) {
        rect(g, tx - 95 + i * 82, ty + 17, 32, 118 - i * 18, '#AE7C49', 150);
        rect(g, tx - 101 + i * 82, ty + 125 - i * 18, 44, 10, '#D2A261', 150);
        path(g, [[tx - 86 + i * 82, ty + 35], [tx - 72 + i * 82, ty + 47], [tx - 87 + i * 82, ty + 60]], '#67452F', 2, 150);
    }
    const vx = left + 210, vy = bottom + 78;
    ellipse(g, vx, vy, 24, 10, '#76513A');
    rect(g, vx - 19, vy, 38, 35, '#986341');
    ellipse(g, vx, vy + 35, 19, 7, '#C0804D');
    ellipse(g, vx, vy + 35, 11, 4, '#5D4132');
    path(g, [[vx - 17, vy + 13], [vx + 17, vy + 13]], '#D6A15F', 3, 170);
    path(g, [[left + 340, bottom + 64], [left + 370, bottom + 77], [left + 399, bottom + 65]], '#E1C28B', 5, 170);
    for (let i = 0; i < 4; i++) circle(g, left + 345 + i * 17, bottom + 67 + (i % 2) * 7, 5, '#E1C28B', 170);

    for (const bx of [left + 115, left + 390, right - 420]) {
        for (let row = 0; row < 3; row++) {
            for (let col = 0; col < 4 - row; col++) {
                rect(g, bx + col * 26 + (row % 2) * 12, bottom + 80 + row * 14, 23, 11, '#986A3A', 175);
                path(g, [[bx + col * 26 + (row % 2) * 12, bottom + 91 + row * 14], [bx + col * 26 + 22 + (row % 2) * 12, bottom + 91 + row * 14]], '#D0A05A', 1, 110);
            }
        }
    }
    const coffinX = left + 270, coffinY = bottom + 48;
    polygon(g, [[coffinX - 60, coffinY], [coffinX - 48, coffinY + 29], [coffinX + 58, coffinY + 29], [coffinX + 65, coffinY + 4]], '#72563A', 220);
    polygon(g, [[coffinX - 49, coffinY + 5], [coffinX - 41, coffinY + 22], [coffinX + 48, coffinY + 22], [coffinX + 53, coffinY + 8]], '#B3935D', 220);
    for (let i = 0; i < 5; i++) path(g, [[coffinX - 35 + i * 16, coffinY + 7], [coffinX - 30 + i * 16, coffinY + 20]], '#E2C894', 3, 200);
    polygon(g, [[left, bottom], [left + 220, bottom + 105], [left + 420, bottom + 30], [left + 580, bottom]], '#D7AC5D', 190);
    polygon(g, [[right - 520, bottom], [right - 260, bottom + 115], [right, bottom + 45], [right, bottom]], '#E2B968', 190);
    rect(g, left, ground, w, 52, '#80603D');
    rect(g, left, ground + 41, w, 11, '#C7A164');
    for (let x = left; x < right; x += 88) {
        rect(g, x + 3, ground + 4, 80, 33, '#967446');
        path(g, [[x + 4, ground + 5], [x + 81, ground + 5]], '#5E462F', 2);
        circle(g, x + 14, ground + 14, 2.2, '#D6B879');
        circle(g, x + 70, ground + 14, 2.2, '#D6B879');
    }
}

function drawLava(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left;
    const ground = 200;
    rect(g, left, bottom, w, top - bottom, '#21181D');
    rect(g, left, ground, w, top - ground, '#302127');
    rect(g, left, ground + 65, w, top - ground - 65, '#48292A', 150);
    ellipse(g, left + 250, top - 28, 280, 70, '#713C35', 35);
    ellipse(g, right - 230, top - 70, 240, 90, '#151A24', 120);

    const vx = left + 265, vy = ground;
    polygon(g, [[vx - 230, vy], [vx - 70, vy + 132], [vx + 65, vy + 132], [vx + 225, vy]], '#241D24');
    polygon(g, [[vx - 70, vy + 132], [vx - 15, vy + 170], [vx + 65, vy + 132]], '#38252A');
    ellipse(g, vx - 2, vy + 133, 68, 13, '#F06A36', 190);
    ellipse(g, vx - 2, vy + 134, 43, 7, '#FFC05C', 230);
    polygon(g, [[vx - 25, vy + 130], [vx + 3, vy + 75], [vx + 17, vy + 127]], '#E55A2D');
    path(g, [[vx + 3, vy + 116], [vx + 10, vy + 56], [vx + 40, vy + 12]], '#FF9A3D', 5, 190);
    for (let i = 0; i < 7; i++) {
        circle(g, vx - 25 + i * 15, vy + 180 + (i % 3) * 25, 27 + (i % 3) * 9, '#29232B', 190);
    }

    for (let i = 0; i < 8; i++) {
        const y = ground - 42 - i * 63;
        const pts = [[left, y]];
        for (let x = left; x <= right; x += 85) pts.push([x, y + Math.sin(x * 0.023 + i) * 8]);
        pts.push([right, y - 58], [left, y - 58]);
        polygon(g, pts, i % 2 ? '#3B2728' : '#51312C', 70);
        path(g, pts.slice(0, -2), '#17171D', 2, 170);
    }

    for (let i = 0; i < 10; i++) {
        const x = left + 85 + ((i * 257) % (w - 150));
        const y = bottom + 100 + ((i * 97) % 320);
        path(g, [[x - 35, y + 30], [x - 8, y + 8], [x + 4, y - 10], [x + 34, y - 34]], '#D84B2C', 5, 75);
        path(g, [[x - 35, y + 30], [x - 8, y + 8], [x + 4, y - 10], [x + 34, y - 34]], '#FF8B3D', 1.5, 175);
    }
    for (let i = 0; i < 16; i++) {
        const x = left + 30 + ((i * 163) % (w - 60));
        const y = bottom + 70 + ((i * 113) % 390);
        const r = 10 + (i % 4) * 6;
        polygon(g, [[x - r, y], [x - r * 0.5, y + r], [x + r * 0.6, y + r * 0.7], [x + r, y - r * 0.4], [x, y - r]], '#191A20', 220);
        path(g, [[x - r * 0.4, y + r * 0.5], [x + r * 0.3, y + r * 0.3]], '#6B3B31', 2, 150);
    }
    for (let i = 0; i < 7; i++) {
        const x = right - 180 + i * 20;
        const h = 80 + (i % 4) * 30;
        rect(g, x, bottom + 55, 18, h, '#242027');
        polygon(g, [[x, bottom + 55 + h], [x + 9, bottom + 63 + h], [x + 18, bottom + 55 + h]], '#3A2B2D');
    }

    for (const fx of [left + 145, right - 310]) {
        ellipse(g, fx, bottom + 82, 75, 18, '#6E2C25', 140);
        polygon(g, [[fx - 30, bottom + 82], [fx - 15, bottom + 150], [fx - 3, bottom + 115], [fx + 11, bottom + 185], [fx + 26, bottom + 83]], '#D94B29', 155);
        polygon(g, [[fx - 16, bottom + 82], [fx - 5, bottom + 142], [fx + 8, bottom + 105], [fx + 14, bottom + 82]], '#FFB43C', 180);
        for (let i = 0; i < 4; i++) circle(g, fx - 25 + i * 18, bottom + 220 + (i % 2) * 28, 24 + i * 4, '#403335', 85);
    }
    for (let x = left; x < right; x += 38) {
        const h = 14 + ((x - left) % 5) * 3;
        polygon(g, [[x, ground + 3], [x + 6, ground + h], [x + 27, ground + h + 3], [x + 38, ground + 2], [x + 29, ground - 3], [x + 10, ground - 4]], '#30292D', 240);
        path(g, [[x + 6, ground + h], [x + 27, ground + h + 3]], '#665047', 1.5, 170);
    }
    rect(g, left, bottom, w, 62, '#8F3026');
    rect(g, left, bottom, w, 30, '#E45428', 190);
    const lavaTop = bottom + 52;
    path(g, [[left, lavaTop], [left + 120, lavaTop + 9], [left + 260, lavaTop - 4], [left + 430, lavaTop + 8], [left + 640, lavaTop - 5], [left + 830, lavaTop + 7], [left + 1010, lavaTop - 3], [right, lavaTop + 6]], '#FF7A2F', 9, 190);
    path(g, [[left, lavaTop - 4], [left + 180, lavaTop + 3], [left + 350, lavaTop - 5], [left + 550, lavaTop + 5], [left + 760, lavaTop - 2], [left + 970, lavaTop + 4], [right, lavaTop - 2]], '#FFC34D', 2.5, 210);
    rect(g, left, ground, w, 52, '#35272A');
    rect(g, left, ground + 42, w, 10, '#6F4437');
    for (let x = left; x < right; x += 82) {
        rect(g, x + 3, ground + 4, 74, 34, '#473234');
        path(g, [[x + 4, ground + 5], [x + 75, ground + 5]], '#1C191E', 2);
        circle(g, x + 13, ground + 13, 2.2, '#A36B4B');
        circle(g, x + 66, ground + 13, 2.2, '#A36B4B');
        rect(g, x + 30, ground + 33, 20, 3, '#E16A37', 110);
    }
}

function drawClassicLandscape(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left, ground = 200;
    rect(g, left, ground, w, top - ground, '#A9DCE8');
    rect(g, left, bottom, w, ground - bottom, '#A66D2D');
    for (let i = 0; i < 7; i++) {
        const y = ground - 20 - i * 78;
        const pts = [[left, y]];
        for (let x = left; x <= right; x += 70) pts.push([x, y + Math.sin(x * 0.025 + i) * 7]);
        path(g, pts, i % 2 ? '#85501F' : '#D59A45', i % 2 ? 5 : 3, 95);
    }
    for (let i = 0; i < 130; i++) {
        const x = left + ((i * 97 + 19) % w);
        const y = bottom + 25 + ((i * 61 + 37) % (ground - bottom - 35));
        ellipse(g, x, y, 1.5 + i % 4, 1 + i % 2, i % 3 ? '#7F4D20' : '#D5A34D', 70);
    }
    for (const cx of [left + 210, right - 235]) {
        rect(g, cx - 8, bottom + 38, 16, 310, '#6C411F');
        rect(g, cx - 105, bottom + 195, 210, 15, '#765027');
        rect(g, cx - 105, bottom + 72, 210, 14, '#765027');
        rect(g, cx - 5, bottom + 42, 10, 300, '#A87536', 170);
        path(g, [[cx - 95, bottom + 78], [cx + 94, bottom + 190]], '#70451F', 12);
        path(g, [[cx - 94, bottom + 78], [cx + 93, bottom + 190]], '#A87536', 5, 180);
        for (const yy of [bottom + 76, bottom + 199]) {
            rect(g, cx - 14, yy - 5, 28, 22, '#5E3B20');
            circle(g, cx, yy + 6, 3, '#C39A59');
        }
    }
    for (const ry of [bottom + 72, bottom + 260]) {
        path(g, [[left, ry], [right, ry]], '#4A4B48', 5);
        path(g, [[left, ry + 7], [right, ry + 7]], '#85867C', 2);
        for (let x = left + 8; x < right; x += 22) rect(g, x, ry - 3, 4, 12, '#3A3C3B');
    }
    for (const cx of [left + 105, left + 355, right - 145]) {
        const cy = bottom + 265;
        polygon(g, [[cx - 23, cy], [cx + 23, cy], [cx + 17, cy + 17], [cx - 17, cy + 17]], '#3C4A4E');
        path(g, [[cx - 23, cy], [cx + 23, cy]], '#839398', 2);
        circle(g, cx - 13, cy + 20, 4, '#242B2E');
        circle(g, cx + 13, cy + 20, 4, '#242B2E');
    }
    rect(g, left, ground, w, 52, '#5E3B1E');
    rect(g, left, ground + 42, w, 7, '#D49B4D');
    for (const p of [[left + 150, bottom + 43, 23], [left + 410, bottom + 42, 18], [right - 90, bottom + 44, 25]]) {
        polygon(g, [[p[0] - p[2], p[1]], [p[0] - p[2] * 0.4, p[1] + p[2] * 0.8], [p[0] + p[2] * 0.65, p[1] + p[2] * 0.5], [p[0] + p[2], p[1] - p[2] * 0.3], [p[0] + p[2] * 0.2, p[1] - p[2] * 0.7]], '#666A67');
        path(g, [[p[0] - p[2] * 0.5, p[1] + p[2] * 0.4], [p[0] + p[2] * 0.4, p[1] + p[2] * 0.2]], '#929A94', 2, 170);
    }
}

function drawBeltLandscape(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left, ground = 200;
    rect(g, left, ground, w, top - ground, '#D8CBA4');
    rect(g, left, bottom, w, ground - bottom, '#65401F');
    for (let i = 0; i < 8; i++) {
        const y = bottom + 35 + i * 66;
        const pts = [[left, y]];
        for (let x = left; x <= right; x += 72) pts.push([x, y + Math.sin(x * 0.02 + i) * 8]);
        path(g, pts, '#382719', 10, 130);
        path(g, pts, '#98602B', 3, 130);
    }
    rect(g, left, ground - 12, w, 24, '#39291B');
    for (const cx of [left + 245, right - 260]) {
        rect(g, cx - 10, bottom + 60, 20, 340, '#5B3A21');
        rect(g, cx - 7, bottom + 62, 8, 336, '#986536', 190);
        rect(g, cx - 120, ground - 48, 240, 18, '#684524');
        path(g, [[cx - 105, ground - 48], [cx + 100, ground - 125]], '#53341D', 14);
        circle(g, cx, ground - 40, 4, '#B08A54');
    }
    for (const cx of [left + 335, right - 340]) {
        rect(g, cx - 5, bottom + 75, 10, 245, '#5B6465');
        path(g, [[cx - 45, bottom + 80], [cx + 45, bottom + 180], [cx - 45, bottom + 180], [cx + 45, bottom + 80]], '#667172', 5, 210);
        for (const yy of [bottom + 92, bottom + 166, bottom + 240]) circle(g, cx, yy, 3, '#A0AA9F');
    }
    rect(g, left, ground, w, 52, '#3B2B20');
    rect(g, left, ground + 42, w, 5, '#A77539');
    for (let i = 0; i < 25; i++) {
        const x = left + 25 + ((i * 149) % (w - 50));
        const y = bottom + 25 + (i % 3) * 12;
        polygon(g, [[x - 7, y], [x - 2, y + 7], [x + 8, y + 2], [x + 4, y - 5]], '#48433B', 180);
    }
}

function drawIceLandscape(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left, ground = 200;
    rect(g, left, bottom, w, top - bottom, '#0B4D85');
    rect(g, left, bottom, w, top - bottom - 90, '#0B67A2', 170);
    rect(g, left, bottom, w, 280, '#0C76AE', 140);
    for (let i = 0; i < 13; i++) {
        const x = left + i * w / 12;
        polygon(g, [[x - 75, ground - 10], [x - 30, ground - 115], [x + 35, ground - 210], [x + 70, ground - 310], [x + 95, ground - 30]], i % 2 ? '#0A568B' : '#0B649C', 150);
        path(g, [[x - 30, ground - 115], [x + 35, ground - 210]], '#59B9D7', 4, 90);
    }
    for (let i = 0; i < 20; i++) {
        const x = left + 15 + i * (w - 30) / 19;
        const h = 24 + (i * 37 % 75);
        polygon(g, [[x - 10, ground + 4], [x + 11, ground + 4], [x + 2, ground - h]], '#B7EAF5', 230);
        polygon(g, [[x - 6, ground + 4], [x + 2, ground - h], [x + 6, ground + 4]], '#E5FAFF', 170);
    }
    for (let i = 0; i < 15; i++) {
        const x = left + 15 + i * (w - 30) / 14;
        const h = 18 + (i * 29 % 52);
        polygon(g, [[x - 8, bottom + 30], [x + 8, bottom + 30], [x, bottom + 30 + h]], '#91D4EA', 210);
    }
    for (let i = 0; i < 7; i++) {
        const x = left + 110 + i * 175;
        const y = bottom + 34 + (i % 2) * 14;
        rect(g, x, y, 95, 55, '#90D8EE', 65);
        path(g, [[x, y + 50], [x + 34, y + 25], [x + 63, y + 45], [x + 93, y + 10]], '#D5F7FF', 2, 180);
        path(g, [[x + 18, y + 4], [x + 41, y + 30], [x + 20, y + 51]], '#BEEFFF', 1.5, 160);
    }
    rect(g, left, ground, w, 52, '#D6F4FA');
    rect(g, left, ground + 42, w, 5, '#75BEDC');
    for (let i = 0; i < 45; i++) {
        const x = left + ((i * 157 + 31) % w);
        const y = bottom + 30 + ((i * 83) % (ground - bottom - 40));
        circle(g, x, y, 1.2 + (i % 3) * 0.5, '#C8F3FF', 90);
    }
}

function drawMagnetLandscape(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left, ground = 200;
    rect(g, left, ground, w, top - ground, '#D5E0D7');
    rect(g, left, bottom, w, ground - bottom, '#745022');
    for (let i = 0; i < 6; i++) {
        const y = bottom + 30 + i * 82;
        const pts = [[left, y]];
        for (let x = left; x <= right; x += 65) pts.push([x, y + Math.sin(x * 0.023 + i) * 9]);
        path(g, pts, '#4D331C', 8, 140);
        path(g, pts, '#9D6B2F', 2.5, 140);
    }
    for (const cx of [left + w * 0.28, left + w * 0.72]) {
        ellipse(g, cx, -190, 142, 104, '#4B321D');
        ellipse(g, cx, -190, 126, 90, '#2A2925');
        for (let i = 0; i < 12; i++) {
            const a = i * Math.PI * 2 / 12;
            const x = cx + Math.cos(a) * 135;
            const y = -190 + Math.sin(a) * 98;
            circle(g, x, y, 7 + i % 3, '#82613A', 170);
        }
    }
    for (const cx of [left + 140, right - 150]) {
        rect(g, cx - 5, ground + 8, 10, 72, '#596365');
        circle(g, cx, ground + 80, 6, '#A6B2AF');
        rect(g, cx - 100, ground + 72, 200, 14, '#556164');
        for (let i = 0; i < 8; i++) circle(g, cx - 88 + i * 25, ground + 79, 2.5, '#B4C0BC');
    }
    const gx = right - 112;
    rect(g, gx - 38, ground + 12, 76, 55, '#39454A');
    for (let i = 0; i < 6; i++) rect(g, gx - 29, ground + 20 + i * 6, 58, 2, '#75858A');
    path(g, [[gx - 28, ground + 68], [gx - 60, ground + 95], [gx - 105, ground + 75]], '#1F282C', 5);
    rect(g, left, ground, w, 52, '#4D3422');
    rect(g, left, ground + 42, w, 5, '#B07B38');
}

function drawGhostLandscape(g: Graphics, left: number, right: number, top: number, bottom: number): void {
    const w = right - left, ground = 200;
    rect(g, left, bottom, w, top - bottom, '#08161B');
    rect(g, left, bottom, w, 320, '#0D2226', 160);
    ellipse(g, 0, 80, 300, 250, '#244239', 30);
    for (const cx of [left + 130, left + 350, right - 350, right - 130]) {
        rect(g, cx - 28, bottom + 60, 56, 365, '#10262A');
        rect(g, cx - 38, bottom + 45, 76, 18, '#1A3234');
        rect(g, cx - 38, bottom + 420, 76, 18, '#172E31');
        for (let i = 0; i < 5; i++) rect(g, cx - 22 + i * 9, bottom + 72, 3, 330, '#25403E', 130);
    }
    const daisY = bottom + 65;
    ellipse(g, 0, daisY, 190, 45, '#7C6E2F', 65);
    ellipse(g, 0, daisY, 145, 29, '#B59B3C', 75);
    for (let i = 0; i < 16; i++) {
        const a = i * Math.PI * 2 / 16;
        const x = Math.cos(a) * 150, y = daisY + Math.sin(a) * 31;
        circle(g, x, y, 3, '#D5B74B', 100);
    }
    path(g, [[left, bottom + 42], [right, bottom + 42]], '#314341', 4, 180);
    for (let x = left; x < right; x += 72) path(g, [[x, bottom + 42], [x + 35, bottom + 68], [x + 70, bottom + 42]], '#213431', 2, 150);
    rect(g, left, ground, w, 52, '#1D2C2C');
    for (let x = left + 5; x < right; x += 52) {
        rect(g, x, ground + 2, 46, 9, '#31433D');
        circle(g, x + 8, ground + 6, 1.5, '#6B7659', 160);
    }
    rect(g, left, ground + 42, w, 4, '#586044');
    for (const tx of [left + 70, right - 70]) {
        path(g, [[tx, bottom + 170], [tx, bottom + 230]], '#3D3B2D', 5);
        ellipse(g, tx, bottom + 164, 12, 7, '#4D4530');
    }
}

export function drawNormalLandscape(g: Graphics, terrain: TerrainKind, left: number, right: number, top: number, bottom: number): boolean {
    if (terrain === 'classic') drawClassicLandscape(g, left, right, top, bottom);
    else if (terrain === 'belt') drawBeltLandscape(g, left, right, top, bottom);
    else if (terrain === 'ice') drawIceLandscape(g, left, right, top, bottom);
    else if (terrain === 'magnet') drawMagnetLandscape(g, left, right, top, bottom);
    else if (terrain === 'ghost') drawGhostLandscape(g, left, right, top, bottom);
    else return false;
    return true;
}

function drawNormalAmbient(g: Graphics, terrain: TerrainKind, time: number, left: number, right: number, bottom: number): void {
    const w = right - left;
    if (terrain === 'classic') {
        for (let i = 0; i < 18; i++) {
            const x = left + ((i * 137 + time * 7) % w);
            const y = bottom + 45 + ((i * 83) % 460);
            circle(g, x, y, 1.2, '#E4B75B', 55);
        }
    } else if (terrain === 'belt') {
        for (let i = 0; i < 12; i++) {
            const x = left + 45 + ((i * 197) % (w - 90));
            const y = bottom + 50 + ((i * 61) % 390);
            circle(g, x, y, 1.5, '#C39555', 65);
        }
    } else if (terrain === 'ice') {
        for (let i = 0; i < 45; i++) {
            const x = left + ((i * 103 + Math.sin(time * 0.7 + i) * 35 + w) % w);
            const y = 340 - ((time * (20 + i % 6) + i * 67) % 680);
            circle(g, x, y, 1.2 + (i % 3) * 0.55, '#E1FAFF', 115);
        }
    } else if (terrain === 'magnet') {
        for (let i = 0; i < 16; i++) {
            const x = left + ((i * 173 + time * 12) % w);
            const y = bottom + 45 + ((i * 91) % 430);
            path(g, [[x - 3, y], [x + 3, y + 2]], '#77E8EF', 1.2, 80);
        }
    } else if (terrain === 'ghost') {
        for (let i = 0; i < 7; i++) {
            const x = left - 80 + ((i * 230 + time * 11) % (w + 160));
            const y = bottom + 45 + (i % 3) * 45;
            ellipse(g, x, y, 95, 20, '#6E8580', 16);
        }
        for (const tx of [left + 70, right - 70]) {
            const sway = Math.sin(time * 7 + tx) * 4;
            polygon(g, [[tx - 8, bottom + 165], [tx + sway, bottom + 195], [tx + 8, bottom + 165]], '#FFB43C', 230);
            circle(g, tx, bottom + 165, 8, '#FF6B2E', 200);
            circle(g, tx + sway * 0.3, bottom + 177, 4, '#FFE58A', 240);
        }
    }
}

export function drawSpecialLandscape(g: Graphics, terrain: TerrainKind, left: number, right: number, top: number, bottom: number): boolean {
    if (terrain === 'space') drawSpace(g, left, right, top, bottom);
    else if (terrain === 'deepsea') drawDeepsea(g, left, right, top, bottom);
    else if (terrain === 'desert') drawDesert(g, left, right, top, bottom);
    else if (terrain === 'lava') drawLava(g, left, right, top, bottom);
    else return false;
    return true;
}

export function drawSpecialAmbient(g: Graphics, terrain: TerrainKind, time: number, left: number, right: number, bottom: number): void {
    drawNormalAmbient(g, terrain, time, left, right, bottom);
    const w = right - left;
    if (terrain === 'space') {
        for (let i = 0; i < 22; i++) {
            const x = left + ((i * 173 + 61) % w);
            const y = bottom + 40 + ((i * 107) % 500);
            const pulse = 0.35 + 0.65 * Math.abs(Math.sin(time * 1.3 + i));
            circle(g, x, y, 1.2 + (i % 3) * 0.5, '#C4E8FF', Math.floor(150 * pulse));
        }
        const cycle = time % 14;
        if (cycle < 1.1) {
            const x = right - 100 - cycle * 350;
            const y = 135 - cycle * 65;
            path(g, [[x, y], [x + 100, y + 20]], '#B7E6FF', 3, Math.floor(220 * (1 - cycle / 1.1)));
            circle(g, x, y, 3, '#FFFFFF', 220);
        }
    } else if (terrain === 'deepsea') {
        for (let i = 0; i < 8; i++) {
            const dir = i % 2 === 0 ? 1 : -1;
            const fx = left + ((i * 211 + time * (18 + i * 2) * dir + w * 5) % w);
            const fy = 110 - i * 48 + Math.sin(time * 1.2 + i) * 13;
            ellipse(g, fx, fy, 13, 6, i % 3 ? '#69A9B5' : '#8AC5C2', 115);
            polygon(g, [[fx - dir * 10, fy], [fx - dir * 22, fy + 8], [fx - dir * 22, fy - 8]], '#6EA6AF', 105);
            circle(g, fx + dir * 7, fy + 1, 1.4, '#D8F4ED', 180);
        }
        for (let i = 0; i < 26; i++) {
            const x = left + 25 + ((i * 137) % (w - 50)) + Math.sin(time * 1.4 + i) * 9;
            const y = bottom + 35 + ((time * (17 + i % 5) + i * 59) % 500);
            ring(g, x, y, 2 + (i % 4), '#A2E4E4', 1.2, 90);
        }
        for (let i = 0; i < 4; i++) {
            const x = left + 180 + i * 275 + Math.sin(time * 0.4 + i) * 35;
            const y = 40 + (i % 2) * 95 + Math.sin(time * 0.9 + i) * 18;
            ellipse(g, x, y, 15, 11, '#80C8D0', 60);
            for (let k = -1; k <= 1; k++) {
                path(g, [[x + k * 7, y - 5], [x + k * 8 + Math.sin(time * 2 + i + k) * 5, y - 24], [x + k * 9, y - 37]], '#80C8D0', 1.5, 65);
            }
        }
        for (let i = 0; i < 13; i++) {
            const x = left + 40 + i * 97;
            const sway = Math.sin(time * 1.2 + i) * 12;
            path(g, [[x, bottom + 30], [x + sway * 0.4, bottom + 65], [x + sway, bottom + 98]], '#397C67', 4, 130);
        }
    } else if (terrain === 'desert') {
        for (let i = 0; i < 24; i++) {
            const x = left + ((i * 151 + time * (18 + i % 4)) % w);
            const y = bottom + 60 + ((i * 83) % 460) + Math.sin(time + i) * 7;
            ellipse(g, x, y, 2.5 + (i % 3), 1.2, '#F4D79C', 65);
        }
        for (let i = 0; i < 4; i++) {
            const x = left + 120 + ((time * 14 + i * 190) % (w - 240));
            const y = 300 - i * 18 + Math.sin(time + i) * 8;
            path(g, [[x - 9, y], [x, y - 5], [x + 9, y]], '#765D49', 2, 130);
        }
    } else if (terrain === 'lava') {
        for (let i = 0; i < 32; i++) {
            const x = left + ((i * 149 + Math.sin(time * 0.7 + i) * 28 + w) % w);
            const y = 260 - ((time * (24 + i % 7) + i * 47) % 590);
            circle(g, x, y, 1.2 + (i % 3) * 0.6, i % 4 ? '#9B6C54' : '#FF9B48', 95 + (i % 3) * 35);
        }
        for (let i = 0; i < 13; i++) {
            const x = left + i * w / 12;
            const y = bottom + 34 + Math.sin(time * 2.3 + i * 0.8) * 9;
            circle(g, x, y, 14 + (i % 3) * 5, '#F36A2C', 150);
            circle(g, x - 3, y + 5, 5, '#FFC15A', 170);
        }
        for (let i = 0; i < 7; i++) {
            const x = left + 90 + i * 180;
            const p = (time * 0.45 + i * 0.37) % 1;
            ring(g, x, bottom + 38 + p * 25, 4 + p * 13, '#FFC05A', 2, Math.floor(190 * (1 - p)));
        }
    }
}
