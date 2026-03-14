# 示例游戏

示例相关说明查阅[新手教程](https://developers.weixin.qq.com/minigame/dev/guide/develop/start.html)

## 参考资源

- 微信小程序 Canvas API：https://developers.weixin.qq.com/miniprogram/dev/api/canvas/
- 微信小程序音频 API：https://developers.weixin.qq.com/miniprogram/dev/api/media/audio/
- 文字资源：https://www.bilibili.com/video/BV1RS4y1p757?vd_source=4b09ac6b73d5068f8613340a1b79bb0a
- 图片资源: 千问AI && 百度搜索
- 辅助开发：Qwen3.5

## 源码目录介绍

```
├── audio                                      // 音频资源
├── images                                     // 图片资源
├── js
│   ├── base
│   │   ├── animatoin.js                       // 帧动画的简易实现
│   │   ├── pool.js                            // 对象池的简易实现
│   │   └── sprite.js                          // 游戏基本元素精灵类
│   ├── libs
│   │   └── tinyemitter.js                     // 事件监听和触发
│   ├── npc
│   │   └── enemy.js                           // 敌机类
│   ├── player
│   │   ├── bullet.js                          // 子弹类
│   │   └── index.js
|   |——dialogs
|   |   |——nanjing.js                    // 玩家类
│   ├── runtime
│   │   ├── background.js                      // 背景类
│   │   ├── gameinfo.js                        // 用于展示分数和结算界面
│   │   └── music.js                           // 全局音效管理器
│   ├── databus.js                             // 管控游戏状态
│   ├── main.js                                // 游戏入口主函数
│   └── render.js                              // 基础渲染信息
├── .eslintrc.js                               // 代码规范
├── game.js                                    // 游戏逻辑主入口
├── game.json                                  // 游戏运行时配置
├── project.config.json                        // 项目配置
└── project.private.config.json                // 项目个人配置
```

##运行方式

下载微信开发者工具：https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html?spm=5176.28103460.0.0.31d275519wj60Z
点击左侧小游戏，下载github源码，导入编译后（ctrl+s）即可运行

## 使用声明

1. **非商业用途**：本项目代码及相关资料仅供个人学习、研究使用，不得用于任何商业目的。
2. **非政治立场**：本项目内容基于公开历史资料整理，不代表任何政治观点或立场。
3. **责任限制**：使用者因违反本声明所产生的任何后果，由使用者自行承担。
