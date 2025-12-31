import './Calendar.css'
import { IsoHeatmap } from '../IsoHeatmap/IsoHeatmap'
import type { Todo } from '../../types'
import { buildDailySummaryMap } from '../../data/todoSummary'
import { toDateKey } from '../../utils/dateKey'

type CalendarProps = {
  weeks?: number
  todos: Todo[]
}

type DayEntry = {
  date: Date
  completed: number
  level: number
  isFuture: boolean
  row: number
  col: number
}

const DAY_COUNT = 7

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

const addDays = (date: Date, days: number) => {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

const getLevel = (completed: number) => {
  if (completed <= 0) return 0
  if (completed === 1) return 1
  if (completed <= 3) return 2
  if (completed <= 5) return 3
  return 4
}

const makeEntries = (weeks: number, todos: Todo[]): DayEntry[] => {
  const today = startOfDay(new Date())
  const startOfWeek = addDays(today, -today.getDay())
  const start = addDays(startOfWeek, -(weeks - 1) * DAY_COUNT)
  const total = weeks * DAY_COUNT
  const summaryMap = buildDailySummaryMap(todos, start, total)
  return Array.from({ length: total }, (_, index) => {
    const date = addDays(start, index)
    const isFuture = date.getTime() > today.getTime()
    const key = toDateKey(date)
    const completed = isFuture ? 0 : summaryMap.get(key) ?? 0
    return {
      date,
      completed,
      level: getLevel(completed),
      isFuture,
      row: index % DAY_COUNT,
      col: Math.floor(index / DAY_COUNT),
    }
  })
}

const formatLabel = (date: Date) =>
  date.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  })

export function Calendar({ weeks = 12, todos }: CalendarProps) {
  const entries = makeEntries(weeks, todos)

  return (
    <section className="calendar">
      <div className="calendar-header">
        <h2>Recent Growth</h2>
        <p>Last {weeks} weeks of daily momentum.</p>
      </div>
      <div className="calendar-iso">
        <IsoHeatmap
          entries={entries.map((entry) => ({
            key: entry.date.toISOString(),
            label: formatLabel(entry.date),
            level: entry.level,
            completed: entry.completed,
            isFuture: entry.isFuture,
            row: entry.row,
            col: entry.col,
          }))}
          weeks={weeks}
        />
      </div>
    </section>
  )
}
