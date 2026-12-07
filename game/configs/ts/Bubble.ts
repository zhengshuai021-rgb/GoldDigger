export namespace CfgBubble {
    export interface IBubble {
        readonly bubble: IBubbleItem[];
    }

    export interface IBubbleItem {
        readonly id: string;
        readonly scene: string;
        readonly text: string;
        readonly weight: number;
    }
}
