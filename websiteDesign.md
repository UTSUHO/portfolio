# Industrial Design System — 实现规范（单一事实源）

> **本文档从 v2 当前实现反向提炼，与代码保持 1:1 映射。**
> 当文档与代码冲突时，以代码为准（色彩的唯一事实源是 `app/globals.css` 的 `@theme`），并同步修复本文档。
> 适用范围：v2 站点。v1（main 分支）不在本文档范围。

---

## 1. 设计定位与原则

**风格定位**：工业系统控制台 / 蓝图 / 工程档案（industrial console / blueprint / archive）。

**核心手法**：

- **表面（surface）定义层级**：白 `#ffffff` / 深 `#13181d` / 强调红 `#f84532` 三种表面交替构建页面，不靠阴影、渐变、圆角。
- **等宽字体主导信息层级**：标签、状态、索引一律 `font-mono uppercase tracking-wider`。
- **`//` 前缀标记**：所有面板/区块标题使用 `{'//'} LABEL` 形式（JSX 中必须包成表达式，否则触发 `react/jsx-no-comment-textnodes`）。
- **`mix-blend-mode: difference`**：跨背景文字与装饰线（区块标题、左侧边栏 1px 分隔线）用反色混合保证可读性。
- **克制使用强调色**：accent 红只出现在选中态、指示点、进度、时间线节点、悬停反馈。

**明确不做**：无暗色模式、无主题切换、无渐变/发光/阴影、自定义组件无圆角（shadcn 原语保留其默认小圆角）。

---

## 2. 色彩系统

唯一事实源：`app/globals.css` 的 `@theme`（Tailwind v4 CSS-first 配置，无 tailwind.config）。

### 2.1 原始层（Primitives，组件不直接引用）

| Token | 值 | 角色 |
|---|---|---|
| `--color-primitive-cream` | `#f5f5f3` | 保留的奶油色（当前未作为主背景） |
| `--color-primitive-white` | `#ffffff` | 主背景 / 面板 |
| `--color-primitive-black` | `#0a0a0a` | 主文字 / 反转背景（底部状态栏） |
| `--color-primitive-dark` | `#13181d` | 深色区块（showcase、library 区） |
| `--color-primitive-gray` | `#6b6b6b` | 次要文字 |
| `--color-primitive-border` | `#dcdcdc` | 主边框 |
| `--color-primitive-red` | `#f84532` | 强调色 |
| `--color-primitive-dark-grid` | `#1a1a1a` | 装饰网格 |
| `--color-primitive-dark-line` | `#333333` | 深色面板内分隔线 |

### 2.2 语义层（组件唯一入口）

| Token | 映射 | 用途 |
|---|---|---|
| `--color-bg` / `--color-bg-primary` | white | 页面背景 / 内容面板 |
| `--color-bg-invert` | black | 反转区块（底部状态栏） |
| `--color-bg-accent` | red | 强调背景（TabNav 选中态、PROJECT_LOGS 区块头） |
| `--color-text` / `--color-text-invert` / `--color-text-secondary` | black / white / gray | 三级文字 |
| `--color-accent` | red | 指示点、进度、悬停、选中 |
| `--color-border` | `#dcdcdc` | 浅色面板边框 |
| `--color-border-invert` | `#333333` | 深色面板边框 |
| `--color-grid` / `--color-subtle` | `#1a1a1a` / `#333333` | 装饰网格 / 弱化分隔线 |

### 2.3 规则

1. 组件只引用语义层；换肤只改 `@theme` 映射。
2. `SubSection` 内置语义色解析器（`resolveColor`），接受语义名或 `#hex` 直传。
3. Tailwind 类名直接使用：`bg-bg-primary`、`text-text-secondary`、`border-border`、`bg-accent` 等。

### 2.4 页面级用色分布（实测）

| 区域 | 背景 | 文字 |
|---|---|---|
| 全局 / 状态栏 / 面板 | white | black（次要 gray） |
| 底部状态栏 | black `#0a0a0a` | gray |
| 首页 SHOWCASE、LIBRARY 区块 | dark `#13181d` | white |
| 首页 PROJECT_LOGS 区块头 | red `#f84532` | black |
| 选中 Tab / 强调元素 | red | black/white 视背景 |

