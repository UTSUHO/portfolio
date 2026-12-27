'use client'

import { type Locale, word, pathFor, local, domains } from '@/lib/locale'
import { papers, paperLink } from '@/lib/data/research'
import { Screen } from '../_shared/Chrome'
import { changeOptions, useOptions } from '../_shared/location'
import './papers.css'

function ThreadArt() {
  return (
    <svg className="threadArt" viewBox="0 0 380 380" aria-hidden="true">
      <defs>
        <pattern
          id="rei-print-hatch"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(31)"
        >
          <path stroke="#b8eded" strokeWidth="1.4" d="M1 0V6" />
        </pattern>
        <g id="rei-proof-leaf">
          <path
            d="M26 98L166 33 354 99 215 173Z"
            fill="#132a48"
            stroke="#7bd5de"
            strokeWidth="2"
          />
          <path
            d="M26 94L166 29 354 95 215 169Z"
            fill="#214367"
            stroke="#f4ebca"
            strokeWidth="2"
          />
          <path fill="url(#rei-print-hatch)" d="M40 94 163 37 207 53 86 112Z" />
          <g stroke="#b1e8de" strokeWidth="2" fill="none">
            <path d="M104 117L220 60M114 121L194 82M123 125L221 77M132 129L249 71M142 133L232 87M151 137L269 78M176 145L260 103M185 149L296 89M194 153L304 93M204 157L277 118" />
          </g>
          <path
            d="M93 72 130 54 196 80 158 99Z"
            fill="#ff8b56"
            stroke="#ffcc81"
            strokeWidth="1.5"
          />
          <path
            d="M95 76L159 102 196 84"
            stroke="#ff7845"
            strokeWidth="2"
            fill="none"
          />
        </g>
      </defs>
      <g fill="none" stroke="#8fdcdd" strokeWidth="1.1">
        <circle cx="190" cy="190" r="170" strokeDasharray="5 7" />
        <circle cx="190" cy="190" r="140" opacity=".32" />
        <path
          strokeDasharray="3 6"
          d="M190 2V378M1 190H379M25 25L355 355M25 355L355 25"
        />
        <path d="M8 18H28M18 8V28M352 362H372M362 352V372M8 362H28M18 352V372M352 18H372M362 8V28" />
      </g>
      <circle cx="266" cy="87" r="76" fill="#ef683d" />
      <path
        fill="none"
        stroke="#ffc27e"
        d="M183 87A83 83 0 0 1 349 87M188 87A78 78 0 0 1 344 87"
      />
      <use href="#rei-proof-leaf" y="165" />
      <use href="#rei-proof-leaf" y="90" />
      <use href="#rei-proof-leaf" y="15" />
      <path
        d="M26 113V263M354 114V264M215 188V338"
        stroke="#ffecc9"
        strokeDasharray="4 6"
        strokeWidth="1.4"
      />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          id="rei-narrative-seam"
          d="M110 40C79 62 125 82 147 92C216 125 347 93 343 173C340 219 219 203 147 168C25 109 8 195 147 243C205 263 282 269 300 299C311 321 285 336 259 343"
          stroke="#291f35"
          strokeWidth="9"
        />
        <use href="#rei-narrative-seam" stroke="#ff8c54" strokeWidth="5" />
        <use
          href="#rei-narrative-seam"
          className="inkThread"
          stroke="#fff5b9"
          strokeWidth="5"
          strokeDasharray="11 79"
        />
      </g>
      <g fill="#f96135" stroke="#fff5ce" strokeWidth="2.4">
        <circle cx="110" cy="40" r="5" />
        <circle cx="147" cy="92" r="7" />
        <circle cx="147" cy="168" r="7" />
        <circle cx="147" cy="243" r="7" />
        <circle cx="259" cy="343" r="5" />
      </g>
    </svg>
  )
}
function StageArt() {
  return (
    <svg className="stageArt" viewBox="0 0 380 380" aria-hidden="true">
      <defs>
        <pattern
          id="rei-play-hatch"
          patternUnits="userSpaceOnUse"
          width="5"
          height="5"
          patternTransform="rotate(35)"
        >
          <path d="M1 0V5" stroke="#ffbf82" strokeWidth="2" />
        </pattern>
        <g
          id="rei-scene-frame"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path d="M20 313V56H360V313M28 310V65H352V310M18 313H44V302H22M336 313H362V302H336Z" />
          <path d="M17 56H363V43H17Z" fill="currentColor" stroke="none" />
          <path
            d="M46 47v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7m24-7v7"
            stroke="#552433"
            strokeWidth="12"
          />
        </g>
        <g id="rei-player">
          <circle r="8" cy="-59" />
          <path d="M-16-4L-10-42Q0-57 10-42L17-4 9-4 8-2H-8L-9-4Z" />
        </g>
      </defs>
      <g fill="none" stroke="#ffc88b">
        <circle cx="190" cy="190" r="172" strokeDasharray="3 5" />
        <path d="M8 18H28M18 8V28M352 362H372M362 352V372M8 362H28M18 352V372M352 18H372M362 8V28" />
        <path
          d="M14 342 190 171 366 342M66 342 190 171 314 342M121 342 190 171 259 342M190 3V377M4 187H376"
          strokeDasharray="3 6"
        />
        <path d="M19 337H361M37 322H343M51 305H329M69 288H311M86 271H294M101 258H279M114 248H266" />
      </g>
      <circle cx="191" cy="170" r="85" fill="#f16b42" />
      <circle
        cx="190"
        cy="170"
        r="96"
        fill="none"
        stroke="#ffda9e"
        strokeWidth="1.3"
      />
      <path
        d="M20 314V57H360L190 170Z"
        fill="url(#rei-play-hatch)"
        opacity=".65"
      />
      <path
        d="M43 54L281 295H339L43 54M339 53L68 306H132L339 53"
        fill="#ffde9a"
        opacity=".38"
      />
      <use
        href="#rei-scene-frame"
        transform="translate(108 96) scale(.43)"
        color="#673346"
      />
      <use
        href="#rei-scene-frame"
        transform="translate(58 52) scale(.7)"
        color="#f9915f"
      />
      <use href="#rei-scene-frame" color="#ffdfa2" />
      <use
        href="#rei-player"
        transform="translate(176 226) scale(.85)"
        fill="#fff1b3"
      />
      <use
        href="#rei-player"
        transform="translate(249 267) scale(1.13)"
        fill="#ffad70"
      />
      <use
        href="#rei-player"
        transform="translate(105 315) scale(1.66)"
        fill="#9ae7df"
      />
      <path
        d="M99 309C142 342 319 287 249 266S113 260 177 227"
        stroke="#a4fbf0"
        strokeWidth="3"
        className="inkThread"
        fill="none"
        strokeDasharray="6 9"
      />
      <path d="M19 337H361M20 343H360" stroke="#ffe2a4" strokeWidth="3" />
    </svg>
  )
}

