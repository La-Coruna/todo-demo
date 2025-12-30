type SampleEntry = {
  date: string
  completed: number
}

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value))

const toKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(
    date.getDate(),
  ).padStart(2, '0')}`

const patternForIndex = (index: number) => {
  const wave = Math.sin(index / 5) * 3 + 3
  const burst = index % 17 === 0 ? 6 : 0
  const drought = index % 23 === 0 ? -3 : 0
  return clamp(Math.round(wave + burst + drought), 0, 7)
}

export const buildSampleData = (startDate: Date, totalDays: number): SampleEntry[] => {
  const entries: SampleEntry[] = []
  const start = new Date(startDate)
  for (let i = 0; i < totalDays; i += 1) {
    const date = new Date(start)
    date.setDate(start.getDate() + i)
    entries.push({
      date: toKey(date),
      completed: patternForIndex(i),
    })
  }
  return entries
}

export const toSampleMap = (entries: SampleEntry[]) => {
  return new Map(entries.map((entry) => [entry.date, entry.completed]))
}
