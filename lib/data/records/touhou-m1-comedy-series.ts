import type { ProjectRecord } from './types'

export default {
  title: ['东方 M-1 · 双语字幕', 'Touhou M-1 · Bilingual subtitles'],
  summary: [
    '我参与了《东方 M-1 漫才大赛》的日中双语字幕制作，主要负责字幕时间轴。',
    'I worked on the Japanese–Chinese subtitles for Touhou M-1 Grand Prix, primarily handling subtitle timing.'
  ],
  edition: ['第 8、10、13 至 19 回', '8, 10 and 13–19'],
  role: ['字幕时间轴', 'Subtitle timing'],
  chapters: [
    {
      id: 'series',
      heading: ['漫才大赛', 'The comedy competition'],
      paragraphs: [
        [
          '《东方 M-1 漫才大赛》是同人社团「あ〜るの〜と」制作的东方 Project 喜剧动画。角色们组成漫才搭档，轮流登台表演，再由评委点评。',
          'Touhou M-1 Grand Prix is a fan-made comedy series by R-note. Pairs of Touhou Project characters take turns performing manzai, a Japanese double act, before a panel of judges.'
        ]
      ]
    },
    {
      id: 'editions',
      heading: ['参与的届次', 'Editions I worked on'],
      paragraphs: [
        [
          '我参加了第 8 回、第 10 回和第 13 至 19 回的汉化。字幕项目涵盖开场、漫才表演和评委点评等环节。',
          'I contributed to editions 8, 10 and 13 through 19. The subtitling project covered the opening segments, comedy acts and judges’ comments.'
        ]
      ]
    }
  ]
} satisfies ProjectRecord
