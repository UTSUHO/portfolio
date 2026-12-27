import type { ProjectRecord } from './types'

export default {
  title: ['《1984》· 书衣展开图', '1984 · Jacket study'],
  summary: [
    '从书架上一枚缩小的眼睛，到封底多出来的第十三格，按折页顺序查看完整图稿。',
    'Follow the jacket folds from a small eye on the spine to the clock’s thirteenth mark on the back.'
  ],
  edition: ['2020 · 新媒体设计课', '2020 · New Media Design'],
  role: ['个人设计习作', 'Individual design study'],
  chapters: [
    {
      id: 'folds',
      heading: ['一张图稿，五个折面', 'Five panels on a single sheet'],
      paragraphs: [
        [
          '完整图稿从左往右依次是作者勒口、封底、书脊、封面和内容勒口。书合起来时，正面的三角和背面的钟相隔整个书芯。把书衣摊平，砖红色的光束就能在这两个形状之间连成一条线。',
          'From left to right, the sheet contains the author flap, back, spine, front, and summary flap. The book separates the triangle and the clock when closed. Unfold the jacket and a brick-red beam connects the two shapes.'
        ]
      ],
      foldout: {
        src: '/studio/jacket.webp',
        alt: [
          '《1984》的五个折面，中间的书脊把封底的钟和封面的眼睛连接起来。',
          'Five panels of the 1984 jacket, with its spine between the clock on the back and the eye on the front.'
        ],
        panels: [
          {
            width: 170,
            title: ['左勒口', 'Left flap'],
            detail: [
              '奥威尔的黑白肖像，下方是作者介绍。',
              'A monochrome portrait of Orwell above the author biography.'
            ]
          },
          {
            width: 268,
            title: ['封底', 'Back'],
            detail: [
              '深色钟面上方印着开篇句子，右下的人影向左跑。',
              'The opening sentence sits above a dark dial. A runner moves left below it.'
            ]
          },
          {
            width: 83,
            title: ['书脊', 'Spine'],
            detail: [
              '眼睛、竖排书名、作者和出版标识依次向下排列。',
              'An eye, vertical title, author and imprint run down the narrow spine.'
            ]
          },
          {
            width: 269,
            title: ['封面', 'Front'],
            detail: [
              '书名下方的三角里有一只眼睛，左下的人影朝右。',
              'An eye sits in the triangle under the title. The runner faces right.'
            ]
          },
          {
            width: 170,
            title: ['右勒口', 'Right flap'],
            detail: [
              '上方是短评，下方是梗概，底部留下一行警句。',
              'A review sits above the synopsis, with a final line near the foot.'
            ]
          }
        ]
      }
    },
    {
      id: 'watch',
      heading: ['只露出书脊时', 'When only the spine shows'],
      paragraphs: [
        [
          '封面的眼睛占据三角的中心。缩到书脊后，细节让位给白色三角和深色圆底。把书插回架上，整张封面的视线就落在这枚小标志上。',
          'The eye sits in the middle of the front triangle. On the spine, a white triangle against a dark circle carries the motif at a smaller scale. This little mark still looks out when the book returns to the shelf.'
        ],
        [
          '两个人影相背而行，各自后面还有浅色的影子。把目光从一个人移到另一个人，会发现他们都在同一束光里。',
          'The figures run in opposite directions, with pale shadows trailing them. Follow the line from one runner to the other and both are still inside the same beam.'
        ]
      ]
    },
    {
      id: 'thirteen',
      heading: ['在 12 和 1 之间读到 13', 'Finding 13 between 12 and 1'],
      paragraphs: [
        [
          '封底的钟把每个数字放在向外伸出的深色方格里。在熟悉的 12 和 1 之间，表盘又伸出一格，写着 13。读者可以先读到钟声，再沿表盘找到那一格。',
          'The numbers sit on dark tabs projecting from the back-cover clock. Between the familiar 12 and 1 is one extra tab, marked 13. The opening line above the clock gives readers a reason to look for it.'
        ]
      ]
    }
  ],
  resource: {
    href: '/images/works/1984-jacket.png',
    label: ['查看书衣原图 · PNG', 'View the original jacket · PNG']
  }
} satisfies ProjectRecord
