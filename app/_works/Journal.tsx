'use client'

import { local, pathFor, word, type Locale } from '@/lib/locale'
import { issues } from '@/lib/data/journals'
import { journalCovers } from '@/lib/data/works'
import { collectionTurns } from '@/lib/data/collection'
import { useOptions, changeOptions } from '../_shared/location'
import { adjacentQuery } from '../_shared/recordLinks'
import { Cat } from '../_art/Cat'
import { SakuraPetals } from '../_art/SakuraPetals'

const jacketNotes = [
  [
    ['书架上的眼睛', 'An eye on the shelf'],
    [
      '封面上，黑色三角里的白眼睛盯着左下角的人影。我把这只眼睛缩小，放在书脊顶端。书插回架上，它还在看着你。',
      'On the front cover, a white eye in a black triangle watches the figure at the bottom left. I put a smaller eye at the top of the spine. Slide the book back onto the shelf and it’s still watching you.'
    ]
  ],
  [
    ['十三点的钟', 'The thirteenth hour'],
    [
      '展开书衣，砖红色的斜面越过书脊，连到封底的钟。奥威尔在小说开头写下的十三声钟响，在表盘上成了 12 和 1 之间多出的那一格。',
      'Unfold the jacket and a band of brick red runs across the spine to the clock on the back. In Orwell’s opening line, the clocks strike thirteen. On my dial, 13 sits between 12 and 1.'
    ]
  ]
] as const
function Jacket({ lang, compare }: { lang: Locale; compare: boolean }) {
  const zh = lang === 'zh'
  return (
    <div className="objectsSheet">
      <div className="objectTitle">
        <div>
          <span>BOOK JACKET</span>
          <h2>{zh ? '《1984》书衣设计' : '1984 · Dust Jacket'}</h2>
        </div>
        <span>
          {zh ? '新媒体设计课' : 'New Media Design'}
          <br />
          {zh ? '2020 · 个人作品' : '2020 · Individual project'}
        </span>
      </div>
      <p className="jacketLead">
        {word(lang, [
          '我把同一个奔跑的人影放在书衣两面。翻到封底，他换了方向，却没跑出那束光。',
          'I put the same running figure on both covers. Turn the book over and he’s running the other way, still caught in the light.'
        ])}
      </p>
      <figure>
        {compare ? (
          <div className="jacketPair">
            <div>
              <img
                src="/studio/jacket.webp"
                alt={
                  zh
                    ? '封面上，黑色三角里的眼睛注视着光束中的人影'
                    : 'On the front cover an eye in a black triangle watches the figure in the light.'
                }
              />
            </div>
            <div>
              <img
                src="/studio/jacket.webp"
                alt={
                  zh
                    ? '封底上，钟面的 12 和 1 之间多了一格 13'
                    : 'On the back, an extra hour sits between twelve and one.'
                }
              />
            </div>
          </div>
        ) : (
          <div className="unfold">
            <img
              src="/studio/jacket.webp"
              width={960}
              height={413}
              alt={
                zh
                  ? '展开的书衣，砖红色块横跨书脊，人影在封面和封底各出现一次。'
                  : 'A red shape crosses the spine. A running figure appears on both covers of the open jacket.'
              }
            />
          </div>
        )}
        <figcaption>
          <strong>
            {compare
              ? local(lang, '封面与封底', 'Front and back')
              : local(lang, '书衣展开图', 'Full jacket')}
          </strong>
          <a
            className="nextBook"
            href="/images/works/1984-jacket.png"
            target="_blank"
            rel="noreferrer"
          >
            <span>{zh ? '查看原图' : 'Full size'}</span>
            <i>↗</i>
          </a>
        </figcaption>
      </figure>
      <div className="objectStory">
        {jacketNotes.map(([title, body], i) => (
          <section key={i}>
            <h3>{word(lang, title)}</h3>
            <p>{word(lang, body)}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

export default function Journal({ lang, id }: { lang: Locale; id: string }) {
  const params = useOptions()
  const zh = lang === 'zh'
  const compare = params.get('jacket') === 'pair'
  const jacket = id === '1984-dust-jacket-design'
  const m1 = id === 'touhou-m1-comedy-series'
  const issue = issues[m1 ? 1 : 0]
  const other = m1 ? 'madarazakura' : 'touhou-m1-comedy-series'
  const turns = collectionTurns(id, params.get('from'))
  const otherInTurns =
    turns?.previous?.[0] === other || turns?.next?.[0] === other
  const cover = journalCovers[m1 ? 'touhou-m1-comedy-series' : 'madarazakura']
  return (
    <section className="journalLeaf">
      <header className="mast">
        <div className="mastName">
          <span className="mastCat" aria-hidden="true">
            <Cat />
          </span>
          <b>{zh ? '猫的收藏' : 'Collection'}</b>
          <span className="mastSection">
            {jacket
              ? local(lang, '设计习作', 'Design')
              : m1
              ? local(lang, '双语字幕', 'Subtitles')
              : local(lang, '游戏汉化', 'Localization')}
          </span>
        </div>
        {jacket ? (
          <button
            type="button"
            className="nextBook"
            aria-pressed={compare}
            onClick={() => changeOptions({ jacket: compare ? null : 'pair' })}
          >
            <span>
              {compare
                ? local(lang, '展开书衣', 'Unfold')
                : local(lang, '对照封面与封底', 'Compare covers')}
            </span>
            <i aria-hidden="true">{compare ? '↔' : '◫'}</i>
          </button>
        ) : otherInTurns ? null : (
          <a
            className="nextBook"
            href={pathFor(
              lang,
              '/projects/' + other + adjacentQuery(params, id, 'collection')
            )}
          >
            <span>
              {m1 ? local(lang, '东方斑樱', 'Madarazakura') : 'Touhou M-1'}
            </span>
            <i aria-hidden="true">↗</i>
          </a>
        )}
      </header>
      {jacket ? (
        <Jacket lang={lang} compare={compare} />
      ) : (
        <div className="translationSheet">
          <figure className="featurePhoto" data-work={id}>
            <div className="printedFrame">
              <img src={cover} alt={word(lang, issue.alt)} />
              {id === 'madarazakura' && <SakuraPetals />}
            </div>
            <figcaption>{word(lang, issue.credit)}</figcaption>
          </figure>
          <div className="columnInk">
            <div className="byline">{word(lang, issue.edition)}</div>
            <h2>{m1 ? 'Touhou M-1' : zh ? '东方斑樱汉化' : 'Madarazakura'}</h2>
            <p className="standfirst">{word(lang, issue.lead)}</p>
            <div className="editNote">
              <h3>{local(lang, '我的工作', 'My role')}</h3>
              <p>{word(lang, issue.role)}</p>
            </div>
            {!m1 && (
              <a className="support-link" href="/madarazakura.rar" download>
                {zh ? '下载汉化完成版' : 'Download Chinese edition'} · RAR ·
                92.4 MiB ↓
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
