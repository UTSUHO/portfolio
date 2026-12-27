import type { ProjectRecord } from './types'

export default {
  title: ['诗之蜜酒 · 原型与试玩', 'Mead of Poetry · Playtests'],
  summary: [
    '一张诗句卡兼有文字和资源两种用途。从选牌到三节诗的胜负条件，记录三十场试玩中玩家最常停下来的地方。',
    'Each card supplies both a line and a resource. Follow a draft through the three-stanza finish and see where players paused during 30 playtests.'
  ],
  edition: ['2–4 人 · 桌游原型', '2–4 players · Tabletop prototype'],
  role: ['规则与卡牌设计', 'Rules and card design'],
  chapters: [
    {
      id: 'starting-point',
      heading: ['同一张牌，读两遍', 'Reading the same card twice'],
      paragraphs: [
        [
          '原型把北欧和中国神话里的意象做进一百二十多张诗句卡。每位玩家扮演一名诗人，角色能力各有侧重。选牌时既要读句子，也要清点手里的灵感、记忆和眷顾。',
          'The prototype draws on Norse and Chinese mythology for more than 120 verse cards. Each player is a poet with a distinct ability. Drafting means reading a line while taking stock of Inspiration, Memory and Favor.'
        ],
        [
          '例如「The raven’s wing」带来一点记忆。为了这点记忆留下它，下一句就得考虑怎样接住渡鸦的意象。资源上的选择也改变了最后念出来的诗。',
          '“The raven’s wing” provides one Memory. Keep it for that point, and the next line has to find its place beside the raven. A resource decision changes the poem that players eventually read aloud.'
        ]
      ]
    },
    {
      id: 'round',
      heading: ['一轮的四次判断', 'Four decisions in a round'],
      paragraphs: [
        [
          '每轮从挑选诗句开始。玩家编排韵律，检查组合能否触发修辞效果，最后结算完成的诗节。第一位完成三节诗的玩家获胜。',
          'A round starts with drafting, moves through meter and poetic devices, and ends with scoring completed stanzas. The first player to finish three stanzas wins.'
        ]
      ],
      table: {
        columns: [
          ['阶段', 'Phase'],
          ['需要读懂的信息', 'What the player needs to read']
        ],
        rows: [
          [
            ['选牌', 'Draft'],
            [
              '这行诗能提供哪种资源？手里的句子还缺什么？',
              'Which resource comes with this line? What is missing from my hand?'
            ]
          ],
          [
            ['编排', 'Arrange'],
            [
              '这行诗该放在哪里，才能与手牌组成韵律？',
              'Where does this line fit the meter of my other cards?'
            ]
          ],
          [
            ['修辞', 'Invoke'],
            [
              '现在的组合是否满足条件？何时结算效果？',
              'Does this combination qualify, and when does the effect resolve?'
            ]
          ],
          [
            ['结算', 'Score'],
            [
              '这一节是否写完？距离第三节还差几步？',
              'Is this stanza complete? How close am I to the third?'
            ]
          ]
        ]
      }
    },
    {
      id: 'tests',
      heading: ['把试玩中的停顿写进下一版', 'Turning pauses into revisions'],
      paragraphs: [
        [
          '三十场试玩里，玩家愿意反复选词、比较诗句。停顿集中在修辞效果的发动时机。有人已经摆好了组合，却还要翻规则确认能不能发动。',
          'Across 30 sessions, players liked comparing lines and choosing words. The recurring hesitation came at the moment of activation. Even with the combination on the table, players went back to the rules to check it.'
        ],
        [
          '下一轮准备分别测试三项调整。重画触发图标，让条件留在牌面上。把常查的规则收进速查表。减少起手牌，观察第一次选牌能否更顺利。三项都还在改版计划中。',
          'Three changes are planned for further testing. Redrawn icons will put triggers on the card. A reference sheet will keep common rules in reach. A smaller starting hand will test whether the first choice becomes easier.'
        ]
      ]
    }
  ]
} satisfies ProjectRecord
