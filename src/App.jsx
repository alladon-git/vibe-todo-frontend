import { useState, useEffect } from 'react'
import './App.css'

const API = `${import.meta.env.VITE_API_BASE}/todos`

function App() {
  const [todos, setTodos] = useState([])
  const [input, setInput] = useState('')
  const [editId, setEditId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const res = await fetch(API)
    const data = await res.json()
    setTodos(data)
  }

  async function addTodo() {
    if (!input.trim()) return
    await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: input }),
    })
    setInput('')
    fetchTodos()
  }

  async function deleteTodo(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' })
    fetchTodos()
  }

  async function updateTodo(id) {
    if (!editText.trim()) return
    await fetch(`${API}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: editText }),
    })
    setEditId(null)
    setEditText('')
    fetchTodos()
  }

  function startEdit(todo) {
    setEditId(todo._id)
    setEditText(todo.title)
  }

  function cancelEdit() {
    setEditId(null)
    setEditText('')
  }

  return (
    <div className="container">
      <h1>할일 목록</h1>

      <div className="input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
          placeholder="할일을 입력하세요"
        />
        <button onClick={addTodo}>추가</button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {editId === todo._id ? (
              <div className="edit-row">
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && updateTodo(todo._id)}
                  autoFocus
                />
                <button onClick={() => updateTodo(todo._id)}>저장</button>
                <button className="cancel" onClick={cancelEdit}>취소</button>
              </div>
            ) : (
              <div className="todo-row">
                <span>{todo.title}</span>
                <div className="actions">
                  <button onClick={() => startEdit(todo)}>수정</button>
                  <button className="delete" onClick={() => deleteTodo(todo._id)}>삭제</button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
