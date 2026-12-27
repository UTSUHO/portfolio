# Rei Utsuho · 像素工作室

用 Next.js App Router、React 和 TypeScript 构建的双语个人网站。首页保留像素工作台，电脑、棋盘、黑猫和书本分别打开工程图纸、游戏手册、个人收藏和论文工作。默认使用中文和中午的海上发射港。

[设计方案](./docs/portfolio-redesign.md) · [实施计划](./docs/portfolio-redesign/implementation-plan.md) · [验收记录与截图](./docs/portfolio-redesign/verification.md)

## 本地运行

使用仓库内的 `yarn.lock`。本次验证使用 Node.js 24.18.0 和 Yarn Classic 1.22.22。

```sh
yarn install --frozen-lockfile
yarn dev
```

在 [localhost:4070](http://localhost:4070) 打开工作室。开发和构建都通过项目脚本使用 webpack。日常只保留这一个带热更新的开发服务。以下命令检查构建结果，不额外启动服务。

```sh
yarn lint
yarn tsc --noEmit
yarn build
yarn check:portfolio
```

`check:portfolio` 读取本次构建结果，核对 58 个公开地址、相邻作品、笔记章节、资源、旧网址、简历隔离与动画几何。变更路由、作品数量或编排时，同步检查 [验收脚本](./scripts/check-portfolio.mjs) 中的预期值。

## 地址和入口

| 中文 | 英文 | 内容 |
| --- | --- | --- |
| `/` | `/en` | 工作室，可直达 `#engineering`、`#games` 和 `#collection` |
| `/projects` | `/en/projects` | 非商用与工作项目分册，可切换代表作和完整列表 |
| `/projects/[id]` | `/en/projects/[id]` | 9 个工作项目，保留旧编号的前导零 |
| `/library` 和 `/library/[slug]` | `/en/library` 和 `/en/library/[slug]` | 7 件非商用创作，Pix 在电脑和黑猫两处共用同一详情 |
| `/papers` | `/en/papers` | NKW，添加 `?paper=stage` 可直达 STAGE |
| `/notes` 和 `/notes/[slug]` | `/en/notes` 和 `/en/notes/[slug]` | 7 篇笔记，两种语言共享 `#section-1` 等锚点 |
| `/ai-training-showcase` | `/en/ai-training-showcase` | 训推平台独立演示 |

简历只在 `/resume` 下提供，两种语言在页内切换。该页面不进入站点地图、公开导航和语言互链，带有 `noindex` 和 `no-referrer`。知道地址的人仍可阅读。公开页面禁止导入完整履历或在链接中记录简历来源。

## 内容维护

| 位置 | 用途 |
| --- | --- |
| [lib/data/works.ts](./lib/data/works.ts) | 作品标识、名称、分组、代表作、详情版式及阅读顺序 |
| [projects.ts](./lib/data/projects.ts) 和 [plates.ts](./lib/data/plates.ts) | 工程案例、职责、技术决策与图示标注 |
| [library.ts](./lib/data/library.ts)、[manuals.ts](./lib/data/manuals.ts) 和 [journals.ts](./lib/data/journals.ts) | 资料库元数据、游戏手册和译例 |
| [research.ts](./lib/data/research.ts) 和 [resume.ts](./lib/data/resume.ts) | 论文用于研究页与简历，履历数据只由简历服务端入口读取 |
| [notes.ts](./lib/data/notes.ts) 和 [content/notes](./content/notes) | 索引配中文 Markdown，英文正文放在 `en/` 下的同名文件，两版章节一一对应 |
| [app/_studio](./app/_studio)、[app/_art](./app/_art) 和 [public/studio](./public/studio) | 桌面状态、Canvas 特效、制图组件和分层素材 |
| [app/_shared](./app/_shared) 和 [lib/locale.ts](./lib/locale.ts) | 字标、语言、公共外框、返回路径和选项同步 |

`content/projects` 和 `content/library` 保留项目原稿。正式页面从上表中的内容模块取值。跨类型关联在 [服务端](./lib/data/related.server.ts) 解析，构建时校验目标。历史稿件转换方式保留在 [docs/harness](./docs/harness)。API-Disruptor 的原稿、记录与截图在 [docs/archive](./docs/archive/api-disruptor)，旧址兼容由 [next.config.js](./next.config.js) 处理。

首页用 `sessionStorage` 保留时段、暂停状态和首次开机标记。点击或键盘激活物件进入，触屏可长按预览。系统偏好减少动态效果时直接显示静帧。只有替换原始几何序列时才需要运行 `yarn pack:boot`，它会在校验通过后更新 `public/studio/boot.bin`。普通构建直接使用已生成的数据。

## Vercel

沿用 [vercel.json](./vercel.json) 和仓库构建脚本，无需运行时数据服务。可在构建环境中设置 `NEXT_PUBLIC_SITE_URL` 为正式站点的绝对根地址。未设置时依次使用 `VERCEL_PROJECT_PRODUCTION_URL`、`VERCEL_URL` 和 `http://localhost:4070` 生成 canonical、语言互链及站点地图。发布注意事项见[验收记录](./docs/portfolio-redesign/verification.md)。
