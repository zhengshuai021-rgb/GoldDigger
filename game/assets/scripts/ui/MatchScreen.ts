import { Label, Node } from 'cc';
import { AI_NAMES, Difficulty, DIFFICULTY_NAMES, RANK_EMOJI } from '../data/Config';
import { Rng } from '../core/Rng';
import { UiKit } from './UiKit';
import { Ctx, ScreenBase } from './Screens';

type MatchPhase = 'select' | 'matching' | 'countdown';

/** 匹配界面：选难度即开始匹配 → 假匹配动画 → 揭晓对手/矿位 → 进入对局 */
export class MatchScreen extends ScreenBase {
    private phase: MatchPhase = 'select';
    private rng = new Rng(Date.now() & 0xffff);
    private selectRoot: Node | null = null;
    private matchRoot: Node | null = null;
    private statusLabel: Label | null = null;
    private countLabel: Label | null = null;

    constructor(ctx: Ctx) {
        super(ctx);
    }

    enter(): void {
        this.phase = 'select';
        this.ctx.run.reset();
        this.showSelect();
    }

    private showSelect(): void {
        if (this.selectRoot && this.selectRoot.isValid) this.selectRoot.destroy();
        this.btns.clear();
        const top = UiKit.top(), bottom = UiKit.bottom();
        this.selectRoot = UiKit.node(this.root, 'select', 0, 0);
        const r = this.selectRoot;
        const run = this.ctx.run;
        // 标题
        UiKit.label(r, 0, top - 110, '⛏️ 四人黄金矿工', 52, '#FFD24A');
        UiKit.label(r, 0, top - 160, '—— 1v3 乱斗 · 各自为战 ——', 24, '#C8CCD8');
        UiKit.label(r, 0, top - 204, '伪联机单机 · Roguelike 勾选技能 · 3 个 AI 对手会抢你的矿、打落你的钩', 17, '#8A90A0');
        // 难度（点选即开始匹配）
        UiKit.label(r, 0, top - 268, '选择 AI 难度，立即开始匹配', 22, '#FFFFFF');
        const diffs: Difficulty[] = ['low', 'mid', 'high'];
        for (let i = 0; i < diffs.length; i++) {
            const d = diffs[i];
            UiKit.button(r, this.btns, -280 + i * 280, top - 336, 250, 64,
                DIFFICULTY_NAMES[d], 18, () => {
                    run.difficulty = d;
                    this.ctx.sfx.click();
                    this.prepareMatching();
                },
                '#3A4F7A', '#FFFFFF', '#5A7AC8');
        }
        UiKit.label(r, 0, top - 412,
            '每关打满时长即过关，不论分数都能继续 · 7 关后按总分排行 · 落后有追赶加速', 16, '#E8A04A');
        UiKit.label(r, 0, top - 440,
            '高难度下 AI 读指令更准、打落更频繁，还会在祭坛抢你的技能球', 15, '#E8874A');
        UiKit.label(r, 0, bottom + 40, '本地单机 · 无需网络 · 空格/↓ 出钩 · ↑ 炸药 · 1~4 道具 · Esc 退出对局', 15, '#6A7080');
        if (run.adGoldActive) {
            UiKit.label(r, 0, bottom + 108, '💰 下一局黄金数量 ×2 已激活', 18, '#FFD24A');
        }
        if (run.adAimShotsLeft > 0) {
            UiKit.label(r, 0, bottom + 78, `🎯 开局虚线瞄准已生效：前 ${run.adAimShotsLeft} 次出钩`, 17, '#7AE8FF');
        }
        if (run.adAimManualNext) {
            UiKit.button(r, this.btns, UiKit.right() - 145, bottom + 76, 250, 48, '📺 开局增益', 19, () => {
                this.ctx.sfx.click();
                this.offerAiming(() => this.showSelect());
            }, '#365B70', '#FFFFFF', '#65BFD0');
        }
    }

    private prepareMatching(): void {
        const run = this.ctx.run;
        if (run.adAimManualNext) {
            run.adAimManualNext = false;
            this.startMatching();
            return;
        }
        if (run.adAimShotsLeft > 0) {
            this.startMatching();
            return;
        }
        this.offerAiming(() => this.startMatching());
    }

