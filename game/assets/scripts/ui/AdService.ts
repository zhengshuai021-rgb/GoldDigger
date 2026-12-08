import { Graphics, Label, Node } from 'cc';
import { ButtonList, UiKit } from './UiKit';

export interface AdOfferOptions {
    title: string;
    reward: string;
    detail: string;
    skipText: string;
    onClose: (rewarded: boolean) => void;
}

export class AdService {
    isOpen = false;
    private parent: Node;
    private root: Node | null = null;
    private panel: Node | null = null;
    private buttons = new ButtonList();
    private countdownLabel: Label | null = null;
    private simulatedRemaining = 0;
    private simulated = false;
    private closeCallback: ((rewarded: boolean) => void) | null = null;
    private finishing = false;
    private panelY = 90;

    constructor(parent: Node) {
        this.parent = parent;
    }

    showOffer(options: AdOfferOptions): void {
        if (this.isOpen) return;
        this.isOpen = true;
        this.finishing = false;
        this.simulated = false;
        this.closeCallback = options.onClose;
        this.buttons.clear();
        this.root = UiKit.node(this.parent, 'rewardedAd', 0, 0);
        const shade = this.root.addComponent(Graphics);
        shade.rect(UiKit.left(), UiKit.bottom(), UiKit.vw(), UiKit.vh());
        shade.fillColor = UiKit.color('#05070D', 205);
        shade.fill();
        this.panel = UiKit.panel(this.root, 0, this.panelY, 640, 420, '#182235', '#6A86B8', 252);
        UiKit.label(this.panel, 0, 164, '可选奖励 · 不强制观看', 16, '#8EA4C8');
        UiKit.label(this.panel, 0, 112, options.title, 30, '#FFD24A');
        UiKit.label(this.panel, 0, 48, options.reward, 22, '#FFFFFF');
        UiKit.label(this.panel, 0, -22, options.detail, 17, '#B8C6DC');
        UiKit.button(this.panel, this.buttons, 0, -105, 300, 56, '📺 观看广告领取', 21, () => this.startPlayback(),
            '#357A55', '#FFFFFF', '#65C98D');
        UiKit.button(this.panel, this.buttons, 0, -170, 260, 42, options.skipText, 17, () => this.finish(false),
            '#303B50', '#D6DEEB', '#53627C');
    }

    private startPlayback(): void {
        if (!this.isOpen || this.finishing) return;
        this.buttons.clear();
        if (this.panel && this.panel.isValid) this.panel.destroy();
        this.panel = UiKit.panel(this.root!, 0, this.panelY, 640, 330, '#101722', '#4E668C', 252);
        const adapter = (window as any).__gdShowRewardedAd;
        if (typeof adapter === 'function') {
            UiKit.label(this.panel, 0, 82, '激励广告播放中', 28, '#FFFFFF');
            UiKit.label(this.panel, 0, 28, '完整观看后自动发放本次奖励', 18, '#B8C6DC');
            try {
                adapter((rewarded: boolean) => this.finish(rewarded === true));
            } catch (_error) {
                this.finish(false);
            }
            return;
        }
        this.simulated = true;
        this.simulatedRemaining = 3;
        UiKit.label(this.panel, 0, 98, '模拟激励广告', 30, '#7AE8FF');
        UiKit.label(this.panel, 0, 48, '本地未接入广告 SDK · 倒计时结束模拟完整观看', 17, '#B8C6DC');
        this.countdownLabel = UiKit.label(this.panel, 0, -8, '3.0', 44, '#FFD24A');
        UiKit.button(this.panel, this.buttons, 0, -105, 260, 46, '中途退出（无奖励）', 18, () => this.finish(false),
            '#4A3542', '#F2D7E0', '#87576B');
    }

    update(dt: number): void {
        if (!this.isOpen || !this.simulated || this.finishing) return;
        this.simulatedRemaining = Math.max(0, this.simulatedRemaining - dt);
        if (this.countdownLabel && this.countdownLabel.isValid) {
            this.countdownLabel.string = this.simulatedRemaining.toFixed(1);
        }
        if (this.simulatedRemaining <= 0) this.finish(true);
    }

    touchStart(x: number, y: number): boolean {
        if (!this.isOpen) return false;
        this.buttons.hitTest(x, y - this.panelY, true);
        return true;
    }

    private finish(rewarded: boolean): void {
        if (!this.isOpen || this.finishing) return;
        this.finishing = true;
        const callback = this.closeCallback;
        this.closeCallback = null;
        this.simulated = false;
        this.buttons.clear();
        this.countdownLabel = null;
        if (this.root && this.root.isValid) this.root.destroy();
        this.root = null;
        this.panel = null;
        this.isOpen = false;
        if (callback) callback(rewarded);
    }
}
