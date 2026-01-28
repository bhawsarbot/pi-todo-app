import React, { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function App() {
  const [todos, setTodos] = useState([])
  const [newTask, setNewTask] = useState('')

  useEffect(() => {
    fetchTodos()
  }, [])

  async function fetchTodos() {
    const { data, error } = await supabase
      .from('todos')
      .select('*')
      .order('inserted_at', { ascending: true })
    if (error) console.log('error', error)
    else setTodos(data)
  }

  async function addTodo() {
    if (newTask.trim().length === 0) return
    const { data, error } = await supabase
      .from('todos')
      .insert([{ task: newTask }])
      .select()
    if (error) console.log('error', error)
    else {
      setTodos([...todos, data[0]])
      setNewTask('')
    }
  }

  async function toggleComplete(id, is_completed) {
    const { error } = await supabase
      .from('todos')
      .update({ is_completed: !is_completed })
      .eq('id', id)
    if (error) console.log('error', error)
    else {
      setTodos(todos.map(t => t.id === id ? { ...t, is_completed: !is_completed } : t))
    }
  }

  async function deleteTodo(id) {
    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id)
    if (error) console.log('error', error)
    else {
      setTodos(todos.filter(t => t.id !== id))
    }
  }

  return (
    <div className="container">
      <h1>Pi Todo App 🥧</h1>
      <div className="input-group">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className={todo.is_completed ? 'completed' : ''}>
            <span onClick={() => toggleComplete(todo.id, todo.is_completed)}>
              {todo.task}
            </span>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
