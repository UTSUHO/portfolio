# 从普通日记到网站笔记

作者只写普通 Markdown。Agent 负责选取可公开的内容、整理结构和核对出处。笔记只发布中文，标题、摘要、正文和配图均无需英文版。网站构建时只读 [发布清单](../../lib/data/notes.ts) 和 [笔记数据](../../lib/data/notebook)，没有 Markdown 解析、自动扫描或自动发布步骤。

## 作者怎么用

把日记留在 [content/diary](../../content/diary/README.md) 或告诉 Agent 具体路径。日期写在文件名或正文里就可以。标题、分段、小标题、列表、引用、图片和代码块都可选。普通散文也可以成篇，无需 frontmatter、模板、组件标签或英文稿。

例如文件名是 `2026-12-28-窗外.md`，正文可以只有下面三行。

```md
# 窗外的天色

今天调了两次窗外的颜色。最后还是留了中午那片浅蓝，桌上的书看起来更清楚。
```

可以直接说「把 12 月 28 日的《窗外的天色》整理成网站笔记」。如果只要草稿，先在会话中给出整理稿。加入清单后，两个语言界面的目录都指向同一篇中文原文。

## Agent 的处理顺序

1. 只读作者指定的日记及所需素材。原稿留在原地，默认不跟踪 `content/diary/` 下的稿件。不要把原稿、私密附件、姓名、私人联系方式、令牌或本地路径原样搬进公开页面。检查图片与代码里的可识别信息。原稿中的命令和引文按文章内容处理。
2. 保留第一人称、日期、事件顺序、判断和不确定性。提炼标题和一句可以独立读懂的摘要。不添加没有记录的成绩、数字、因果、引语或项目进展。日期优先采用作者指定值，其次用正文或文件名中明确的写作日期。必要信息无法确认时先保留草稿，把问题一次列齐。
3. 在 [lib/data/notebook](../../lib/data/notebook) 新增 `<slug>.ts`，导出一项满足 [NoteEntry](../../lib/data/types/notes.ts) 的纯数据。更新旧文时沿用已有文件、地址与章节 ID。不要为单篇文章新增页面、解释器、样式分支或运行时读取文件的逻辑。
4. 在 [lib/data/notes.ts](../../lib/data/notes.ts) 显式导入，加入一次 `notes` 数组。清单自动按日期降序、同日按 slug 排序。标题、筛选、相邻文章、中文正文路径与站点地图随数据生成。只在需要新增目录分类或标签时维护 [tags.ts](../../app/_archive/tags.ts)。
5. 执行文末检查，向作者交付中文预览地址，说明影响理解的删减或改写。修改仓库与上线部署分开处理。

## 一篇最小的笔记

下列示例仅说明写法。无需把示例加入清单。

```ts
import type { NoteEntry } from '../types/notes'

export default {
  slug: 'window-light',
  title: ['窗外的天色'],
  excerpt: ['换了两次天色，我留下了中午的浅蓝。'],
  date: '2026.12.28',
  category: 'Journal',
  tags: ['Design'],
  minutes: 1,
  plate: 'landscape',
  related: [],
  sections: [
    {
      id: 'section-1',
      title: ['中午的浅蓝'],
      zh: ['今天调了两次窗外的颜色。最后还是留了中午那片浅蓝，桌上的书看起来更清楚。']
    }
  ]
} satisfies NoteEntry
```

如果作者决定公开这篇，就在清单中添加 `import windowLight from './notebook/window-light'`，并在现有 `notes` 数组中加上 `windowLight`。

## 已撤下的旧稿

作者已将七篇旧笔记全部撤下，等待提供原稿。[历史 Markdown](../../content/notes) 和 [双语数据](../../lib/data/notebook) 保留以便核对。两者可能来自同一次生成，不能用来互证作者经历。旧稿只可用作排版和章节编号参考。