---

## 3. 字体排版

字体栈（`@theme`）：

```css
--font-sans: "Inter", system-ui, sans-serif;
--font-display: "Space Grotesk", system-ui, sans-serif;
```

加载：`app/layout.tsx` 通过 Google Fonts 引入（Inter 300–700，Space Grotesk 400–700）。等宽字体用 Tailwind 默认 `font-mono` 栈。

| 场景 | 规格 |
|---|---|
| Hero 姓名 | Space Grotesk 96px bold leading-none + `cursor-blink` 下划线 |
| 页面大标题 | `font-display text-4xl lg:text-5xl`（项目/库详情）；简历页 5xl/7xl |
| TabNav 标签 | 两行：`01` + `HOME`（text-3xl） |
| 面板/区块标签 | `text-xs font-mono uppercase tracking-wider`，`//` 前缀 |
| 正文 | 13–16px Inter，详情页正文 `text-base leading-[1.8]` |
| 辅助信息 | `text-text-secondary`，10–13px |

---

## 4. 布局骨架

### 4.1 全局结构（`app/layout.tsx`）

```text
┌64px┬──────────────────────────────────┐
│侧栏│  TopStatusBar (160px, absolute)   │
│固定│  SYSTEM.LOG │ TabNav / 鼠标坐标    │
│透明├──────────────────────────────────┤
│   │  main（内容区）                    │
│   │  ├ 首页：4 个 h-screen Section，   │
│   │  │  scroll-snap y mandatory        │
│   │  └ 子页面：PageShell 包裹          │
├────┤  BottomStatusBar (32px)           │
└────┴──────────────────────────────────┘
```

### 4.2 布局 Token（`@theme`）

```css
--height-status: 160px;   /* 顶部状态栏 */
--height-navbar: 160px;   /* TabNav 高度（与状态栏同高，TabNav 内嵌其中） */
--width-sidebar: 64px;    /* 左侧边栏 */
```

### 4.3 间距规则

- 所有区块/面板为左侧边栏留空：`padding-left: var(--width-sidebar)`（`Section`、`PageShell` 内联样式）。
- 子页面统一 `PageShell`：`paddingTop: calc(var(--height-status) + 1rem)`，内容 `max-w-screen-2xl mx-auto`。
- 面板拼接用 `gap-0` + 1px `border-border`，不用间距制造分隔。

### 4.4 首页滚动模型

`html { scroll-snap-type: y mandatory; scroll-behavior: smooth }`，4 个 `Section` 均为 `snap-start h-screen`。TabNav 的 HOME 在首页是锚点链接 `#dashboard`。

### 4.5 响应式

- 主断点 `lg`：边栏/进度条 `hidden lg:flex`；多列网格在移动端塌缩为单列。
- TabNav 小屏收进 base-ui Sheet（`side="bottom"`，NAVIGATION_MENU）。
- Library/Notes 索引的 280px 过滤列移动端堆叠到内容上方。

---

## 5. 壳层组件契约（`app/components/`）

| 组件 | 关键规格 |
|---|---|
| `TopStatusBar` | 160px，grid-cols-12；左格 `SYSTEM.LOG` + 6px 红方块；**首页右格**：`V 2.0.1` + 实时鼠标坐标（4 位补零，sm 以下隐藏）+ `DATE: yyyy.MM.dd`（zh-CN）+ `ONLINE` 红点；**子页面**：整格渲染 `TabNav` |
| `BottomStatusBar` | 32px 黑底，`SYS:STABLE / CPU:12% / MEM:4.2GB / UPTIME:99.9% / © REI UTSUHO`——全部为**装饰性静态值** |
| `TabNav` | 160px、grid-cols-6（5 tab + Sheet 按钮）；tab 为两行大字编号+标签；active=`bg-accent` |
| `SidebarVisual` | 64px 固定透明栏；竖排标签 `REI_UTSUHO_SYS // VISUAL_MODULE`；**仅 notes 详情页**渲染 READ 阅读进度条（3px 轨道 + 0/25/50/75/100 刻度 + 百分比）；另有 1px difference 白色分隔线 |
| `PageShell` | 子页面统一容器（见 4.3） |
| `Section`（`app/_components/`） | 首页全屏区块；`backgroundColor` 内联；`name` 可选 → 渲染 160px `// NAME` 反色标题；输出 `data-section-id` / `data-section-color`（预留钩子，当前无消费者） |
| `SubSection`（`app/_components/`） | 带 160px 标题栏的子区块：`// TITLE`（text-xl）+ 右侧 action/count（text-xs mono）；语义色 props（`backgroundColor` 接受 `bg`/`bg-primary`/`bg-invert`/`bg-accent` 或 hex） |