export default function Papers({ lang }: { lang: Locale }) {
  const params = useOptions()
  const index = params.get('paper')?.toLowerCase() === 'stage' ? 1 : 0
  const paper = papers[index],
    zh = lang === 'zh'
  return (
    <Screen
      part={5}
      path="/papers"
      lang={lang}
      section="papers"
      back={{
        label: zh ? '返回工作室' : 'Studio',
        href: pathFor(lang, '/') + '?desk=papers'
      }}
    >
      <section
        className="research"
        data-leaf={index}
        aria-labelledby="research-title"
      >
        <header className="researchHead">
          <h1 id="research-title">{word(lang, domains.papers)}</h1>
          <div
            className="researchTabs"
            role="group"
            aria-label={zh ? '选择论文' : 'Select paper'}
          >
            {papers.map(({ id, name }, i) => (
              <button
                key={id}
                type="button"
                data-article={i}
                aria-pressed={index === i}
                onClick={() => changeOptions({ paper: id })}
              >
                <small>0{i + 1}</small>
                {name}
              </button>
            ))}
          </div>
        </header>
        <div className="readingDesk">
          <figure className="printPlate">
            <div className="plateLine" lang="en">
              FIG. 0{index + 1}
            </div>
            {index ? <StageArt /> : <ThreadArt />}
            <figcaption>
              {index
                ? local(lang, '角色状态追踪', 'Character tracking')
                : local(lang, '跨章节检索', 'Cross-chapter retrieval')}
            </figcaption>
          </figure>
          <div className="researchNotes" aria-live="polite" aria-atomic="true">
            <article key={paper.id}>
              <div className="citationLine">
                <span>
                  {index
                    ? local(lang, '评测基准', 'Benchmark')
                    : local(lang, '研究方法', 'Method')}
                </span>
                <time dateTime={paper.date}>
                  <small>{zh ? '首次提交' : 'First submitted'}</small>
                  {paper.date.replaceAll('-', '.')}
                </time>
              </div>
              <h2 lang="en">{paper.name}</h2>
              <cite lang="en">{paper.title}</cite>
              <h3>{word(lang, paper.question)}</h3>
              <p>{word(lang, paper.abstract)}</p>
              <div className="researchRole">
                <strong>{zh ? '我的贡献' : 'My role'}</strong>
                <span>
                  {zh
                    ? '执行对照实验和参考实验'
                    : 'I ran the control and reference experiments.'}
                </span>
              </div>
              <a
                href={paperLink(paper.arxiv)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {zh ? '在 arXiv 阅读' : 'Read on arXiv'}
                <span>{paper.arxiv}</span> ↗
              </a>
            </article>
          </div>
        </div>
      </section>
    </Screen>
  )
}
