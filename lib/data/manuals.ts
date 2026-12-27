export const manuals = [
  {
    roman: 'MEAD OF POETRY',
    year: '2023',
    role: ['桌游设计', 'Tabletop design'],
    kind: ['策略桌游 · 2–4 人', 'Strategy · 2–4 players'],
    pages: [
      {
        topic: ['游戏规则', 'Rules'],
        title: ['把诗写成一手牌', 'A hand of verse'],
        rows: [
          [
            ['挑选诗句', 'Choose a line'],
            [
              '选中「The raven’s wing」，你就多了一点记忆，诗里也有了渡鸦的翅膀。',
              'Take “The raven’s wing.” You gain one Memory and a raven’s wing for your poem.'
            ]
          ],
          [
            ['编排韵律', 'Find a rhythm'],
            [
              '把诗句排成诗节。不同组合会触发不同的修辞效果，选牌时要同时考虑文字和资源。',
              'Arrange lines into a stanza. Different combinations unlock poetic devices, so weigh the words against the resources.'
            ]
          ],
          [
            ['完成三节诗', 'Finish three stanzas'],
            [
              '率先写完三节诗的人获胜。下一张牌，你会选更合拍的句子，还是眼下最缺的资源？',
              'The first poet to finish three stanzas wins. Do you pick the line that sounds best or the resource you need most?'
            ]
          ]
        ]
      },
      {
        topic: ['设计手记', 'Design notes'],
        title: ['为什么是诗句？', 'Why verse?'],
        rows: [
          [
            ['让每行字都有用', 'Make each line count'],
            [
              '我把诗句同时当作文字和资源。灵感、记忆和眷顾会影响玩家保留哪一行诗。',
              'Every line carries a resource as well as words. Inspiration, Memory and Favor all shape which lines players keep.'
            ]
          ],
          [
            ['试玩时的停顿', 'Where players paused'],
            [
              '经过三十场试玩，最值得改的是修辞效果的提示。玩家喜欢组合诗句，却常常拿不准何时能发动效果。',
              'After 30 playtests, the cues for poetic devices stood out. Players enjoyed combining lines but often missed when an effect could trigger.'
            ]
          ],
          [
            ['下一次印刷', 'The next printing'],
            [
              '我打算重画触发图标，配一张简短的速查表，再减少起手牌，让第一次选牌更容易。',
              'I’ll redraw the trigger icons, add a short reference sheet and deal fewer cards to make the first decision easier.'
            ]
          ]
        ]
      }
    ]
  },
  {
    roman: 'TACTICAL RPG',
    year: '2026.12',
    role: ['两人团队独立开发', 'Two-person indie team'],
    kind: ['Godot 战棋 · 开发中', 'Godot tactics RPG · In development'],
    pages: [
      {
        topic: ['战斗示例', 'Combat example'],
        title: ['带着强击去闯关', 'Up close with Power Strike'],
        rows: [
          [
            ['选修「蓄势突击」', 'Study Charged Assault'],
            [
              '学完「武器基本功」和「步伐基础」，骑士就能选修「蓄势突击」。',
              'Start with Weapon Basics and Footwork. They open up Charged Assault on the Knight’s course tree.'
            ]
          ],
          [
            ['整备「强击」', 'Equip Power Strike'],
            [
              '在整备页选中「强击」，可以回到课程树，查看教会你这招的「蓄势突击」。',
              'Charged Assault teaches Power Strike. Select it in the loadout to trace it back to the course.'
            ]
          ],
          [
            ['走到敌人身边', 'Close the gap'],
            [
              '守卫在四格外，强击只能打到相邻的敌人。选中强击，预览前进三格后的站位和目标，再确认出手。',
              'The guard is four hexes away. Power Strike only reaches one. Select it, preview a three-hex move and the target, then confirm.'
            ]
          ]
        ]
      },
      {
        topic: ['设计手记', 'Design notes'],
        title: ['学院与森林关隘', 'The academy and the gate'],
        rows: [
          [
            ['从地图走进战场', 'From map to battlefield'],
            [
              '在世界地图上选定区域，编好小队，进入森林关隘。打赢后领取奖励，失利后可以重新挑战。',
              'Pick a region on the world map, assemble a squad and enter the Forest Gate. Claim rewards after a win or retry after a loss.'
            ]
          ],
          [
            ['先选技能，再选站位', 'Choose a skill first'],
            [
              '面对同一个守卫，骑士得向前走三格，元素使却能原地施法。先选技能，地图就能标出可用的站位和目标。',
              'The Knight must advance three hexes. The Elementalist can stay put. Choosing a skill shows where you can stand and whom you can hit.'
            ]
          ],
          [
            ['试玩进展', 'Playtest progress'],
            [
              '截至 2026 年 12 月，学院开放骑士、元素使和刺客三个方向。共 48 门课，其中 17 门对应战斗技能。',
              'As of December 2026, the academy offers Knight, Elementalist and Assassin paths. Of its 48 courses, 17 grant combat skills.'
            ]
          ]
        ]
      }
    ]
  }
] as const

export const iceNeedle = {
  topic: ['战斗示例', 'Combat example'],
  title: ['四格外的冰针术', 'Ice Needle from a distance'],
  rows: [
    [
      ['选修「寒冰塑形」', 'Study Ice Shaping'],
      [
        '学过「元素基础」和「施法控制」后，元素使就可以选修「寒冰塑形」。',
        'After Elemental Basics and Spell Control, the Elementalist can take Ice Shaping.'
      ]
    ],
    [
      ['整备「冰针术」', 'Equip Ice Needle'],
      [
        '在整备页选中「冰针术」，可以回到「寒冰塑形」这门课，查看先修条件。',
        'Ice Shaping teaches Ice Needle. Select the spell in the loadout to revisit the course and its prerequisites.'
      ]
    ],
    [
      ['留在原地施法', 'Cast from here'],
      [
        '守卫仍在四格外，恰好在冰针术的射程内。选中技能，预览目标，原地就能出手。',
        'The guard is still four hexes away, just within reach of Ice Needle. Select the spell, preview the target and cast without moving.'
      ]
    ]
  ]
} as const
