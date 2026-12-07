export namespace CfgTerrain {
    export interface ITerrain {
        [key: string]: ITerrainItem;
    }

    export interface ITerrainItem {
        readonly name: string;
        readonly beltVx: number;
        readonly beltY1: number;
        readonly beltY2: number;
        readonly magnetR: number;
        readonly lavaMaxH: number;
        readonly lavaW: number;
        readonly ghostCycle: number;
        readonly ghostVisible: number;
    }
}
