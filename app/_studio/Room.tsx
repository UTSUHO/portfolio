'use client'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  type Locale,
  type Copy,
  type Domain,
  entrances,
  domainPath,
  word,
  local
} from '@/lib/locale'
import { createPainter } from './painter'
import { roomReady } from '../_shared/returnToRoom'
import { read, store } from '../_shared/location'
import './room.css'

const objects = [
  {
    name: 'computer',
    label: ['工程与图形', 'Engineering'],
    access: ['电脑，打开工程与图形', 'Computer, open engineering and graphics'],
    intro: [
      '从智能体工作台到三维模型标注，我关心的是怎样把复杂的操作交到使用者手上。',
      'From agent workbenches to 3D annotation tools, I design interfaces that make complex tasks easier to follow.'
    ]
  },
  {
    name: 'tabletop',
    label: ['游戏设计', 'Games'],
    access: ['棋盘，打开游戏设计', 'Board, open game design'],
    intro: [
      '在《诗之蜜酒》里把诗句拼成一节诗，或在 SRPG 里为下一场战斗选课。',
      'Build a stanza in Mead of Poetry or choose a course for your next battle in SRPG.'
    ]
  },
  {
    name: 'shelfCat',
    label: ['猫的收藏', 'Collection'],
    access: [
      '书架上的黑猫，打开翻译和小玩意',
      'Black cat, open translations and side projects'
    ],
    intro: [
      '这里收着我参与的游戏汉化和字幕翻译，还有设计习作和自己写的小工具。',
      'Games and shows I’ve helped translate, alongside my design studies and personal tools.'
    ]
  },
  {
    name: 'notebook',
    label: ['论文工作', 'Research'],
    access: ['打开的书，阅读论文工作', 'Open book, explore research'],
    intro: [
      '这一幕里，角色知道什么？翻开书，看看我参与的两项长篇叙事研究。',
      'What does a character know at this point in the story? Two studies on how models follow a long narrative.'
    ]
  }
] as const
const times = [
  {
    id: -1,
    label: ['自动', 'Auto'],
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path
          d="M4 2H16V4H18V6H20V14H18V16H16V18H4V16H2V14H0V6H2V4H4ZM5 4V6H3V14H5V16H15V14H17V6H15V4ZM9 5H11V10H15V12H9Z"
          fillRule="evenodd"
        />
      </svg>
    )
  },
  {
    id: 2,
    label: ['清晨', 'Dawn'],
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M1 15H19V17H1ZM5 13A5 5 0 1 1 15 13ZM9 2H11V6H9ZM2 5L5 8 4 9 1 6ZM18 5L19 6 16 9 15 8ZM0 11H3V13H0ZM17 11H20V13H17Z" />
      </svg>
    )
  },
  {
    id: 3,
    label: ['中午', 'Noon'],
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M8 5H12V6H14V8H15V12H14V14H12V15H8V14H6V12H5V8H6V6H8ZM9 0H11V3H9ZM9 17H11V20H9ZM0 9H3V11H0ZM17 9H20V11H17ZM2 2H5V5H2ZM15 2H18V5H15ZM2 15H5V18H2ZM15 15H18V18H15Z" />
      </svg>
    )
  },
  {
    id: 0,
    label: ['黄昏', 'Dusk'],
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M1 13H19V15H1ZM4 17H16V18H4ZM5 11A5 5 0 1 1 15 11ZM9 1H11V4H9ZM2 3L5 6 4 7 1 4ZM18 3L19 4 16 7 15 6ZM0 9H3V11H0ZM17 9H20V11H17Z" />
      </svg>
    )
  },
  {
    id: 1,
    label: ['夜晚', 'Night'],
    icon: (
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <path d="M8 1H12V3H9V5H8V11H10V13H16V12H19V14H17V16H15V18H6V16H4V14H2V6H4V4H6V2H8ZM15 2H17V4H19V6H17V8H15V6H13V4H15Z" />
      </svg>
    )
  }
] as const
const backdrops = ['', 'city', 'summit', 'harbor']
const names: Copy[] = [
  ['工业河岸', 'Industrial riverside'],
  ['霓虹城市', 'Neon city'],
  ['雪山观测站', 'Alpine observatory'],
  ['海上发射港', 'Coastal launch site']
]
const hours = [18, 22, 7, 12]
const two = (n: number) => String(n).padStart(2, '0')

