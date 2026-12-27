import type { ProjectRecord } from './types'

export default {
  title: ['Touhou M-1 · 字幕工作记录', 'Touhou M-1 · Subtitle workflow'],
  summary: [
    '把初译、打轴、笑点复审分开。对照三次回放，看看一句台词的出现时间怎样影响包袱。',
    'Three passes through a comedy exchange separate wording, cue timing and delivery. See how a subtitle can give away a punchline.'
  ],
  edition: ['2021 起 · 日语 → 中文', 'From 2021 · Japanese to Chinese'],
  role: ['字幕翻译、时间轴与校对', 'Translation, timing and review'],
  chapters: [
    {
      id: 'draft',
      heading: ['第一遍只听对话', 'First pass · Listen to the exchange'],
      paragraphs: [
        [
          '先听完铺垫和接话，再写中文字幕。相同的短句可能是角色在犹豫，也可能是刻意把话口让给搭档。落笔前要先判断这次停顿是谁的。',
          'Listen to the setup and reply before drafting. An identical short phrase can express hesitation or invite a partner to jump in. The first task is to decide who owns the pause.'
        ],
        [
          '遇到需要背景知识的梗，在初稿里把译注和对白分开。回放时再看画面给观众留下了多少阅读时间，决定哪些信息可以放回字幕。',
          'Keep cultural notes separate from spoken lines in the first draft. Replay the scene to see how much reading time it allows before deciding which context can fit on screen.'
        ]
      ]
    },
    {
      id: 'timing',
      heading: [
        '把关键词留到演员说出口',
        'Hold the key word until the delivery'
      ],
      paragraphs: [
        [
          '日语句尾的信息，换成自然的中文时可能被提到句首。字幕一出现，观众就能读到整句话。因此打轴要同时看演员说到哪里，以及观众在这一帧已经知道了什么。',
          'Information at the end of a Japanese line can move to the start of natural Chinese. A viewer can read the entire subtitle the moment it appears. Timing has to account for what the actor has said and what the viewer already knows.'
        ]
      ],
      table: {
        columns: [
          ['回放位置', 'Cue'],
          ['检查内容', 'What to check'],
          ['可调整的地方', 'Possible edit']
        ],
        rows: [
          [
            ['铺垫', 'Setup'],
            ['上一句能不能读完？', 'Can the previous cue be read in time?'],
            [
              '压缩重复信息，保留角色的语气。',
              'Trim repetition while keeping the voice.'
            ]
          ],
          [
            ['停顿', 'Pause'],
            ['下一条字幕会不会抢答？', 'Does the next line answer too soon?'],
            [
              '把包含关键词的部分拆到下一条。',
              'Split off the revealing phrase.'
            ]
          ],
          [
            ['接话', 'Reply'],
            ['字幕是否跟上演员的动作？', 'Does the cue match the action?'],
            ['逐帧检查入点与出点。', 'Check the in and out frames.']
          ]
        ]
      }
    },
    {
      id: 'delivery',
      heading: ['连着前后两句再看', 'Review in context'],
      paragraphs: [
        [
          '最后一遍从铺垫开始播放，确认观众先理解了问题，再看到回答。即使译文本身准确，过长的译注也可能让人错过下一句。这里要同时检查阅读负担和表演节奏。',
          'Start the final review at the setup. The viewer should understand the question before seeing the answer. Even an accurate note can cost the next line if it takes too long to read.'
        ],
        [
          '多集协作还需要把人名、固定称呼和反复出现的梗放回上下集核对。完成校对后按外挂字幕交付，保留后续调整时间轴和文字的空间。',
          'For a series, recurring names, forms of address and callbacks also need checking across episodes. The team delivered separate subtitle files so timing and wording could be revised independently.'
        ]
      ]
    }
  ]
} satisfies ProjectRecord
