export namespace CfgLevel {
    export interface ILevel {
        readonly level: ILevelItem[];
    }

    export interface ILevelItem {
        readonly id: number;
        readonly terrain: string;
        readonly goal: number;
        readonly duration: number;
        readonly goldS: number;
        readonly goldM: number;
        readonly goldL: number;
        readonly rockS: number;
        readonly rockL: number;
        readonly diamond: number;
        readonly bag: number;
        readonly mole: number;
        readonly tnt: number;
        readonly chest: number;
        readonly desc: string;
    }
}
