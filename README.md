# 松间初雪 · Evergreen Noël

给 **DeepSeek Harness** 的一款圣诞限定皮肤：把冷白的工具界面，变成一座有松香、烛火与初雪的冬夜松林。

![松间初雪预览：初雪晨光与松林灯火两张冬日明信片](docs/preview.svg)

[English](#english) · [MIT License](LICENSE) · 非 DeepSeek 官方项目，是社区制作的免费开源主题。

## 两套光景，一种松林

| | 初雪晨光 · Snowlit morning | 松林灯火 · Candlelit grove |
| --- | --- | --- |
| 气质 | 早晨推开木屋门，松枝上落着新雪 | 壁炉旁挂起金球，窗外是极夜松林 |
| 底色 | 暖象牙白 `#F7F3E8` | 午夜松绿 `#0C1D19` |
| 侧栏 | 霜雾鼠尾草 `#EAF1E8` | 深松绿 `#10261F` |
| 文字 | 松烟墨 `#1B3028` | 奶油雪 `#F4F0E2` |
| 主操作 | 冬青果红 `#B43A47` | 烛金 `#E9C77C` |
| 你的消息 | 莓果奶霜 `#FBEAE2` | 热红酒 `#36262A` |

皮肤直接跟随 DSH 的「外观」设置：浅色、深色或跟随系统。两套配色只通过皮肤自己的覆盖层生效，不改写 DSH 内置主题定义，也不改变你原来的外观偏好；停用插件后原界面立即恢复。

> 想先看真机效果？本仓库只附带不含隐私信息的原创预览图。实机效果可在你自己的 DSH 中安装体验，也欢迎在 Issues 分享打码后的截图。

## 换装了什么

- **146 个语义与专用颜色变量**：背景、浮层、文字、描边、按钮、代码块、菜单、滚动条、状态色、差异高亮等全部换成松绿、象牙白、冬青红与烛金的圣诞色板。错误仍是清楚的珊瑚红，成功仍是薄荷绿，告警仍是琥珀金，反馈语义不会为了节日而牺牲。
- **原创首屏松林插画**：在空白新会话中，雪顶冷杉从两侧雪坡升起；月光落在玻璃球、烛金星芒与松林灯火上。插画位于 `conversation.hero.frame` 的外层，只在首屏绘制，处在所有可交互内容之下，并保留官方鲸鱼图层。
- **星顶节日徽记**：空白首屏标题前的标记换成原创的松绿星章，与插件图标、详情页星芒徽记同为一套视觉语言。
- **轻落初雪**：24 枚雪片、星芒与几点莓红以两侧留白为主缓缓飘落；中央阅读列只偶尔经过极小、极淡的星点。它们由一个 `pointer-events: none` 的独立 Overlay 绘制，不读取或改写宿主 DOM、控件与样式。系统开启「减少动态效果」时，飘雪会静止成一幅雪景。
- **一句圣诞祝语**：输入框下的统计行旁会出现「圣诞快乐 · 愿灵感如星光闪烁」。通过 DSH 语言服务取词，内置中文、英文、日文、西班牙文、法文、德文、俄文、葡萄牙文；较窄窗口会自动收起，给统计数字让位。
- **落雪开关**：侧栏左下角的「落雪」按钮可暂停或恢复飘雪，状态写入 `localStorage` 的 `noel-skin:snow` 键，刷新后保留。侧栏收成窄轨时只显示带完整无障碍名称的图标按钮；宽态可访问名称就是可见标签「落雪」，开关状态由 `aria-pressed` 表达。

全部插画均为原创矢量构图，由插件代码直接绘制。运行时不加载 CDN、远程图片、外部字体，没有埋点或网络请求，也不读取、上传或改动会话内容与模型请求。

## 安装

**要求：** DeepSeek Harness `^0.3.0-rc.4`（当前在 `0.3.0-rc.4` 验证）。无安装脚本、无第三方依赖、无需构建步骤。

```bash
git clone https://github.com/YTR666-Creator/dsh-noel-skin.git
```

1. 保持克隆下来的 `dsh-noel-skin` 文件夹在本地。
2. 打开 DSH 的「插件」页面，点击「添加插件」，选择这个本地文件夹。
3. 确认「已安装插件」里出现 **松间初雪 · 圣诞皮肤** 并处于启用状态。
4. 打开任意会话或新会话，即刻生效。

也可以让 Agent 使用 DSH 的 `plugin_manager`，把本地目录 `dsh-noel-skin` 作为 `target` 安装。插件启停与卸载都可在 DSH 的「插件」页面完成。

## 使用

- **换配色**：在「设置 → 通用设置 → 外观」选择 **浅色 / 深色 / 跟随系统**，皮肤会自动切换成「初雪晨光 / 松林灯火」。
- **开关飘雪**：点击侧栏左下角的 **落雪**。
- **看详情**：在「插件 → 已安装插件 → 松间初雪 · 圣诞皮肤」可查看原创明信片预览、说明与运行状态。
- **恢复原貌**：关闭该皮肤的开关或卸载插件即可；DSH 的内置主题设置不受影响。

## 文件结构

```text
dsh-noel-skin/
├─ package.json          DSH bundle、Client 入口、资源导出与仓库元数据
├─ cordis.patch.yml      向 profile 插入 noel-skin 行
├─ index.js              Host 半侧（无操作，所有工作都在浏览器端）
├─ client.js             主题变量、样式、原创矢量、5 个 slot 注册
├─ icon.svg              原创松绿星芒挂饰图标（36 × 36）
├─ locale/
│  ├─ en.json            英文 Plugins 元数据
│  └─ zh.json            中文 Plugins 元数据
├─ docs/
│  ├─ DETAIL.md          英文详情页（单图）
│  ├─ DETAIL.zh.md       中文详情页（单图）
│  └─ preview.svg        640 × 300 原创冬夜明信片预览
├─ CHANGELOG.md          版本记录
├─ LICENSE               MIT
└─ README.md
```

## 扩展点与清理

| 资源 | 机制 | 停用时 |
| --- | --- | --- |
| 两套配色 | `ctx.theme.overrideTokens('@local/noel-skin', …)` | 自动移除该层，恢复用户所选内置外观 |
| 飘雪、首屏插画、星章、祝语、落雪开关 | `shell.overlay`、`conversation.hero.frame`、`conversation.hero.brand.mark`、`conversation.composer.dock`、`sidebar.footer.action` | `ctx.slots.inject` 撤销各注册 |
| 组件样式 | `ctx.effect` 注入带 `data-noel-skin` 的局部 `<style>` | 移除样式节点 |
| 文案 | `ctx.locale.register('noel.skin', …)` | 撤销字典 |

本皮肤不注册新的全局主题 id，不改变 DSH 的 `ui-theme` 配置，也不占用或替换其它插件的 slot id。所有新增 CSS 类名和关键帧均以 `noel-` 为前缀；`localStorage` 只写自己的 `noel-skin:snow` 键。

## 验证记录

初始版本在 **Windows 桌面版 DeepSeek Harness `0.3.0-rc.4`** 上完成以下实机验证：

- 通过本地目录安装并启用，结果为 `application: applied`、`enabled: true`，运行行处于 active。
- 实际画面确认浅色「初雪晨光」与深色「松林灯火」：首屏松林、悬挂玻璃球、星章、祝语胶囊、侧栏落雪开关、深色烛金发送键、莓果色用户气泡均正常显示。
- 通过「外观 → 深色 / 浅色」切换后整窗配色即时替换；「落雪」可由开切到关（雪花消失）再切回开（雪花恢复），插件重载后保留偏好。
- 停用后立即回到原生界面，再次启用后整套皮肤、祝语与「落雪：开」全部恢复；最终恢复原浅色外观、原会话与原「开」状态。
- 打开中文插件详情页，确认标题、版本 `1.0.0`、说明、原创图标、单图详情与「运行中」状态正常，无元数据诊断或回退。
- `node --check` 检查脚本语法；非渲染冒烟测试核对 146 个 token 的 light/dark 成对值、5 个 slot 注册与 8 套本地文案；预览 SVG、图标均为合法 XML，详情文档为单图 Markdown。
- 对两套模式的主要文字（含 caption 与输入框占位提示）、操作按钮、落雪状态胶囊与消息气泡做前景/背景色对比度审计，达到 4.5:1 以上。
- 独立 UI/UX 评审提出的问题已修复：加深浅色弱化文字、提高落雪状态胶囊对比度、让宽态可访问名称与可见「落雪」标签一致；首屏插画与祝语改为更保守的宽屏断点，避免窄窗口挤压阅读区或统计行。

**未验证 / 已知边界：** 未进行真实屏幕阅读器朗读测试；英文界面、极窄视口以及宽屏断点附近未逐档实机截图。改动若涉及这些区域，欢迎提交截图或 PR。

## 参与贡献

欢迎 Issue 和 PR：报告兼容性、改进配色/插画、补充其他语言或修复边界问题都很有帮助。提交前请运行 `node --check client.js` 并手动检查浅色、深色及「落雪」开关；公开截图前请遮盖或替换个人会话标题和内容。请保持改动聚焦、可逆，不引入远程资源、埋点或对会话数据的访问。

## English

**Evergreen Noël** is a free, open-source, community-made Christmas skin for [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness). It turns the client into a quiet winter pine forest in two coordinated palettes:

- **Snowlit morning** — warm snow ivory, frosted sage sidebar, deep pine ink, holly-berry primary actions and a blush of berry cream for your own messages.
- **Candlelit grove** — midnight pine, cream snow text, candle-gold primary actions, mulled-wine message bubbles and a moonlit pine scene.

It follows DSH's Light / Dark / System appearance automatically. A theme override layer restyles 146 semantic tokens without editing built-in theme definitions. Original vector artwork adds a candlelit winter hero scene, a star-topped holiday mark and a plugin icon. Twenty-four tiny snowflakes, sparks and berries drift around the reading column; a persistent **Snowfall** switch at the sidebar foot pauses them, and `prefers-reduced-motion` turns the fall into a still scattering of frost. A localized greeting appears beside the composer statistics on wide screens.

**Install:** Requires DeepSeek Harness `^0.3.0-rc.4`. Clone this repository, then use DSH's **Plugins → Add plugin** to add the local `dsh-noel-skin` directory. No build step, install scripts, third-party dependencies, remote assets, analytics or network access. Disable or remove the plugin to restore the stock appearance immediately. `client.js` is the whole browser plugin; `docs/preview.svg` is the original detail-page artwork.

**Status:** verified on Windows Desktop DSH `0.3.0-rc.4` for installation, both palettes, snowfall toggle, disable/re-enable cleanup, localized details, accessible naming and contrast. Not yet verified with a real screen reader or with screenshots in English/at very narrow widths. Contributions are welcome under the [MIT License](LICENSE).

---

愿你在这个冬天，每一次提问都有星光回应。Merry Christmas ✦
