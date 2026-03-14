import './render'; // 初始化Canvas
import Music from './runtime/music'; // 导入音乐管理器
import DataBus, { GameState, MISSIONS } from './databus'; // 导入数据管理器
import { SCREEN_WIDTH, SCREEN_HEIGHT } from './render';

const ctx = canvas.getContext('2d'); // 获取 Canvas 2D 绘图上下文
GameGlobal.databus = new DataBus(); // 创建全局数据管理器实例
GameGlobal.musicManager = new Music(); // 创建全局音乐管理器实例
// 游戏标题
const GAME_TITLE = '桑梓夙愿';

// 背景图片（预留接口）
const BG_START = 'images/program.jpg';  // 开始界面背景
const BG_MISSION = 'images/start.png'; // 任务选择背景

/**
 * 游戏主类
 * 实现角色模拟策略游戏的主流程
 */
export default class Main {
  aniId = 0;
  
  // 图片缓存
  imageCache = {};
  
  // 当前播放的背景音乐
  currentBgm = null;
  
  // 开始界面按钮区域
  startBtnArea = {
    startX: SCREEN_WIDTH / 2 - 80,
    startY: SCREEN_HEIGHT / 2 + 50,
    endX: SCREEN_WIDTH / 2 + 80,
    endY: SCREEN_HEIGHT / 2 + 100
  };

  // 任务按钮区域列表
  missionBtnAreas = [];

  // 对话点击区域（全屏）
  dialogClickArea = {
    startX: 0,
    startY: SCREEN_HEIGHT * 0.6,
    endX: SCREEN_WIDTH,
    endY: SCREEN_HEIGHT
  };

  // 选项按钮区域列表
  choiceBtnAreas = [];

  constructor() {
    this.bindEvents();
    this.start();
  }

  /**
   * 绑定触摸事件
   */
  bindEvents() {
    wx.onTouchStart(this.touchEventHandler.bind(this));
  }

  /**
   * 开始游戏
   */
  start() {
    GameGlobal.databus.reset();
    GameGlobal.musicManager.playBGM(); // play default BGM (non-campaign scene)
    cancelAnimationFrame(this.aniId);
    this.aniId = requestAnimationFrame(this.loop.bind(this));
  }

  /**
   * 触摸事件处理
   */
  touchEventHandler(event) {
    const { clientX, clientY } = event.touches[0];
    const state = GameGlobal.databus.getGameState();

    switch (state) {
      case GameState.START:
        this.handleStartScreenTouch(clientX, clientY);
        break;
      case GameState.GUIDE:
        this.handleGuideTouch(clientX, clientY);
        break;
      case GameState.MISSION_SELECT:
        this.handleMissionSelectTouch(clientX, clientY);
        break;
      case GameState.DIALOG:
      case GameState.IF_LINE:
        this.handleDialogTouch(clientX, clientY);
        break;
      case GameState.CHOICE:
        this.handleChoiceTouch(clientX, clientY);
        break;
    }
  }

  /**
   * 处理开始界面触摸
   */
  handleStartScreenTouch(x, y) {
    const btn = this.startBtnArea;
    if (x >= btn.startX && x <= btn.endX && y >= btn.startY && y <= btn.endY) {
      GameGlobal.musicManager.playClick();
      // 进入引导页面而不是直接进入任务选择
      GameGlobal.databus.setGameState(GameState.GUIDE);
    }
  }

  /**
   * 处理引导页面触摸
   */
  handleGuideTouch(x, y) {
    // 点击屏幕进入下一页
    GameGlobal.musicManager.playClick();
    const hasNext = GameGlobal.databus.nextGuidePage();
    if (!hasNext) {
      // 引导结束
      console.log('引导结束，进入任务选择');
    }
  }

  /**
   * 处理任务选择界面触摸
   */
  handleMissionSelectTouch(x, y) {
    for (let i = 0; i < this.missionBtnAreas.length; i++) {
      const btn = this.missionBtnAreas[i];
      if (x >= btn.startX && x <= btn.endX && y >= btn.startY && y <= btn.endY) {
        GameGlobal.musicManager.playClick();
        GameGlobal.databus.selectMission(MISSIONS[i]);
        GameGlobal.databus.setGameState(GameState.DIALOG);
        // 不再在这里播放BGM，由每个对话自己控制 BGM
        // GameGlobal.musicManager.playBGM(MISSIONS[i].bgm);
        break;
      }
    }
  }

