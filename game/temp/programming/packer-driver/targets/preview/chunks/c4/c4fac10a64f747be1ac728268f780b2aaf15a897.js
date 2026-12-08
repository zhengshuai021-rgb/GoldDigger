System.register(["__unresolved_0", "cc", "__unresolved_1", "__unresolved_2", "__unresolved_3", "__unresolved_4", "__unresolved_5", "__unresolved_6", "__unresolved_7"], function (_export, _context) {
  "use strict";

  var _reporterNs, _cclegacy, __checkObsolete__, __checkObsoleteInNamespace__, _decorator, Component, input, Input, ResolutionPolicy, view, Sfx, RunState, MatchScreen, LevelScreen, AltarScreen, UiKit, AdService, _dec, _class, _crd, ccclass, Main;

  function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }

  function _reportPossibleCrUseOfSfx(extras) {
    _reporterNs.report("Sfx", "./core/Sfx", _context.meta, extras);
  }

  function _reportPossibleCrUseOfRunState(extras) {
    _reporterNs.report("RunState", "./game/Models", _context.meta, extras);
  }

  function _reportPossibleCrUseOfCtx(extras) {
    _reporterNs.report("Ctx", "./ui/Screens", _context.meta, extras);
  }

  function _reportPossibleCrUseOfScreen(extras) {
    _reporterNs.report("Screen", "./ui/Screens", _context.meta, extras);
  }

  function _reportPossibleCrUseOfScreenName(extras) {
    _reporterNs.report("ScreenName", "./ui/Screens", _context.meta, extras);
  }

  function _reportPossibleCrUseOfMatchScreen(extras) {
    _reporterNs.report("MatchScreen", "./ui/MatchScreen", _context.meta, extras);
  }

  function _reportPossibleCrUseOfLevelScreen(extras) {
    _reporterNs.report("LevelScreen", "./ui/LevelScreen", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAltarScreen(extras) {
    _reporterNs.report("AltarScreen", "./ui/AltarScreen", _context.meta, extras);
  }

  function _reportPossibleCrUseOfUiKit(extras) {
    _reporterNs.report("UiKit", "./ui/UiKit", _context.meta, extras);
  }

  function _reportPossibleCrUseOfAdService(extras) {
    _reporterNs.report("AdService", "./ui/AdService", _context.meta, extras);
  }

  return {
    setters: [function (_unresolved_) {
      _reporterNs = _unresolved_;
    }, function (_cc) {
      _cclegacy = _cc.cclegacy;
      __checkObsolete__ = _cc.__checkObsolete__;
      __checkObsoleteInNamespace__ = _cc.__checkObsoleteInNamespace__;
      _decorator = _cc._decorator;
      Component = _cc.Component;
      input = _cc.input;
      Input = _cc.Input;
      ResolutionPolicy = _cc.ResolutionPolicy;
      view = _cc.view;
    }, function (_unresolved_2) {
      Sfx = _unresolved_2.Sfx;
    }, function (_unresolved_3) {
      RunState = _unresolved_3.RunState;
    }, function (_unresolved_4) {
      MatchScreen = _unresolved_4.MatchScreen;
    }, function (_unresolved_5) {
      LevelScreen = _unresolved_5.LevelScreen;
    }, function (_unresolved_6) {
      AltarScreen = _unresolved_6.AltarScreen;
    }, function (_unresolved_7) {
      UiKit = _unresolved_7.UiKit;
    }, function (_unresolved_8) {
      AdService = _unresolved_8.AdService;
    }],
    execute: function () {
      _crd = true;

      _cclegacy._RF.push({}, "9e343HMVCRNf7o/cWiy8E2l", "Main", undefined);

      __checkObsolete__(['_decorator', 'Component', 'EventKeyboard', 'EventTouch', 'input', 'Input', 'ResolutionPolicy', 'view']);

      ({
        ccclass
      } = _decorator);
      /**
       * 游戏入口：单场景 + 屏幕切换（伪匹配 / 对局 / 技能祭坛）
       * 纯本地运行，无任何服务端依赖。
       */

      _export("Main", Main = (_dec = ccclass('Main'), _dec(_class = class Main extends Component {
        constructor() {
          super(...arguments);
          this.run = new (_crd && RunState === void 0 ? (_reportPossibleCrUseOfRunState({
            error: Error()
          }), RunState) : RunState)();
          this.sfx = new (_crd && Sfx === void 0 ? (_reportPossibleCrUseOfSfx({
            error: Error()
          }), Sfx) : Sfx)();
          this.screen = null;
          this.screenName = null;
          this.activeLevel = null;
          this.ads = void 0;
        }

        start() {
          view.setDesignResolutionSize(1280, 720, ResolutionPolicy.FIXED_HEIGHT);
          this.ads = new (_crd && AdService === void 0 ? (_reportPossibleCrUseOfAdService({
            error: Error()
          }), AdService) : AdService)(this.node);
          input.on(Input.EventType.TOUCH_START, this.onTouchStart, this);
          input.on(Input.EventType.TOUCH_END, this.onTouchEnd, this);
          input.on(Input.EventType.KEY_DOWN, this.onKey, this);
          var debugParams = new URLSearchParams(window.location.search);
          var debugLevel = Number(debugParams.get('level'));

          if (debugParams.get('screen') === 'altar') {
            this.goto('altar');
          } else if (Number.isInteger(debugLevel) && debugLevel > 0) {
            this.run.levelIndex = debugLevel - 1;
            this.goto('level');
          } else {
            this.goto('match');
          } // 调试/自动化测试接口


          window.__gd = {
            main: this,
            run: this.run,
            ads: this.ads,
            goto: n => this.goto(n),
            fire: () => this.activeLevel && !this.activeLevel.lv.over ? this.activeLevel.lv.firePlayer() : false,
            info: () => ({
              screen: this.screenName,
              levelIndex: this.run.levelIndex,
              difficulty: this.run.difficulty,
              playerSlot: this.run.playerSlot,
              skills: this.run.playerSkills.slice(),
              props: _extends({}, this.run.props),
              totalScores: this.run.totalScores.slice(),
              timeLeft: this.activeLevel ? this.activeLevel.lv.timeLeft : 0,
              endReason: this.activeLevel ? this.activeLevel.lv.endReason : null,
              scores: this.activeLevel ? this.activeLevel.lv.miners.map(m => m.score) : []
            })
          };
          var debugProp = debugParams.get('prop');

          if (debugProp && this.activeLevel) {
            var lv = this.activeLevel.lv;
            setTimeout(() => {
              if (!lv.over) lv.onSpecialPropTriggered(lv.playerMiner, debugProp, 0, 0);
            }, 5000);
          }
        }

        get ctx() {
          return {
            sceneRoot: this.node,
            run: this.run,
            sfx: this.sfx,
            ads: this.ads,
            goto: n => this.goto(n)
          };
        }

        goto(name) {
          if (this.screen) {
            this.screen.exit();
            this.screen = null;
          }

          this.activeLevel = null;
          this.screenName = name;
          if (name === 'match') this.screen = new (_crd && MatchScreen === void 0 ? (_reportPossibleCrUseOfMatchScreen({
            error: Error()
          }), MatchScreen) : MatchScreen)(this.ctx);else if (name === 'level') {
            var ls = new (_crd && LevelScreen === void 0 ? (_reportPossibleCrUseOfLevelScreen({
              error: Error()
            }), LevelScreen) : LevelScreen)(this.ctx);
            this.screen = ls;
            this.activeLevel = ls;
          } else if (name === 'altar') this.screen = new (_crd && AltarScreen === void 0 ? (_reportPossibleCrUseOfAltarScreen({
            error: Error()
          }), AltarScreen) : AltarScreen)(this.ctx);
          if (this.screen) this.screen.enter();
        }

        update(dt) {
          var step = Math.min(dt, 1 / 30);

          if (this.ads.isOpen) {
            this.ads.update(step);
            return;
          }

          if (this.screen) this.screen.update(step);
        }

        toWorld(e) {
          var ui = e.getUILocation();
          return {
            x: ui.x - (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).vw() / 2,
            y: ui.y - (_crd && UiKit === void 0 ? (_reportPossibleCrUseOfUiKit({
              error: Error()
            }), UiKit) : UiKit).vh() / 2
          };
        }

        onTouchStart(e) {
          var p = this.toWorld(e);

          if (this.ads.isOpen) {
            this.ads.touchStart(p.x, p.y);
            return;
          }

          if (this.screen) this.screen.touchStart(p.x, p.y);
        }

        onTouchEnd(e) {
          if (this.ads.isOpen) return;
          var p = this.toWorld(e);
          if (this.screen) this.screen.touchEnd(p.x, p.y);
        }

        onKey(e) {
          if (this.ads.isOpen) return;
          if (this.screen) this.screen.key(e.keyCode);
        }

      }) || _class));

      _cclegacy._RF.pop();

      _crd = false;
    }
  };
});
//# sourceMappingURL=c4fac10a64f747be1ac728268f780b2aaf15a897.js.map