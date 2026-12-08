# Rewarded Ads Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 为匹配开局、关卡内降落伞、最终结算和技能祭坛接入四个可跳过的激励广告奖励流程。

**Architecture:** `Main` 持有唯一广告服务，广告覆盖层打开时阻止输入并暂停当前屏幕。`RunState` 只保存跨关与跨局状态，关卡内状态由 `LevelState` 管理，祭坛补救由 `AltarScreen` 管理。没有广告 SDK 时使用明确标注的 3 秒本地模拟广告；宿主可通过 `window.__gdShowRewardedAd` 替换为真实激励视频。

**Tech Stack:** Cocos Creator 3.8.8、TypeScript、现有 `UiKit` / `Graphics` / `ButtonList`，不增加第三方依赖或测试文件。

## Global Constraints

- 所有广告均可跳过；跳过、失败和中途退出不发奖励且不阻断原流程。
- 广告弹窗和播放期间暂停匹配演出、关卡计时、AI、钩爪、地形与物品运动。
- 开局瞄准为新一局的 3 次实际出钩，不是每关 3 次。
- 降落伞每关 40% 概率、最多一个，任一瞄准增益剩余时不生成；精准出钩仅本关 3 次。
- 精准出钩只强制修正初始角度，后续地形、特殊道具和对抗规则不变。
- 黄金翻倍只复制下一局各关三类黄金的数量，不改价值、不改其他物品数量、不叠加。
- 结算已经展示广告后，下一局瞄准入口改为匹配页“开局增益”按钮，不自动弹窗。
- 祭坛补救只在玩家正常未获得技能时出现；广告成功后由玩家从 3 个候选技能中主动选择 1 个。
- 项目原无测试目录，不新增测试脚手架；使用内存场景、TypeScript 检查、Cocos 构建和真实浏览器验收。

---

### Task 1: 广告服务与全局暂停

**Files:**
- Create: `game/assets/scripts/ui/AdService.ts` and its `.meta`
- Modify: `game/assets/scripts/ui/Screens.ts`
- Modify: `game/assets/scripts/Main.ts`

**Interfaces:**
- Produces: `AdService.showOffer(options: AdOfferOptions): void`, `AdService.isOpen: boolean`, `AdService.update(dt): void`, `AdService.touchStart(x, y): boolean`
- `AdOfferOptions` contains `title`, `reward`, `detail`, `skipText`, `onClose(rewarded: boolean)`.
- Consumes: existing `Ctx`, `UiKit`, `ButtonList` and `Main` input routing.

- [ ] Add an overlay that explains the reward before viewing and has both `观看广告领取` and a skip button.
- [ ] On watch, call `window.__gdShowRewardedAd` when present; its signature is `(complete: (rewarded: boolean) => void) => void`.
- [ ] Without an adapter, show a clearly labelled 3-second simulated rewarded ad with a cancel-without-reward button.
- [ ] Route `Main.update`, touch and key input through `AdService` while open:

```ts
if (this.ads.isOpen) {
    this.ads.update(Math.min(dt, 1 / 30));
    return;
}
```

- [ ] Expose the service through `Ctx` as `ads: AdService` and through `window.__gd.ads` for acceptance checks.
- [ ] Run `node <cocos-typescript>/tsc -p tsconfig.check.json` and fix all new errors.

### Task 2: 开局瞄准、智能减弹与状态传递

**Files:**
- Modify: `game/assets/scripts/game/Models.ts`
- Modify: `game/assets/scripts/ui/MatchScreen.ts`
- Modify: `game/assets/scripts/game/LevelState.ts`
- Modify: `game/assets/scripts/ui/LevelScreen.ts`

**Interfaces:**
- Adds `RunState.adAimShotsLeft`, `adGoldNext`, `adGoldActive`, `adAimManualNext`.
- Adds `LevelState.firePlayer(target?: { x: number; y: number }): boolean`.
- `RunState.reset()` consumes `adGoldNext` into `adGoldActive`, preserves `adAimManualNext` for one match-page visit, and clears old aiming charges.

- [ ] Change difficulty selection to show the aiming offer only when `adAimManualNext` is false and no aiming reward is already active.
- [ ] When `adAimManualNext` is true, show `开局增益`; direct difficulty selection starts normally and consumes that one-shot manual-entry state.
- [ ] Reward success sets `adAimShotsLeft = 3`; skip/failure leaves it at zero and always continues normally.
- [ ] Decrement aiming exactly once after `Hook.fire` transitions the player hook to `extend`.
- [ ] Draw a dashed direction guide only while the player hook is swinging and aiming charges remain.
- [ ] Add a compact HUD status for aiming, precise shots and active gold doubling.

