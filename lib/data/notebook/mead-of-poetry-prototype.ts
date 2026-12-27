import type { NoteEntry } from '../types/notes'

export default {
  slug: 'mead-of-poetry-prototype',
  title: ['诗之蜜酒原型完成', 'Mead of Poetry · The Tabletop Prototype'],
  excerpt: [
    '把诗句变成手牌，再把手牌写成一首诗。三十场试玩后，我开始重画修辞效果的触发提示。',
    'Turning lines of poetry into a hand of cards. Thirty playtests showed where players needed clearer signals for rhetorical effects.'
  ],
  date: '2023.08.20',
  category: 'Thoughts',
  tags: ['Boardgame', 'Mythology', 'Prototype', 'Mechanics'],
  minutes: 7,
  plate: 'cards',
  related: [
    {
      type: 'library',
      key: 'mead-of-poetry'
    }
  ],
  sections: [
    {
      id: 'section-1',
      title: ['01 / 设计概要', '01 / The design'],
      zh: [
        '《诗之蜜酒》的核心机制已经做完。接下来可以围绕明确的问题，组织一轮轮试玩。',
        '每位玩家都是一名诗人。要比对手先写完三节诗，一回合里需要做这些事。',
        {
          type: 'steps',
          items: [
            '挑选诗句卡。',
            '把诗句排成韵律。',
            '触发修辞效果。',
            '结算写完的诗节。'
          ]
        }
      ],
      en: [
        'The Mead of Poetry board game prototype is now mechanically complete. This marks the end of the core design phase and the beginning of structured playtesting.',
        'Each player is a poet trying to finish three stanzas first. This is how a turn unfolds.',
        {
          type: 'steps',
          items: [
            'Draft verse cards',
            'Build meter patterns',
            'Invoke rhetorical devices',
            'Score completed stanzas'
          ]
        }
      ]
    },
    {
      id: 'section-2',
      title: ['02 / 独特之处', '02 / What makes the cards different'],
      zh: [
        '在很多资源管理游戏里，玩家收集木材、石头或金币。《诗之蜜酒》里，玩家收集的是语言。同一张牌既要放进诗里读，也要算进手头的资源。为了一点记忆留下的那句话，可能会决定整节诗的走向。',
        {
          type: 'quote',
          text: '「The raven’s wing」让你多一点记忆。读到这里时，你写的诗里也有了渡鸦的翅膀。'
        }
      ],
      en: [
        'Most resource-management games use wood, stone, or gold. Mead of Poetry uses language. Each card is both a resource and a piece of text. A line saved for the resource it provides can shape the whole stanza.',
        {
          type: 'quote',
          text: 'A card that reads "The raven\'s wing" adds one Memory. Now a raven’s wing is also part of the poem you are writing.'
        }
      ]
    },
    {
      id: 'section-3',
      title: ['03 / 测试结果', '03 / Playtest findings'],
      zh: [
        '三十场试玩里，玩家很喜欢选诗句和组合诗句，却常常拿不准修辞效果什么时候可以发动。我准备先改三个地方。',
        {
          type: 'list',
          items: [
            '重画修辞效果的触发图标。',
            '做一张简明速查表，把最常查的规则放在手边。',
            '减少起手牌，让第一次选牌更容易。'
          ]
        }
      ],
      en: [
        'After thirty sessions, the strongest feedback was about clarity. Players loved the concept but needed clearer signals for device triggers. I plan to make three changes for the next round.',
        {
          type: 'list',
          items: [
            'Better device iconography',
            'A reference sheet that does not overwhelm',
            'Smaller starting hand to reduce analysis paralysis'
          ]
        }
      ]
    },
    {
      id: 'section-4',
      title: ['04 / 下一步', '04 / The next revision'],
      zh: [
        '原型还要再改一轮，接着才进入美术设计。我希望先做出可以自行打印的试玩版本，再考虑生产。'
      ],
      en: [
        'The prototype will enter a revision pass, then art direction begins. The goal is a print-and-play release before pursuing manufacturing.'
      ]
    }
  ]
} satisfies NoteEntry
