/** mulberry32 带种子随机数，便于复现问题与自动化测试 */
export class Rng {
    private s: number;

    constructor(seed: number) {
        this.s = seed >>> 0;
    }

    next(): number {
        this.s = (this.s + 0x6D2B79F5) | 0;
        let t = this.s;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }

    range(a: number, b: number): number {
        return a + this.next() * (b - a);
    }

    /** 整数 [a, b] 闭区间 */
    int(a: number, b: number): number {
        return Math.floor(this.range(a, b + 0.999999));
    }

    pick<T>(arr: T[]): T {
        return arr[Math.floor(this.next() * arr.length) % arr.length];
    }

    chance(p: number): boolean {
        return this.next() < p;
    }

    /** 简易高斯感误差：两次均匀采样取均值再归一 */
    gauss(center: number, spread: number): number {
        return center + (this.next() + this.next() - 1) * spread;
    }
}
