import { useReducer, useContext, useState, useEffect } from 'react'
import tasksReducer, { ACTIONS, initialState } from './hooks/useTasksReducer'
import { ThemeProvider } from './contexts/ThemeProvider'
import { ThemeContext } from './contexts/ThemeContext'
import TaskList from './components/TaskList'
import { useLocalStorage } from './hooks/useLocalStorage'
import './App.css'

const Dashboard = () => {
  const [savedTasks, setSavedTasks] = useLocalStorage('dashboard_tasks', initialState)
  const [state, dispatch] = useReducer(tasksReducer, savedTasks)
  const { theme, toggleTheme } = useContext(ThemeContext)
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    setSavedTasks(state)
  }, [state, setSavedTasks])

  const handleAddTask = (e) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const newTask = {
      id: Date.now(),
      title: inputValue.trim(),
      completed: false
    }

    dispatch({ type: ACTIONS.ADD, payload: newTask })
    setInputValue('')
  }

  return (
    <div className={`dashboard ${theme}`}>
      <header className="dashboard-header">
        <h1>Gestor de Tareas</h1>
        <button className="theme-button" onClick={toggleTheme}>
          Cambiar Tema
        </button>
      </header>

      <form onSubmit={handleAddTask} className="task-form">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Escribe el título de la tarea..."
          className="task-input-main"
        />
        <button type="submit">Agregar Tarea</button>
      </form>

      <div className="controls">
        <select onChange={(e) => dispatch({ type: ACTIONS.FILTER, payload: e.target.value })} value={state.filter}>
          <option value="all">Todas</option>
          <option value="completed">Completadas</option>
          <option value="pending">Pendientes</option>
        </select>

        <select onChange={(e) => dispatch({ type: ACTIONS.SORT, payload: e.target.value })} value={state.sort}>
          <option value="asc">Orden Ascendente (A-Z)</option>
          <option value="desc">Orden Descendente (Z-A)</option>
        </select>
      </div>

      <TaskList
        tasks={state.items}
        filter={state.filter}
        sort={state.sort}
        onRemove={(id) => dispatch({ type: ACTIONS.REMOVE, payload: id })}
        onToggle={(id) => dispatch({ type: ACTIONS.TOGGLE, payload: id })}
      />
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  )
}
