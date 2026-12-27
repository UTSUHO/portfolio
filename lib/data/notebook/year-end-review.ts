import type { NoteEntry } from '../types/notes'

export default {
  slug: 'year-end-review',
  title: ['年终回顾与下一年的打算', 'Year-End Review & Next Intentions'],
  excerpt: [
    '一年将尽时，把做过的事、没做完的事和想开始的事摊在桌上，看看注意力都去了哪里。',
    'At the end of the year I laid out what I had shipped, what was still unfinished and what I wanted to start. Where had my attention gone?'
  ],
  date: '2024.12.31',
  category: 'Journal',
  tags: ['Reflection', 'Planning', 'Life'],
  minutes: 5,
  plate: 'calendar',
  related: [],
  sections: [
    {
      id: 'section-1',
      title: ['01 / 做过的事', '01 / What I shipped'],
      zh: [
        '今年交付的长期项目比我预想得多。作品集重做了一轮，几个内部平台完成交付，AI 训推平台的仪表盘也有了第一个稳定版本。每个项目都在提醒我养成同一个习惯，先写清楚接口约定，再写组件。'
      ],
      en: [
        'I shipped more long-term projects than expected this year. I rebuilt my portfolio, delivered several internal platforms and shipped the first stable version of an AI training and inference dashboard. Each project reinforced the same habit. Write down the interface contract before writing the component.'
      ]
    },
    {
      id: 'section-2',
      title: ['02 / 没做完的事', '02 / What I left unfinished'],
      zh: [
        '有些实验停在了实验阶段。网状网络原型整理到一个合适的节点就归档了。桌游进入了修订阶段，美术方向还没开始做。能在这些地方停下来，说明我开始知道怎么取舍。'
      ],
      en: [
        'Some experiments stayed experiments. The mesh network prototype reached a clean checkpoint but was archived before production. The board game entered revision but not art direction. Knowing when to stop was part of learning to set priorities.'
      ]
    },
    {
      id: 'section-3',
      title: ['03 / 想开始的事', '03 / What I want to start'],
      zh: [
        '下一年我想做几件事。',
        {
          type: 'list',
          items: [
            '读到一个有趣的想法，尽快动手验证。',
            '更经常地发表短技术笔记。',
            '把同时进行的个人项目减半。',
            '多花时间在节奏本就缓慢的事物上，比如回合制游戏、长文和印刷品。'
          ]
        }
      ],
      en: [
        'I have four aims for next year.',
        {
          type: 'list',
          items: [
            'Keep a tighter loop between reading and building.',
            'Publish shorter technical notes more often.',
            'Reduce the number of active side projects by half.',
            'Spend more time with systems that are slow by design, including turn-based games, long essays, printed objects.'
          ]
        }
      ]
    },
    {
      id: 'section-4',
      title: ['04 / 结语', '04 / Closing thoughts'],
      zh: ['做计划时，对我最有用的是把自己愿意放下的事情清楚地写出来。'],
      en: [
        'My most useful planning tool is a clear statement of what I’m willing to let go.'
      ]
    }
  ]
} satisfies NoteEntry
