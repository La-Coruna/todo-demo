import { useState } from 'react'
import './App.css'
import { Calendar } from './components/Calendar/Calendar'
import { sampleTodos } from './data/sampleTodos'
import type { Todo } from './types'
import { TodoList } from './components/TodoList/TodoList'

function App() {
  const [todos, setTodos] = useState<Todo[]>(sampleTodos)

  const toggleTodo = (id: string, done: boolean) => {
    const timestamp = done ? new Date().toISOString() : null
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completedAt: timestamp } : todo)),
    )
  }

  const addTodo = (title: string, importance: Todo['importance']) => {
    const now = new Date().toISOString()
    const newTodo: Todo = {
      id: `todo-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      title,
      createdAt: now,
      completedAt: null,
      dueDate: null,
      importance,
    }
    setTodos((prev) => [newTodo, ...prev])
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
        <TodoList todos={todos} onToggle={toggleTodo} onAdd={addTodo} />
      </main>
    </div>
  )
}

export default App
