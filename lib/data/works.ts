import {
  pathFor,
  type Copy,
  type Domain,
  type Locale,
  type Scope
} from '@/lib/locale'

type Format = 'drawing' | 'manual' | 'journal' | 'jacket' | 'review'
export type Work = {
  id: string
  year: number
  title: Copy
  field: Copy
  intro: Copy
  domain: Exclude<Domain, 'papers'>
  scope: Scope
  format: Format
}

const engineering: Copy = ['软件工程', 'Engineering']
const graphics: Copy = ['计算机图形学', 'Computer graphics']
const game: Copy = ['游戏设计', 'Game design']
const translation: Copy = ['日中翻译', 'JA–ZH translation']
function project(
  id: string,
  year: number,
  title: Copy,
  intro: Copy,
  field: Copy = engineering
): Work {
  return {
    id,
    year,
    title,
    intro,
    field,
    scope: 'work',
    domain: 'engineering',
    format: 'drawing'
  }
}

// The index contains public summaries only. The individual pages load their own body copy.
export const professional: Work[] = [
  project(
    '14',
    2026,
    ['智能体开发平台', 'AI Agent Workbench'],
    [
      '我负责工作台的前端架构与集成，让开发者从浏览器连接 K8s 容器，调用智能体并查看执行结果。',
      'I designed and integrated the web frontend so developers can connect to agents in Kubernetes containers and inspect their work.'
    ]
  ),
  project(
    '15',
    2026,
    ['Agent 聚合网关', 'Agent Gateway'],
    [
      '我负责容器内聚合网关的架构设计。网关向智能体转发请求，把回复和工具调用实时送回工作台。',
      'I designed the architecture of a gateway that forwards requests to the agent inside the container and streams replies and tool calls back to the workbench.'
    ]
  ),
  project(
    '11',
    2025,
    ['CAD 模型面片标注工具', 'CAD Face Annotator'],
    [
      '我用 Three.js 实现模型拾取和分组，让工程师可以直接在浏览器里选中面片、命名并导出标注。',
      'I used Three.js to let engineers select, name and export groups of CAD faces in the browser.'
    ],
    graphics
  ),
  project(
    '12',
    2025,
    ['工热所 CAD 特征识别', 'CAD Feature Recognition'],
    [
      '从 STEP 文件到识别实验，我负责确定技术路线，和研究生逐步验证模型能读到哪些几何信息。',
      'I set the technical direction for CAD feature recognition and guided experiments on geometry extracted from STEP files.'
    ],
    graphics
  ),
  project(
    '13',
    2025,
    ['超算云运维管理平台', 'HPC Cloud Operations'],
    [
      '我负责前端架构和任务拆分，指导五名研究生在紧张的交付周期内协作完成平台。',
      'I designed the frontend and mentored five graduate students as we shipped a cloud operations platform on a tight schedule.'
    ]
  ),
  project(
    '10',
    2024,
    ['AI 训推平台', 'AI Training & Inference'],
    [
      '我负责前端交付。迁移构建工具后，开发服务器的启动时间从约三分钟缩短到约二十秒。',
      'I led frontend delivery and cut dev server startup from about three minutes to twenty seconds by migrating the build system.'
    ]
  ),
  project(
    '09',
    2024,
    ['国家级应急信息报送系统', 'Emergency Reporting System'],
    [
      '从紧急支援到接手维护，我逐项排查历史缺陷，修复信息展示和图形渲染问题。',
      'I moved from incident support to maintaining a national reporting system, tracing defects in the data views and renderer.'
    ]
  ),
  project(
    '08',
    2023,
    ['小易云桌面', 'Xiaoyi Cloud Desktop'],
    [
      '我用 GTK3 开发桌面客户端，并在 macOS 和 Linux 上搭建面向 Windows 的交叉编译流程。',
      'I built a GTK3 desktop client and set up cross-compilation for Windows on macOS and Linux.'
    ]
  ),
  project(
    '06',
    2022,
    ['Isbahn 开发者平台', 'Isbahn Developer Platform'],
    [
      '我和一位后端同事利用工余时间搭建内部开发工具，在同一处配置路由、生成代码、查阅接口文档。',
      'A colleague and I built an internal tool in our spare time for route configuration, code generation and API documentation.'
    ]
  )
]
export const personal: Work[] = [
  {
    id: 'pix',
    year: 2026,
    scope: 'personal',
    field: engineering,
    format: 'drawing',
    domain: 'engineering',
    title: ['Pix · 个人工具', 'Pix · CLI'],
    intro: [
      '独立开发命令行工具，让 Pi 在 WSL2 和 Docker 之间切换环境后继续同一会话。',
      'I built a CLI that keeps a Pi session going when you switch between WSL2 and Docker.'
    ]
  },
  {
    id: 'srpg',
    year: 2026,
    scope: 'personal',
    field: game,
    format: 'manual',
    domain: 'games',
    title: ['SRPG', 'SRPG'],
    intro: [
      '我们两人用 Godot 独立开发这款战棋游戏。玩家在学院选课、整备技能，再带队挑战森林关隘。',
      'We’re a two-person indie team building a tactical RPG in Godot. Choose courses, equip skills and lead a squad through the forest pass.'
    ]
  },
  {
    id: 'mead-of-poetry',
    year: 2023,
    scope: 'personal',
    field: game,
    format: 'manual',
    domain: 'games',
    title: ['诗之蜜酒', 'Mead of Poetry'],
    intro: [
      '把诗句做成手牌。既能拼成诗节，也能为下一次创作提供资源。',
      'A tabletop game where lines of poetry become cards. Play them in a stanza or spend them on your next verse.'
    ]
  },
  {
    id: 'touhou-m1-comedy-series',
    year: 2021,
    scope: 'personal',
    field: translation,
    format: 'journal',
    domain: 'collection',
    title: ['Touhou M-1 字幕', 'Touhou M-1 Subtitles'],
    intro: [
      '参与日语喜剧字幕的翻译和校对，调整每句字幕的出入点，让观众跟得上包袱。',
      'I translated and proofread subtitles for Japanese comedy, adjusting cues to keep the punchlines on time.'
    ]
  },
  {
    id: 'humankind',
    year: 2021,
    scope: 'personal',
    field: ['游戏评论', 'Game criticism'],
    format: 'review',
    domain: 'games',
    title: ['《Humankind》测评与分析', 'Humankind · A review'],
    intro: [
      '从文化更替、名望和历史叙事读一局文明的演进。',
      'Tracing how culture changes, fame and historical storytelling shape a civilization over a single game.'
    ]
  },
  {
    id: '1984-dust-jacket-design',
    year: 2020,
    scope: 'personal',
    field: ['视觉设计', 'Visual design'],
    format: 'jacket',
    domain: 'collection',
    title: ['《1984》书衣设计', '1984 · Dust jacket'],
    intro: [
      '新媒体设计课个人作品。翻动书衣，看同一个人影如何穿过封面和封底。',
      'An individual project for New Media Design. Follow one running figure across both sides of a book jacket.'
    ]
  },
  {
    id: 'madarazakura',
    year: 2019,
    scope: 'personal',
    field: translation,
    format: 'journal',
    domain: 'collection',
    title: ['《东方斑樱》汉化', 'Madarazakura'],
    intro: [
      '参与协调《东方斑樱》的汉化。这款东方 Project 同人游戏以西行寺幽幽子为主角。',
      'I helped coordinate the Chinese localization of Madarazakura, a Touhou Project fan game starring Yuyuko Saigyouji.'
    ]
  }
]
export const works = [...professional, ...personal]
export function workById(id: string) {
  const item = works.find(w => w.id === id)
  if (!item) throw new Error('Unknown work: ' + id)
  return item
}
export function workPath(lang: Locale, work: Work) {
  return pathFor(lang, '/projects/' + work.id)
}
// Editorial order is independent of both publication date and the full list.
export const features = {
  personal: ['pix', 'mead-of-poetry', 'madarazakura'],
  work: ['11']
} as const
