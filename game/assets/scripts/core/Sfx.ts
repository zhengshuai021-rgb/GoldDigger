/** WebAudio 轻量合成音效：无需任何音频素材 */
export class Sfx {
    muted = false;
    private ctx: any = null;

    private ensure(): any {
        if (this.muted) return null;
        if (!this.ctx) {
            const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
            if (!AC) return null;
            try {
                this.ctx = new AC();
            } catch (e) {
                return null;
            }
        }
        if (this.ctx.state === 'suspended') {
            try { this.ctx.resume(); } catch (e) { /* 忽略 */ }
        }
        return this.ctx;
    }

    private tone(freq: number, dur: number, type: string, vol: number, delay: number, freqEnd?: number): void {
        const ctx = this.ensure();
        if (!ctx) return;
        try {
            const t0 = ctx.currentTime + delay;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, t0);
            if (freqEnd !== undefined) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
            gain.gain.setValueAtTime(0.0001, t0);
            gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.008);
            gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(t0);
            osc.stop(t0 + dur + 0.05);
        } catch (e) { /* 忽略音频异常 */ }
    }

    private noise(dur: number, vol: number, delay: number): void {
        const ctx = this.ensure();
        if (!ctx) return;
        try {
            const t0 = ctx.currentTime + delay;
            const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
            const buf = ctx.createBuffer(1, len, ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) {
                data[i] = (Math.random() * 2 - 1) * (1 - i / len);
            }
            const src = ctx.createBufferSource();
            src.buffer = buf;
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(vol, t0);
            gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
            src.connect(gain);
            gain.connect(ctx.destination);
            src.start(t0);
        } catch (e) { /* 忽略 */ }
    }

    /** 出钩：短促铁链声 */
    fire(): void {
        this.tone(700, 0.08, 'square', 0.06, 0, 300);
        this.noise(0.06, 0.04, 0);
    }

    /** 勾中物品 */
    grab(): void {
        this.tone(500, 0.1, 'triangle', 0.09, 0, 700);
    }

    /** 金币入账 */
    coin(): void {
        this.tone(880, 0.09, 'square', 0.07, 0);
        this.tone(1320, 0.12, 'square', 0.07, 0.07);
    }

    /** 双钩对撞金属声 */
    clank(): void {
        this.tone(1800, 0.05, 'square', 0.08, 0, 1200);
        this.tone(2400, 0.07, 'triangle', 0.06, 0.01, 900);
        this.noise(0.05, 0.05, 0);
    }

    /** 打落 */
    knock(): void {
        this.tone(220, 0.16, 'sawtooth', 0.1, 0, 90);
        this.noise(0.1, 0.06, 0.02);
    }

    /** 爆炸 */
    boom(): void {
        this.noise(0.5, 0.18, 0);
        this.tone(90, 0.4, 'sine', 0.16, 0, 40);
    }

    /** 破冰 */
    iceBreak(): void {
        this.tone(1500, 0.06, 'triangle', 0.07, 0, 2500);
        this.noise(0.08, 0.05, 0.01);
    }

    /** UI 点击 */
    click(): void {
        this.tone(600, 0.05, 'square', 0.05, 0, 800);
    }

    /** 烧断 */
    burn(): void {
        this.noise(0.2, 0.08, 0);
        this.tone(300, 0.2, 'sawtooth', 0.06, 0, 80);
    }

    /** 过关 */
    win(): void {
        const seq = [523, 659, 784, 1046];
        for (let i = 0; i < seq.length; i++) this.tone(seq[i], 0.16, 'square', 0.08, i * 0.12);
    }

    /** 失败 */
    lose(): void {
        const seq = [400, 330, 260, 180];
        for (let i = 0; i < seq.length; i++) this.tone(seq[i], 0.22, 'sawtooth', 0.08, i * 0.16);
    }

    /** 获得技能 */
    skill(): void {
        this.tone(660, 0.1, 'triangle', 0.08, 0, 990);
        this.tone(990, 0.14, 'triangle', 0.08, 0.1, 1320);
    }

    toggleMute(): boolean {
        this.muted = !this.muted;
        return this.muted;
    }
}
