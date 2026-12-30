'use client'

import { useEffect, useMemo, useState } from 'react'
import { type Locale, local, pathFor } from '@/lib/locale'
import { Header } from '../_shared/Chrome'
import { read, store, useOptions } from '../_shared/location'
import { adjacentQuery } from '../_shared/recordLinks'
import styles from './page.module.css'

const trainRows = [
  { name: 'GPU-01', value: 72 },
  { name: 'GPU-02', value: 64 },
  { name: 'GPU-03', value: 58 }
]

const inferenceRows = [
  { name: 'GPU-01', value: 44 },
  { name: 'GPU-02', value: 36 },
  { name: 'GPU-03', value: 28 }
]

const inputPaths = [
  'M145 34 H238 L290 92 H322',
  'M145 86 H254 L290 108 H322',
  'M145 138 H254 L290 124 H322',
  'M145 190 H238 L290 140 H322'
]

function UtilizationBand({
  title,
  rows,
  zh
}: {
  title: string
  zh: boolean
  rows: typeof trainRows
}) {
  return (
    <section
      className={styles['utilization-band']}
      aria-label={title + (zh ? '使用率' : ' utilization')}
    >
      <div className={styles['band-heading']}>
        <span>{title}</span>
        <span className={styles['band-rule']} />
        <small>{zh ? '使用率' : 'UTILIZATION'}</small>
      </div>

      <div className={styles['metric-table']}>
        {rows.map(row => (
          <div className={styles['metric-row']} key={`${title}-${row.name}`}>
            <div className={styles['metric-name']}>
              <span>{row.name}</span>
              <i role="img" aria-label={zh ? '正常' : 'Healthy'} />
            </div>
            <div
              className={styles.meter}
              role="meter"
              aria-label={row.name}
              aria-valuenow={row.value}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${row.value}%` }} />
            </div>
            <b aria-hidden="true">{row.value}%</b>
          </div>
        ))}
      </div>
    </section>
  )
}

function KubeGlyph() {
  return (
    <svg
      viewBox="0 0 74 74"
      aria-hidden="true"
      className={styles['kube-glyph']}
    >
      <circle cx="37" cy="37" r="10" />
      {[0, 60, 120, 180, 240, 300].map(angle => {
        const rad = (angle * Math.PI) / 180
        const x1 = Number((37 + Math.cos(rad) * 10).toFixed(4))
        const y1 = Number((37 + Math.sin(rad) * 10).toFixed(4))
        const x2 = Number((37 + Math.cos(rad) * 25).toFixed(4))
        const y2 = Number((37 + Math.sin(rad) * 25).toFixed(4))
        return (
          <g key={angle}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} />
            <circle cx={x2} cy={y2} r="4.2" />
          </g>
        )
      })}
    </svg>
  )
}

function WorkloadGlyph() {
  return (
    <svg
      viewBox="0 0 80 70"
      aria-hidden="true"
      className={styles['workload-glyph']}
    >
      <path d="M40 6 66 20 40 34 14 20 40 6Z" />
      <path d="m18 31 22 12 22-12" />
      <path d="m18 43 22 12 22-12" />
      <path d="m18 55 22 12 22-12" />
    </svg>
  )
}

function MiniCubes({ count }: { count: number }) {
  return (
    <div className={styles['mini-cubes']} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} style={{ animationDelay: `${index * 0.23}s` }}>
          <i />
        </span>
      ))}
      <em>•••</em>
    </div>
  )
}

function K8sArchitecture({ zh }: { zh: boolean }) {
  return (
    <section
      className={styles['k8s-architecture']}
      aria-label={zh ? 'Kubernetes 编排' : 'Kubernetes orchestration'}
    >
      <div className={styles['architecture-heading']}>
        <span>{zh ? 'K8S 编排' : 'K8S ORCHESTRATION'}</span>
        <i />
      </div>

      <div className={styles['architecture-flow']}>
        <article className={styles['architecture-card']}>
          <h3>{zh ? 'K8S 控制' : 'K8S CONTROL'}</h3>
          <KubeGlyph />
          <ul>
            <li>{zh ? 'API 服务器' : 'API SERVER'}</li>
            <li>{zh ? '弹性伸缩' : 'HPA / SCALING'}</li>
            <li>{zh ? '设备插件' : 'DEVICE PLUGIN'}</li>
          </ul>
          <div className={styles['architecture-subcard']}>
            <span>{zh ? '节点' : 'NODES'}</span>
            <MiniCubes count={3} />
            <b>3×</b>
          </div>
        </article>

        <div className={styles['architecture-link']} aria-hidden="true">
          <span />
        </div>

        <article className={styles['architecture-card']}>
          <h3>{zh ? 'GPU 工作负载' : 'GPU WORKLOAD'}</h3>
          <WorkloadGlyph />
          <ul>
            <li>{zh ? '服务' : 'SERVICE'}</li>
            <li>{zh ? '部署' : 'DEPLOYMENT'}</li>
            <li>{zh ? '资源配额' : 'RESOURCE QUOTA'}</li>
          </ul>
          <div className={styles['architecture-subcard']}>
            <span>{zh ? '容器组' : 'PODS'}</span>
            <MiniCubes count={3} />
            <b>12×</b>
          </div>
        </article>
      </div>
    </section>
  )
}

function SchedulerGlyph({ zh }: { zh: boolean }) {
  const spokes = useMemo(() => [0, 60, 120, 180, 240, 300], [])
  return (
    <g className={styles['scheduler-glyph']}>
      <circle
        cx="392"
        cy="116"
        r="60"
        className={`${styles['scheduler-ring']} ${styles['ring-a']}`}
      />
      <circle
        cx="392"
        cy="116"
        r="50"
        className={`${styles['scheduler-ring']} ${styles['ring-b']}`}
      />
      <circle cx="392" cy="116" r="14" />
      {spokes.map(angle => {
        const rad = (angle * Math.PI) / 180
        const x1 = Number((392 + Math.cos(rad) * 14).toFixed(4))
        const y1 = Number((116 + Math.sin(rad) * 14).toFixed(4))
        const x2 = Number((392 + Math.cos(rad) * 34).toFixed(4))
        const y2 = Number((116 + Math.sin(rad) * 34).toFixed(4))
        return (
          <g key={angle}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} />
            <circle cx={x2} cy={y2} r="5.5" />
          </g>
        )
      })}
      <text
        x="392"
        y="211"
        textAnchor="middle"
        className={styles['node-label']}
      >
        {zh ? '调度器' : 'SCHEDULER'}
      </text>
    </g>
  )
}

function JobIcon({
  y,
  number,
  zh
}: {
  y: number
  number: number
  zh: boolean
}) {
  return (
    <g className={styles['job-node']}>
      <path d={`M14 ${y - 16}h21l9 9v23H14Z`} />
      <path d={`M35 ${y - 16}v10h9`} />
      <path d={`M21 ${y + 2}h16M21 ${y + 9}h12`} />
      <text x="55" y={y + 5}>
        {(zh ? '作业 0' : 'JOB 0') + number}
      </text>
    </g>
  )
}

function ControlPlane({ zh, paused }: { zh: boolean; paused: boolean }) {
  const [activeCells, setActiveCells] = useState([2, 5, 8])

  useEffect(() => {
    if (paused) return
    const chooseCells = () => {
      const pool = Array.from({ length: 12 }, (_, index) => index)
      for (let index = pool.length - 1; index > 0; index -= 1) {
        const swap = Math.floor(Math.random() * (index + 1))
        ;[pool[index], pool[swap]] = [pool[swap], pool[index]]
      }
      const count = 1 + Math.floor(Math.random() * 3)
      setActiveCells(pool.slice(0, count))
    }

    const timer = window.setInterval(chooseCells, 1180)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <svg
      className={styles['control-diagram']}
      viewBox="0 0 752 230"
      role="img"
      aria-label={
        zh
          ? '四项作业经同一个调度器分配到三行四列的 GPU 集群'
          : 'Four jobs converge on one scheduler and are dispatched to a three by four GPU cluster'
      }
    >
      <defs>
        <filter id="pulse-glow" x="-200%" y="-200%" width="400%" height="400%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {inputPaths.map((path, index) => (
        <g key={path}>
          <path d={path} className={styles['motion-path']} />
          {!paused && (
            <circle
              r="4.8"
              className={styles['route-marker']}
              filter="url(#pulse-glow)"
            >
              <animateMotion
                dur="4.8s"
                begin={`${index * -1.15}s`}
                repeatCount="indefinite"
                path={path}
              />
            </circle>
          )}
        </g>
      ))}

      {[34, 86, 138, 190].map((y, index) => (
        <JobIcon zh={zh} key={y} y={y} number={index + 1} />
      ))}

      <SchedulerGlyph zh={zh} />

      <path d="M452 116H523" className={styles['motion-path']} />
      <path
        d="M523 116 560 78M523 116h37M523 116l37 38"
        className={styles['assignment-path']}
      />
      {!paused && (
        <circle
          r="5.5"
          className={styles['route-marker']}
          filter="url(#pulse-glow)"
        >
          <animateMotion
            dur="1.35s"
            begin="0.85s"
            repeatCount="indefinite"
            path="M452 116H523L560 116"
          />
        </circle>
      )}

      <path d="M570 63h-10v106h10" className={styles['cluster-bracket']} />
      {Array.from({ length: 12 }, (_, index) => {
        const column = index % 4
        const row = Math.floor(index / 4)
        const x = 580 + column * 39
        const y = 64 + row * 39
        const isActive = activeCells.includes(index)
        return (
          <rect
            key={index}
            x={x}
            y={y}
            width="29"
            height="29"
            rx="3"
            className={
              isActive
                ? `${styles['compute-cell']} ${styles['is-active']}`
                : styles['compute-cell']
            }
          />
        )
      })}
      <text
        x="638"
        y="207"
        textAnchor="middle"
        className={styles['node-label']}
      >
        {zh ? 'GPU 集群' : 'GPU CLUSTER'}
      </text>
      <text x="638" y="222" textAnchor="middle" className={styles['node-meta']}>
        {zh ? '3 行 × 4 分片' : '3 ROWS × 4 SHARDS'}
      </text>
    </svg>
  )
}

export default function Training({ lang }: { lang: Locale }) {
  const zh = lang === 'zh'
  const project = pathFor(
    lang,
    '/projects/10' + adjacentQuery(useOptions(), '10')
  )
  const [off, setOff] = useState(false)
  const [reduced, setReduced] = useState(false)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      setReduced(media.matches)
      setVisible(!document.hidden)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') location.assign(project)
    }
    update()
    setOff(
      read('demo') === '1' || (read('demo') === null && read('pause') === '1')
    )
    media.addEventListener('change', update)
    document.addEventListener('visibilitychange', update)
    window.addEventListener('keydown', esc)
    return () => {
      media.removeEventListener('change', update)
      document.removeEventListener('visibilitychange', update)
      window.removeEventListener('keydown', esc)
    }
  }, [project])
  const paused = reduced || off || !visible
  return (
    <main className={styles['demo-page']} data-paused={paused}>
      <div className={styles['demo-shell']}>
        <div
          id="rei-studio"
          className={styles.navbar}
          lang={zh ? 'zh-CN' : 'en'}
        >
          <div className="studio">
            <div className="record">
              <Header
                lang={lang}
                path="/ai-training-showcase"
                back={{
                  href: project,
                  label: local(lang, '技术档案', 'Project')
                }}
              />
            </div>
          </div>
        </div>
        <header className={styles['demo-header']}>
          <div>
            <span className={styles.eyebrow}>
              {zh ? '界面演示 / 模拟数据' : 'INTERFACE DEMO / SIMULATED DATA'}
            </span>
            <h1>{zh ? 'AI 训推平台' : 'AI TRAINING PLATFORM'}</h1>
          </div>
          <button
            type="button"
            disabled={reduced}
            aria-pressed={paused}
            className={styles['live-indicator']}
            onClick={() => {
              setOff(!off)
              store('demo', off ? '0' : '1')
            }}
          >
            <i />
            <span>
              {reduced
                ? local(lang, '静态模式', 'Still')
                : off
                ? local(lang, '开启动效', 'Play')
                : local(lang, '暂停动效', 'Pause')}
            </span>
          </button>
        </header>

        <div className={styles['showcase-canvas']}>
          <section
            className={`${styles['visual-panel']} ${styles['cluster-panel']}`}
          >
            <header className={styles['panel-header']}>
              <span>03</span>
              <i>{'//'}</i>
              <h2>{zh ? 'GPU 集群' : 'GPU CLUSTER'}</h2>
            </header>

            <div className={styles['cluster-content']}>
              <div className={styles['utilization-column']}>
                <UtilizationBand
                  zh={zh}
                  title={zh ? '训练' : 'TRAIN'}
                  rows={trainRows}
                />
                <UtilizationBand
                  zh={zh}
                  title={zh ? '推理' : 'INFERENCE'}
                  rows={inferenceRows}
                />
              </div>
              <K8sArchitecture zh={zh} />
            </div>
          </section>

          <section
            className={`${styles['visual-panel']} ${styles['control-panel']}`}
          >
            <header className={`${styles['panel-header']} ${styles.compact}`}>
              <span>02</span>
              <i>{'//'}</i>
              <h2>{zh ? '控制平面' : 'CONTROL PLANE'}</h2>
            </header>
            <ControlPlane zh={zh} paused={paused} />
          </section>
        </div>

        <footer className={styles['demo-footer']}>
          <span>
            {zh
              ? '作业接入 / 调度 / GPU 分配'
              : 'JOB FAN-IN / SCHEDULING / GPU DISPATCH'}
          </span>
          <span>{zh ? '800 × 760 可视化示意' : '800 × 760 VISUAL SYSTEM'}</span>
        </footer>
      </div>
    </main>
  )
}
