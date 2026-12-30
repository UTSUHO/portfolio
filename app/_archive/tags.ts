import { type Locale, type Copy, word } from '@/lib/locale'

export const categories: Record<string, Copy> = {
  Research: ['研究', 'Research'],
  Life: ['生活', 'Life'],
  Reading: ['阅读', 'Reading'],
  Tools: ['工具', 'Tools'],
  Games: ['游戏', 'Games'],
  Design: ['视觉设计', 'Design'],
  Engineering: ['软件工程', 'Engineering'],
  'Computer graphics': ['计算机图形学', 'Computer graphics'],
  Localization: ['翻译', 'Localization'],
  Tech: ['技术', 'Technology'],
  Thoughts: ['随想', 'Ideas'],
  WebGL: ['WebGL', 'WebGL'],
  Systems: ['系统', 'Systems'],
  Journal: ['日志', 'Journal'],
  published: ['已发布', 'Published'],
  'in-progress': ['进行中', 'In progress'],
  library: ['译作', 'Translation'],
  tool: ['工具', 'Tools'],
  games: ['游戏', 'Games'],
  essay: ['评论', 'Review'],
  'case-study': ['设计', 'Design']
}
const tagsZh: Record<string, string> = {
  GameDev: '游戏开发',
  Design: '设计',
  Portfolio: '作品集',
  System: '系统',
  Systems: '系统',
  Boardgame: '桌游',
  Mythology: '神话',
  Prototype: '原型',
  Mechanics: '机制',
  'Distributed Systems': '分布式系统',
  Architecture: '架构',
  Consistency: '一致性',
  Shaders: '着色器',
  Performance: '性能',
  Reflection: '回顾',
  Planning: '计划',
  Life: '生活',
  Tabletop: '桌游',
  Subtitles: '字幕',
  'Game review': '游戏评论',
  Strategy: '策略',
  Typography: '排版',
  Print: '印刷',
  'JA–ZH': '日中翻译'
}
export const category = (lang: Locale, key: string) =>
  categories[key] ? word(lang, categories[key]) : key
export const tagName = (lang: Locale, key: string) =>
  lang === 'zh' ? tagsZh[key] || key : key
