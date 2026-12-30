# 工作室导航框架

[工作室](./previews/studio-index.jpg) · [手机导航](./previews/studio-mobile-nav.jpg) · [游戏设计](./previews/games-sidebar.jpg) · [猫的收藏](./previews/collection-three.jpg) · [资料库](./previews/library-index.jpg) · [笔记撤稿前的目录](./previews/notes.jpg)

**模块展示精选，资料库收录全部作品。** 从工作室点物件就能看作品。工作室、各领域、资料库和笔记共用底部导航，右侧依次是「资料库」和「笔记」。每件作品在资料库中只占一条，已有独立材料的作品在同一条下方提供「档案」。

## 01　入口与去向

```mermaid
flowchart LR
    H["工作室 /"]
    E["电脑 · 工程与图形"]
    G["棋盘 · 游戏设计"]
    C["黑猫 · 猫的收藏"]
    L["资料库 /library"]
    W["作品展示 × 15"]
    F["详细档案 × 6"]
    D["训推平台演示"]
    H --> E
    H --> G
    H --> C
    H --> B["共用底部导航"]
    B --> L
    E -->|2 件| W
    G -->|2 件| W
    C -->|3 件| W
    W <-->|项目 10| D
    L -->|封面或标题| W
    L -->|档案| F
    W <-->|有独立材料时| F
    H -->|书本| P["论文工作"] --> X["arXiv ↗"]
    B --> N["笔记 /notes"] --> T["笔记正文"]

    classDef scene fill:#dcefed,stroke:#247872,color:#143a37
    classDef index fill:#e9e8ff,stroke:#655bbb,color:#2c2662
    classDef content fill:#f8f8f5,stroke:#747873,color:#262b2c
    class E,G,C,P scene
    class L,N index
    class W,F,T,D,X content
```

图中只画主要路径。工程模块还有带分组的「查看全部」，详见下表。三个场景均为首页状态。电脑、棋盘和黑猫共展示七件作品。

| 在哪里 | 访客能选什么 | 去向 |
| --- | --- | --- |
| 电脑 `/#engineering` | CAD 面片标注、智能体开发平台 | 进入对应展示。「查看全部」打开资料库的工作项目列表 |
| 棋盘 `/#games` | 诗之蜜酒、SRPG | 在[选作清单](./module-expansion.md)切换，试翻卡牌或切换技能后进入手册 |
| 黑猫 `/#collection` | 东方斑樱、Touhou M-1 字幕、《1984》书衣 | 三件藏品直接进入展示。收藏架下方保留领域栏和共用底部导航 |
| 页脚 `/library` | 非商用创作 6 件、工作与商用 9 件 | 默认非商用。网格每页 4 件，列表展开当前分组的全部匹配项 |
| 书本 `/papers` | NKW、STAGE | 切换论文、阅读原文 |
| 页脚 `/notes` | 按分类、标签筛选笔记 | 进入中文正文，可定位章节、前往关联作品或返回原语言目录 |

## 02　从哪里进入，就回到哪里

```mermaid
flowchart LR
    C["猫的收藏"] -->|选东方斑樱| W["东方斑樱展示"]
    W -->|查阅档案| F["东方斑樱档案"]
    F -. 返回作品 .-> W
    W -. 返回猫的收藏 .-> C
    L["资料库 · 已筛选"] -->|点档案| A["SRPG 档案"]
    A -->|工作室展示| P["SRPG 手册"]
    P -. 返回档案 .-> A
    A -. 回到档案按钮 .-> L
    L -->|点封面| S["SRPG 手册"]
    S -. 回到封面 .-> L
    classDef index fill:#e9e8ff,stroke:#655bbb,color:#2c2662
    classDef scene fill:#dcefed,stroke:#247872,color:#143a37
    class L index
    class C scene
```

同一份 SRPG 手册画在两条路径中，用来比较不同来路的返回按钮。实线表示进入，虚线表示页首返回或 Esc。浏览器后退仍走历史记录。

| 来路 | 页内返回 | 保留的状态 |
| --- | --- | --- |
| 场景 → 作品 | 原模块 | 所选作品、工程标记或游戏演示 |
| 猫的收藏 → 藏品 → 上一件或下一件 | 返回当前藏品所在的收藏架位置 | 按架上顺序翻阅，始终带 `from=collection`。从资料库进入时回到资料库 |
| 资料库 → 作品 | 资料库中的作品封面 | 分组、筛选、排序、视图、页码和焦点 |
| 资料库 → 档案 | 资料库中的档案按钮 | 同上，焦点定位到档案 |
| 作品 → 档案 → 返回 | 原作品 | 保留展示页状态和上一级来路。此时不重复显示「工作室展示」 |
| 档案 → 作品 → 返回 | 原档案 | 保留查档来路。此时不重复显示「查阅档案」 |
| 资料库 → 项目 10 → 演示 | 项目 10，再回资料库 | 原分组和页码 |
| 笔记目录 → 正文（有公开文章时） | 原笔记列表 | 标签、分类、排序、视图和条目定位 |

