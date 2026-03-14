import { NANJING_DIALOGS } from './dialogs/nanjing';

let instance;

// 游戏状态枚举
export const GameState = {
  START: 'start',           // 开始界面
  GUIDE: 'guide',           // 引导页面
  MISSION_SELECT: 'mission_select', // 任务选择
  DIALOG: 'dialog',         // 对话进行中
  CHOICE: 'choice',         // 选项选择中
  IF_LINE: 'if_line',       // IF线对话中
  ENDING: 'ending'          // 结局
};

// 战役数据
export const MISSIONS = [
  {
    id: 'nanjing',
    name: '南京保卫战',
    character: '唐将军',
    realName: '唐生智',
    description: '1937 年，南京危急，你作为守军指挥官，面临生死抉择...',
    bgImage: 'images/bg_nanjing.jpg',  // 预留接口
    bgm: 'audio/Dark Winter Music - Novera (诺维拉).mp3'  // 循环播放：黑暗冬季音乐 - 诺维拉
  },
  {
    id: 'hundred',
    name: '百团大战',
    character: '彭将军',
    realName: '彭德怀',
    description: '1940年，华北敌后，一场破袭战即将打响...',
    bgImage: 'images/bg_hundred.jpg',
    bgm: 'audio/bgm_hundred.mp3'
  },
  {
    id: 'songhu',
    name: '淞沪会战',
    character: '张将军',
    realName: '张治中',
    description: '1937年，上海滩头，血肉磨坊中的坚守...',
    bgImage: 'images/bg_songhu.jpg',
    bgm: 'audio/bgm_songhu.mp3'
  },
  {
    id: 'liaoshen',
    name: '辽沈战役',
    character: '001',
    realName: '林彪',
    description: '1948年，东北战场，战略决战的第一枪...',
    bgImage: 'images/bg_liaoshen.jpg',
    bgm: 'audio/bgm_liaoshen.mp3'
  }
];

/**
 * 全局状态管理器
 * 负责管理游戏的状态、战役进度和对话数据
 */
export default class DataBus {
  // 游戏状态
  gameState = GameState.START;
  
  // 当前选中的战役
  currentMission = null;
  
  // 当前对话索引
  currentDialogIndex = 0;
  
  // 当前战役的对话数据
  dialogData = [];
  
  // ===== 分支选项系统 =====
  // 当前选项数据
  currentChoices = null;
  
  // IF线对话数据
  ifLineData = [];
  
  // IF线对话索引
  ifLineIndex = 0;
  
  // 记住要返回的对话索引
  returnDialogIndex = 0;
  
  // ===== 引导页面系统 =====
  // 当前引导页面索引
  guidePageIndex = 0;
  
  // 引导页面总数
  guidePageCount = 2;

  constructor() {
    if (instance) return instance;
    instance = this;
  }

  /**
   * 重置游戏状态
   */
  reset() {
    this.gameState = GameState.START;
    this.currentMission = null;
    this.currentDialogIndex = 0;
    this.dialogData = [];
    // 重置分支选项系统
    this.currentChoices = null;
    this.ifLineData = [];
    this.ifLineIndex = 0;
    this.returnDialogIndex = 0;
    // 重置引导页面索引
    this.guidePageIndex = 0;
  }

  /**
   * 设置游戏状态
   * @param {string} state - 游戏状态
   */
  setGameState(state) {
    this.gameState = state;
  }

  /**
   * 选择战役
   * @param {Object} mission - 战役数据
   */
  selectMission(mission) {
    this.currentMission = mission;
    this.currentDialogIndex = 0;
    // 生成该战役的对话数据（示例数据）
    this.generateDialogData(mission);
  }

  /**
   * 生成对话数据
   * @param {Object} mission - 战役数据
   */
  generateDialogData(mission) {
    // 根据不同战役加载不同的对话数据
    switch (mission.id) {
      case 'nanjing':
        this.dialogData = NANJING_DIALOGS;
        break;
      case 'hundred':
        // 百团大战 - 待完善
        this.dialogData = [
          {
            speaker: '系统',
            text: `欢迎来到${mission.name}，你将扮演${mission.character}（${mission.realName}）。`,
            bgImage: mission.bgImage,
            characterImage: null
          },
          {
            speaker: mission.character,
            text: '百团大战即将打响，我们要给鬼子一个狠狠的教训！',
            bgImage: mission.bgImage,
            characterImage: 'images/hundred/char_peng.png'
          },
          {
            speaker: '旁白',
            text: '（百团大战剧本待完善...）',
            bgImage: mission.bgImage,
            characterImage: null
          }
        ];
        break;
      case 'songhu':
        // 淞沪会战 - 待完善
        this.dialogData = [
          {
            speaker: '系统',
            text: `欢迎来到${mission.name}，你将扮演${mission.character}（${mission.realName}）。`,
            bgImage: mission.bgImage,
            characterImage: null
          },
          {
            speaker: mission.character,
            text: '上海是我们必须守住的地方，哪怕流尽最后一滴血！',
            bgImage: mission.bgImage,
            characterImage: 'images/songhu/char_zhang.png'
          },
          {
            speaker: '旁白',
            text: '（淞沪会战剧本待完善...）',
            bgImage: mission.bgImage,
            characterImage: null
          }
        ];
        break;
      case 'liaoshen':
        // 辽沈战役 - 待完善
        this.dialogData = [
          {
            speaker: '系统',
            text: `欢迎来到${mission.name}，你将扮演${mission.character}（${mission.realName}）。`,
            bgImage: mission.bgImage,
            characterImage: null
          },
          {
            speaker: mission.character,
            text: '东北战场，我们要打一场漂亮的胜仗！',
            bgImage: mission.bgImage,
            characterImage: 'images/liaoshen/char_001.png'
          },
          {
            speaker: '旁白',
            text: '（辽沈战役剧本待完善...）',
            bgImage: mission.bgImage,
            characterImage: null
          }
        ];
        break;
      default:
        this.dialogData = [
          {
            speaker: '系统',
            text: `欢迎来到${mission.name}。`,
            bgImage: mission.bgImage,
            characterImage: null
          }
        ];
    }
  }

