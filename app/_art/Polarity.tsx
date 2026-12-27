'use client'
import { useEffect, useRef, useState } from 'react'
import { type Locale, local } from '@/lib/locale'
import { read, store } from '../_shared/location'

function drawPetals(
  air: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number
) {
  const { sin, cos } = Math
  if (!w || !h) return
  air.clearRect(0, 0, w, h)
  const unitSize = Math.max(3.45, Math.min(w, h) * 0.0118)
  for (let k = 0; k < 5; k++) {
    const progress = (t * (0.064 + k * 0.009) + k * 0.216) % 1
    const x =
      w *
      (0.91 +
        0.055 * sin(progress * 7 + k * 3) -
        progress * 0.71 +
        ((k % 3) - 1) * 0.22)
    const y = h * (progress * 0.93 - 0.018)
    air.save()
    air.translate(x, y)
    air.rotate(progress * 7 + k)
    air.scale(
      (0.36 + 0.24 * cos(progress * 14 + k)) * unitSize,
      0.65 * unitSize
    )
    air.globalAlpha = Math.min(1, progress * 5, (1 - progress) * 6) * 0.88
    air.fillStyle = k % 2 ? '#7bdbf0' : '#e683f2'
    air.beginPath()
    air.moveTo(0, 1.94)
    air.quadraticCurveTo(-1.8, 0.15, -0.37, -1.9)
    air.lineTo(0.1, -1.3)
    air.lineTo(0.53, -1.8)
    air.quadraticCurveTo(1.6, -0.22, 0, 1.94)
    air.fill()
    air.restore()
  }
}

export function Polarity({
  lang,
  light,
  flip
}: {
  lang: Locale
  light: boolean
  flip: () => void
}) {
  const surface = useRef<HTMLCanvasElement>(null)
  const elapsed = useRef(0.43)
  const [still, setStill] = useState(false)
  const [reduced, setReduced] = useState(false)
  const zh = lang === 'zh'
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    setStill(read('air') === '1' || read('pause') === '1')
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])
  useEffect(() => {
    const element = surface.current!
    const ctx = element.getContext('2d')
    if (!ctx) return
    let frame = 0,
      then = 0,
      intersects = true
    function run() {
      cancelAnimationFrame(frame)
      if (document.hidden || !intersects) return
      const w = element.clientWidth,
        h = element.clientHeight
      if (!w || !h) return
      const scale = Math.min(devicePixelRatio || 1, 2)
      element.width = Math.round(w * scale)
      element.height = Math.round(h * scale)
      ctx!.setTransform(scale, 0, 0, scale, 0, 0)
      const pause = still || reduced
      const draw = () => drawPetals(ctx!, w, h, elapsed.current)
      then = performance.now()
      draw()
      function tick(now: number) {
        if (now - then >= 32) {
          elapsed.current += Math.min(0.08, (now - then) / 1000)
          then = now
          draw()
        }
        frame = requestAnimationFrame(tick)
      }
      if (!pause) frame = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(run)
    const observer = new IntersectionObserver(entries => {
      intersects = entries[0].isIntersecting
      run()
    })
    resize.observe(element)
    observer.observe(element)
    document.addEventListener('visibilitychange', run)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      observer.disconnect()
      document.removeEventListener('visibilitychange', run)
    }
  }, [still, reduced])
  const label = light
    ? local(lang, '切换至月夜', 'Show moonlight')
    : local(lang, '切换至朝日', 'Show sunrise')
  return (
    <>
      <div className="printedFrame" data-polar={light ? 'light' : 'dark'}>
        <img
          src="/studio/saigyou-ayakashi-moon.webp"
          alt={
            zh
              ? '西行妖的粉樱掩映着白月，青色月光沿树干蜿蜒，将浓墨与留白分开'
              : 'Pink blossoms frame the moon above the Saigyou Ayakashi. Cyan moonlight traces the curve of the trunk between black ink and bare paper.'
          }
          aria-hidden={light}
        />
        <img
          className="palePrint"
          src="/studio/saigyou-ayakashi-sun.webp"
          alt={
            zh
              ? '玫粉色朝日藏在西行妖左侧的花枝间，两只青蝶掠过右侧的墨色夜空'
              : 'A rose-pink sun rises behind the branches of the Saigyou Ayakashi. Two cyan butterflies cross the ink-black sky on the right.'
          }
          aria-hidden={!light}
        />
        <canvas className="sakuraPetals" ref={surface} aria-hidden="true" />
        <span className="wingSeal" lang="zh-CN" aria-hidden="true">
          东方斑樱
        </span>
        <button
          type="button"
          className="swapPrint"
          aria-pressed={light}
          onClick={flip}
        >
          <span className="swapLegend">
            <i aria-hidden="true" />
            <span>{label}</span>
            <b aria-hidden="true">⇄</b>
          </span>
        </button>
      </div>
      {!reduced && (
        <button
          className="airControl"
          type="button"
          aria-label={
            still
              ? local(lang, '继续飘落花瓣', 'Resume falling petals')
              : local(lang, '暂停飘落花瓣', 'Pause falling petals')
          }
          onClick={() => {
            store('air', still ? '0' : '1')
            setStill(!still)
          }}
        >
          {still ? '▶' : 'Ⅱ'}
        </button>
      )}
    </>
  )
}
