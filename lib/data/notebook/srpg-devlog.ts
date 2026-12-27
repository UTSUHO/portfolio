import type { NoteEntry } from '../types/notes'

export default {
  slug: 'srpg-devlog',
  title: [
    'SRPG 开发记录 · 从学院到森林关隘',
    'SRPG · From the Academy to the Forest Pass'
  ],
  excerpt: [
    '我们两个人用 Godot 做的战棋试玩版，已经能从选课一路走到森林关隘。让骑士与元素使面对同一个守卫，看看技能如何改变走位。',
    'Our two-person Godot prototype now connects the academy to a battle at the forest pass. Watch how two skills change where a unit needs to stand.'
  ],
  date: '2026.12.28',
  category: 'Journal',
  tags: ['GameDev', 'SRPG', 'Godot', 'Design'],
  minutes: 4,
  plate: 'pass',
  related: [
    {
      type: 'library',
      key: 'srpg'
    }
  ],
  sections: [
    {
      id: 'section-1',
      title: ['01 / 从一门课开始', '01 / Start with a course'],
      zh: [
        '我们两个人用 Godot 独立开发 SRPG。这个试玩版本里，我想跟着一个具体问题走一遍流程。骑士站在森林关隘，四格外有个守卫。他这回合能打到吗？',
        '先把画面切回学院。学过「武器基本功」和「步伐基础」之后，骑士可以选修「蓄势突击」，从中学会「强击」。在整备页点选这招，还可以回到课程树，查看它的来历和先修条件。'
      ],
      en: [
        'There are two of us building this tactical RPG in Godot. To walk through our current build, I start with a question. A knight is standing at the forest pass, four hexes from a guard. Can the knight attack this turn?',
        'Rewind to the academy. After studying Weapon Basics and Footwork, the knight can take Charged Assault to learn Power Strike. Select the skill on the loadout screen to trace it back to its course and prerequisites.'
      ]
    },
    {
      id: 'section-2',
      title: ['02 / 先选技能，再看站位', '02 / Pick a skill, then a position'],
      zh: [
        '从世界地图选择地区，编好小队，进入森林关隘。让骑士和元素使分别面对同一个守卫。',
        {
          type: 'list',
          items: [
            [
              {
                strong: '骑士的强击'
              },
              '只能命中相邻格。选中技能，预览前进三格后的站位和目标，再确认攻击。'
            ],
            [
              {
                strong: '元素使的冰针术'
              },
              '射程四格。学完「元素基础」和「施法控制」，选修「寒冰塑形」便能拿到这招。现在选中它，元素使留在原地就能出手。'
            ]
          ]
        },
        '两次操作的起点相同，改变的是准备好的技能。手册里可以切换这两种走法，直接比较两条攻击路径。'
      ],
      en: [
        'Choose a region on the world map, organize the squad and enter the forest pass. Put the knight and the elementalist in the same spot facing the same guard.',
        {
          type: 'list',
          items: [
            [
              {
                strong: 'Power Strike'
              },
              ' reaches an adjacent hex. Select it to preview the knight’s three-hex advance and target, then confirm the attack.'
            ],
            [
              {
                strong: 'Ice Needle'
              },
              ' has a range of four. The elementalist learns it by taking Ice Shaping after Elemental Basics and Spell Control. Select it here and the spell is already in range.'
            ]
          ]
        },
        'The starting position is identical. The equipped skill changes where the unit can attack from. You can switch between the two paths in the game manual.'
      ]
    },
    {
      id: 'section-3',
      title: ['03 / 关隘之后', '03 / Beyond the pass'],
      zh: [
        '打赢可以领取奖励，失利可以重新挑战。这样一来，学院、整备和战斗之间就有了一条完整的试玩路径。回到整备页时，玩家能追溯一个技能来自哪门课，再决定下一次带谁出发。'
      ],
      en: [
        'Win and collect the rewards, or retry after a defeat. This gives us a complete playable path from the academy through preparation to battle. Back at the loadout screen, players can trace a skill back to its course before deciding who to take next time.'
      ]
    },
    {
      id: 'section-4',
      title: ['04 / 试玩范围', '04 / What is playable'],
      zh: [
        '截至 2026 年 12 月，学院开放骑士、元素使和刺客三个方向。课程表共 48 门课，其中 17 门对应战斗技能。这里记录的是当前试玩版的内容。'
      ],
      en: [
        'In the December 2026 build, the academy offers three paths for knights, elementalists and assassins. There are 48 courses, 17 of which correspond to combat skills. These figures describe the current prototype.'
      ]
    }
  ]
} satisfies NoteEntry
