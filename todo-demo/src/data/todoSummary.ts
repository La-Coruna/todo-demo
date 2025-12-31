import type { Todo } from '../types'
import { toDateKey } from '../utils/dateKey'

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate())

export const buildDailySummaryMap = (todos: Todo[], startDate: Date, totalDays: number) => {
  const summary = new Map<string, number>()
  const start = startOfDay(startDate)
  const end = new Date(start)
  end.setDate(end.getDate() + totalDays)

  for (const todo of todos) {
    if (!todo.completedAt) continue
    const completedDate = new Date(todo.completedAt)
    if (completedDate < start || completedDate >= end) continue
    const key = toDateKey(completedDate)
    summary.set(key, (summary.get(key) ?? 0) + 1)
  }

  return summary
}
