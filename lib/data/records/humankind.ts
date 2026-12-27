import type { ProjectRecord } from './types'

export default {
  title: ['Humankind · 评测原文导读', 'Humankind · Reading guide'],
  summary: [
    '按页查阅 25 页中文报告。从时代切换的城市命名问题，读到第 20 页提出的改名方案。',
    'Navigate the 25-page Chinese review by page, from cultural shifts and city names to the proposed redesign on page 20.'
  ],
  edition: ['2021 · 中文 PDF · 25 页', '2021 · Chinese PDF · 25 pages'],
  role: ['撰写与分析', 'Author and analyst'],
  chapters: [
    {
      id: 'pages',
      heading: ['按问题查找原文', 'Find a passage'],
      paragraphs: [
        [
          '报告先定义术语和目标玩家，再对照同类 4X 游戏分析系统。后半部分按问题的影响范围分类，并给出可能的改动。下列页码对应原始 PDF，点击后在新标签页打开。',
          'The report defines its terms and audience, then compares systems across 4X games. The second half groups problems by their effects and proposes changes. The links open the original Chinese PDF at the corresponding page in a new tab.'
        ]
      ],
      pages: [
        [3, ['引言与术语定义', 'Introduction and terminology']],
        [5, ['目标玩家和竞品比较', 'Audience and competitors']],
        [7, ['市政轮盘、事件与意识形态', 'Civics, events and ideology']],
        [8, ['战斗系统', 'Combat']],
        [9, ['时代划分与里程碑', 'Eras and milestones']],
        [14, ['游戏体验中的问题', 'Problems during play']],
        [16, ['文化与城市命名的割裂', 'Cultural shifts and city names']],
        [20, ['解决方案', 'Proposed changes']],
        [21, ['流行性调查', 'Popularity survey']],
        [24, ['总结与参考文献', 'Conclusion and references']]
      ]
    },
    {
      id: 'city',
      heading: ['一次换代，三套地名', 'Three cultures on one map'],
      paragraphs: [
        [
          '第 16 页用周、凯尔特和高棉举例。玩家每个时代都能换文化，建城时系统却只从当下文化的名称池里抽取地名。回看地图，几个时代的选择会以不同的命名习惯同时出现。',
          'Page 16 follows a sequence of Zhou, Celtic and Khmer cultures. A player can switch culture at each era, but a city takes its name from the pool active at its founding. The map ends up carrying several naming traditions at once.'
        ],
        [
          '第 20 页给出的设想是保留每座城市在名称池里的编号。换文化时，让玩家决定要不要按相同编号从新名称池里取名。这样，保留旧名和改名都能成为有意的选择。这是报告里的设计建议。',
          'The proposal on page 20 keeps each city’s index in its name pool. At an era change, the player could opt into the names at those same indices in the next pool. Both keeping and changing a name become deliberate choices. This is a design proposal in the review.'
        ]
      ]
    },
    {
      id: 'cases',
      heading: ['问题要在哪一层解决', 'Matching each problem to a remedy'],
      paragraphs: [
        [
          '第 14 至 20 页把阻断进程、缺乏提示、系统结构和数值平衡分开讨论。例如失去宗教领袖地位时缺少提示，与城市数量超限后的影响力惩罚，虽然都让人措手不及，改动的位置却不同。',
          'Pages 14–20 separate progression blockers, missing guidance, structural problems and balance. Losing religious leadership without warning and crossing a city limit can both feel abrupt, but they call for changes in different systems.'
        ]
      ],
      table: {
        columns: [
          ['原文位置', 'Passage'],
          ['现象', 'Observation'],
          ['文中建议', 'Proposal']
        ],
        rows: [
          [
            ['P. 14–15', 'P. 14–15'],
            [
              '战斗轮可能阻断进一步操作。',
              'A battle round can block progress.'
            ],
            [
              '提供全军撤离以结束战斗轮的选项。',
              'Allow a full retreat to end the round.'
            ]
          ],
          [
            ['P. 16', 'P. 16'],
            [
              '宗教领袖易主时缺少预告。',
              'A change in religious leadership lacks warning.'
            ],
            ['在变化发生前补充引导。', 'Show guidance before the change.']
          ],
          [
            ['P. 17–20', 'P. 17–20'],
            [
              '城市数量超限后影响力受到惩罚。',
              'Excess cities reduce influence.'
            ],
            ['重新评估惩罚公式。', 'Revisit the penalty formula.']
          ]
        ]
      }
    }
  ],
  resource: {
    href: '/Humankind.pdf',
    label: ['打开完整报告 · PDF', 'Open full report · PDF']
  }
} satisfies ProjectRecord
