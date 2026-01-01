import { useRef, useState } from 'react'
import './IsoHeatmap.css'

type HeatmapEntry = {
  key: string
  label: string
  level: number
  completed: number
  isFuture: boolean
  row: number
  col: number
}

type IsoHeatmapProps = {
  entries: HeatmapEntry[]
  weeks: number
}

const TILE_WIDTH = 22
const TILE_HEIGHT = 12
const HEIGHTS = [0, 6, 12, 20, 28]
const PAD = 24

const clampLevel = (level: number) => Math.max(0, Math.min(4, level))

const makePoints = (points: Array<[number, number]>) =>
  points.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join(' ')

const diamond = (cx: number, cy: number, rx: number, ry: number) => [
  [cx, cy - ry],
  [cx + rx, cy],
  [cx, cy + ry],
  [cx - rx, cy],
] as Array<[number, number]>

export function IsoHeatmap({ entries, weeks }: IsoHeatmapProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const dragStart = useRef<{ x: number; y: number } | null>(null)
  const pointerStart = useRef<{ x: number; y: number } | null>(null)

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    pointerStart.current = { x: event.clientX, y: event.clientY }
    dragStart.current = { x: offset.x, y: offset.y }
  }

  const axisRatio = TILE_HEIGHT / TILE_WIDTH

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointerStart.current || !dragStart.current) return
    const dx = event.clientX - pointerStart.current.x
    const dy = event.clientY - pointerStart.current.y
    const axis = { x: 1, y: axisRatio }
    const axisLenSq = axis.x * axis.x + axis.y * axis.y
    const scalar = (dx * axis.x + dy * axis.y) / axisLenSq
    setOffset({
      x: dragStart.current.x + axis.x * scalar,
      y: dragStart.current.y + axis.y * scalar,
    })
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.releasePointerCapture(event.pointerId)
    pointerStart.current = null
    dragStart.current = null
  }

  const maxHeight = HEIGHTS[HEIGHTS.length - 1]
  const minX = (-6 * TILE_WIDTH) / 2
  const maxX = ((weeks - 1) * TILE_WIDTH) / 2
  const maxY = ((weeks + 5) * TILE_HEIGHT) / 2
  const width = maxX - minX + PAD * 2 + TILE_WIDTH
  const height = maxY + PAD * 2 + maxHeight + TILE_HEIGHT
  const offsetX = PAD - minX
  const offsetY = PAD + maxHeight

  const sorted = [...entries].sort((a, b) => {
    const depthA = a.row + a.col
    const depthB = b.row + b.col
    if (depthA !== depthB) return depthA - depthB
    return a.col - b.col
  })

  return (
    <div
      className="iso-heatmap"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-label="Isometric heatmap"
        style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      >
        <g className="iso-grid">
          {sorted.map((entry) => {
            const stage = clampLevel(entry.level)
            const height = HEIGHTS[stage]
            const isoX = (entry.col - entry.row) * (TILE_WIDTH / 2)
            const isoY = (entry.col + entry.row) * (TILE_HEIGHT / 2)
            const cx = isoX + offsetX
            const cy = isoY + offsetY
            const top = diamond(cx, cy - height, TILE_WIDTH / 2, TILE_HEIGHT / 2)
            const baseTop = diamond(cx, cy, TILE_WIDTH / 2, TILE_HEIGHT / 2)

            const topPoints = makePoints(top)
            const leftPoints = makePoints([top[3], top[2], baseTop[2], baseTop[3]])
            const rightPoints = makePoints([top[1], top[2], baseTop[2], baseTop[1]])
            const baseTopPoints = makePoints(baseTop)

            return (
              <g
                key={entry.key}
                className={`iso-cube${entry.isFuture ? ' is-future' : ''}`}
                data-level={stage}
              >
                <polygon className="cube-base-top" points={baseTopPoints} />
                {stage > 0 && (
                  <>
                    <polygon className="cube-top" points={topPoints} />
                    <polygon className="cube-left" points={leftPoints} />
                    <polygon className="cube-right" points={rightPoints} />
                  </>
                )}
                <title>{`${entry.label} • ${entry.isFuture ? 'Upcoming' : `${entry.completed} done`}`}</title>
              </g>
            )
          })}
        </g>
      </svg>
    </div>
  )
}
