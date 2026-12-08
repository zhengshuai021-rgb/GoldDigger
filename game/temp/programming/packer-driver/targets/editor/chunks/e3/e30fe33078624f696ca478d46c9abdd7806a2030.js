System.register(["__unresolved_0", "cc", "__unresolved_1"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, AI_NAMES, RunState, _crd;

  function _reportPossibleCrUseOfAI_NAMES(extras) {
    _reporterNs.report("AI_NAMES", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfDifficulty(extras) {
    _reporterNs.report("Difficulty", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfItemKind(extras) {
    _reporterNs.report("ItemKind", "../data/Config", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRng(extras) {
    _reporterNs.report("Rng", "../core/Rng", _context.meta, extras);
  }

  function _reportPossibleCrUseOfEventBus(extras) {
    _reporterNs.report("EventBus", "../core/Events", _context.meta, extras);
  }

  _export("RunState", void 0);

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
    }, function (_unresolved_2) {
      AI_NAMES = _unresolved_2.AI_NAMES;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "6762c26v7lGVYA4hJyJ5mJ7", "Models", undefined);

      /** 地下物品运行时实体 */

      /** 一局跨关卡的持久状态（纯闯关制：每关打满时长过关，7 关后按总分排行） */
      _export("RunState", RunState = class RunState {
        constructor() {
          this.difficulty = 'mid';
          this.levelIndex = 0;
          this.playerSlot = 1;
          this.aiNames = (_crd && AI_NAMES === void 0 ? (_reportPossibleCrUseOfAI_NAMES({
            error: Error()
          }), AI_NAMES) : AI_NAMES).slice(0, 3);

          /** 3 个 AI 各自已获得的技能 */
          this.aiSkills = [[], [], []];
          this.playerSkills = [];
          this.props = {
            dyn: 1,
            strength: 0,
            shield: 0,
            jammer: 0
          };

          /** 4 个矿位跨关卡累计总分（含玩家），通关排行用 */
          this.totalScores = [0, 0, 0, 0];
          this.levelsCleared = 0;

          /** 每关结束时的 4 人分数快照（结算/通关回顾用） */
          this.levelHistory = [];
          this.adAimShotsLeft = 0;
          this.adGoldNext = false;
          this.adGoldActive = false;
          this.adAimManualNext = false;
        }

        reset() {
          const goldNext = this.adGoldNext;
          const manualAimNext = this.adAimManualNext;
          this.levelIndex = 0;
          this.aiNames = (_crd && AI_NAMES === void 0 ? (_reportPossibleCrUseOfAI_NAMES({
            error: Error()
          }), AI_NAMES) : AI_NAMES).slice(0, 3);
          this.aiSkills = [[], [], []];
          this.playerSkills = [];
          this.props = {
            dyn: 1,
            strength: 0,
            shield: 0,
            jammer: 0
          };
          this.totalScores = [0, 0, 0, 0];
          this.levelsCleared = 0;
          this.levelHistory = [];
          this.adAimShotsLeft = 0;
          this.adGoldNext = false;
          this.adGoldActive = goldNext;
          this.adAimManualNext = manualAimNext;
        }

      });
      /** 世界接口：解耦 Hook / AI / Terrain 与关卡总控 */


      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=e30fe33078624f696ca478d46c9abdd7806a2030.js.map