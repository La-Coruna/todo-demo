import type { Todo } from '../types'

const daysAgo = (amount: number) => {
  const date = new Date()
  date.setDate(date.getDate() - amount)
  return date.toISOString()
}

export const sampleTodos: Todo[] = [
  {
    id: 'todo-1',
    title: 'Plan the day',
    createdAt: daysAgo(10),
    completedAt: daysAgo(10),
    dueDate: null,
    importance: 'medium',
  },
  {
    id: 'todo-2',
    title: 'Workout or stretch 20m',
    createdAt: daysAgo(9),
    completedAt: daysAgo(8),
    dueDate: null,
    importance: 'high',
  },
  {
    id: 'todo-3',
    title: 'Review sprint tasks',
    createdAt: daysAgo(7),
    completedAt: daysAgo(7),
    dueDate: null,
    importance: 'low',
  },
  {
    id: 'todo-4',
    title: 'Read 15 pages',
    createdAt: daysAgo(6),
    completedAt: null,
    dueDate: null,
    importance: 'low',
  },
  {
    id: 'todo-5',
    title: 'Ship a small win',
    createdAt: daysAgo(5),
    completedAt: daysAgo(4),
    dueDate: null,
    importance: 'high',
  },
  {
    id: 'todo-6',
    title: 'Walk outside',
    createdAt: daysAgo(3),
    completedAt: daysAgo(3),
    dueDate: null,
    importance: 'medium',
  },
  {
    id: 'todo-7',
    title: 'Clean inbox',
    createdAt: daysAgo(2),
    completedAt: null,
    dueDate: null,
    importance: 'medium',
  },
  {
    id: 'todo-8',
    title: 'Practice sketching',
    createdAt: daysAgo(1),
    completedAt: daysAgo(1),
    dueDate: null,
    importance: 'low',
  },
]
