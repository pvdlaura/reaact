import { useState, useEffect } from 'react'
import Header from './components/Header'
import TaskInput from './components/TaskInput'
import TaskFilter from './components/TaskFilter'
import TaskCounter from './components/TaskCounter'
import TaskList from './components/TaskList'
import './App.css'

const STORAGE_KEY = 'taskly_tasks'

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [filter, setFilter] = useState('all')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text, color) => {
    const newTask = {
      id: Date.now(),
      text,
      color,
      completed: false,
      createdAt: new Date().toISOString(),
    }
    setTasks(prev => [newTask, ...prev])
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const editTask = (id, newText, newColor) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, text: newText, color: newColor } : t)
    )
  }

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    )
  }

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  return (
    <div className="app">
      <div className="noise" />
      <div className="container">
        <Header />
        <TaskCounter tasks={tasks} />
        <TaskInput onAdd={addTask} />
        <TaskFilter filter={filter} onChange={setFilter} tasks={tasks} />
        <TaskList
          tasks={filteredTasks}
          onDelete={deleteTask}
          onEdit={editTask}
          onToggle={toggleTask}
        />
        {filteredTasks.length === 0 && (
          <div className="empty-state">
            <span className="empty-icon">◎</span>
            <p>{filter === 'all' ? 'Nenhuma tarefa ainda.' : 'Nada aqui.'}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default App