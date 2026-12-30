# 游戏设计与猫的收藏 · 陈列规则

[工作室](http://localhost:4070/) · [游戏设计](http://localhost:4070/#games) · [猫的收藏](http://localhost:4070/#collection) · [导航框架](./navigation-review.md)

当前展示两款游戏和三件藏品。下方标注「模拟」的截图使用隔离浏览器中的临时数据，站点清单和公开网址中没有这些样例。

## 游戏设计 · 侧栏选作

![游戏设计的当前陈列](./previews/games-sidebar.jpg)

宽屏左侧 23% 按顺序列出编号和短名，右侧是说明和可操作的游戏桌。容器宽度不超过 650px 时，选作区移到桌面下方，排成两列。最后单独一项占满整行。只有一款时隐藏选作区和计数器。

- 点击短名或在选作区使用方向键切换。Home 和 End 跳到首尾。游戏桌留在原位，文案和道具用 180 毫秒换入。
- 切换游戏会清除上一款的演示状态。试翻《诗之蜜酒》卡牌或选择 SRPG 的冰针术后，打开手册再返回会恢复对应演示。[直接查看冰针术](http://localhost:4070/?item=srpg&demo=ice#games)。
- 从工作室点击棋盘才能看到[快速转场](../../app/_studio/quick.js)。一秒内摆臂转一圈，网格在 720–912 毫秒收至 `[data-game-table]`。摆臂对准 `[data-game-dial]` 标记的圆环，最后 88 毫秒原位淡出。侧栏和手机底部的选作区均在网格以外。

转场淡出时的实测截图见[宽屏](./previews/games-dock-1280.jpg)和[手机](./previews/games-dock-390.jpg)。也可对照[模拟六款游戏的侧栏](./previews/table-six-sample.jpg)和[手机双列清单](./previews/table-six-mobile-sample.jpg)。

## 猫的收藏 · 按总数切换

![猫的收藏的当前陈列](./previews/collection-three.jpg)

| 藏品总数 | 宽屏 | 手机 |
| --- | --- | --- |
| 1–4 | 一层大封面，整组居中，保留类型标签 | 每行一件，左侧封面，右侧类型和标题 |
| 5–8 | 两层同时展示，依次为 3＋2、3＋3、4＋3、4＋4 | 双列小封面，落单的末件居中 |
| 9 件起 | 每页最多八件，保留双层搁板 | 同步翻页，每页最多四行 |

[排版函数](../../app/_studio/exhibitLayout.js)先把藏品均分到各页，再把每页藏品按顺序排到两层。九件时第一页为 3＋2，第二页为 2＋2。超过一页才出现翻页键，支持上下方向键。换页时只有藏品做 220 毫秒的短距离移动。

详情的上一件和下一件依照整架顺序跨页切换。返回时用作品 ID 找到对应页和封面。工作室入场的网格始终对准整个藏品区 `.volumes`，标题、猫和翻页键都在框外。

[模拟八件藏品 · 宽屏](./previews/shelf-eight-sample.jpg) · [模拟五件藏品 · 手机](./previews/shelf-five-mobile-sample.jpg)

## 维护与检查

1. 在[作品数据](../../lib/data/works.ts)中维护正式标题、年份与详情，按需单独登记[资料库档案](../../lib/data/library.ts)。仅调整陈列时保留原作品 ID。
2. [游戏清单](../../lib/data/games.ts)按展示顺序填写短名、类别、副标题、说明和预览方式。`card`、`tactics` 使用现有演示，`cover` 可提供图片路径，省略图片会用短名排版。展示组件见 [Games.tsx](../../app/_studio/Games.tsx)。
3. [收藏清单](../../lib/data/collection.ts)按展示顺序填写作品 ID、双语类型、双语短名和封面。常规封面用站内图片路径，`dust` 用于《1984》书衣。展示组件见 [Collection.tsx](../../app/_studio/Collection.tsx)。
4. 模块内选择用 `replaceState` 更新当前地址。打开作品后，[返回逻辑](../../app/_works/WorkFrame.tsx)依据 `from=games` 或 `from=collection` 恢复入口。从资料库打开的项目沿原路径返回。开启减少动态效果时直接显示结果。
5. 在 4070 开发站核对中英文、手机布局、键盘选择、返回与转场。按[运行说明](../../README.md)执行构建及 `yarn check:portfolio`，其中包含四件变五件及跨页均分的测试。
