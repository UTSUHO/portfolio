import type { NoteEntry } from '../types/notes'

export default {
  slug: 'interface-as-architecture',
  title: ['界面即架构', 'Interface as Architecture'],
  excerpt: [
    '从状态栏、面板到字体，界面里的每个选择都在说明系统如何组织信息。',
    'Every status bar, panel and type choice tells us how a system organizes information.'
  ],
  date: '2025.03.10',
  category: 'Systems',
  tags: ['Design', 'Systems', 'UI', 'Architecture'],
  minutes: 6,
  plate: 'construction',
  related: [],
  sections: [
    {
      id: 'section-1',
      title: ['01 / 结构先于样式', '01 / Structure comes first'],
      zh: [
        '人们常在结构定下来以后才开始考虑界面的样子。做得越久，我越觉得界面设计和建筑设计有相通之处。使用者要通过眼前这层结构，理解和操作背后的系统。',
        '设计开始时，我先问几个问题。系统里有哪些对象？它们之间有什么关系？用户能做哪些操作？想清楚以后，视觉形式才有依据。'
      ],
      en: [
        'Interfaces are often treated as decoration applied after the structure is finished. Architecture offers a useful analogy. People understand and operate a system through the structure they can see.',
        'Good interface design begins with the underlying structure. What are the entities? What are their relationships? What actions are possible? Only after answering these questions does visual form become meaningful.'
      ]
    },
    {
      id: 'section-2',
      title: ['02 / 工业界面', '02 / Industrial interfaces'],
      zh: [
        '工业控制面板对我很有启发。信息密度高，层级明确，面板上每一项都对应操作者的具体需要。',
        {
          type: 'list',
          items: [
            '边框划分区域。',
            '标签标出功能。',
            '颜色说明状态。',
            '重复排列形成节奏。'
          ]
        },
        {
          type: 'quote',
          text: '我希望人能像走进一个房间那样进入界面，知道自己在哪里，下一步可以往哪儿走。'
        }
      ],
      en: [
        'Industrial control panels are a useful reference. They are dense, hierarchical, and unapologetically functional. Every element exists because an operator needs it.',
        {
          type: 'list',
          items: [
            'Borders define zones',
            'Labels identify functions',
            'Color indicates state',
            'Repetition creates rhythm'
          ]
        },
        {
          type: 'quote',
          text: 'I want people to find their way around an interface as they would a room.'
        }
      ]
    },
    {
      id: 'section-3',
      title: ['03 / 隐喻的应用', '03 / Applying the idea'],
      zh: [
        '设计这个作品集时，我借用了控制面板的几种做法。',
        {
          type: 'list',
          items: [
            '固定状态栏，保留全局信息。',
            '用十二列网格给不同区域安排稳定的位置。',
            '用面板和分隔线区分内容。',
            '在状态变化和内容显现时使用动效。'
          ]
        }
      ],
      en: [
        'I borrowed four ideas from control panels for this portfolio.',
        {
          type: 'list',
          items: [
            'Fixed status bars provide global context',
            'A 12-column grid creates predictable spatial relationships',
            'Panels and dividers replace cards and shadows',
            'Motion is limited to state changes and reveals'
          ]
        }
      ]
    },
    {
      id: 'section-4',
      title: ['04 / 结语', '04 / Closing thoughts'],
      zh: [
        '当界面与系统结构相互吻合时，每一次排布都有了理由，每一个元素都能找到合适的位置。'
      ],
      en: [
        'When interface and architecture are aligned, the result feels inevitable. Every decision has a reason, and every element has a place.'
      ]
    }
  ]
} satisfies NoteEntry
