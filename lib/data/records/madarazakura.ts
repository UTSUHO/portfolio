import type { ProjectRecord } from './types'

export default {
  title: ['东方斑樱 · 汉化档案', 'Madarazakura · Localization'],
  summary: [
    '把中文译文放回游戏，是这次汉化遇到的技术难点。这里保留了汉化完成版、译文字典节选和参与者的分工记录。',
    'The technical challenge was getting the translated lines back into the game. This archive includes the Chinese release, excerpts from the text dictionary and the team credits.'
  ],
  edition: ['2015 · 日语 → 中文', '2015 · Japanese to Chinese'],
  role: ['游戏程序脱壳', 'Game executable unpacking'],
  chapters: [
    {
      id: 'scope',
      heading: [
        '原文能取出，译文却写不回去',
        'Why the translation could not go back in'
      ],
      paragraphs: [
        [
          '《东方斑樱》是以西行寺幽幽子为主角的东方 Project 同人射击游戏。部分日文直接写在游戏程序里。《汉化者小纪》记载，汉化组能提取这些文字，却没法用译文替换它们。',
          'Madarazakura is a Touhou Project fan shooter starring Yuyuko Saigyouji. Some Japanese text was embedded in the executable. The team’s notes describe how they could extract those lines but could not replace them.'
        ],
        [
          '2015 年，我负责给游戏程序脱壳。这样，汉化组就能把这部分日文替换成中文译文。',
          'In 2015, I unpacked the game executable so the team could replace that Japanese text with Chinese.'
        ]
      ]
    },
    {
      id: 'examples',
      heading: ['汉化包里的译文字典', 'The localization dictionary'],
      paragraphs: [
        [
          '以下三组日文原文和中文译文摘自汉化包中的 map.dic，保留了汉化组的用字和标点。',
          'These three entries from map.dic preserve the localization team’s wording and punctuation.'
        ]
      ],
      table: {
        columns: [
          ['类型', 'Text type'],
          ['日文原文', 'Japanese'],
          ['汉化组译文', 'Team translation']
        ],
        rows: [
          [
            ['界面', 'Interface'],
            ['残時間', '残時間'],
            ['剩余时间', '剩余时间']
          ],
          [
            ['对白', 'Dialogue'],
            ['『だめ？』', '『だめ？』'],
            ['『不行吗？』', '『不行吗？』']
          ],
          [
            ['叙述', 'Narration'],
            ['桜の満開を見ること叶わず。', '桜の満開を見ること叶わず。'],
            ['无法实现看到樱花盛开的愿望。', '无法实现看到樱花盛开的愿望。']
          ]
        ]
      }
    },
    {
      id: 'check',
      heading: ['《汉化者小纪》与完成版', 'Team credits and release'],
      paragraphs: [
        [
          '隔壁汉化组、喵玉汉化组的成员和其他参与者共同完成了汉化。随包附带的《汉化者小纪》列出了汉化和测试人员，也注明了符卡译名检查与通关存档的提供者。',
          'Members of the Gebi and Miaoyu localization groups worked alongside other contributors. The included project notes credit the localization team, playtesters, spell card translation reviewer and contributors who supplied save files.'
        ]
      ]
    }
  ],
  resource: {
    label: [
      '下载汉化完成版 · RAR · 92.4 MiB',
      'Download Chinese edition · RAR · 92.4 MiB'
    ],
    href: '/madarazakura.rar',
    download: true
  }
} satisfies ProjectRecord
