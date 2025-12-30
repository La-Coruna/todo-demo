import type { ReactNode } from 'react'
import './DayCell.css'
import { IsoBlock } from '../IsoBlock/IsoBlock'

type DayCellProps = {
  dateLabel: string
  level: number
  completed: number
  isFuture?: boolean
  object?: ReactNode
}

export function DayCell({ dateLabel, level, completed, isFuture, object }: DayCellProps) {
  const status = isFuture ? 'Upcoming' : `${completed} done`
  return (
    <div
      className={`day-cell${isFuture ? ' is-future' : ''}`}
      data-level={level}
      title={`${dateLabel} • ${status}`}
      role="gridcell"
      aria-label={`${dateLabel}, ${status}`}
    >
      {object ?? <IsoBlock level={level} muted={isFuture} />}
    </div>
  )
}
