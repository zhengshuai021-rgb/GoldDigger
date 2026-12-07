export namespace CfgBagDrop {
    export interface IBagDrop {
        readonly bagDrop: IBagDropItem[];
    }

    export interface IBagDropItem {
        readonly id: string;
        readonly weight: number;
        readonly moneyMin: number;
        readonly moneyMax: number;
        readonly luckMin: number;
        readonly luckMax: number;
        readonly desc: string;
    }
}
