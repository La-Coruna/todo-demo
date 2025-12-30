import { useMemo, useState } from 'react'
import './App.css'
import { Calendar } from './components/Calendar/Calendar'
import { sampleTodos } from './data/sampleTodos'
import type { Todo } from './types'

function App() {
  const [todos, setTodos] = useState<Todo[]>(sampleTodos)

  const summary = useMemo(() => {
    const completed = todos.filter((todo) => todo.completedAt !== null).length
    return { total: todos.length, completed }
  }, [todos])

  const toggleTodo = (id: string, done: boolean) => {
    const timestamp = done ? new Date().toISOString() : null
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completedAt: timestamp } : todo)),
    )
  }

  return (
    <div className="app">
      <header className="hero">
        <div className="hero-text">
          <p className="eyebrow">Daily Growth Todo</p>
          <h1>Grow the days you complete.</h1>
          <p className="subtitle">
            Each day becomes a small isometric object. Consistency turns into a
            landscape.
          </p>
        </div>
        <div className="legend" aria-label="Completion levels">
          <div className="legend-item" data-level="0">
            <span className="legend-swatch" />
            <span>Empty</span>
          </div>
          <div className="legend-item" data-level="1">
            <span className="legend-swatch" />
            <span>Sprout</span>
          </div>
          <div className="legend-item" data-level="2">
            <span className="legend-swatch" />
            <span>Plant</span>
          </div>
          <div className="legend-item" data-level="3">
            <span className="legend-swatch" />
            <span>Thrive</span>
          </div>
          <div className="legend-item" data-level="4">
            <span className="legend-swatch" />
            <span>Bloom</span>
          </div>
        </div>
      </header>
      <main className="panel">
        <Calendar weeks={12} todos={todos} />
        <section className="todo-panel">
          <div className="todo-header">
            <h2>Today&apos;s Focus</h2>
            <span className="todo-count">
              {summary.completed}/{summary.total} done
            </span>
          </div>
          <div className="todo-list" role="list">
            {todos.map((todo) => {
              const isDone = Boolean(todo.completedAt)
              return (
                <label key={todo.id} className={`todo-item${isDone ? ' is-done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={isDone}
                    onChange={(event) => toggleTodo(todo.id, event.target.checked)}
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
      </main>
    </div>
  )
}

export default App