function moment(date: Date | null, choice: number) {
  const hour = choice < 0 ? date?.getHours() ?? 12 : hours[choice]
  const minute = choice < 0 ? date?.getMinutes() ?? 0 : 0
  const month = (date?.getMonth() ?? 0) + 1
  const season =
    month < 3 || month === 12 ? 3 : month < 6 ? 0 : month < 9 ? 1 : 2
  const sky = hour < 5 || hour >= 20 ? 1 : hour < 9 ? 2 : hour < 17 ? 3 : 0
  const weather: Copy[] = [
    ['春 · 花瓣', 'Spring · Petals'],
    sky === 1
      ? ['夏 · 夜雨', 'Summer · Rain']
      : sky === 0
      ? ['夏 · 流萤', 'Summer · Fireflies']
      : ['夏 · 海鸟', 'Summer · Gulls'],
    ['秋 · 落叶', 'Autumn · Leaves'],
    ['冬 · 飘雪', 'Winter · Snow']
  ]
  return {
    sky,
    season,
    label: weather[season],
    time: two(hour) + ':' + two(minute),
    date: date ? two(month) + '.' + two(date.getDate()) + ' ' : ''
  }
}

function Avatar() {
  return (
    <svg
      className="avatar"
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d="M0 0H24V24H0Z" fill="#45415d" />
      <path d="M1 1H23V23H1Z" fill="#24243f" />
      <path
        d="M1 6V1H6M18 1H23V6M23 18V23H18M6 23H1V18"
        stroke="#f9bd69"
        fill="none"
      />
      <g className="anvil">
        <path
          d="M0 3h8V1h23v5h-3v2h-3v2h-4v6h4v2h3v3H6v-3h3v-2h4v-6H8V9H5V7H3V5H0Z"
          transform="translate(3 6) scale(.57)"
          fill="var(--warm)"
        />
        <path d="M4 7H20M8 10H17M7 16H16" stroke="var(--milk)" />
        <path d="M15 4H16V7H15ZM14 5H17V6H14Z" fill="#fff4bd" />
      </g>
      <g className="catFace">
        <path
          fill="#ffbf89"
          d="M4 5H6V7H8V9H16V7H18V5H20V17H18V19H6V17H4ZM7 12V14H10V12ZM14 12V14H17V12ZM11 15V16H13V15Z"
          fillRule="evenodd"
        />
        <path fill="#f78b66" d="M7 15H9V16H7ZM15 15H17V16H15Z" />
      </g>
      <g className="pageIcon">
        <path fill="#a6ddf7" d="M3 7H8V8H10V9H14V8H16V7H21V18H15V19H9V18H3Z" />
        <path fill="#fff2c7" d="M4 5H9V6H11V7H13V6H15V5H20V16H14V17H10V16H4Z" />
        <path
          d="M11 7H13V18H11ZM5 8H9V9H5ZM5 10H9V11H5ZM6 12H10V13H6ZM15 8H19V9H15ZM15 10H19V11H15Z"
          fill="#64455b"
        />
        <path d="M14 5H16V15H14Z" fill="#df533b" />
      </g>
      <g className="horizon">
        <path d="M9 4H15V5H17V7H18V8H6V7H7V5H9Z" fill="#dda4ff" />
        <path d="M6 9H18V11H6ZM6 12H18V13H6ZM8 14H16V15H8Z" fill="#f46dec" />
        <path
          d="M3 18L8 14L11 17L15 12L21 18Z"
          fill="#241932"
          stroke="#a781ff"
          strokeWidth="1"
        />
        <path d="M4 19H20M9 18L7 21M15 18L17 21" fill="none" stroke="#f79dee" />
      </g>
    </svg>
  )
}

type Props = {
  lang: Locale
  paused: boolean
  pause: () => void
  open: (id: Domain) => void
  onRidge: (ridge: Uint8Array) => void
  busy: boolean
  reduced: boolean
}

