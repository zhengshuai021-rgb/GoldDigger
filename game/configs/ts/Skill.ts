export namespace CfgSkill {
    export interface ISkill {
        [key: string]: ISkillItem;
    }

    export interface ISkillItem {
        readonly name: string;
        readonly emoji: string;
        readonly tier: string;
        readonly desc: string;
        readonly stackable: boolean;
        readonly owner: string;
        readonly param1: number;
        readonly param2: number;
        readonly p1note?: string;
        readonly p2note?: string;
    }
}
