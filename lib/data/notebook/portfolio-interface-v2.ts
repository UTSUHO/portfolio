import type { NoteEntry } from '../types/notes'

export default {
  slug: 'portfolio-interface-v2',
  title: ['作品集界面 v2.0 上线', 'Portfolio Interface v2.0 Deployed'],
  excerpt: [
    '我把作品集从 Chakra UI 和 Pages Router 迁移到 Tailwind CSS 和 App Router。用网格、边框和语义颜色重新组织内容。',
    'Moving the portfolio from Chakra UI and the Pages Router to Tailwind CSS and the App Router. A look at the grid, borders and color choices behind the redesign.'
  ],
  date: '2026.06.01',
  category: 'Systems',
  tags: ['Portfolio', 'Next.js', 'TailwindCSS', 'System'],
  minutes: 5,
  plate: 'interface',
  related: [],
  sections: [
    {
      id: 'section-1',
      title: ['01 / 为什么重建', '01 / Why I rebuilt the site'],
      zh: [
        '上一版网站依赖组件库，很多布局决定在组件内部就已经做完了。重建时，我从边框、网格和字号开始，逐块排布页面。最后得到的界面很像一块控制面板。',
        {
          type: 'quote',
          text: '作品集本身也是一套系统，负责呈现我做过的其他系统。'
        }
      ],
      en: [
        'The previous version relied on component libraries that abstracted layout decisions away. This version rebuilds every surface from borders, grids, and type scale. The result is an interface that behaves like an industrial control panel.',
        {
          type: 'quote',
          text: '"A portfolio is a system for presenting systems."'
        }
      ]
    },
    {
      id: 'section-2',
      title: ['02 / 语义颜色 Token', '02 / Semantic color tokens'],
      zh: [
        '组件只引用表示用途的变量。具体的颜色值留在全局主题中。以后想给网站换一种配色，可以从改主题开始，组件里的颜色引用都能保留。',
        {
          type: 'code',
          language: 'css',
          text: '--color-bg: var(--color-primitive-white);\n--color-text: var(--color-primitive-black);\n--color-accent: var(--color-primitive-red);'
        }
      ],
      en: [
        'All components reference semantic variables. Primitive colors live only in the global theme. This keeps the door open for future themes without rewriting components.',
        {
          type: 'code',
          language: 'css',
          text: '--color-bg: var(--color-primitive-white);\n--color-text: var(--color-primitive-black);\n--color-accent: var(--color-primitive-red);'
        }
      ]
    },
    {
      id: 'section-3',
      title: ['03 / 网格布局', '03 / Grid layout'],
      zh: [
        '我给每页都铺了一个十二列的网格，列与列之间没有留白。用面板和边框划分区域。左侧栏和顶部状态栏固定下来，内容就有了稳定的参照位置。'
      ],
      en: [
        'Every page uses a 12-column grid with zero gutters. Panels and borders create structure on the page. The left sidebar and top status bar are fixed, leaving the content area as a stable coordinate system.'
      ]
    },
    {
      id: 'section-4',
      title: ['04 / 接下来', '04 / Next steps'],
      zh: [
        '基础结构已经稳定。下一步想把项目详情和笔记写得更完整，也为不同的交互状态补上细节。'
      ],
      en: [
        'The foundation is stable. I want to develop the project pages, articles and interactions in more depth.'
      ]
    }
  ]
} satisfies NoteEntry
