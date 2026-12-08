import { AI_NAMES, Difficulty, ItemKind } from '../data/Config';
import { Rng } from '../core/Rng';
import { EventBus } from '../core/Events';

/** 地下物品运行时实体 */
export interface ItemEntity {
    id: number;
    kind: ItemKind;
    x: number;
    y: number;
    r: number;
    value: number;
    weight: number;
    /** 冰封雪窟：被冰块包裹，第一钩破冰 */
    frozen: boolean;
    /** 水平速度（传送带 / 地鼠） */
    vx: number;
    /** 生成时归属矿位（均衡投放用） */
    home: number;
    /** 幽灵宝箱：隐身期间不可勾中 */
    visible: boolean;
    ghostT: number;
    /** 点石成金转换后的外观 */
    goldTint: boolean;
    /** 叼钻地鼠 */
    goldMole: boolean;
    /** 被打落过（拾荒者技能加成 / 外观标记） */
    dropped: boolean;
    /** 运矿入场保护：>0 时 AI 不选（传送带新矿留观赏/抢夺窗口） */
    spawnGuard?: number;
    /** 特殊关卡道具标识（勾中即触发，见 Config.SPECIAL_PROPS） */
    propId?: string;
    /** 深海：所属整包渔网及散开后的漂浮参数 */
    netBundleId?: number;
    floatAngle?: number;
    floatT?: number;
    /** 深海：该渔网包里藏着鱼叉枪（破网时弹出） */
    harpoonPack?: boolean;
    /** 太空关：陨石外观标记 */
    meteor?: boolean;
    /** 包裹外观：ice=冰纹 / net=渔网（frozen 时的视觉区分） */
    wrapKind?: 'ice' | 'net';
    /** 太空漂浮速度（被外壳碰撞后获得） */
    fvx?: number;
    fvy?: number;
    /** 深海鱼叉枪弹出后的落点 */
    restY?: number;
    dead: boolean;
    node: any;
    g: any;
    /** 绘制状态键，状态变化才重绘 */
    drawKey: string;
}

export type HookState = 'swing' | 'extend' | 'pull' | 'empty';
export type HookPathKind = 'scarab' | 'worm' | null;
export interface HookPathPoint { x: number; y: number }

export interface Miner {
    slot: number;
    isPlayer: boolean;
    name: string;
    color: string;
    pivotX: number;
    pivotY: number;
    score: number;
    /** 摆动累计相位时间（仅在 swing 状态推进） */
    swingT: number;
    swingOmega: number;
    stunT: number;
    protectT: number;
    /** 霸体护盾剩余免打落次数 */
    shieldFires: number;
    strengthT: number;
    /** 被电磁干扰 */
    jamT: number;
    /** 被打落后的复仇窗口剩余时间 */
    revengeT?: number;
    /** 太空正增益：火箭燃料（0~100），耗尽恢复普通速度 */
    rocketFuel?: number;
    /** 深海正增益：鱼叉剩余次数 */
    harpoonLeft?: number;
    /** 沙漠正增益：金甲虫剩余次数 */
    scarabLeft?: number;
    /** 岩浆正增益：钻石之手剩余次数 */
    transmuteLeft?: number;
    /** 岩浆负增益：设备过热剩余秒（不能出钩） */
    overheatT?: number;
    /** 沙漠负增益：被木乃伊绷带缠住剩余秒 */
    mummyT?: number;
    skills: string[];
    props: { dyn: number; strength: number; shield: number; jammer: number };
    hook: any;
    bubble: string;
    bubbleT: number;
}

export interface Hook {
    miner: Miner;
    state: HookState;
    theta: number;
    len: number;
    dirx: number;
    diry: number;
    grabbed: ItemEntity | null;
    /** 双叉分身钩副钩 */
    side: Hook | null;
    isSide: boolean;
    /** 穿石钻头：本次出钩剩余破岩数 */
    drillLeft: number;
    /** 弹簧护腕：本次收回加速 */
    wristFast: boolean;
    /** 本次出钩使用的特殊钩头（次数在出钩/成功抓取时消耗） */
    harpoonActive: boolean;
    scarabActive: boolean;
    /** 金甲虫当前寻的目标；pathPoints 为移动、碰撞和绘制共用的真实路径 */
    homingTarget: ItemEntity | null;
    pathPoints: HookPathPoint[];
    pathKind: HookPathKind;
    /** 传送带矿道日志用 */
    tag: string;
    fire(w: World, theta: number, forceDirection?: boolean): void;
    emptyRetract(): void;
}

