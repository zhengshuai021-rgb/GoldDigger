export namespace CfgAiDifficulty {
    export interface IAiDifficulty {
        [key: string]: IAiDifficultyItem;
    }

    export interface IAiDifficultyItem {
        readonly name: string;
        readonly readProb: number;
        readonly reactMin: number;
        readonly reactMax: number;
        readonly knockValue: number;
        readonly interceptErrDeg: number;
        readonly aimErrDeg: number;
        readonly greedy: number;
        readonly idleMin: number;
        readonly idleMax: number;
        readonly mistakeRate: number;
        readonly altarStealProb: number;
        readonly desc: string;
    }
}
