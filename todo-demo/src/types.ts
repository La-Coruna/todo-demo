export type Importance = 'low' | 'medium' | 'high'

export type Todo = {
  id: string
  title: string
  createdAt: string
  completedAt: string | null
  dueDate: string | null
  importance: Importance
}