  /**
   * 获取当前对话
   * @returns {Object|null}
   */
  getCurrentDialog() {
    // 如果在IF线中，返回IF线对话
    if (this.gameState === GameState.IF_LINE && this.ifLineData.length > 0) {
      if (this.ifLineIndex < this.ifLineData.length) {
        return this.ifLineData[this.ifLineIndex];
      }
      return null;
    }
    
    // 返回主线对话
    if (this.currentDialogIndex < this.dialogData.length) {
      return this.dialogData[this.currentDialogIndex];
    }
    return null;
  }

  /**
   * 下一条对话
   * @returns {boolean} 是否还有下一条
   */
  nextDialog() {
    // 如果在IF线中
    if (this.gameState === GameState.IF_LINE) {
      this.ifLineIndex++;
      if (this.ifLineIndex >= this.ifLineData.length) {
        // IF线结束，返回选项界面
        this.exitIfLine();
        return true;
      }
      return true;
    }
    
    // 主线对话
    this.currentDialogIndex++;
    
    // 检查当前对话是否有选项
    const dialog = this.getCurrentDialog();
    if (dialog && dialog.choices && dialog.choices.length > 0) {
      // 进入选项状态
      this.currentChoices = dialog.choices;
      this.returnDialogIndex = this.currentDialogIndex;
      this.setGameState(GameState.CHOICE);
      return true;
    }
    
    return this.currentDialogIndex < this.dialogData.length;
  }

  /**
   * 检查当前对话是否有选项
   * @returns {boolean}
   */
  hasChoices() {
    const dialog = this.getCurrentDialog();
    return dialog && dialog.choices && dialog.choices.length > 0;
  }

  /**
   * 获取当前选项
   * @returns {Array|null}
   */
  getChoices() {
    return this.currentChoices;
  }

  /**
   * 选择选项
   * @param {number} choiceIndex - 选项索引
   * @returns {boolean} 是否选择成功
   */
  selectChoice(choiceIndex) {
    if (!this.currentChoices || choiceIndex >= this.currentChoices.length) {
      return false;
    }
    
    const choice = this.currentChoices[choiceIndex];
    
    if (choice.isHistorical) {
      // 选择了历史正确选项，继续主线
      this.currentChoices = null;
      this.setGameState(GameState.DIALOG);
      return true;
    } else {
      // 选择了非历史选项，进入IF线
      if (choice.ifResponse && choice.ifResponse.length > 0) {
        this.ifLineData = choice.ifResponse;
        this.ifLineIndex = 0;
        this.setGameState(GameState.IF_LINE);
        return true;
      }
      // 没有IF线对话，直接返回选项
      return false;
    }
  }

  /**
   * 退出IF线，返回选项界面
   */
  exitIfLine() {
    this.ifLineData = [];
    this.ifLineIndex = 0;
    // 返回到选项对话
    this.currentDialogIndex = this.returnDialogIndex;
    // 重新获取选项
    const dialog = this.getCurrentDialog();
    if (dialog && dialog.choices) {
      this.currentChoices = dialog.choices;
    }
    this.setGameState(GameState.CHOICE);
  }

  /**
   * 获取游戏状态
   * @returns {string}
   */
  getGameState() {
    return this.gameState;
  }

  /**
   * 获取当前引导页面索引
   * @returns {number}
   */
  getGuidePageIndex() {
    return this.guidePageIndex;
  }

  /**
   * 下一个引导页面
   * @returns {boolean} 是否还有下一页
   */
  nextGuidePage() {
    this.guidePageIndex++;
    if (this.guidePageIndex >= this.guidePageCount) {
      // 引导结束，进入任务选择
      this.setGameState(GameState.MISSION_SELECT);
      return false;
    }
    return true;
  }
}
