import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { entrances, type Domain } from '@/lib/locale'
import { grid, sample, paintInterior, pixelBox, type Plates } from './grid'
import { roomReady } from '../_shared/returnToRoom'
import { createPainter } from './painter'
import { createCyber } from './effects/cyber'
import { createHabitat } from './effects/habitat'
import { drawWorkshopInterior } from './effects/workshopInterior'
import { drawWorkshopProps } from './effects/workshopProps'
import { createMagic } from './effects/magic'
import { createValhalla } from './effects/valhalla'
import {
  initialTheme,
  layers,
  props,
  scenes,
  objects,
  isWorkshop,
  workshopSkies,
  type Theme,
  type Slot
} from './scenes'

const effects = {
  cyber: createCyber,
  habitat: createHabitat,
  magic: createMagic
}

async function load(src: string) {
  const image = new Image()
  image.src = src
  await image.decode()
  return image
}

type Snapshot = {
  theme: Theme
  plates?: Plates
}

// Keep displaying the complete previous room until the next set has decoded.
// A slower request cannot replace a newer selection, even when switching back.
export function useScenery(theme: Theme, restored: boolean) {
  const [scene, setScene] = useState<Snapshot>({ theme: initialTheme })
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    if (!restored) return
    let live = true
    const parts = scenes[theme]
    async function prepare() {
      const plates: Plates = {}
      let incomplete = false
      await Promise.all(
        layers.map(async slot => {
          const part = parts[slot]
          if (!part) return
          try {
            plates[slot] = await load(part.src)
          } catch {
            incomplete = true
          }
        })
      )
      if (!live) return
      // Never strand a first visit on a blank page if one image is missing.
      // On later switches, keep the previous complete room on screen.
      setScene(previous =>
        incomplete && previous.plates ? previous : { theme, plates }
      )
      setFailed(incomplete)
    }
    setFailed(false)
    void prepare()
    return () => {
      live = false
    }
  }, [theme, restored])
  return { scene, failed }
}

type ArtProps = {
  scene: Snapshot
  season: number
  active?: Domain
  paused: boolean
  busy: boolean
  onRidge: (ridge?: Uint8Array) => void
}