export default function Room({
  lang,
  paused,
  pause,
  open,
  onRidge,
  busy,
  reduced
}: Props) {
  const [date, setDate] = useState<Date | null>(null)
  const [choice, setChoice] = useState(3)
  const [current, setCurrent] = useState(-1)
  const { sky, season, label, time, date: day } = moment(date, choice)
  const [loaded, setLoaded] = useState<number[]>([3])
  const [painted, setPainted] = useState(3)
  const [failed, setFailed] = useState(false)
  const [maskMissing, setMaskMissing] = useState(false)
  const [missed, setMissed] = useState<number[]>([])
  const home = useRef<HTMLImageElement>(null),
    front = useRef<HTMLCanvasElement>(null),
    tube = useRef<HTMLCanvasElement>(null)
  const painter = useRef<ReturnType<typeof createPainter> | null>(null)
  const [ready, setReady] = useState(false)
  const [visible, setVisible] = useState(true)
  const elapsed = useRef(0)
  const touch = useRef<{
    time: number
    x: number
    y: number
    cancel: boolean
  } | null>(null)
  const highlight = current >= 0 ? objects[current] : undefined
  const zh = lang === 'zh'
  useEffect(() => {
    const remembered = Number(read('period') ?? 3)
    if (times.some(t => t.id === remembered)) setChoice(remembered)
    let timer: number
    const update = () => {
      window.clearTimeout(timer)
      setVisible(!document.hidden)
      if (document.hidden) return
      setDate(new Date())
      timer = window.setTimeout(update, 60000 - (Date.now() % 60000) + 20)
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  useEffect(() => {
    let live = true
    const base = home.current!,
      mask = new Image()
    mask.crossOrigin = 'anonymous'
    mask.src = '/studio/window.png'
    if (base.complete && !base.naturalWidth) setFailed(true)
    Promise.all([base.decode(), mask.decode()])
      .then(() => {
        if (!live) return
        const pen = createPainter(base, mask, front.current!, tube.current!)
        painter.current = pen
        onRidge(pen.ridge)
        setReady(true)
      })
      .catch(() => {
        if (!live) return
        if (!base.naturalWidth) setFailed(true)
        if (!mask.naturalWidth) setMaskMissing(true)
      })
    return () => {
      live = false
      painter.current = null
    }
  }, [onRidge])
  useEffect(() => {
    if (!sky) {
      setPainted(0)
      return
    }
    let active = true
    const image = new Image()
    image.src = '/studio/' + backdrops[sky] + '.webp'
    image
      .decode()
      .then(() => {
        if (!active) return
        setLoaded(old => (old.includes(sky) ? old : [...old, sky]))
        setMissed(old => (old.includes(sky) ? old.filter(k => k !== sky) : old))
        setPainted(sky)
      })
      .catch(() => {
        if (active) {
          setMissed(old => (old.includes(sky) ? old : [...old, sky]))
          setPainted(old => (old === sky ? 0 : old))
        }
      })
    return () => {
      active = false
    }
  }, [sky])
  useEffect(() => {
    if (!visible || !ready) return
    let id = 0,
      last = performance.now()
    const draw = () =>
      painter.current?.draw(elapsed.current, current, {
        sky: painted,
        season,
        paused
      })
    draw()
    function tick(now: number) {
      if (now - last >= (current >= 0 ? 40 : 64)) {
        elapsed.current += Math.min(0.12, (now - last) / 1000)
        last = now
        draw()
      }
      id = requestAnimationFrame(tick)
    }
    if (!paused && !busy) id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [ready, current, painted, season, paused, visible, busy])
  useEffect(() => {
    if (!date || (!ready && !failed && !maskMissing)) return
    if (painted === sky || missed.includes(sky)) roomReady()
  }, [date, ready, failed, maskMissing, painted, sky, missed])
  const preview = (e: PointerEvent, i: number) => {
    if (e.pointerType === 'touch') {
      touch.current = {
        time: Date.now(),
        x: e.clientX,
        y: e.clientY,
        cancel: false
      }
      setCurrent(i)
    }
  }
  return (
    <div className="lobby" data-sky={painted}>
      <h1 className="sr-only">
        {local(lang, 'Rei Utsuho 的像素工作室', 'Rei Utsuho’s pixel studio')}
      </h1>
      <div className={'viewPort' + (failed ? ' room-missing' : '')}>
        <div
          className="room"
          role="group"
          aria-label={local(
            lang,
            '工作台上的四个入口',
            'Four objects on the desk'
          )}
        >
          <img
            className="base"
            ref={home}
            width="1672"
            height="941"
            fetchPriority="high"
            alt={local(
              lang,
              '窗前的像素工作台，黑猫卧在书架上。',
              'A pixel-art desk by the window with a black cat on the shelf.'
            )}
            src="/studio/room.webp"
            onError={() => setFailed(true)}
          />
          <div className="panes" aria-hidden="true">
            {loaded.map(k => (
              <img
                key={k}
                alt=""
                src={'/studio/' + backdrops[k] + '.webp'}
                className={'world world-' + k + (painted === k ? ' shown' : '')}
                fetchPriority={k === 3 ? 'high' : 'auto'}
              />
            ))}
          </div>
          <div className="shade" aria-hidden="true" />
          <canvas
            ref={front}
            id="rei-front"
            width={836}
            height={471}
            aria-hidden="true"
          />
          <canvas
            ref={tube}
            id="rei-crt"
            width={184}
            height={156}
            aria-hidden="true"
          />
          {objects.map(({ name, label, access }, i) => (
            <a
              key={name}
              id={'desk-' + entrances[i]}
              data-object={entrances[i]}
              href={domainPath(lang, entrances[i])}
              aria-label={word(lang, access)}
              className={'entry ' + name + (current === i ? ' lit' : '')}
              onFocus={e => {
                if (e.currentTarget.matches(':focus-visible')) setCurrent(i)
              }}
              onBlur={() => setCurrent(-1)}
              onPointerEnter={e => {
                if (e.pointerType !== 'touch') setCurrent(i)
              }}
              onPointerLeave={() => setCurrent(-1)}
              onPointerDown={e => preview(e, i)}
              onPointerMove={e => {
                const t = touch.current
                if (t && Math.hypot(t.x - e.clientX, t.y - e.clientY) > 12)
                  t.cancel = true
              }}
              onPointerCancel={() => {
                touch.current = null
                setCurrent(-1)
              }}
              onPointerUp={e => {
                if (e.pointerType === 'touch') setCurrent(-1)
              }}
              onContextMenu={e => {
                if (touch.current) e.preventDefault()
              }}
              onClick={e => {
                if (
                  e.button ||
                  e.altKey ||
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey
                )
                  return
                e.preventDefault()
                const t = touch.current
                touch.current = null
                if (e.detail && t && (t.cancel || Date.now() - t.time >= 440))
                  return
                open(entrances[i])
              }}
            >
              <span className="tag">
                {i === 2 && (
                  <svg viewBox="0 0 18 16" aria-hidden="true">
                    <path
                      d="M1 0H3V2H5V4H13V2H15V0H17V13H15V15H3V13H1ZM4 8V10H7V8ZM11 8V10H14V8ZM8 11V12H10V11Z"
                      fillRule="evenodd"
                    />
                  </svg>
                )}
                {word(lang, label)}
              </span>
              <span className="target" />
            </a>
          ))}
        </div>
      </div>
      <div className="narrator">
        <Avatar />
        <div aria-live="polite">
          <h2>{highlight ? word(lang, highlight.label) : 'Rei Utsuho'}</h2>
          <p>
            {highlight
              ? word(lang, highlight.intro)
              : local(
                  lang,
                  '我写软件、做图形实验、设计桌游、翻译日文游戏，也研究模型如何读懂故事。',
                  'I write software, experiment with graphics, design games, translate Japanese and study how models understand stories.'
                )}
          </p>
        </div>
      </div>
      <div className="tools">
        <div className="reading" role="status" aria-atomic="true">
          <time dateTime={time}>
            {day}
            {time}
          </time>
          <span className="weather">
            {failed || maskMissing || missed.includes(sky)
              ? zh
                ? '远景暂不可用'
                : 'Scene unavailable'
              : date
              ? word(lang, label)
              : word(lang, names[3])}
          </span>
        </div>
        <div
          className="periods"
          role="group"
          aria-label={
            zh
              ? '窗外时段，自动跟随当地时间'
              : 'Time of day, Auto uses your local clock'
          }
        >
          {times.map(t => (
            <button
              key={t.id}
              type="button"
              aria-pressed={choice === t.id}
              className={t.id === -1 ? 'automatic' : 'sight'}
              data-sky-id={t.id}
              onClick={() => {
                setDate(new Date())
                setChoice(t.id)
                store('period', String(t.id))
              }}
            >
              {t.icon}
              {word(lang, t.label)}
            </button>
          ))}
        </div>
        <button
          type="button"
          className="motion"
          aria-pressed={paused}
          disabled={reduced}
          onClick={pause}
        >
          {reduced
            ? zh
              ? '静态模式'
              : 'Still'
            : paused
            ? zh
              ? '开启动效'
              : 'Play'
            : zh
            ? '暂停动效'
            : 'Pause'}
        </button>
      </div>
    </div>
  )
}
