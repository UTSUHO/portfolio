import type { ProjectRecord } from './types'

export default {
  title: ['SRPG · 学院与战斗规则', 'SRPG · Academy and combat'],
  summary: [
    '从 48 门课里追踪一项技能的来路，用森林关隘的同一个守卫比较近战和远程的站位。',
    'Trace a skill through the 48-course catalog, then compare melee and ranged positions against the same guard at the forest pass.'
  ],
  edition: ['2026.12 试玩版 · 11723b5', 'Dec 2026 prototype · 11723b5'],
  role: ['两人团队独立开发', 'Two-person indie team'],
  chapters: [
    {
      id: 'academy',
      heading: ['学院怎样分配课程', 'The academy curriculum'],
      paragraphs: [
        [
          '课程表把 12 门通识课与三个专业的课程放在一起。骑士、元素使和刺客各有 12 门专业课，合计 48 门，其中 17 门能带来战斗技能。基础课也会改变角色，例如「步伐基础」会提高速度。',
          'The catalog combines 12 general courses with 12 courses each for Knights, Elementalists and Assassins. Of 48 courses, 17 teach combat skills. Foundation classes can affect the character too. Footwork, for instance, improves speed.'
        ],
        [
          '当前试玩规则给每名角色 24 个初始学习点，同时允许两个主修和一个辅修。即使已经学会一项技能，也要先在整备页准备好，进战场才有相应的选择。',
          'Each character starts with 24 study points and can pursue two majors and one minor at a time. Learning a skill makes it available for the loadout. Equipping it determines the actions offered in battle.'
        ]
      ]
    },
    {
      id: 'paths',
      heading: ['三条可追溯的选课路线', 'Three paths from course to skill'],
      paragraphs: [
        [
          '整备页里的技能可以反查课程。以骑士为例，先完成 GE101 和 GE103，就能学习 KN204。游戏把技能与课程保留在同一条路径上，方便玩家补齐遗漏的先修课。',
          'The loadout links skills back to their courses. For a Knight, GE101 and GE103 unlock KN204. Following that path from a skill reveals which prerequisites are still missing.'
        ]
      ],
      table: {
        columns: [
          ['课程', 'Course'],
          ['先修课', 'Prerequisites'],
          ['技能标识', 'Skill ID']
        ],
        rows: [
          [
            ['KN204 · 蓄势突击', 'KN204 · Charged Assault'],
            ['武器基本功、步伐基础', 'Weapon Basics, Footwork'],
            ['power_strike', 'power_strike']
          ],
          [
            ['EL302 · 寒冰塑形', 'EL302 · Ice Shaping'],
            ['元素基础、施法控制', 'Elemental Basics, Spell Control'],
            ['ice_needle', 'ice_needle']
          ],
          [
            ['AS202 · 要害瞄准', 'AS202 · Aim for Vitals'],
            ['武器基本功、弱点观察', 'Weapon Basics, Weak Point Observation'],
            ['precise_strike', 'precise_strike']
          ]
        ]
      }
    },
    {
      id: 'pass',
      heading: ['四格距离，两种走法', 'Two moves across four hexes'],
      paragraphs: [
        [
          '从世界地图选择区域并编好小队，进入森林关隘。保持起点和目标不变，先选中攻击技能，再看地图上标出的可用站位。',
          'Choose a region on the world map, assemble a squad and enter the pass. Keep the starting hex and target fixed. Select a skill and read the valid positions highlighted on the map.'
        ]
      ],
      table: {
        columns: [
          ['整备', 'Loadout'],
          ['射程', 'Range'],
          ['预览结果', 'Preview']
        ],
        rows: [
          [
            ['骑士 · 强击', 'Knight · Power Strike'],
            ['相邻一格', '1 hex'],
            [
              '前进三格，确认新站位和攻击目标。',
              'Advance three hexes, then confirm the destination and target.'
            ]
          ],
          [
            ['元素使 · 冰针术', 'Elementalist · Ice Needle'],
            ['四格', '4 hexes'],
            [
              '守卫已在射程内，留在起点施法。',
              'The guard is already in range. Cast from the starting hex.'
            ]
          ]
        ]
      }
    },
    {
      id: 'version',
      heading: ['这份记录的范围', 'Scope of the snapshot'],
      paragraphs: [
        [
          '这里记录的是 Godot 试玩版从选课、整备、编队到战斗结算的流程。胜利后可以领取奖励，失利后可以重试。课程、先修关系和战斗技能按同一版本 11723b5 对照，数值会随着后续试玩调整。',
          'This Godot build connects course selection, loadouts, squad formation and combat resolution. Winning yields rewards and a loss allows a retry. Courses, prerequisites and combat skills are aligned to revision 11723b5. Later playtests may change the values.'
        ]
      ]
    }
  ]
} satisfies ProjectRecord
