export namespace CfgItem {
    export interface IItem {
        [key: string]: IItemItem;
    }

    export interface IItemItem {
        readonly name: string;
        readonly r: number;
        readonly value: number;
        readonly weight: number;
        readonly desc: string;
    }
}
