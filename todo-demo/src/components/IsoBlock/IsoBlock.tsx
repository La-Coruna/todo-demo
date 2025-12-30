import './IsoBlock.css'

type IsoBlockProps = {
  level: number
  muted?: boolean
}

const HEIGHTS = [0, 6, 12, 20, 28]
const TILE_THICKNESS = 4

const clampLevel = (level: number) => Math.max(0, Math.min(4, level))

const makePoints = (points: Array<[number, number]>) =>
  points.map(([x, y]) => `${x} ${y}`).join(' ')

const getDiamond = (cx: number, cy: number, rx: number, ry: number) => [
  [cx, cy - ry],
  [cx + rx, cy],
  [cx, cy + ry],
  [cx - rx, cy],
] as Array<[number, number]>

export function IsoBlock({ level, muted }: IsoBlockProps) {
  const stage = clampLevel(level)
  const height = HEIGHTS[stage]
  const cx = 40
  const baseY = 36
  const rx = 18
  const ry = 10

  const tileTop = getDiamond(cx, baseY, rx, ry)
  const tileBottom = getDiamond(cx, baseY + TILE_THICKNESS, rx, ry)

  const blockTop = getDiamond(cx, baseY - height, rx, ry)

  const tileTopPoints = makePoints(tileTop)
  const tileLeftPoints = makePoints([tileTop[3], tileTop[2], tileBottom[2], tileBottom[3]])
  const tileRightPoints = makePoints([tileTop[1], tileTop[2], tileBottom[2], tileBottom[1]])

  const blockTopPoints = makePoints(blockTop)
  const blockLeftPoints = makePoints([blockTop[3], blockTop[2], tileTop[2], tileTop[3]])
  const blockRightPoints = makePoints([blockTop[1], blockTop[2], tileTop[2], tileTop[1]])

  return (
    <svg
      className={`iso-block${muted ? ' is-muted' : ''}`}
      viewBox="0 0 80 80"
      role="img"
      aria-hidden="true"
    >
      <g className="tile">
        <polygon className="tile-top" points={tileTopPoints} />
        <polygon className="tile-left" points={tileLeftPoints} />
        <polygon className="tile-right" points={tileRightPoints} />
      </g>
      {stage > 0 && (
        <g className="block">
          <polygon className="block-top" points={blockTopPoints} />
          <polygon className="block-left" points={blockLeftPoints} />
          <polygon className="block-right" points={blockRightPoints} />
        </g>
      )}
    </svg>
  )
}