export default function Scenery({
  scene,
  season,
  active,
  paused,
  busy,
  onRidge
}: ArtProps) {
  const { theme, plates } = scene
  const parts = scenes[theme]
  const tiles = useRef<Partial<Record<Slot, HTMLCanvasElement | null>>>({})
  const interior = useRef<HTMLCanvasElement>(null)
  const rear = useRef<HTMLCanvasElement>(null)
  const front = useRef<HTMLCanvasElement>(null)
  const crt = useRef<HTMLCanvasElement>(null)
  const time = useRef(0)
  const workshop = isWorkshop(theme)
  const decorated = workshop && theme !== 'earth'
  const furniture = useRef<HTMLCanvasElement>(null)
  const accents = useRef<HTMLCanvasElement>(null)
  const animation = useRef<
    | ((
        t: number,
        hoverTime: number,
        active: Domain | undefined,
        paused: boolean,
        season: number
      ) => void)
    | null
  >(null)
  useLayoutEffect(() => {
    onRidge()
    if (
      !plates ||
      !interior.current ||
      !front.current ||
      !rear.current ||
      !crt.current
    )
      return
    const enabled = (key: Slot) => !!parts[key]?.animated && !!plates[key]
    paintInterior(interior.current, parts, plates)
    for (const key of layers) {
      const tile = tiles.current[key],
        source = plates[key]
      if (tile && source) sample(tile, source)
    }
    const ctx = front.current.getContext('2d')
    const backdrop = rear.current.getContext('2d')
    if (!ctx || !backdrop) {
      roomReady()
      return
    }
    const [, , w, h] = parts.vista.rect
    backdrop.setTransform(
      rear.current.width / w,
      0,
      0,
      rear.current.height / h,
      0,
      0
    )
    if (isWorkshop(theme)) {
      if (theme !== 'earth') {
        function decorate(
          canvas: HTMLCanvasElement | null,
          paint: (ctx: CanvasRenderingContext2D) => void
        ) {
          const target = canvas?.getContext('2d')
          if (!target) return
          const art = document.createElement('canvas')
          art.width = 540
          art.height = 304
          const ctx = art.getContext('2d')
          if (!ctx) return
          paint(ctx)
          target.clearRect(0, 0, grid.width, grid.height)
          target.imageSmoothingEnabled = false
          target.drawImage(art, 0, 0, grid.width, grid.height)
        }
        decorate(furniture.current, ctx => {
          for (const key of ['room', 'frame', 'desk'] as const)
            if (enabled(key)) drawWorkshopInterior(ctx, theme, key)
        })
        decorate(accents.current, ctx => {
          if (enabled('lamp')) drawWorkshopInterior(ctx, theme, 'lamp')
          drawWorkshopProps(ctx, theme, enabled)
        })
      }
      const home = enabled('engineering') ? plates.engineering : null
      const painter = createPainter(
        home,
        front.current,
        crt.current,
        [...parts.engineering.rect],
        backdrop,
        parts.vista.rect
      )
      if (home) onRidge(painter.ridge)
      animation.current = (time, _, domain, paused, season) =>
        painter.draw(time, domain ? entrances.indexOf(domain) : -1, {
          sky: workshopSkies[theme],
          season,
          paused,
          enabled
        })
    } else {
      ctx.setTransform(grid.width / 1672, 0, 0, grid.height / 941, 0, 0)
      const paint =
        theme === 'valhalla'
          ? createValhalla(ctx, backdrop, parts.vista.rect, {
              image: plates.games,
              layer: tiles.current.games,
              rect: parts.games.rect
            })
          : effects[theme](ctx, backdrop, parts.vista.rect)
      animation.current = (time, hoverTime, domain, still) => {
        ctx.clearRect(0, 0, 1672, 941)
        const state = {
          time,
          hoverTime,
          active: domain ? objects[domain].slot : null,
          still,
          enabled
        }
        paint(state)
      }
    }
    return () => {
      animation.current = null
    }
  }, [theme, parts, plates, onRidge])

  const hover = useRef({ active, start: 0 })
  useLayoutEffect(() => {
    const draw = animation.current
    const canvas = rear.current
    const backdrop = canvas?.getContext('2d')
    if (!draw || !canvas || !backdrop) return
    const [, , w, h] = parts.vista.rect
    if (hover.current.active !== active)
      hover.current = { active, start: time.current }
    let request = 0,
      last = 0
    const repaint = () => {
      backdrop.clearRect(0, 0, w, h)
      draw(
        time.current,
        paused ? 1.13 : time.current - hover.current.start,
        active,
        paused,
        season
      )
    }
    function tick(now: number) {
      const delta = last ? now - last : 0
      if (!last || delta >= (active ? 30 : 60)) {
        const dt = Math.min(0.12, delta / 1000)
        time.current += dt
        last = now
        repaint()
      }
      if (!paused && !busy && !document.hidden)
        request = requestAnimationFrame(tick)
    }
    function resume() {
      cancelAnimationFrame(request)
      last = 0
      if (!document.hidden) tick(performance.now())
    }
    resume()
    roomReady()
    document.addEventListener('visibilitychange', resume)
    return () => {
      document.removeEventListener('visibilitychange', resume)
      cancelAnimationFrame(request)
    }
  }, [scene, parts, paused, busy, active, season])

  function tile(slot: Slot) {
    const part = parts[slot]
    if (!part) return null
    const box = pixelBox(part.rect)
    return (
      <canvas
        key={slot}
        ref={el => {
          tiles.current[slot] = el
        }}
        data-layer={slot}
        {...box}
        style={{ ...box.style, filter: part.filter }}
      />
    )
  }
  return (
    <div className="scenery" aria-hidden="true" key={theme}>
      {tile('vista')}
      <canvas
        ref={rear}
        className="sky-motion"
        {...pixelBox(parts.vista.rect)}
      />
      <canvas ref={interior} data-layer="interior" {...grid} />
      {decorated && <canvas ref={furniture} {...grid} />}
      {props.map(tile)}
      {decorated && <canvas ref={accents} {...grid} />}
      <canvas ref={front} id="rei-front" {...grid} />
      <canvas
        ref={crt}
        id="rei-crt"
        {...pixelBox(parts.engineering.screen ?? parts.engineering.rect)}
      />
    </div>
  )
}
