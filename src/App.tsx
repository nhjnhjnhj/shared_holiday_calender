import { useState } from 'react'
import './App.css'
import type { TodoItem } from './interface'

function App() {
  const [todos, setTodos] = useState<TodoItem[]>([
    { id: 1, text: '月曜日', completed: false },
    { id: 2, text: '火曜日', completed: false },
    { id: 3, text: '水曜日', completed: false },
    { id: 4, text: '木曜日', completed: false },
    { id: 5, text: '金曜日', completed: false },
    { id: 6, text: '土曜日', completed: false },
    { id: 7, text: '日曜日', completed: false },
  ])

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-content">
            <h1 className="title">学習チェックリスト</h1>
          </div>
        </header>

        <h2 className="todo-list-title">曜日選択</h2>
        <div className="todo-section">
          <div className="todo-list">
            {todos.map((todo) => (
              <label key={todo.id} className="todo-item">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="checkbox"
                />
                <span className={`todo-text ${todo.completed ? 'completed' : ''}`}>
                  {todo.text}
                </span>
                <span className="checkmark">
                  {todo.completed && '✓'}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App