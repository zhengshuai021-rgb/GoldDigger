type Handler = (data?: any) => void;

/** 极简事件总线：AI 读指令通过它订阅玩家出钩 */
export class EventBus {
    private map: Map<string, Handler[]> = new Map();

    on(ev: string, fn: Handler): void {
        let list = this.map.get(ev);
        if (!list) {
            list = [];
            this.map.set(ev, list);
        }
        if (list.indexOf(fn) < 0) list.push(fn);
    }

    off(ev: string, fn: Handler): void {
        const list = this.map.get(ev);
        if (!list) return;
        const i = list.indexOf(fn);
        if (i >= 0) list.splice(i, 1);
    }

    emit(ev: string, data?: any): void {
        const list = this.map.get(ev);
        if (!list) return;
        for (let i = 0; i < list.length; i++) {
            try {
                list[i](data);
            } catch (e) {
                console.error('[EventBus]', ev, e);
            }
        }
    }

    clear(): void {
        this.map.clear();
    }
}