    private offerAiming(after: () => void): void {
        this.ctx.ads.showOffer({
            title: '开局瞄准辅助',
            reward: '本局前 3 次出钩显示虚线瞄准',
            detail: '仅提示当前出钩方向，不自动修正角度\n每次实际出钩消耗一次，跳过也可正常游戏',
            skipText: '跳过，不要奖励',
            onClose: (rewarded) => {
                if (rewarded) {
                    this.ctx.run.adAimShotsLeft = 3;
                    this.ctx.run.adAimManualNext = false;
                    this.ctx.sfx.skill();
                }
                after();
            },
        });
    }

    private startMatching(): void {
        this.phase = 'matching';
        if (this.selectRoot && this.selectRoot.isValid) this.selectRoot.destroy();
        this.btns.clear();
        const run = this.ctx.run;
        // 随机矿位与 AI 名字
        run.playerSlot = this.rng.int(0, 3);
        const names = AI_NAMES.slice();
        run.aiNames = [];
        for (let i = 0; i < 3; i++) {
            const idx = this.rng.int(0, names.length - 1);
            run.aiNames.push(names.splice(idx, 1)[0]);
        }
        // 匹配动画
        const top = UiKit.top();
        this.matchRoot = UiKit.node(this.root, 'matching', 0, 0);
        UiKit.label(this.matchRoot, 0, top - 140, '⚔️ 对抗匹配中...', 36, '#FFD24A');
        this.statusLabel = UiKit.label(this.matchRoot, 0, top - 220,
            '正在寻找实力相近的对手...', 20, '#8A90A0');
        if (run.adAimShotsLeft > 0) {
            UiKit.label(this.matchRoot, 0, top - 270, `🎯 虚线瞄准 ×${run.adAimShotsLeft} 已激活`, 18, '#7AE8FF');
        }
        const delays = [1.5, 2.2, 2.9];
        for (let i = 0; i < 3; i++) {
            this.delay(delays[i], () => {
                if (this.phase !== 'matching') return;
                this.ctx.sfx.click();
                if (this.statusLabel) this.statusLabel.string = `已匹配 ${i + 1}/3 名对手...`;
                const card = UiKit.panel(this.matchRoot!, -240 + i * 240, top - 340, 210, 110, '#232838', '#3E4A66');
                UiKit.label(card, 0, 18, run.aiNames[i], 21, '#FF9C6A');
                UiKit.label(card, 0, -12, this.rng.pick(RANK_EMOJI), 16, '#C8CCD8');
                UiKit.label(card, 0, -36, 'AI 对手', 13, '#6A7080');
            });
        }
        this.delay(delays[2] + 0.8, () => {
            if (this.phase !== 'matching') return;
            const slotCard = UiKit.panel(this.matchRoot!, 0, top - 500, 460, 74, '#3A2E18', '#FFD24A');
            UiKit.label(slotCard, 0, 14, `✨ 你的矿位：P${run.playerSlot + 1}（每局随机分配）`, 22, '#FFD24A');
            UiKit.label(slotCard, 0, -16, '高价值矿脉按矿位扇区均衡投放，谁快归谁', 14, '#C8CCD8');
            this.ctx.sfx.skill();
        });
        this.delay(delays[2] + 2.0, () => {
            if (this.phase !== 'matching') return;
            this.phase = 'countdown';
            this.countLabel = UiKit.label(this.matchRoot!, 0, 0, '3', 90, '#FFFFFF');
            const seq = ['2', '1', 'GO!'];
            for (let i = 0; i < seq.length; i++) {
                this.delay(0.7 * (i + 1), () => {
                    if (this.countLabel && this.countLabel.isValid) {
                        this.countLabel.string = seq[i];
                        this.countLabel.color = UiKit.color(i === 2 ? '#5AE88A' : '#FFFFFF');
                        this.ctx.sfx.click();
                    }
                });
            }
            this.delay(0.7 * 4, () => {
                this.ctx.goto('level');
            });
        });
    }

    key(code: number): void {
        if (code === 27 /* Esc */) return;
        if (this.phase === 'matching') {
            this.phase = 'countdown';
            this.ctx.goto('level');
        }
    }
}