/** 一局跨关卡的持久状态（纯闯关制：每关打满时长过关，7 关后按总分排行） */
export class RunState {
    difficulty: Difficulty = 'mid';
    levelIndex = 0;
    playerSlot = 1;
    aiNames: string[] = AI_NAMES.slice(0, 3);
    /** 3 个 AI 各自已获得的技能 */
    aiSkills: string[][] = [[], [], []];
    playerSkills: string[] = [];
    props = { dyn: 1, strength: 0, shield: 0, jammer: 0 };
    /** 4 个矿位跨关卡累计总分（含玩家），通关排行用 */
    totalScores: number[] = [0, 0, 0, 0];
    levelsCleared = 0;
    /** 每关结束时的 4 人分数快照（结算/通关回顾用） */
    levelHistory: number[][] = [];
    adAimShotsLeft = 0;
    adGoldNext = false;
    adGoldActive = false;
    adAimManualNext = false;

    reset(): void {
        const goldNext = this.adGoldNext;
        const manualAimNext = this.adAimManualNext;
        this.levelIndex = 0;
        this.aiNames = AI_NAMES.slice(0, 3);
        this.aiSkills = [[], [], []];
        this.playerSkills = [];
        this.props = { dyn: 1, strength: 0, shield: 0, jammer: 0 };
        this.totalScores = [0, 0, 0, 0];
        this.levelsCleared = 0;
        this.levelHistory = [];
        this.adAimShotsLeft = 0;
        this.adGoldNext = false;
        this.adGoldActive = goldNext;
        this.adAimManualNext = manualAimNext;
    }
}

/** 世界接口：解耦 Hook / AI / Terrain 与关卡总控 */
export interface World {
    items: ItemEntity[];
    hooks: Hook[];
    playerHook: Hook;
    vw: number;
    vh: number;
    left: number;
    right: number;
    top: number;
    bottom: number;
    /** 出钩伸出速度（含技能加成） */
    extSpeedOf(m: Miner): number;
    /** 拉回速度（重量 + 技能 + 大力 + 追赶加成） */
    pullSpeedOf(m: Miner, it: ItemEntity | null, h: Hook): number;
    clawRadiusOf(m: Miner): number;
    addScore(m: Miner, v: number, x: number, y: number, silent?: boolean): void;
    removeItem(it: ItemEntity): void;
    explode(x: number, y: number, srcMiner: Miner): void;
    lavaHit(x: number, y: number): boolean;
    beltAt(y: number): { vx: number } | null;
    magnetAt(x: number, y: number): { x: number, y: number, r: number } | null;
    schedule(delay: number, fn: () => void): void;
    /** 幸运袋结算 */
    grantBag(m: Miner, x: number, y: number): void;
    /** 打落结算（含霸体/护盾/保护/顺手牵羊/偷钱） */
    onKnockAttempt(attacker: Hook, victim: Hook): boolean;
    skillCount(m: Miner, id: string): number;
    bubble(m: Miner, text: string, dur?: number): void;
    timeLeft: number;
    paused: boolean;
    fx: any;
    sfx: any;
    rng: Rng;
    events: EventBus;
    /** 深海负增益：章鱼墨汁剩余秒（>0 时屏幕中央遮挡） */
    inkT: number;
    /** 岩浆负增益：岩浆虫全场蜿蜒剩余秒（>0 时新出钩沿固定规则波浪路径前进） */
    magmaWormT: number;
    /** 沙漠：当前沙面 y（物品 y > 沙面则被遮蔽不可勾） */
    sandLineY: number;
    /** 幽灵宝库关：宝箱现身期交付价值翻倍 */
    ghostBonus: boolean;
    /** 特殊关卡道具触发入口（勾中即触发，按 propId 分发） */
    onSpecialPropTriggered(m: Miner, propId: string, x: number, y: number): void;
    /** 深海：渔网包被扯开，若藏有鱼叉枪则在包位置生成可勾道具 */
    onHarpoonPackOpened(it: ItemEntity): void;
    /** 深海：整包拆开并释放其中物品 */
    openDeepseaNet(bundleId: number): void;
    /** 岩浆：钩头撞碎熔岩柱（内部钻石掉出） */
    smashLavaPillar(pillar: ItemEntity): void;
}