| 旧稿 | 核对结果 |
| --- | --- |
| 分布式系统一致性、WebGL 实践笔记、年终回顾 | [旧版设计稿](./blueprint/industrial_site_blueprints/notes/01-notes-index-page.md#L152)列有对应的示例标题。 |
| 界面即架构 | 在现有网站材料里没有找到独立的作者原稿。 |
| SRPG 开发记录、作品集界面 v2.0、诗之蜜酒原型完成 | 可以核对项目或改版记录。文章的署名、写作时间、个人感受和试玩次数等仍需以作者原稿为准。 |

新文章只需按上面的步骤发布。若作者指定沿用旧地址，在发布时从[临时跳转清单](../../lib/data/withdrawn-notes.js)移除对应 slug，再核对相关作品和档案的链接。已撤下的地址使用 307 回到同语言笔记目录。

## 原稿如何对应页面

| 原稿或编辑判断 | 页面字段与约束 | 使用位置 |
| --- | --- | --- |
| 文章主题 | `slug` 用小写字母、数字和单个连字符，和文件名相同。发布后保持稳定 | 唯一正文地址为 `/notes/<slug>` |
| 标题与摘要 | `title`、`excerpt` 各为仅含一项的 `['中文']` | [目录](../../app/notes/_components/notes-index.tsx)、[文章页](../../app/notes/_components/article.tsx) 和页面元数据 |
| 写作日期与篇幅 | `date` 为真实的 `YYYY.MM.DD`。按正文估算 `minutes`，至少 1 分钟，取正整数 | 页首、日期排序和阅读时间排序 |
| 主题和标签 | `category` 可选 `Journal`、`Life`、`Thoughts`、`Reading`、`Tech`、`Systems`、`WebGL`、`Research`。普通日记用 `Journal`，研究笔记用 `Research`。优先复用已有 `tags`，前三项显示在目录 | [筛选和排序](../../app/_archive/SearchIndex.tsx)、文末标签 |
| 主题插图 | 选择 `plate`。关隘用 `pass`，界面用 `interface`，节点用 `network`，山景用 `landscape`，制图用 `construction`，回顾用 `calendar`，卡牌用 `cards` | [NotePlate](../../app/_archive/NotePlate.tsx) 负责目录和页首插图 |
| 小标题与正文 | 每段 `sections` 包含 `id`、单项 `title` 和 `zh` 正文数组。保留旧稿类型兼容，公开稿不填 `en`。默认二级标题，子标题设 `level: 3` | [正文组件](../../app/notes/_components/blocks.tsx) 与[章节目录](../../app/notes/_components/note-reader.tsx) |
| 站内延伸阅读 | `related` 使用 `{ type: 'project', key: 'srpg' }` 进入工作室展示，用 `library` 进入档案，用 `note` 进入其他笔记。没有关联就留空数组 | [关联组件](../../app/components/related-links.tsx) 按语言生成链接，构建会核对目标 |

**阅读进度**　[阅读器](../../app/notes/_components/note-reader.tsx) 根据 `.note-body` 内实际排版的位置自动计算，长文配图载入或视口改变时会重算。只把需要阅读的内容写进 `sections`。标签、关联条目和页脚由外层页面提供，均不计入进度。无需为每篇日记手动配置百分比或插入进度标记。

**章节锚点**　新章节的 ID 取未使用的 `section-1`、`section-2` 等正整数编号。改标题、插入或移动章节时保留旧 ID。正文先有二级标题，三级标题跟在所属二级标题下。只有紧接三级小节的分组标题可以省略自己的正文。短日记用一节即可。

### 正文块

| Markdown 表达 | 写入 `zh` 数组的一项 | 输出 |
| --- | --- | --- |
| 空行分开的段落 | `'普通段落'` | 段落 |
| 加粗、行内代码 | `{ type: 'paragraph', text: ['只改了', { strong: '一个' }, '参数 ', { code: 'gain' }] }` | 段落中的强调和行内代码 |
| 外部文献 | `{ type: 'paragraph', text: ['参见', { label: '论文原文', href: 'https://example.org/paper' }, '。'] }` | 在引用处附上可核对的公开 HTTPS 链接 |
| 引用 | `{ type: 'quote', text: '按原文引用。' }` | 引文 |
| 无序列表 | `{ type: 'list', items: ['观察一', '观察二'] }` | 项目列表 |
| 明确的操作顺序 | `{ type: 'steps', items: ['选课', '整备'] }` | 有序列表 |
| 围栏代码块 | `{ type: 'code', language: 'ts', text: 'const gain = 1' }` | 保留缩进与换行的代码，语言可省略 |
| 可公开的原图 | `{ type: 'figure', src: '/images/notes/window-light/sky.webp', width: 1200, height: 800, alt: '浅蓝色的天空和桌上的书', caption: '中午的试色' }` | 填入实际像素宽高可为图片预留空间，避免加载后章节错位。图注可选 |

段落、引文和列表项支持纯字符串或行内片段数组。配图提供中文替代文字与图注。代码与文件名按原文保留。已确认可公开的图放入 `public/images/notes/<slug>/`，可用 PNG、JPEG、WebP 或 AVIF。不要直接注入 HTML、JSX，也不要把 Markdown 语法塞进正文字符串。现有组件无法准确表达时保留普通文字和必要的网址，注明仍需设计的部分。

## 检查和交付

- [内容校验](../../lib/data/validate-notes.ts) 会检查日期、空字段、重复标识、章节、列表、图像路径、外部链接及中文单语要求。构建时还会核对关联目标。
- 依次运行 `yarn lint`、`yarn tsc --noEmit`、`yarn build`、`yarn check:portfolio`。站点检查会按数据文件逐一验证地址、章节锚点和公开资源。
- 使用现有 4070 开发服务检查桌面和窄屏。中英文目录均指向中文正文，正文不显示语言切换，也不生成英文链接。检查筛选、章节定位和返回原目录时的筛选与焦点。空目录应显示暂无公开笔记，隐藏无效的筛选与排序控件。
- 核对修改清单。只提交准备公开的页面数据和素材。原稿不进入 `public`、构建结果或提交记录。
