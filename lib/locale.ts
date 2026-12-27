export type Locale = 'zh' | 'en'
export type Copy = readonly [string, string]

export function local(lang: Locale, zh: string, en: string) {
  return lang === 'en' ? en : zh
}

export function word(lang: Locale, pair: Copy) {
  return pair[lang === 'zh' ? 0 : 1]
}

export function pathFor(lang: Locale, path: string) {
  if (lang === 'zh') return path
  return '/en' + (path === '/' ? '' : path)
}

export const domains = {
  engineering: ['工程与图形', 'Engineering & graphics'],
  games: ['游戏设计', 'Game design'],
  collection: ['猫的收藏', 'Cat’s collection'],
  papers: ['论文工作', 'Research']
} as const
export type Domain = keyof typeof domains
export const entrances = Object.keys(domains) as Domain[]
export const scopes = {
  personal: ['非商用创作', 'Personal work'],
  work: ['工作与商用', 'Professional']
} as const
export type Scope = keyof typeof scopes

export function domainPath(lang: Locale, domain: Domain) {
  return domain === 'papers'
    ? pathFor(lang, '/papers')
    : pathFor(lang, '/') + '#' + domain
}
