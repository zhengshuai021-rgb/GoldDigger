import { _decorator, Component, EventKeyboard, EventTouch, input, Input, ResolutionPolicy, view } from 'cc';
import { Sfx } from './core/Sfx';
import { RunState } from './game/Models';
import { Ctx, Screen, ScreenName } from './ui/Screens';
import { MatchScreen } from './ui/MatchScreen';
import { LevelScreen } from './ui/LevelScreen';
import { AltarScreen } from './ui/AltarScreen';
import { UiKit } from './ui/UiKit';
import { AdService } from './ui/AdService';

const { ccclass } = _decorator;

/**
 * 游戏入口：单场景 + 屏幕切换（伪匹配 / 对局 / 技能祭坛）
 * 纯本地运行，无任何服务端依赖。
 */
@ccclass('Main')
export class Main extends Component {
    private run = new RunState();
    private sfx = new Sfx();
    private screen: Screen | null = null;
    private screenName: ScreenName | null = null;
    private activeLevel: LevelScreen | null = null;
    private ads: AdService;

    start(): void {
        view.setDesignResolutionSize(1280, 720, ResolutionPolicy.FIXED_HEIGHT);
        this.ads = new AdService(this.node);
        input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
        input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
        input.on(Input.EventType.KEY_DOWN, this.onKey, this);
        const debugParams = new URLSearchParams(window.location.search);
        const debugLevel = Number(debugParams.get('level'));
        if (debugParams.get('screen') === 'altar') {
            this.goto('altar');
        } else if (Number.isInteger(debugLevel) && debugLevel > 0) {
            this.run.levelIndex = debugLevel - 1;
            this.goto('level');
        } else {
            this.goto('match');
        }
        // 调试/自动化测试接口
        (window as any).__gd = {
            main: this,
            run: this.run,
            ads: this.ads,
            goto: (n: ScreenName) => this.goto(n),
            fire: () => (this.activeLevel && !this.activeLevel.lv.over ? this.activeLevel.lv.firePlayer() : false),
            info: () => ({
                screen: this.screenName,
                levelIndex: this.run.levelIndex,
                difficulty: this.run.difficulty,
                playerSlot: this.run.playerSlot,
                skills: this.run.playerSkills.slice(),
                props: { ...this.run.props },
                totalScores: this.run.totalScores.slice(),
                timeLeft: this.activeLevel ? this.activeLevel.lv.timeLeft : 0,
                endReason: this.activeLevel ? this.activeLevel.lv.endReason : null,
                scores: this.activeLevel ? this.activeLevel.lv.miners.map(m => m.score) : [],
            }),
        };
        const debugProp = debugParams.get('prop');
        if (debugProp && this.activeLevel) {
            const lv = this.activeLevel.lv;
            setTimeout(() => {
                if (!lv.over) lv.onSpecialPropTriggered(lv.playerMiner, debugProp, 0, 0);
            }, 5000);
        }
    }

    private get ctx(): Ctx {
        return {
            sceneRoot: this.node,
            run: this.run,
            sfx: this.sfx,
            ads: this.ads,
            goto: (n: ScreenName) => this.goto(n),
        };
    }

    goto(name: ScreenName): void {
        if (this.screen) {
            this.screen.exit();
            this.screen = null;
        }
        this.activeLevel = null;
        this.screenName = name;
        if (name === 'match') this.screen = new MatchScreen(this.ctx);
        else if (name === 'level') {
            const ls = new LevelScreen(this.ctx);
            this.screen = ls;
            this.activeLevel = ls;
        } else if (name === 'altar') this.screen = new AltarScreen(this.ctx);
        if (this.screen) this.screen.enter();
    }

    update(dt: number): void {
        const step = Math.min(dt, 1 / 30);
        if (this.ads.isOpen) {
            this.ads.update(step);
            return;
        }
        if (this.screen) this.screen.update(step);
    }

    private toWorld(e: EventTouch): { x: number, y: number } {
        const ui = e.getUILocation();
        return { x: ui.x - UiKit.vw() / 2, y: ui.y - UiKit.vh() / 2 };
    }

    private onTouchStart(e: EventTouch): void {
        const p = this.toWorld(e);
        if (this.ads.isOpen) {
            this.ads.touchStart(p.x, p.y);
            return;
        }
        if (this.screen) this.screen.touchStart(p.x, p.y);
    }

    private onTouchEnd(e: EventTouch): void {
        if (this.ads.isOpen) return;
        const p = this.toWorld(e);
        if (this.screen) this.screen.touchEnd(p.x, p.y);
    }

    private onKey(e: EventKeyboard): void {
        if (this.ads.isOpen) return;
        if (this.screen) this.screen.key(e.keyCode);
    }
}