  /**
   * 处理对话界面触摸
   */
  handleDialogTouch(x, y) {
    const area = this.dialogClickArea;
    if (x >= area.startX && x <= area.endX && y >= area.startY && y <= area.endY) {
      GameGlobal.musicManager.playDialog();
      const hasNext = GameGlobal.databus.nextDialog();
      if (!hasNext) {
        // 对话结束，返回任务选择
        GameGlobal.databus.setGameState(GameState.MISSION_SELECT);
        GameGlobal.musicManager.playBGM(); // 恢复默认背景音乐
        this.currentBgm = null;
      }
    }
  }

  /**
   * 处理选项界面触摸
   */
  handleChoiceTouch(x, y) {
    for (let i = 0; i < this.choiceBtnAreas.length; i++) {
      const btn = this.choiceBtnAreas[i];
      if (x >= btn.startX && x <= btn.endX && y >= btn.startY && y <= btn.endY) {
        GameGlobal.musicManager.playClick();
        GameGlobal.databus.selectChoice(i);
        break;
      }
    }
  }

  /**
   * 渲染函数
   */
  render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const state = GameGlobal.databus.getGameState();

    switch (state) {
      case GameState.START:
        this.renderStartScreen();
        break;
      case GameState.GUIDE:
        this.renderGuideScreen();
        break;
      case GameState.MISSION_SELECT:
        this.renderMissionSelect();
        break;
      case GameState.DIALOG:
      case GameState.IF_LINE:
        this.renderDialog();
        break;
      case GameState.CHOICE:
        this.renderChoiceScreen();
        break;
    }
  }

  /**
   * 渲染开始界面
   */
  renderStartScreen() {
    // 绘制背景（使用纯色或默认背景）
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // 尝试绘制背景图片（如果存在）
    this.drawBackgroundImage(BG_START);

    // 绘制游戏标题
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 48px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(GAME_TITLE, SCREEN_WIDTH / 2, SCREEN_HEIGHT / 3);

    // 绘制副标题
    ctx.fillStyle = '#000000';  // 黑色
    ctx.font = '20px Arial';
    ctx.fillText('重温历史，感受抗战岁月', SCREEN_WIDTH / 2, SCREEN_HEIGHT / 3 + 50);

    // 绘制开始按钮
    const btn = this.startBtnArea;
    ctx.fillStyle = '#e94560';
    ctx.fillRect(btn.startX, btn.startY, btn.endX - btn.startX, btn.endY - btn.startY);
    
    ctx.fillStyle = '#ffffff';
    ctx.font = '24px Arial';
    ctx.fillText('进入游戏', SCREEN_WIDTH / 2, btn.startY + 35);

    // 绘制提示文字
    ctx.fillStyle = '#888888';
    ctx.font = '14px Arial';
    ctx.fillText('点击按钮开始游戏', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 50);
  }

  /**
   * 渲染引导页面
   */
  renderGuideScreen() {
    const pageIndex = GameGlobal.databus.getGuidePageIndex();
    
    // 黑色背景
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    
    // 根据页面索引显示不同内容
    if (pageIndex === 0) {
      // 第一页：埋骨何须桑梓地，人生无处不青山
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('埋骨何须桑梓地', SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2 - 40);
      ctx.fillText('人生无处不青山', SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2 + 20);
      
      // 提示文字
      ctx.fillStyle = '#888888';
      ctx.font = '16px Arial';
      ctx.fillText('点击屏幕继续', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 80);
      ctx.fillText('点击屏幕继续', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 50);
      
    } else if (pageIndex === 1) {
      // 第二页：你我之辈，忍将夙愿，付与东流
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('你我之辈', SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2 - 60);
      ctx.fillText('忍将夙愿', SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2);
      ctx.fillText('付与东流', SCREEN_WIDTH / 2, SCREEN_HEIGHT / 2 + 60);
      
      // 提示文字
      ctx.fillStyle = '#888888';
      ctx.font = '16px Arial';
      ctx.fillText('点击屏幕继续', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 80);
      ctx.fillText('点击屏幕继续', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 50);
    }
  }

  /**
   * 渲染任务选择界面
   */
  renderMissionSelect() {
    // 绘制背景（黑色背景，不显示蓝色）
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    this.drawBackgroundImage(BG_MISSION);

    // 绘制标题
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 32px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('选择战役', SCREEN_WIDTH / 2, 50);

    // 绘制任务按钮 - 横屏适配，使用2x2网格布局
    this.missionBtnAreas = [];
    const btnWidth = (SCREEN_WIDTH - 80) / 2;  // 两列，留出边距
    const btnHeight = (SCREEN_HEIGHT - 140) / 2; // 两行，留出标题和边距
    const startX = 30;
    const startY = 80;
    const gapX = 20;
    const gapY = 20;

    MISSIONS.forEach((mission, index) => {
      // 计算行列位置
      const row = Math.floor(index / 2);
      const col = index % 2;
      const x = startX + col * (btnWidth + gapX);
      const y = startY + row * (btnHeight + gapY);

      // 保存按钮区域
      this.missionBtnAreas.push({
        startX: x,
        startY: y,
        endX: x + btnWidth,
        endY: y + btnHeight
      });

      // 绘制按钮背景（透明）
      ctx.fillStyle = 'rgba(0, 0, 0, 0)';
      ctx.fillRect(x, y, btnWidth, btnHeight);

      // 绘制边框
      ctx.strokeStyle = '#e94560';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, btnWidth, btnHeight);

      // 绘制战役名称
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(mission.name, x + btnWidth / 2, y + 40);

      // 绘制角色信息
      ctx.fillStyle = '#e94560';
      ctx.font = '16px Arial';
      ctx.fillText(`扮演：${mission.character}`, x + btnWidth / 2, y + 70);

      // 绘制真实姓名
      ctx.fillStyle = '#aaaaaa';
      ctx.font = '14px Arial';
      ctx.fillText(`(${mission.realName})`, x + btnWidth / 2, y + 95);

      // 绘制描述（在真实姓名下方，居中显示）
      ctx.fillStyle = '#888888';
      ctx.font = '13px Arial';
      ctx.textAlign = 'center';
      this.wrapText(mission.description, x + btnWidth / 2, y + 125, btnWidth - 30, 20);
    });

    // 绘制返回提示
    ctx.fillStyle = '#666666';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('点击战役进入游戏', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 15);
  }

  /**
   * 渲染对话界面
   */
  renderDialog() {
    const dialog = GameGlobal.databus.getCurrentDialog();
    const mission = GameGlobal.databus.currentMission;

    if (!dialog || !mission) return;

    // 检查是否需要切换背景音乐
    if (dialog.bgm && dialog.bgm !== this.currentBgm) {
      this.currentBgm = dialog.bgm;
      GameGlobal.musicManager.playBGM(dialog.bgm);
    }

    // 检查是否是结局特殊页面
    if (dialog.isFinale) {
      this.renderFinale(dialog);
      return;
    }

    // 绘制背景
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    this.drawBackgroundImage(dialog.bgImage);

    // 绘制半透明遮罩（降低透明度）
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';  // 从0.4降到0.2
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // 立绘
    if (dialog.characterImage) {
      this.drawCharacterImage(dialog.characterImage);
    }

    // 绘制战役名称
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(mission.name, 20, 40);

    // 绘制对话进度
    const progress = `${GameGlobal.databus.currentDialogIndex + 1}/${GameGlobal.databus.dialogData.length}`;
    ctx.fillStyle = '#888888';
    ctx.font = '14px Arial';
    ctx.textAlign = 'right';
    ctx.fillText(progress, SCREEN_WIDTH - 20, 40);

    // 绘制对话框背景（降低透明度）
    const dialogY = SCREEN_HEIGHT * 0.65;
    const dialogHeight = SCREEN_HEIGHT * 0.35;
    ctx.fillStyle = 'rgba(15, 52, 96, 0.7)';  // 从0.95降到0.7
    ctx.fillRect(0, dialogY, SCREEN_WIDTH, dialogHeight);

    // 绘制对话框边框
    ctx.strokeStyle = '#e94560';
    ctx.lineWidth = 3;
    ctx.strokeRect(0, dialogY, SCREEN_WIDTH, dialogHeight);

    // 绘制说话者名称
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(dialog.speaker, 20, dialogY + 30);

    // 绘制对话内容（自动换行）
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px Arial';
    this.wrapText(dialog.text, 20, dialogY + 60, SCREEN_WIDTH - 40, 24);

    // 绘制继续提示
    ctx.fillStyle = '#888888';
    ctx.font = '14px Arial';
    ctx.textAlign = 'right';
    ctx.fillText('点击继续 >>', SCREEN_WIDTH - 20, SCREEN_HEIGHT - 15);
  }

  /**
   * 渲染结局页面 - 全屏大字震撼效果
   */
  renderFinale(dialog) {
    // 纯黑背景
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // 根据类型选择颜色方案
    let mainColor, subColor, glowColor;
    if (dialog.finaleType === 'hero') {
      // 英雄主题 - 金红色
      mainColor = '#ff6b6b';
      subColor = '#ffd93d';
      glowColor = 'rgba(255, 107, 107, 0.5)';
    } else {
      // 未来主题 - 青蓝色
      mainColor = '#4ecdc4';
      subColor = '#95e1d3';
      glowColor = 'rgba(78, 205, 196, 0.5)';
    }

    // 绘制发光效果
    ctx.shadowColor = glowColor;
    ctx.shadowBlur = 30;

    // 主标题 - 最大字号
    ctx.fillStyle = mainColor;
    ctx.font = 'bold 72px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(dialog.text, SCREEN_WIDTH / 2, SCREEN_HEIGHT * 0.25);

    // 重置阴影
    ctx.shadowBlur = 0;

    // 副标题1
    if (dialog.subText) {
      ctx.fillStyle = subColor;
      ctx.font = 'bold 48px Arial';
      ctx.fillText(dialog.subText, SCREEN_WIDTH / 2, SCREEN_HEIGHT * 0.45);
    }

    // 副标题2
    if (dialog.subText2) {
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 36px Arial';
      ctx.fillText(dialog.subText2, SCREEN_WIDTH / 2, SCREEN_HEIGHT * 0.62);
    }

    // 副标题3
    if (dialog.subText3) {
      ctx.fillStyle = subColor;
      ctx.font = 'bold 56px Arial';
      ctx.fillText(dialog.subText3, SCREEN_WIDTH / 2, SCREEN_HEIGHT * 0.78);
    }

    // 绘制装饰线
    ctx.strokeStyle = mainColor;
    ctx.lineWidth = 3;
    const lineY1 = SCREEN_HEIGHT * 0.32;
    const lineY2 = SCREEN_HEIGHT * 0.85;
    ctx.beginPath();
    ctx.moveTo(SCREEN_WIDTH * 0.2, lineY1);
    ctx.lineTo(SCREEN_WIDTH * 0.8, lineY1);
    ctx.moveTo(SCREEN_WIDTH * 0.2, lineY2);
    ctx.lineTo(SCREEN_WIDTH * 0.8, lineY2);
    ctx.stroke();

    // 点击提示
    ctx.fillStyle = '#666666';
    ctx.font = '16px Arial';
    ctx.fillText('点击屏幕继续', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 40);
  }

  /**
   * 渲染选项界面
   */
  renderChoiceScreen() {
    const dialog = GameGlobal.databus.getCurrentDialog();
    const mission = GameGlobal.databus.currentMission;
    const choices = GameGlobal.databus.getChoices();

    if (!dialog || !mission || !choices) return;

    // 绘制背景
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    this.drawBackgroundImage(dialog.bgImage);

    // 绘制半透明遮罩（降低透明度）
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';  // 从0.6降到0.3
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    
    // 绘制人物立绘（如果有）
    if (dialog.characterImage) {
      this.drawCharacterImage(dialog.characterImage);
    }
    
    // 绘制战役名称
    ctx.fillStyle = '#e94560';
    ctx.font = 'bold 18px Arial';
    ctx.textAlign = 'left';
    ctx.fillText(mission.name, 20, 40);
    
    // 绘制"做出你的选择"提示
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 22px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('做出你的选择', SCREEN_WIDTH / 2, 80);

    // 绘制当前对话内容（简短显示）
    ctx.fillStyle = '#cccccc';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    const shortText = dialog.text.length > 50 ? dialog.text.substring(0, 50) + '...' : dialog.text;
    ctx.fillText(shortText, SCREEN_WIDTH / 2, 110);

    // 绘制选项按钮
    this.choiceBtnAreas = [];
    const btnWidth = SCREEN_WIDTH - 60;
    const btnHeight = 60;
    const startY = 140;
    const gap = 15;

    choices.forEach((choice, index) => {
      const y = startY + index * (btnHeight + gap);

      // 保存按钮区域
      this.choiceBtnAreas.push({
        startX: 30,
        startY: y,
        endX: 30 + btnWidth,
        endY: y + btnHeight
      });

      // 绘制按钮背景
      if (choice.isHistorical) {
        // 历史正确选项 - 绿色边框
        ctx.fillStyle = 'rgba(39, 174, 96, 0.3)';
        ctx.strokeStyle = '#27ae60';
      } else {
        // 非历史选项 - 普通边框
        ctx.fillStyle = 'rgba(52, 73, 94, 0.5)';
        ctx.strokeStyle = '#7f8c8d';
      }
      ctx.fillRect(30, y, btnWidth, btnHeight);
      ctx.lineWidth = 2;
      ctx.strokeRect(30, y, btnWidth, btnHeight);

      // 绘制选项序号
      ctx.fillStyle = choice.isHistorical ? '#27ae60' : '#e94560';
      ctx.font = 'bold 18px Arial';
      ctx.textAlign = 'left';
      ctx.fillText(`${index + 1}.`, 45, y + 25);

      // 绘制选项文本（自动换行）
      ctx.fillStyle = '#ffffff';
      ctx.font = '15px Arial';
      this.wrapText(choice.text, 70, y + 25, btnWidth - 60, 20);

      // 如果是非历史选项，显示"假设线"标记
      if (!choice.isHistorical) {
        ctx.fillStyle = '#e74c3c';
        ctx.font = '12px Arial';
        ctx.textAlign = 'right';
        ctx.fillText('[历史假设]', 30 + btnWidth - 10, y + 50);
      }
    });

    // 绘制底部提示
    ctx.fillStyle = '#888888';
    ctx.font = '14px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('点击选项继续 | 选择历史正确选项推进剧情', SCREEN_WIDTH / 2, SCREEN_HEIGHT - 20);
  }

  /**
   * 绘制人物立绘
   */
  drawCharacterImage(src) {
    if (!src) return;
    
    // 立绘位置：右侧
    const charWidth = 180;
    const charHeight = 280;
    const charX = SCREEN_WIDTH - charWidth - 30;
    const charY = SCREEN_HEIGHT * 0.65 - charHeight;
    
    // 尝试从缓存获取图片
    if (this.imageCache[src]) {
      ctx.drawImage(this.imageCache[src], charX, charY, charWidth, charHeight);
      return;
    }
    
    // 加载新图片
    const img = wx.createImage();
    img.src = src;
    img.onload = () => {
      this.imageCache[src] = img;
    };
    img.onerror = () => {
      console.log('人物立绘加载失败:', src);
    };
  }

  /**
   * 绘制背景图片
   */
  drawBackgroundImage(src) {
    if (!src) return;
    
    // 尝试从缓存获取图片
    if (this.imageCache[src]) {
      ctx.drawImage(this.imageCache[src], 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
      return;
    }
    
    // 加载新图片
    const img = wx.createImage();
    img.src = src;
    img.onload = () => {
      this.imageCache[src] = img;
      // 下一帧会自动重绘
    };
    img.onerror = () => {
      // 图片加载失败，静默处理
      console.log('图片加载失败:', src);
    };
  }

  /**
   * 自动换行文本绘制
   */
  wrapText(text, x, y, maxWidth, lineHeight) {
    const chars = text.split('');
    let line = '';
    let currentY = y;

    for (let i = 0; i < chars.length; i++) {
      const testLine = line + chars[i];
      const metrics = ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && i > 0) {
        ctx.fillText(line, x, currentY);
        line = chars[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line, x, currentY);
  }

  /**
   * 更新游戏逻辑
   */
  update() {
    // 策略对话游戏，每帧更新逻辑较简单
  }

  /**
   * 游戏主循环
   */
  loop() {
    this.update();
    this.render();
    this.aniId = requestAnimationFrame(this.loop.bind(this));
  }
}
