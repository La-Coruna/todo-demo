import { useMemo, useState } from 'react'
import './TodoList.css'
import type { Importance, Todo } from '../../types'

type TodoListProps = {
  todos: Todo[]
  onToggle: (id: string, done: boolean) => void
  onAdd: (title: string, importance: Importance) => void
}

const DEFAULT_IMPORTANCE: Importance = 'medium'

export function TodoList({ todos, onToggle, onAdd }: TodoListProps) {
  const [title, setTitle] = useState('')
  const [importance, setImportance] = useState<Importance>(DEFAULT_IMPORTANCE)

  const summary = useMemo(() => {
    const completed = todos.filter((todo) => todo.completedAt !== null).length
    return { total: todos.length, completed }
  }, [todos])

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd(trimmed, importance)
    setTitle('')
    setImportance(DEFAULT_IMPORTANCE)
  }

  return (
    <section className="todo-panel">
      <div className="todo-header">
        <h2>Today&apos;s Focus</h2>
        <span className="todo-count">
          {summary.completed}/{summary.total} done
        </span>
      </div>
      <form className="todo-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Add a small win for today"
          aria-label="Add todo"
        />
        <select
          value={importance}
          onChange={(event) => setImportance(event.target.value as Importance)}
          aria-label="Importance"
        >
          <option value="low">low</option>
          <option value="medium">medium</option>
          <option value="high">high</option>
        </select>
        <button type="submit">Add</button>
      </form>
      <div className="todo-list" role="list">
        {todos.map((todo) => {
          const isDone = Boolean(todo.completedAt)
          return (
            <label key={todo.id} className={`todo-item${isDone ? ' is-done' : ''}`}>
              <input
                type="checkbox"
                checked={isDone}
                onChange={(event) => onToggle(todo.id, event.target.checked)}
              />
              <span className="todo-title">{todo.title}</span>
              {todo.importance && (
                <span className={`todo-tag is-${todo.importance}`}>{todo.importance}</span>
              )}
            </label>
          )
        })}
      </div>
    </section>
  )
}
