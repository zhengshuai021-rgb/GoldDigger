export namespace CfgSpecialProp {
    export interface ISpecialProp {
        readonly specialProp: ISpecialPropItem[];
    }

    export interface ISpecialPropItem {
        readonly id: string;
        readonly terrain: string;
        readonly positive: boolean;
        readonly name: string;
        readonly emoji: string;
        readonly r: number;
        readonly weight: number;
        readonly aiValue: number;
        readonly desc: string;
    }
}