### Task 3: 降落伞与精准出钩

**Files:**
- Modify: `game/assets/scripts/game/LevelState.ts`
- Modify: `game/assets/scripts/ui/LevelScreen.ts`
- Modify: `game/assets/scripts/game/Hook.ts`
- Modify: `game/assets/scripts/game/Models.ts`

**Interfaces:**
- Adds `LevelState.preciseShotsLeft`, `hasAimAssist()`, `hitParachute(x, y)`, `claimParachute(rewarded: boolean)` and `updateParachute(dt)`.
- Extends `Hook.fire(w, theta, forceDirection = false)`; forced direction bypasses the normal swing-angle clamp only for precise shots.

- [ ] Pre-roll the 40% per-level chance and a random spawn time; postpone spawning while aiming or precise charges remain.
- [ ] Draw a parachute and gift node, move it downward slowly, and clear it permanently after click, skip or leaving the screen.
- [ ] Clicking the gift opens the ad before any normal fire handling; reward grants three precise shots and a visible confirmation.
- [ ] While precise charges remain, underground clicks pass the clicked world position to `firePlayer`; keyboard fire uses the current hook angle.
- [ ] Consume precise and aiming charges only after a real fire starts, never after overheat, mummy, stun or a non-swing state rejects it.
- [ ] Verify with an inline `HookLogic` scenario that a forced angle reaches `Hook.theta` unchanged and rejected fires do not consume charges.

### Task 4: 下一局黄金数量翻倍

**Files:**
- Modify: `game/assets/scripts/ui/LevelScreen.ts`
- Modify: `game/assets/scripts/game/LevelState.ts`
- Modify: `game/assets/scripts/game/Models.ts`

**Interfaces:**
- Consumes `RunState.adGoldNext`, `adGoldActive`, `adAimManualNext` and `AdService.showOffer`.

- [ ] On final `再来一局`, mark the next match page for manual aiming entry and show the gold offer before `goto('match')`.
- [ ] On reward set `adGoldNext = true`; on skip/failure set it false. `无尽继续` never opens this offer.
- [ ] In `genItems`, multiply only `goldS`, `goldM`, and `goldL` counts by two when `adGoldActive` is true:

```ts
for (const kind of ['goldS', 'goldM', 'goldL'] as ItemKind[]) {
    if (c[kind]) c[kind] = c[kind]! * 2;
}
```

- [ ] Verify one reset cycle activates doubling for every generated level and the following reset removes it; verify non-gold counts and item values stay unchanged.

### Task 5: 技能祭坛广告补救

**Files:**
- Modify: `game/assets/scripts/ui/AltarScreen.ts`

**Interfaces:**
- Adds one-shot `remedyOffered` / `remedyResolved` state and `showRemedyChoices()`.
- Consumes `Ctx.ads.showOffer` and the existing `SKILLS`, `RunState.playerSkills`, `grant` and `checkAllChosen` flow.

- [ ] Wait for already-fired player and AI hooks to finish before offering a remedy.
- [ ] Offer at most once per altar and only when the player has no skill after normal altar rules.
- [ ] Skip/failure resolves the remedy with no skill and enters the normal transition.
- [ ] Reward displays three unique eligible skills and an explicit give-up button; choosing one calls the existing grant path and still takes effect from the next level.
- [ ] Prevent the normal timeout transition from bypassing an unresolved ad or choice panel.

### Task 6: 文档同步与完整验收

**Files:**
- Modify: `黄金矿工游戏设计PRD.md` only to document the host adapter and local simulation fallback.
- Modify generated build output through the standard Cocos build; restore launcher scripts from `tools/` after build.

- [ ] Run the Cocos TypeScript checker and inline memory scenarios for all four rewards, skip paths and charge consumption.
- [ ] Build with `CocosCreator.exe --project <game> --build '{"platforms":["web-desktop"],"debug":true}'` and inspect the `build Task (web-desktop) Finished` record plus generated bundle timestamps.
- [ ] Restore `serve_game.py`, `启动游戏.bat`, and `停止游戏.bat` after Cocos clears the build directory.
- [ ] Use the real launcher and browser to verify reward/skip for matching, parachute, final restart and altar; confirm the game clock and AI stay frozen during ads.
- [ ] Remove new temporary logs produced by verification, retain the game server only when the user needs to play, and report any unverified platform-SDK behavior explicitly.
