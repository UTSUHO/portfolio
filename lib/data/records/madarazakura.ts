import type { ProjectRecord } from './types'

export default {
  title: ['东方斑樱 · 汉化档案', 'Madarazakura · Localization'],
  summary: [
    '从界面、对白到符卡和说明书，记录术语怎样统一、译文怎样放回游戏检查，以及三类文本的不同约束。',
    'Follow terminology and in-game checks across menus, dialogue, spell cards and the manual, with three examples from the localization.'
  ],
  edition: ['2019–2021 · 日语 → 中文', '2019–2021 · Japanese to Chinese'],
  role: ['团队汉化协调', 'Localization coordination'],
  chapters: [
    {
      id: 'scope',
      heading: ['同一个词要在几处出现', 'One term across several surfaces'],
      paragraphs: [
        [
          '《东方斑樱》是一款借鉴《斑鸠》黑白切换机制的纵版射击游戏。玩家要在密集的弹幕中辨认当前形态和弹色，留给界面文字的阅读时间很短。说明书需要说清楚的规则，在游玩时可能只够显示几个字。',
          'Madarazakura is a vertical shooter influenced by the polarity mechanic in Ikaruga. Reading a form and the color of incoming shots leaves little time for interface text. A rule that takes a paragraph in the manual may have room for only a few characters in play.'
        ],
        [
          '我参与协调汉化工作。团队把人名、符卡名和重复出现的术语集中记录，再对照菜单、剧情和说明书，避免同一对象在不同文件里出现互相冲突的叫法。',
          'I helped coordinate the localization. Our team kept names, spell cards and recurring terms together, then checked them across menus, dialogue and the manual to keep references consistent.'
        ]
      ]
    },
    {
      id: 'examples',
      heading: ['把三类文本放在一起复核', 'Reviewing three kinds of text'],
      paragraphs: [
        [
          '界面要放得下，叙述要保留信息出现的次序，对白还要听得出人物的迟疑。下面保留日文和团队中文译文，便于直接比较。',
          'Interface labels have to fit. Narration depends on when information arrives. Dialogue needs a recognizable voice. These examples retain both the Japanese source and the team’s Chinese text.'
        ]
      ],
      table: {
        columns: [
          ['原文', 'Japanese'],
          ['译文', 'Chinese'],
          ['复核重点', 'Review focus']
        ],
        rows: [
          [
            ['残時間', '残時間'],
            ['剩余时间', '剩余时间'],
            [
              '三字变四字，检查计时数字旁的留白。',
              'Check clearance beside the timer after gaining a character.'
            ]
          ],
          [
            ['『だめ？』', '『だめ？』'],
            ['『不行吗？』', '『不行吗？』'],
            [
              '保留省略的主语，让语气由前后句补足。',
              'Keep the subject implicit and let the exchange supply the tone.'
            ]
          ],
          [
            ['桜の満開を見ること叶わず。', '桜の満開を見ること叶わず。'],
            ['无法实现看到樱花盛开的愿望。', '无法实现看到樱花盛开的愿望。'],
            [
              '否定提前到句首，遗憾比花开的画面更早出现。',
              'Moving the negation forward puts the loss before the blossom.'
            ]
          ]
        ]
      }
    },
    {
      id: 'check',
      heading: ['从词表回到画面', 'From the glossary to the game'],
      paragraphs: [
        [
          '团队用 Python 脚本提取和回填文本。修改后核对差异，再回到游戏里看截图。文字表里只有字符串，实际画面还能看出数字遮挡、换行位置和临近控件的间距。',
          'The team used Python scripts to extract and repack text. After reviewing changes, we checked screenshots in the game. Strings alone cannot show clipped numbers, line breaks or the space between controls.'
        ],
        [
          '界面检查完还要回到说明书，确认玩家照着说明能在游戏里找到同名项目。档案附有中文汉化包。封面插图是为作品集绘制的概念图。',
          'Finally, a reader following the manual should find the same names in the game. This file includes the Chinese localization package. The cover is a concept illustration created for the portfolio.'
        ]
      ]
    }
  ],
  resource: {
    label: [
      '下载中文汉化包 · RAR · 92.4 MiB',
      'Download Chinese patch · RAR · 92.4 MiB'
    ],
    href: '/madarazakura.rar',
    download: true
  }
} satisfies ProjectRecord
