# Rei Utsuho · 像素工作室

用 Next.js App Router、React 和 TypeScript 构建的双语个人网站。首页默认使用中文，根据访客当地时间选择场景，底栏可直接切换八个地点。电脑、占星仪或符石打开工程与图形，棋盘、黑猫和书本分别打开游戏设计、猫的收藏和论文工作。

[导航框架与返回路径](./docs/portfolio-redesign/navigation-review.md) · [设计方案](./docs/portfolio-redesign.md) · [实施计划](./docs/portfolio-redesign/implementation-plan.md) · [验收记录与截图](./docs/portfolio-redesign/verification.md)

## 本地运行

使用 Node.js 26.x 或 24.x、Yarn Classic 1.22.22 和仓库内的 `yarn.lock`。

```sh
yarn install --frozen-lockfile
yarn dev
```

在 [localhost:4070](http://localhost:4070) 打开工作室。开发和构建都通过项目脚本使用 webpack。日常只保留这一个带热更新的开发服务。在 Windows 上重定向开发日志时，请写入系统临时目录，以免占用 `.next` 下的文件导致构建清理失败。以下命令检查构建结果，不额外启动服务。

```sh
yarn lint
yarn tsc --noEmit
yarn build
yarn check:portfolio
```

`check:portfolio` 读取本次构建结果，核对 52 个基础地址和每篇笔记的中文正文地址，同时检查资料库收录范围、工作室展示与档案之间的链接、笔记发布状态、章节与阅读进度、资源、旧网址、简历隔离与动画几何。变更路由、作品数量或编排时，同步检查 [验收脚本](./scripts/check-portfolio.mjs) 中的预期值。

## 地址和入口

| 中文 | 英文 | 内容 |
| --- | --- | --- |
| `/` | `/en` | 工作室，可直达 `#engineering`、`#games` 和 `#collection` |
| `/library` | `/en/library` | 全部 15 件作品的唯一目录。默认非商用创作，可切换到工作与商用。网格分页，列表一次展开本组全部结果 |
| `/projects/[id]` | `/en/projects/[id]` | 15 个工作室项目页，包括 9 个工作项目和 6 件非商用创作。旧编号保留前导零 |
| `/library/[slug]` | `/en/library/[slug]` | 独立收录 6 份档案，可查阅实现细节、规则表、原稿和译例 |
| `/papers` | `/en/papers` | NKW，添加 `?paper=stage` 可直达 STAGE |
| `/notes` 和 `/notes/[slug]` | `/en/notes` | 两个目录共用中文标题、摘要和正文。英文界面保留目录筛选，正文只在 `/notes/[slug]` 提供 |
| `/ai-training-showcase` | `/en/ai-training-showcase` | 训推平台独立演示 |

简历只在 `/resume` 下提供，两种语言在页内切换。该页面不进入站点地图、公开导航和语言互链，带有 `noindex` 和 `no-referrer`。知道地址的人仍可阅读。公开页面禁止导入完整履历或在链接中记录简历来源。

### 从工作室到档案

从桌面物件进入[工作室项目页](./app/_works/WorkPage.tsx)。工作室、各领域模块和阅读页共用[页面外框](./app/_shared/Chrome.tsx)，底部导航依次提供[资料库](http://localhost:4070/library)和[笔记](http://localhost:4070/notes)。四个领域的切换按钮保留在子页面的底部导航上方。

资料库按作品标识列出所有作品，封面和标题直达工作室展示，同一条目下的「档案」直达详细资料。原 `/projects` 与 `/en/projects` 永久重定向至同语言资料库，旧分组、列表模式和条目参数仍可用。

[猫的收藏](http://localhost:4070/#collection)与藏品详情的上一件、下一件共用[收藏架清单](./lib/data/collection.ts)。调整藏品顺序只改这份清单。当前依次展示《东方斑樱》、Touhou M-1 和《1984》书衣。

以 [SRPG 手册](http://localhost:4070/projects/srpg) 为例，访客可以切换技能、翻页和查看战斗演示。页尾的「查阅档案」打开[学院与战斗规则](http://localhost:4070/library/srpg)，按章节查课程、先修条件和走位对照。从档案返回手册时会保留页码和选择。

[目录](./app/library/_components/library-index.tsx)从作品清单生成，按项目 ID 关联[独立档案](./app/_archive/ProjectFile.tsx)。新增作品时可以先只做展示，等有可供查阅的材料再单独注册档案。对外分享主地址时可以省略记录来源、视图和筛选条件的查询参数。

## 内容维护

### 写日记

在 [content/diary](./content/diary/README.md) 写普通 Markdown，指定一篇交给 Agent 按[日记整理规则](./docs/agent/diary-to-notes.md)整理。原稿默认由 Git 忽略。笔记只制作中文稿。目录、正文、相关链接和站点地图都来自同一份显式注册的数据。

七篇旧笔记保留在 [notebook](./lib/data/notebook) 和 [content/notes](./content/notes)，均已撤出[发布清单](./lib/data/notes.ts)。待作者提供原稿后再整理。重用旧网址时，同步从[临时跳转清单](./lib/data/withdrawn-notes.js)移除对应条目。

### 页面数据

| 位置 | 用途 |
| --- | --- |
| [works.ts](./lib/data/works.ts) 和 [contributions.ts](./lib/data/contributions.ts) | 作品标识、名称、分组、目录短摘要、详情版式及阅读顺序 |
| [projects.ts](./lib/data/projects.ts) 和 [plates.ts](./lib/data/plates.ts) | 工程案例、职责、技术决策与图示标注 |
| [games.ts](./lib/data/games.ts) 和 [collection.ts](./lib/data/collection.ts) | [游戏选作和收藏架](./docs/portfolio-redesign/module-expansion.md)的展示顺序、双语短名、演示和封面 |
| [manuals.ts](./lib/data/manuals.ts) 和 [journals.ts](./lib/data/journals.ts) | 工作室游戏手册和译例 |
| [library.ts](./lib/data/library.ts) 和 [records](./lib/data/records) | 资料库独立清单、双语档案、资料表、折面和原始文件链接 |
| [research.ts](./lib/data/research.ts) 和 [resume.ts](./lib/data/resume.ts) | 论文用于研究页与简历，履历数据只由简历服务端入口读取 |
| [notes.ts](./lib/data/notes.ts) 和 [notebook](./lib/data/notebook) | 发布清单与中文笔记，字段见 [NoteEntry](./lib/data/types/notes.ts) |
| [app/_studio](./app/_studio)、[app/_art](./app/_art) 和 [public/studio](./public/studio) | 桌面状态、Canvas 特效、制图组件和分层素材 |
| [app/_shared](./app/_shared) 和 [lib/locale.ts](./lib/locale.ts) | 字标、语言、公共外框、返回路径和选项同步 |

`content/projects`、`content/library` 和 `content/notes` 保存历史版本。正式页面从上表中的内容模块取值。跨类型关联在 [服务端](./lib/data/related.server.ts) 解析，构建时校验目标。历史稿件转换方式保留在 [docs/harness](./docs/harness)。API-Disruptor 的原稿、记录与截图在 [docs/archive](./docs/archive/api-disruptor)，旧址兼容由 [next.config.js](./next.config.js) 处理。

### 工作室图层与动效

在 [schedule.js](./app/_studio/schedule.js) 的 `schedule` 数组里维护各时段的起始小时和候选地点。按访客设备的日历日期轮换，同一天同一时段刷新保持不变，跨时段避开连续重复。页面在时段交界、重新显示或重新获得焦点时校时。手动选择地点后，本标签页固定显示该地点，点「自动」恢复轮换。

| 当地时间 | 自动候选地点 |
| --- | --- |
| 00:00–05:00 | 星月魔塔、霓虹都市、赛博雨城 |
| 05:00–09:00 | 雪山观测站、英灵殿长厅 |
| 09:00–14:00 | 海港发射场、环形栖居地 |
| 14:00–17:00 | 环形栖居地、海港发射场、英灵殿长厅 |
| 17:00–20:00 | 落日工坊 |
| 20:00–24:00 | 赛博雨城、星月魔塔、霓虹都市 |

首页用 `sessionStorage` 保留主题模式、标记、暂停状态和首次开机标记。窄屏可左右滑动查看工作台，触屏长按物件可预览。首次开机使用 250 帧原始线稿，进入物件使用独立的 1 秒摆臂动画，转动一整圈后网格原位交接。系统偏好减少动态效果时直接显示静帧。只有替换原始几何序列时才需要运行 `yarn pack:boot`，它会在校验通过后更新 `public/studio/boot.bin`。普通构建直接使用已生成的数据。

[场景配置](./app/_studio/scenes.ts) 统一使用 1672 × 941 坐标。每套[图层](./public/studio/scenes)都包含远景 `vista`、室内背景 `room`、窗框 `frame`、桌面 `desk`、灯 `lamp`、猫 `cat`、工程设备 `engineering`、游戏桌 `games` 和书 `papers`。赛博雨城的右侧台灯单独使用 `taskLight`。窗外动效在室内层后方。缩小或移走某件物品会露出后面的空桌面或背景。

同轮廓、同尺寸、同动效的换图可以直接替换对应 WebP。若轮廓或位置改变，将新素材放入 `public/studio`，在对应主题的 `assemble` 第四个参数里仅覆盖该物件。例如给赛博雨城换一只猫时，可以这样写。

```ts
cyber: assemble('cyber', cyber, [257, 407, 178, 146], {
  cat: { src: '/studio/my-cat.webp', rect: [94, 153, 219, 75] }
})
```

`rect` 按左、上、宽、高排列。`hit` 可单独指定热区，工程设备的 `screen` 指定开机与转场起点，二者默认使用素材边界。覆盖物件默认关闭旧图专属动效，原位置和轮廓兼容时可加 `animated: true`。光效见 [effects](./app/_studio/effects) 与 [painter.js](./app/_studio/painter.js)。

整套重新切图时准备同尺寸的有物件原画和移除物件后的空景底图，在 [scripts/studio](./scripts/studio) 更新路径，运行 `node scripts/studio/pack.mjs <主题键> <原画> <空景底图> [独立远景]`。省略独立远景时会保留原有高清远景。传入远景时按窗户比例居中裁切，保留原生像素。脚本写出 WebP 和[图层坐标](./app/_studio/geometry)。构建和部署只使用仓库内的切图与坐标。`yarn check:portfolio` 会检查图层尺寸、透明度和移除物件后的背景覆盖。

八个场景共用[高清远景导出规则](./scripts/studio/vista.mjs)。远景源图按 2560 像素宽的工作台检查，居中裁边留 3% 余量。近景使用无损 WebP。显示时按落日工坊的 [836 × 471 像素网格](./app/_studio/grid.ts) 对齐远景、近景和动效，静态图层只在载入后采样一次。换构图时同步核对桥面、航标、星光与月亮的位置。

雪山观测站、海港发射场、落日工坊和霓虹都市共享工坊物件的基础轮廓。单独替换某个工坊的物件可给 `workshop` 传入第二个参数，格式同上面的 `assemble` 示例。各地的[室内装饰](./app/_studio/effects/workshopInterior.js)和[桌面物件细节](./app/_studio/effects/workshopProps.js)随原物件一同启停。

## Vercel

在项目的 **Settings → Build and Deployment → Node.js Version** 选择 `26.x`，这样没有版本声明的旧提交也能使用 Node 26。当前 [package.json](./package.json) 的 `engines.node` 允许 24.x 和 26.x，按 [Vercel 的版本选择规则](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)使用 26.x。

沿用 [vercel.json](./vercel.json) 和仓库构建脚本，无需运行时数据服务。可在构建环境中设置 `NEXT_PUBLIC_SITE_URL` 为正式站点的绝对根地址。未设置时依次使用 `VERCEL_PROJECT_PRODUCTION_URL`、`VERCEL_URL` 和 `http://localhost:4070` 生成 canonical、语言互链及站点地图。发布注意事项见[验收记录](./docs/portfolio-redesign/verification.md)。
