'use client'
import { useEffect, useState, type ReactNode } from 'react'
import type { CV } from '@/lib/data/resume'
import { papers, paperLink } from '@/lib/data/research'
import {
  type Locale,
  type Scope,
  pathFor,
  word,
  local,
  scopes
} from '@/lib/locale'
import { read, store } from '../_shared/location'
import { LanguageKeys } from '../_shared/Chrome'
import Seal from './Seal'
import './cv.css'

type Mode = 'field' | 'year'
type Job = CV['projects'][number]
type Creative = CV['personal'][number]
type ResumeState = {
  mode: Mode
  lang: Locale
  early: boolean
  focus?: string
  y?: number
}

function Divider({ scope, lang }: { scope: Scope; lang: Locale }) {
  return (
    <header className="cvChapter" data-shelf={scope}>
      <h3>
        <i aria-hidden="true" />
        <span>{word(lang, scopes[scope])}</span>
        <small>{scope === 'work' ? 'PROFESSIONAL' : 'NON-COMMERCIAL'}</small>
      </h3>
      <div className="cvCross">
        <a
          href={pathFor(lang, '/projects?scope=' + scope)}
          id={'group-' + scope}
          rel="noreferrer"
          data-directory={scope}
          aria-label={
            lang === 'zh'
              ? '查看' + word(lang, scopes[scope]) + '目录'
              : 'View ' + word(lang, scopes[scope])
          }
        >
          {lang === 'zh' ? '查看作品' : 'All works'}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}
function Arrow() {
  return (
    <i aria-hidden="true" className="cvArrow">
      ↗
    </i>
  )
}

function Career({
  item,
  lang,
  mode,
  short
}: {
  item: Job
  lang: Locale
  mode: Mode
  short?: boolean
}) {
  const field = mode === 'field'
  const track = <h4 className="cvTrack">{word(lang, item.area)}</h4>
  const title = <span className="cvWorkTitle">{word(lang, item.title)}</span>
  const body = <span className="cvNote">{word(lang, item.text)}</span>
  const link = item.id ? pathFor(lang, '/projects/' + item.id) : null
  return (
    <section
      className={'cvYear cvProject' + (short && field ? ' cvShort' : '')}
      data-cv-project={item.key}
    >
      {field && track}
      <span className="cvDate">{word(lang, item.date)}</span>
      {!field && track}
      {link ? (
        item.id === '12' ? (
          <div className="cvWork split">
            <div className="cvWorkTitle">
              <a id="job-cad" data-cv-entry="cad" href={link} rel="noreferrer">
                {word(lang, item.title)}
                <Arrow />
              </a>
              <a
                className="cvChild"
                id="job-annotator"
                href={pathFor(lang, '/projects/11')}
                rel="noreferrer"
              >
                {local(lang, '面片标注工具', 'Face annotator')}
                <i aria-hidden="true">↗</i>
              </a>
            </div>
            {body}
          </div>
        ) : (
          <a
            id={'job-' + item.key}
            data-cv-entry={item.key}
            href={link}
            rel="noreferrer"
            className="cvWork"
          >
            {title}
            {body}
            <Arrow />
          </a>
        )
      ) : (
        <div className="cvWork">
          {title}
          {body}
        </div>
      )}
    </section>
  )
}

function Creation({
  lang,
  item,
  mode
}: {
  lang: Locale
  item: Creative
  mode: Mode
}) {
  const field = mode === 'field'
  return (
    <a
      id={'personal-' + item.id}
      className="cvWork"
      href={pathFor(lang, '/projects/' + item.id)}
      rel="noreferrer"
      data-cv-entry={item.key}
    >
      <span className="cvWorkTitle">
        {field && item.id === 'pix'
          ? local(lang, 'Pix · 个人工具', 'Pix · CLI')
          : word(lang, item.title)}
      </span>
      <span className={field ? 'cvWhen' : 'cvNote'}>
        {word(lang, field ? item.date : item.text)}
      </span>
      <Arrow />
    </a>
  )
}

function Creations({
  lang,
  data,
  mode
}: {
  lang: Locale
  data: CV
  mode: Mode
}): ReactNode {
  if (mode === 'year')
    return data.personal.map(item => (
      <section key={item.key} className="cvYear">
        <span className="cvDate">{word(lang, item.date)}</span>
        <h4 className="cvTrack">{word(lang, data.areas[item.area].title)}</h4>
        <Creation item={item} lang={lang} mode={mode} />
      </section>
    ))
  return data.areas.map((area, i) => {
    const items = data.personal.filter(item => item.area === i)
    if (!items.length) return null
    const preferred = (entry: Creative) =>
      Number(['madarazakura', 'mead-of-poetry', 'pix'].includes(entry.id))
    return (
      <section key={i} className="cvGroup">
        <div className="cvDomain">
          <h4>{word(lang, area.title)}</h4>
          <span className="cvIndex">{area.en}</span>
        </div>
        <div className="cvJob">
          <strong>{word(lang, area.desc)}</strong>
          <p>{word(lang, area.note)}</p>
        </div>
        <div className="cvRefs">
          {items
            .sort((a, b) => preferred(b) - preferred(a))
            .map(item => (
              <Creation key={item.key} item={item} lang={lang} mode={mode} />
            ))}
        </div>
      </section>
    )
  })
}

function Research({ lang }: { lang: Locale }) {
  const zh = lang === 'zh'
  return (
    <section className="cvPapers">
      <h3>
        {zh ? '研究论文' : 'Research papers'}
        <small>arXiv · {zh ? '首次提交' : 'First submission'}</small>
      </h3>
      <p className="cvRole">
        {zh
          ? '我在两项研究中都负责执行对照实验和参考实验。'
          : 'I ran the control and reference experiments for both studies.'}
      </p>
      <div className="cvCitations">
        {papers.map(p => (
          <a
            id={'paper-' + p.id}
            key={p.id}
            target="_blank"
            href={paperLink(p.arxiv)}
            rel="noopener noreferrer"
          >
            <b lang="en">{p.name}</b>
            <span lang="en">
              <time dateTime={p.date}>{p.date.replaceAll('-', '.')}</time>arXiv{' '}
              {p.arxiv}
              <i aria-hidden="true">↗</i>
            </span>
            <strong>{word(lang, p.headline)}</strong>
            <cite lang="en">{p.title}</cite>
          </a>
        ))}
      </div>
    </section>
  )
}

export default function Curriculum({ data }: { data: CV }) {
  const [mode, setMode] = useState<Mode>('field')
  const [lang, setLang] = useState<Locale>('zh')
  const [early, setEarly] = useState(false)
  const zh = lang === 'zh',
    field = mode === 'field'
  // Next can rebuild history.state during a document navigation. The fallback
  // is scoped to the tab, and is read only on a history traversal.
  useEffect(() => {
    let frame = 0
    const restore = () => {
      let state: ResumeState | undefined
      const navigation = performance.getEntriesByType('navigation')[0] as
        | PerformanceNavigationTiming
        | undefined
      if (history.state?.reading) state = history.state.reading
      else if (navigation?.type === 'back_forward') {
        try {
          state = JSON.parse(read('reading') || 'null')
        } catch {
          return
        }
      }
      if (!state) return
      setMode(state.mode === 'year' ? 'year' : 'field')
      setLang(state.lang === 'en' ? 'en' : 'zh')
      setEarly(Boolean(state.early))
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (state.focus)
            document.getElementById(state.focus)?.focus({ preventScroll: true })
          if (state.y !== undefined)
            window.scrollTo({ top: state.y, behavior: 'instant' })
        })
      })
    }
    restore()
    window.addEventListener('pageshow', restore)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pageshow', restore)
    }
  }, [])
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = local(
      lang,
      '个人简历 · Curriculum Vitae',
      'Curriculum Vitae · 个人简历'
    )
  }, [lang])

  function remember(id: string) {
    const reading: ResumeState = {
      mode,
      early,
      lang,
      focus: id,
      y: window.scrollY
    }
    history.replaceState({ ...history.state, reading }, '')
    store('reading', JSON.stringify(reading))
  }
  const names = [
    <span lang="zh-CN" key="zh">
      陈丰逸
    </span>,
    <span lang="en" key="en">
      Fengyi Chen
    </span>
  ]
  const rows = (indices: number[]) =>
    indices.map(i => (
      <Career
        key={data.projects[i].key}
        item={data.projects[i]}
        mode={mode}
        lang={lang}
        short={i >= 5}
      />
    ))
  return (
    <main
      id="rei-studio"
      className="cv-root"
      lang={zh ? 'zh-CN' : 'en'}
      onClickCapture={e => {
        const link = (e.target as Element).closest('a')
        if (link) remember(link.id)
      }}
    >
      <div className="studio">
        <section className="record" data-part="4">
          <header className="paneHead bar">
            <div className="cvPlate">
              <i aria-hidden="true" />
              <strong>{zh ? '个人简历' : 'Résumé'}</strong>
              <span lang="en">CURRICULUM VITAE</span>
            </div>
            <LanguageKeys lang={lang} onChange={setLang} />
            <a
              className="back"
              id="studio-link"
              href={pathFor(lang, '/')}
              rel="noreferrer"
            >
              <svg viewBox="0 0 30 16" aria-hidden="true">
                <path d="M2 8H29M9 1 2 8 9 15" />
              </svg>
              <span>{zh ? '工作室' : 'Studio'}</span>
            </a>
          </header>
          <article className="cvFile" data-sort={mode}>
            <header className="cvHeading">
              <div className="cvIntro">
                <h1 className="cvName">{zh ? names : names.reverse()}</h1>
                <p>
                  <span>
                    {zh
                      ? '高级前端工程师，负责前端与平台架构。'
                      : 'Senior frontend engineer working on frontend and platform architecture.'}
                  </span>{' '}
                  <span>
                    {zh
                      ? '也做桌游设计和日中翻译。'
                      : 'I also design tabletop games and translate from Japanese into Chinese.'}
                  </span>
                </p>
                <address
                  className="cvContact"
                  aria-label={zh ? '联系方式' : 'Contact'}
                >
                  <a
                    id="mail"
                    rel="noreferrer"
                    href="mailto:rei_utsuho@outlook.com"
                  >
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M1.5 3.5h17v13h-17zM2 4l8 7 8-7" />
                    </svg>
                    rei_utsuho@outlook.com
                  </a>
                  <a
                    id="github"
                    href="https://github.com/UTSUHO"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <circle cx="5" cy="4" r="2.2" />
                      <circle cx="15" cy="5" r="2.2" />
                      <circle cx="5" cy="16" r="2.2" />
                      <path d="M5 6v8m10-7c0 6-10 2-10 7" />
                    </svg>
                    github.com/UTSUHO
                  </a>
                </address>
              </div>
              <div className="cvSeal" aria-hidden="true">
                <Seal />
              </div>
            </header>
            <div className="cvSort">
              <h2>{zh ? '经历与作品' : 'Experience'}</h2>
              <div
                role="group"
                aria-label={zh ? '简历排列方式' : 'Order entries'}
              >
                <button
                  type="button"
                  data-cv-sort="field"
                  aria-pressed={field}
                  onClick={() => setMode('field')}
                >
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M1 1H7V7H1ZM10 1H16V7H10ZM1 10H7V16H1ZM10 10H16V16H10Z" />
                  </svg>
                  {zh ? '按领域' : 'By field'}
                </button>
                <button
                  type="button"
                  data-cv-sort="year"
                  aria-pressed={!field}
                  onClick={() => setMode('year')}
                >
                  <svg viewBox="0 0 18 18" aria-hidden="true">
                    <path d="M2 1H4V17H2ZM0 1H6V6H0ZM0 11H6V16H0ZM8 2H17V4H8ZM8 12H17V14H8Z" />
                  </svg>
                  {zh ? '按时间' : 'Timeline'}
                </button>
              </div>
            </div>
            <div className="cvList">
              <Divider scope="work" lang={lang} />
              <div className="cvTenure">
                <strong>{word(lang, data.employer[0])}</strong>
                <span>{word(lang, data.employer[1])}</span>
              </div>
              {rows(field ? [0, 1, 2, 4, 3] : [0, 1, 2, 3, 4])}
              {field && (
                <h4 className="cvOther">
                  {zh ? '其他工程项目' : 'Other engineering projects'}
                </h4>
              )}
              {rows([5, 6, 7])}
              {field ? (
                <details
                  className="cvEarly"
                  open={early}
                  onToggle={e => setEarly(e.currentTarget.open)}
                >
                  <summary>
                    {zh
                      ? '校内与实习 · 2 项'
                      : 'Coursework and internship · 2 projects'}
                  </summary>
                  {rows([8, 9])}
                </details>
              ) : (
                <>
                  <h4 className="cvOther">
                    {zh ? '校内与实习' : 'Coursework and internship'}
                  </h4>
                  {rows([8, 9])}
                </>
              )}
              <Divider scope="personal" lang={lang} />
              <Creations lang={lang} mode={mode} data={data} />
            </div>
            <Research lang={lang} />
            <div className="cvSchool">
              <b>{zh ? '教育背景' : 'Education'}</b>
              <strong lang="en">Rochester Institute of Technology</strong>
              <span>
                {zh
                  ? '网络与移动计算 · 理学学士'
                  : 'B.Sc. in Web & Mobile Computing'}
              </span>
              <span className="cvStudyYears">2016.08 – 2022.01</span>
            </div>
          </article>
        </section>
      </div>
    </main>
  )
}