---

## 6. 通用组件契约（`app/components/`）

| 组件 | 契约要点 |
|---|---|
| `Panel` | `border bg-bg-primary` 容器；标题栏 **h-8**（32px）：8px 红方块（`redSquare`，默认开）+ mono 标题 + 右侧 count |
| `DataRow` | 48px 行（`h-12`）：灰色 index + 标题 + 右侧 category/year；`hover:pl-6` 位移反馈；可选 `marker`/children 插槽 |
| `Divider` | 1px 横线，`invert` 切换 `border-subtle` |
| `FadeIn` | IntersectionObserver 入场；`direction: up/in/left` + `delay` |
| `StatNumber` | 可见时数字滚动计数（rAF） |
| `SkillBar` | 可见时 accent 进度条动画到 `level` |
| `Timeline` | 左侧竖线 + 12px accent 方块节点；条目 `FadeIn direction="left"` 逐级延迟 100ms |
| `TocPanel` | 滚动监听（`scrollY+200`）高亮当前 heading；默认标题 `CONTENTS` |
| `RelatedLinks` | 消费 `RelatedRef[]`（`"type:key"`），服务端解析（`lib/data/related.server.ts`），标签 `PROJECT/ARCHIVE/NOTE`；空引用不渲染 |
| `PaginationBar` | 页码条 |
| `HeroCarousel` | embla 轮播（最多 5 张 slide），lucide 箭头 |

**shadcn 原语**（`components/ui/`，base-nova 风格，底座是 `@base-ui/react` 而非 radix）：`button`（cva 变体，保留 rounded-lg）、`sheet`（base-ui Dialog 包装）、`carousel`（embla）。新增原语时注意与工业风 token 对齐。

---

## 7. 页面模式

| 路由 | 结构与数据 |
|---|---|
| `/` | 4 个 Section：**dashboard**（白；左 4 列 identity：96px 姓名 / `< Digital IronSmith />` / RESEARCH FIELD / TECH STACK；右 8 列：LineSequenceScene + TabNav）→ **showcase**（`#13181d`；`// WORK_SHOWCASE` 头 + WorkShowcase 三项目轮播，各配定制 SVG 管线动画：agent-platform / cad-annotation / ai-training）→ **terminal**（白；左 ExperienceSection 含 `// SKILLS`；右红底 `// PROJECT_LOGS`）→ **library**（`#13181D`；左 LIBRARY 最新 7 条，右 LATEST NOTES 最新 7 条） |
| `/projects` | `Panel title="WORKS"` + `DataRow` 列表；数据 `lib/data/projects.ts` |
| `/projects/[id]` | Hero：12 列 5/7（左：meta 六宫格 TYPE/ROLE/STATUS/DATE/DURATION/TECH；右：`ProjectPlaceholderWebGL` 586 行独立 three.js 场景）→ PROBLEM/SOLUTION 双栏 → ARCHITECTURE（`ArchitectureDiagram`，flow 支持 Mermaid）→ CHALLENGES 编号列表 → OUTCOME → `RelatedLinks`。SSG（`generateStaticParams` + `dynamicParams=false`） |
| `/library` | `grid-cols-[280px_1fr]`：左 `LibraryFilters`（category/type/status）；右 `LibraryHero`（12 列 4/5/3）+ `LibrarySortBar` + grid/list 切换（grid: 1/sm:2/xl:4 列，gap-0 拼边） |
| `/library/[slug]` | `grid-cols-[1fr_280px]`：左 Detail Hero（40/60：标题+`LibraryMetaTable` / `TechnicalHeroVisual`——`heroSlides` 支持 image/mermaid，由 `content/library/{slug}.md` 的 `##` 分节构建时渲染，最多 5 张）+ sections 正文（5 种 variant：`prose/pillars/architecture/constraints/outcome`，`section-renderer.tsx` 分发）；右 `RelatedLinks` + `BottomArchiveNav` |
| `/notes` | 同 library 的 280px+1fr 骨架；`NotesListRow`（封面/日期/分类/摘要/阅读时长）+ `PaginationBar` |
| `/notes/[slug]` | `article grid-cols-[1fr_280px]`：`NoteReader`（标题 titleZh 优先 → `CoverImage` → `ArticleMeta` → `ArticleLead` → `NoteMarkdown`）+ 右侧 `TocPanel`；正文构建时从 `content/notes/{slug}.md` 读取（marked，heading 注入 slug id，保留中文）；左侧边栏出现 READ 进度条 |
| `/resume` | 12 列 6/6 双段：HELLO Hero + `SkillBar`（SKILL MATRIX）；PROFILE 三列行 + `Divider` + `Timeline`；数据 `lib/data/resume.ts`（`experience` 简表 + `experienceProfiles` 分组详表 + `skills`） |
| `/ai-training-showcase` | 独立 client 页（336 行）：SVG GPU 利用率条带（train/inference）+ K8s 架构 glyph + 调度管线，CSS module 驱动；无外部链接 |

