# Cinematic HTML Deck

一份离线 HTML，七套可跨主题使用的互动演示模板。可直接编辑，也可以作为 Agent Skill 安装。默认示例有 14 屏、26 个演示节拍，支持 8 种章节转场。

| 金翎 · Kin | 朱墨 · Folio | 错版 · Offset |
| --- | --- | --- |
| ![金箔折扇与双鹤](assets/gilt.webp) | ![朱红圆日与撕纸山形](assets/sumi.webp) | ![群青海报与错版雕像](assets/offset.webp) |
| 拖动光源照亮扇骨，短中文标题竖排 | 撕开套色层，露出靛蓝印刷面 | 上下选择切面，左右移动色版 |


| 紫晶光室 · Prism | 青绿山河 · Ink |
| --- | --- |
| ![紫晶切面与光束](assets/prism.webp) | ![青绿山河与画舫](assets/ink.webp) |
| 科研与实验。移动光束、激发光脉冲。[独立互动版](templates/01-optical-prism.html) | 自然与生态。晕染水墨、点亮金屑。[独立互动版](templates/02-mineral-ink-scroll.html) |

| 磁力构成 · Swiss | 晴海放映 · Solar |
| --- | --- |
| ![拉丝铝盘与机械构成](assets/swiss.webp) | ![灯塔与风帆](assets/solar.webp) |
| 工程与经营。牵引指针、触发冲击波。[独立互动版](templates/03-swiss-monolith.html) | 影像与旅行。拖动太阳、轻点水面。[独立互动版](templates/04-solar-horizon.html) |

## 自动选模

打开 [七套离线编辑器](templates/Cinematic-Deck.html)，从「编辑本页」进入全稿设置。填写标题、副标题、听众和演示目的，顶部会显示推荐风格和命中的关键词。手动选择后会锁定，切回「自动」才恢复推荐。空白文稿默认朱墨。

推荐由本地关键词和页型占比决定。标题权重最高，正文和数据页比例提供辅助信号。无需联网或 API 密钥。遇到跨学科题材，可自行切换。演示版固定使用导出时的风格。

四个独立互动版保留各自的光学对照台、黄铜放大镜、旋钮和磁带机。七套编辑器共用 14 种页型和内容字段，便于同一份演示切换风格。原始文件保存在 [originals](originals) 供对照。

## 分享与演示

1. 下载 [Cinematic-Deck.html](templates/Cinematic-Deck.html)，用桌面版 Edge 或 Chrome 打开。若在线页面显示源码，请先下载原文件。聊天软件的内置预览可能禁用脚本。
2. 顶部切换风格，选择通用占位或两种模拟案例。点「编辑本页」改标题、章节、数据、图片与转场。前三套可点「定格」保存构图。后四套支持直接操作画面，可按 T 切换副场景，或点「暂停」停止背景动画。
3. 点「保存副本」下载可继续修改的版本。编辑在当前浏览器页面内进行，关闭前请保存。切换示例时，保存操作只包含当前这份稿件。
4. 点「导出演示」得到只有选中风格、当前内容和播放控件的单文件。转发前请检查你填入的文字、图片和来源。要让对方从空白模板开始，直接转发上面的原始 HTML 即可。

| 快捷键 | 操作 |
| --- | --- |
| → / PageDown / 空格 | 前进一拍 |
| ← / PageUp | 后退一拍 |
| Home / End | 首尾跳转 |
| G / F | 画面目录 / 全屏 |
| N / R | 开始或暂停计时 / 重置计时 |
| E / P | 编辑本页（仅编辑版） / 打印 16∶9 讲义 |

## 安装为 Skill

把含 [SKILL.md](SKILL.md) 的整个 `cinematic-html-deck` 目录放进兼容工具的 `~/.agents/skills/` 或项目的 `.agents/skills/`。如果已安装同名版本，请先备份或合并。这个发行包包含本次七套视觉和基础骨架。

可以这样提问：「用 cinematic-html-deck 的朱墨风格，将这份报告制作成 6 分钟的离线演示。保留证据图、来源和两处逐步对比，附翻页笔节拍表。」

## 从源码构建

使用 Node.js 18 或更高版本，无需安装 npm 依赖。在项目根目录执行以下命令。

```sh
node scripts/build.cjs
node scripts/check.cjs
```

第一条命令重新生成 `templates/Cinematic-Deck.html`。第二条检查七套主题与三份示例组合、资源内嵌、脚本语法和许可声明。`src/` 存放脚本、样式和示例，`assets/` 存放七张 WebP。网页本身无需 Node.js。

要生成单一风格的演示，请将 `src/data.cjs` 中的一份示例导出为 JSON，编辑后构建。参数可填 `auto`、`kin`、`folio`、`offset`、`prism`、`ink`、`swiss` 或 `solar`。

```sh
node -e "require('node:fs').writeFileSync('talk.json', JSON.stringify(require('./src/data.cjs')[0], null, 2))"
node scripts/build.cjs talk.json auto talk.html
```

数据格式、页型与转场见 [模板说明](references/studio.md)。Windows 下可运行 [PDF 导出脚本](scripts/export-pdf.ps1)，也可直接按 P 打印。

## 许可与素材

[MIT](LICENSE) © 2026 Cheng Xuege。七张背景使用生成式图像工具为本项目制作，作为示例素材一同提供。统一编辑器用浏览器原生 Canvas 和 Web Animations API 实现互动。引用资料和用户自行导入的素材由各自权利人保留权利。


四份原版和四份独立互动版包含 Anime.js，版权与许可见 [第三方声明](THIRD-PARTY-NOTICES.md)。
