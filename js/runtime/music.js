let instance;

/**
 * 统一的音效管理器
 * 支持背景音乐和音效播放，预留资源接口
 */
export default class Music {
  // 背景音乐
  bgmAudio = null;
  
  // 音效
  clickAudio = null;
  dialogAudio = null;

  constructor() {
    if (instance) return instance;
    instance = this;
    
    this.initAudio();
  }

  /**
   * 初始化音频对象
   */
  initAudio() {
    this.bgmAudio = wx.createInnerAudioContext();
    this.bgmAudio.loop = true;
    
    this.clickAudio = wx.createInnerAudioContext();
    this.dialogAudio = wx.createInnerAudioContext();
  }

  /**
   * 播放默认背景音乐（用于非战役场景）
   */
  playDefaultBGM() {
    this.playBGM('audio/Liquid Cinema - Into The Sun.mp3');
  }

  /**
   * 播放背景音乐
   * @param {string} src - 音乐路径，如果为空则播放默认音乐
   */
  playBGM(src) {
    if (this.bgmAudio) {
      this.bgmAudio.stop();
    }
    
    // 如果提供了路径则使用，否则使用默认路径
    this.bgmAudio.src = src || 'audio/Liquid Cinema - Into The Sun.mp3';
    
    // 确保循环播放（每次设置 src 后都需要重新设置 loop）
    this.bgmAudio.loop = true;
    
    // 兼容处理：play() 可能不返回 Promise
    const result = this.bgmAudio.play();
    if (result && typeof result.catch === 'function') {
      result.catch(() => {
        // 音频播放失败（可能是资源不存在）
        console.log('背景音乐播放失败，资源路径：', this.bgmAudio.src);
      });
    }
  }

  /**
   * 停止背景音乐
   */
  stopBGM() {
    if (this.bgmAudio) {
      this.bgmAudio.stop();
    }
  }

  /**
   * 播放点击音效
   */
  playClick() {
    if (this.clickAudio) {
      this.clickAudio.src = 'audio/click.mp3'; // 预留接口
      const result = this.clickAudio.play();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          // 音效播放失败
        });
      }
    }
  }

  /**
   * 播放对话音效
   */
  playDialog() {
    if (this.dialogAudio) {
      this.dialogAudio.src = 'audio/dialog.mp3'; // 预留接口
      const result = this.dialogAudio.play();
      if (result && typeof result.catch === 'function') {
        result.catch(() => {
          // 音效播放失败
        });
      }
    }
  }

  /**
   * 播放指定音效
   * @param {string} src - 音效路径
   */
  playEffect(src) {
    const effect = wx.createInnerAudioContext();
    effect.src = src;
    effect.play();
    effect.onEnded(() => {
      effect.destroy();
    });
  }
}
