import './PlantIcon.css'

type PlantIconProps = {
  level: number
  muted?: boolean
}

const clampLevel = (level: number) => Math.max(0, Math.min(4, level))

export function PlantIcon({ level, muted }: PlantIconProps) {
  const stage = clampLevel(level)
  return (
    <svg
      className={`plant-icon${muted ? ' is-muted' : ''}`}
      viewBox="0 0 40 32"
      role="img"
      aria-hidden="true"
    >
      <g className="soil">
        <polygon className="soil-top" points="20 22 34 15 20 8 6 15" />
        <polygon className="soil-left" points="20 22 6 15 6 22 20 29" />
        <polygon className="soil-right" points="20 22 34 15 34 22 20 29" />
      </g>
      {stage >= 1 && (
        <g className="plant sprout">
          <path d="M20 10 L20 18" />
          <circle cx="18" cy="12" r="2.2" />
        </g>
      )}
      {stage >= 2 && (
        <g className="plant leaves">
          <path d="M20 9 L20 18" />
          <ellipse cx="16" cy="12" rx="3" ry="2" />
          <ellipse cx="24" cy="12" rx="3" ry="2" />
        </g>
      )}
      {stage >= 3 && (
        <g className="plant bush">
          <ellipse cx="20" cy="11" rx="7.5" ry="4.5" />
          <ellipse cx="15" cy="13" rx="4.5" ry="3.2" />
          <ellipse cx="25" cy="13" rx="4.5" ry="3.2" />
        </g>
      )}
      {stage >= 4 && (
        <g className="plant tree">
          <rect x="18.3" y="12" width="3.4" height="8" rx="1.2" />
          <circle cx="20" cy="10" r="6.5" />
          <circle cx="14.5" cy="12" r="4" />
          <circle cx="25.5" cy="12" r="4" />
        </g>
      )}
    </svg>
  )
}