---

## 8. 视觉与动效

### 8.1 WebGL 线条序列（首页 Hero，`lib/webgl/`，~1300 行）

数据源：Blender Geometry Nodes 导出（`/data/line_sequence_classified.json`，250 帧，源对象 Cube），11 种 edge role → 8 种材质（primary_ring / secondary_ring / inner_ring / hub_line / connection_line / long_connection / annotation_line / debug_unknown）。

管线：`loadLineSequence` → `normalizeLineSequence`（补全字段、按 role 建 edgeGroups）→ `createMaterialSystem`（每 role 一个 LineBasicMaterial + RoleControls：visible/opacity/lineRatio/color，`evenPick` 均匀抽稀）→ `buildInterpolatedFrameGroup`（每 role 预分配全帧最大边数的 LineSegments buffer）→ `LineSequencePlayer`（accumulator 定步长逐帧写 position + `setDrawRange`；**无帧间插值**，"Interpolated" 为历史命名）。

React 桥（`line-sequence-scene.tsx`）：RAF delta 钳制 50ms；`visibilitychange` 暂停；`fitSequenceToCamera` 全帧 box-fit；卸载完整 dispose。

- `specimen` 模式 → `TechnicalSpecimenOverlay`：透视网格地板 + 扫描线 + 伪坐标 + 节点/边计数 HUD。
- `showDebug` → `LineSequenceDebugOverlay`：per-role 实时控件。

### 8.2 WORK_SHOWCASE SVG 管线动画

`useSvgFlowAnimation`（IntersectionObserver 触发）+ GSAP + anime.js 缓动；标记图形由 `cad-marker.tsx` / `pipeline-marker.tsx` 提供。`project-card.tsx` 预留 "future WebGL mount slot"。

### 8.3 CSS 动效工具类（`globals.css` `@layer utilities`）

`fade-up`（12px/0.5s）、`fade-in`（0.5s）、`fade-left`（-8px/0.5s）、`divider-expand`（scaleX/0.6s）——均靠 `.is-visible` 触发（`FadeIn` 用 IO 添加）。`cursor-blink`：1s step-end 闪烁。

### 8.4 微交互

`transition-colors duration-150` 悬停变色；`DataRow hover:pl-6`；链接悬停箭头变 accent；滚动条：黑色 thumb、悬停 accent、零圆角（`.scrollbar-system` 为 6px 细条）。

---

## 9. 内容与数据映射

三层管线（详见 `docs/harness/cross-type-references.md` 与各 conversion harness）：

