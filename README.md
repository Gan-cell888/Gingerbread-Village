# 🍪 Gingerbread Village

一个自包含的交互式节日网页 —— 雪夜里的姜饼村：6 栋手绘姜饼屋、糖果装饰、飘雪与炊烟，
外加一个小游戏 **「Candy Catch · 接糖果」**。

为 Guildmas **"Gingerbread Village"** 展位制作。
**纯 HTML / CSS / JavaScript 手写，零依赖、零素材、零构建步骤** —— 双击 `index.html` 即可离线运行。

---

## English Summary

A self-contained interactive holiday page — a gingerbread village on a snowy night:
6 hand-drawn gingerbread houses, candy decorations, falling snow and chimney smoke,
plus a mini-game **"Candy Catch"**. Pure HTML / CSS / JavaScript — zero dependencies,
zero assets, zero build step: double-click `index.html` and it runs offline.

**Quick start** — open `index.html` in any modern browser (Chrome / Edge / Firefox / Safari).
Optional deep links: `index.html#scene` (village view only, great for screenshots) and
`index.html#play` (jump straight into the game).

**How to play** — press **Space** (or *Play Candy Catch*) to start. Move the basket with the
mouse, touch drag, or **← → / A D** keys. Catch **20 candies** to win (golden stars = 2 points);
a snowball costs one of your **3 lives**. **Esc** returns to the village; **Space** restarts
after a win/loss. Sound is off by default — toggle it in the top-right corner.

---

## 如何运行

直接用浏览器打开 `index.html`（双击即可，Chrome / Edge / Firefox / Safari 均可）。

不需要本地服务器、不需要安装任何东西、不需要联网。
可选的深链：

| 链接 | 效果 |
|---|---|
| `index.html` | 正常进入（介绍卡片 + 开始游戏） |
| `index.html#scene` | 只看村庄风景（隐藏游戏卡片，适合展示 / 截图） |
| `index.html#play`  | 直接开始游戏（适合现场投屏） |

## 玩法

点击 **Play Candy Catch**（或按 `Space`）开始：

- 移动 **鼠标 / 触摸拖动**，或按 **← → / A D** 键，移动姜饼篮子
- 接住掉落的糖果：普通糖果 **1 分**，金色星星 **2 分**
- **雪球会扣一条命**（共 3 条命），篮子会抖动提示
- 接满 **20 个糖果** 即获胜；命用光则失败
- `Esc` 随时退出回到村庄；胜负后 `Space` 一键重开

## 玩法之外的细节

- **降雪**：230 片 canvas 雪花，各自独立的大小 / 速度 / 摆动相位
- **炊烟**：每栋房子的烟囱按各自的节奏冒出缓缓上升消散的烟（canvas 粒子）
- **灯光**：三串彩灯沿贝塞尔曲线垂挂，58 颗灯泡以不同相位闪烁；窗户暖光轻微呼吸
- **视差**：鼠标移动时天空 / 远山 / 村庄 / 前景雪堆以不同幅度轻微漂移
- **声音**：右上角开关，全部由 Web Audio API 现场合成 ——
  轻柔铃铛琶音 + 雪橇铃节奏（循环乐句为原创，无版权风险），以及接糖果、金星、
  碰雪球、胜 / 负的一次性音效。默认静音，点击后才播放（符合浏览器自动播放策略）
- **无障碍 / 健康**：尊重系统的「减少动态效果」偏好，自动减少雪花并停用视差

---

## 文件结构

```
gingerbread-village/
├── index.html          页面骨架：天空 / 地面分层、canvas、HUD、游戏层
├── css/
│   └── style.css       全部视觉：调色板变量、舞台缩放、UI、动画关键帧
├── js/
│   ├── core.js         共享 ticker(单 rAF)、舞台适配与坐标换算、小工具
│   ├── art.js          程序化 SVG 美术库：6 栋房子 + 所有道具 / 游戏元素
│   ├── layout.js       数据驱动布局表 + 摆放器 + 灯串生成
│   ├── effects.js      降雪、炊烟、星空、视差
│   ├── audio.js        Web Audio 合成音乐与音效
│   ├── game.js         「Candy Catch」小游戏（状态机、输入、计分、胜负）
│   └── main.js         启动接线、HUD、覆盖层、快捷键、深链
└── README.md
```

## 模块职责速查

| 模块 | 职责 | 想改什么时看这里 |
|---|---|---|
| `core.js` | `GV.onTick(fn)` 注册逐帧回调；`GV.fitStage()` 舞台缩放；`GV.toStage()` 屏幕→舞台坐标 | 帧循环、坐标系 |
| `art.js` | 每件美术是一个返回 SVG 字符串的纯函数，`GV.Art.make(kind, opts)` 取用 | 房子 / 道具长相 |
| `layout.js` | 顶部的 `VILLAGE` 表驱动全部摆放：`x / baseY / scale / color`，按 `baseY` 自动决定前后遮挡 | 增删移动任何元素 |
| `effects.js` | 雪花、炊烟、星星、视差，全部挂在共享 ticker 上 | 氛围、粒子数量 |
| `audio.js` | 铃铛音色 = 正弦基频 + 非谐分音 + 快起音长衰减；雪橇铃 = 高通噪声 | 音乐 / 音效 |
| `game.js` | 小游戏状态机 `idle → playing → won / lost`，键盘 + 指针 + 触摸三通道输入 | 玩法难度、计分 |
| `main.js` | 启动顺序、覆盖层文案、按钮与快捷键 | 文案、交互入口 |

## 设计说明

- **设计舞台 1440 × 810**，所有元素用舞台坐标摆放，再整体等比缩放铺满窗口
  （铺满优先、极端宽扁窗口回退为完整显示；舞台底部对齐，保证街道与玩法区永远可见）
- **调色板**集中在 `css/style.css` 的 `:root` 与 `art.js` 的 `P` 对象：
  夜空靛蓝 → 暮色橙的天空渐变、姜饼棕、糖霜白、糖果红 / 绿、暖窗光金
- **所有图形均为代码绘制的 SVG**（房子、糖果、雪人、篮子……），可无限缩放且体积恒定
- **单 requestAnimationFrame 循环**驱动雪、烟、视差与游戏，整页只有一个帧循环

## 浏览器支持

现代浏览器（Chrome / Edge / Firefox / Safari 近两年版本）。
使用了 `requestAnimationFrame`、Web Audio、Pointer Events、CSS `clip-path` 等标准能力，
无实验特性。在 `file://` 下完整可用（未使用 ES modules / fetch）。

## 体积

全部文件合计约 **86 KB**，远低于 1 MB 目标 —— 因为没有任何图片、字体或第三方库。

## License

Released under the [MIT License](LICENSE) — feel free to reuse the code and the SVG art.
（开源许可：MIT，代码与 SVG 美术均可自由复用，保留版权声明即可。）

---

Made for the Guildmas “Gingerbread Village” stop. 🎄
