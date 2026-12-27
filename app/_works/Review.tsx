import { type Locale, word, pathFor } from '@/lib/locale'

const chapters = [
  [
    ['名望如何改变决策', 'What fame rewards'],
    [
      '一局的胜负看累积名望。到了可以换时代的时刻，我仍得衡量，眼下这座城市能否再为我摘下一颗时代星？多留几回合，可能比抢先进入下个时代更划算。',
      'Victory depends on accumulated fame. Even when I can advance, I have a reason to pause. Can this city earn another era star? Staying a few more turns may matter more than reaching the next era first.'
    ]
  ],
  [
    ['换一种文化，还是同一座城', 'A city across cultures'],
    [
      '一个擅长耕作的文明，下一时代可以转向贸易。人口、城址和之前留下的建筑仍在。回看城市，我读到的是几个时代的选择怎样延续到今天。',
      'A farming culture can turn to trade in the next era. The inhabitants, city sites and earlier buildings remain. Looking at the city, I can trace the decisions that shaped it over several eras.'
    ]
  ],
  [
    ['谁在讲述历史', 'Whose history is it?'],
    [
      '把不同文化叠在一条时间线上，玩家能讲出独特的历史。但当一种文化被压缩成加成和特色单位时，什么被保留下来，什么又被省略了？这是我在长评里追问的问题。',
      'Combining cultures on one timeline lets players tell a distinctive story. What survives when a culture is represented by a bonus and a signature unit? My review asks what this portrayal leaves out.'
    ]
  ]
] as const

export default function Review({ lang }: { lang: Locale }) {
  const zh = lang === 'zh'
  return (
    <article className="guideLeaf review">
      <div className="guideSpread">
        <div className="frontispiece">
          <div className="guideRib">
            <span className="ruleTop">
              {zh ? '游戏评论' : 'Game criticism'}
            </span>
            <i />
            <span className="ruleYear">2021</span>
          </div>
          <div className="pressTitle">
            <h2>Humankind</h2>
            <span>MECHANICS · NARRATIVE · HISTORY</span>
          </div>
          <figure className="review-image">
            <img
              src="/images/contents/humankind.jpg"
              alt={zh ? '《Humankind》游戏主视觉' : 'Humankind key art'}
            />
            <figcaption>
              {zh ? '评论作者　/　Rei Utsuho' : 'Review by Rei Utsuho'}
            </figcaption>
          </figure>
          <a
            className="devlog-link"
            href="/Humankind.pdf"
            target="_blank"
            rel="noreferrer"
          >
            {zh ? '阅读测评原文 · PDF' : 'Read the original review · PDF'} ↗
          </a>
        </div>
        <section className="rulePage">
          <div className="guideRib">
            <span className="ruleRole">
              {zh ? '策略游戏测评' : 'Strategy game review'}
            </span>
            <a className="nextBook" href={pathFor(lang, '/projects?view=list')}>
              <span>{zh ? '作品目录' : 'All works'}</span>
              <i>↗</i>
            </a>
          </div>
          <div className="rulesInk">
            <div className="manualOverline">
              <span>{zh ? '评论选读' : 'Essay highlights'}</span>
            </div>
            <h3>
              {zh ? '文明如何记住过去？' : 'How does a civilization remember?'}
            </h3>
            <div className="chapters">
              {chapters.map(([title, body], i) => (
                <section key={i}>
                  <i>{['I', 'II', 'III'][i]}</i>
                  <h4>{word(lang, title)}</h4>
                  <p>{word(lang, body)}</p>
                </section>
              ))}
            </div>
          </div>
        </section>
      </div>
    </article>
  )
}