```text
docs/data/PROJECT_ARCHIVE/*.MD   原始归档
content/{projects,notes,library}/*.md   canonical 镜像（人在这里编辑）
lib/data/{projects,notes,library}.ts    硬编码数据模块（站点实际读取）
```

- **projects / library**：元数据与正文全部硬编码于 TS。
- **notes**：元数据硬编码；正文构建时从 md 读取（`lib/markdown.ts` → `getNoteContent`，SSG）。frontmatter 由 `lib/markdown.ts` 的**手写解析器**处理（不使用 gray-matter）。
- **library 详情 hero slides**：构建时从 `content/library/{slug}.md` 的 `##` 分节渲染（`getLibraryVisualSlides`，最多 5 张）。
- **跨类型引用**：`related: [{ type, key }]`（`"project:06" / "library:pix" / "note:xxx"`），`related.server.ts`（`server-only`）解析；当前 33 条引用零死链。
- **预留字段**：`Project.visualType`（`wireframe/network/voxel/shader`）已定义未消费——预留给项目页 WebGL 视觉；`PlayerState.subFrame` / `getCachedFrameCount()` 为播放器遗迹。
- ⚠️ **维护陷阱**：改 `content/*.md` 后必须同步对应 `lib/data/*.ts` 条目，否则页面不更新。

---

## 10. 设计原则与反模式

**应该做**：语义 token、12 列网格、1px `border-border` 拼合、`//` 标签（JSX 中写 `{'//'}`）、`text-text-secondary` 弱化、difference 混合处理跨背景文字、IO 驱动的轻量入场动效。

**不应该做**：直接写死色值（绕开语义层）；大面积 accent 背景（除 PROJECT_LOGS 这类刻意的强调区块）；渐变/阴影/发光；自定义组件加圆角；破坏 64px 边栏 + 160px 状态栏骨架；引入暗色模式而不改 `@theme` 映射层。

---

## 11. 概念 → 代码映射表

| 设计概念 | 实现位置 |
|---|---|
| 色彩 token | `app/globals.css` `@theme` |
| 字体加载 | `app/layout.tsx`（Google Fonts） |
| 全局骨架 | `app/layout.tsx` + `app/components/{status-bar,tab-nav,sidebar-visual,page-shell}.tsx` |
| 首页区块 | `app/page.tsx` + `app/_components/section.tsx`、`sub-section.tsx` |
| WebGL Hero | `app/_components/line-sequence-scene.tsx` + `lib/webgl/*` + `public/data/line_sequence_classified.json` |
| SHOWCASE | `app/_components/showcase/*`（work-showcase / visuals / markers / use-*-animation） |
| 通用组件 | `app/components/*`（见 §6） |
| shadcn 原语 | `components/ui/*` + `components.json` + `lib/utils.ts`（cn） |
| 数据模块 | `lib/data/*`（+ `lib/data/types/*`） |
| Markdown 管线 | `lib/markdown.ts` |
| 内容规范 | `docs/harness/*.md` |
| 滚动/入场动效 | `globals.css` utilities + IO（fade-in / stat-number / skill-bar / toc-panel / timeline） |

---

## 12. 文档索引

| 文档 | 状态 |
|---|---|
| `websiteDesign.md`（本文档） | **权威规范（canonical）** |
| `docs/harness/cross-type-references.md`、`project-markdown-conversion.md`、`library-markdown-conversion.md` | 有效——内容转换工作流 |
| `docs/agent/blueprint/industrial_site_blueprints/**` | 历史蓝图——library/notes 模块的建设指南，已完成；其中 `shared/01-design-system.md` 的 token 已被实现取代 |
| `docs/agent/blueprint/prototype/**`、`showcase/**` | 历史蓝图——各页面/区块建设指南 |
| `docs/agent/line_sequence_agent_md/**` | 有效——WebGL 线条序列系统的建设文档 |
| `docs/agent/PROJECT_MD_CONVERSION_GUIDE.md`、`webgl_industrial_architecture_agent_spec.md`、`animepipeline/index.md`、`library-refactor/*` | 历史工作记录 |
| `docs/agent/websiteDesign.md` | 已废弃（指向本文档的指针） |
| `sidebar-visual-design.md` | 预留方案——侧栏颜色联动未实装 |