从筛选后的资料库进入作品关联链接或翻阅相邻档案时，返回定位到起初点开的条目。没有来路的作品链接按所属模块或资料库分组返回。档案与笔记直达链接回各自目录。

## 03　路由与兼容

- 每种语言有 26 个基础地址。工作室、资料库、笔记目录、论文和演示各一页，另有 15 页作品展示和 6 份详细档案。英文版使用 `/en` 前缀。每篇公开笔记只增加一个中文正文地址。英文目录中的标题和摘要沿用中文，从该目录进入时通过 `indexLang=en` 保留返回位置。
- 原 `/projects`、`/en/projects` 分别以 308 转到同语言的资料库。保留查询参数，兼容旧的 `view=list` 和 `from=projects`。单件作品仍在 `/projects/[id]`。
- `/library/api-disruptor` 以 307 直接转到资料库。`/library/codequeen` 以 308 转到 SRPG 档案。七篇[已撤下的笔记](../../lib/data/withdrawn-notes.js)和旧别名 `/notes/project-queen-plan-phase` 均以 307 转到笔记目录。英文版同样处理。
- `/resume` 仅可通过地址直达，保持 noindex、无公开入链、排除站点地图。简历可单向进入作品与资料库。404 提供中英文工作室入口。

## 04　内容明细

**猫的收藏按[架上顺序](../../lib/data/collection.ts)翻阅**，从东方斑樱到 Touhou M-1，再到《1984》书衣。首尾不循环。中间的计数只表示架上位置，不能点击。从资料库或档案进入的作品不显示收藏切换条。下表列出各组作品，以及档案和笔记的翻阅顺序。

| 路由 | 内容顺序 |
| --- | --- |
| `/projects/[id]` 工作与商用 | 14 智能体开发平台 → 15 Agent 聚合网关 → 11 CAD 面片标注 → 12 CAD 特征识别 → 13 超算云运维 → 10 AI 训推平台 → 09 应急报送 → 08 小易云桌面 → 06 Isbahn |
| `/projects/[id]` 非商用 | SRPG → 诗之蜜酒 → Touhou M-1 → Humankind →《1984》→ 东方斑樱 |
| `/library/[slug]` | SRPG → 诗之蜜酒 → Touhou M-1 → Humankind →《1984》→ 东方斑樱 |
| `/notes/[slug]` | 按[公开清单](../../lib/data/notes.ts)中的日期倒序排列 |

| 局部入口 | 实际去向 |
| --- | --- |
| 作品内容中指定的关联入口 | 14 ↔ 15、11 ↔ 12、08 ↔ 06、13 ↔ 09、SRPG ↔ 诗之蜜酒、Touhou M-1 ↔ 东方斑樱。翻阅条已有同一目标时，期刊页首不再重复。10 ↔ `/ai-training-showcase` |
| 笔记与作品 | [智能体工作台的网关架构与会话恢复](../../lib/data/notebook/agent-session-recovery.ts) → 14 智能体开发平台、15 Agent 聚合网关 |
| 未与相邻档案重合的延伸阅读 | 诗之蜜酒 → Humankind，Touhou M-1 ↔ 东方斑樱，《1984》→ 诗之蜜酒，东方斑樱 → SRPG |
| 外部与文件出口 | 论文原文、Humankind 的 PDF 与页码、《1984》原图、东方斑樱汉化完成版 |

**代码核对**　[工作室](../../app/_studio/Studio.tsx) · [场景](../../app/_studio/DomainPage.tsx) · [公共导航](../../app/_shared/Chrome.tsx) · [返回状态](../../app/_shared/location.ts) · [资料库目录](../../app/library/_components/library-index.tsx) · [分组与筛选](../../app/_archive/SearchIndex.tsx) · [作品外框](../../app/_works/WorkFrame.tsx) · [作品与档案互链](../../app/_shared/recordLinks.ts) · [档案与笔记返回](../../app/_archive/ArchiveShell.tsx) · [档案正文](../../app/_archive/ProjectFile.tsx) · [笔记正文](../../app/notes/_components/article.tsx) · [站点地图](../../app/sitemap.ts) · [旧址](../../next.config.js)
