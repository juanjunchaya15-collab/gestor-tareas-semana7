import { useMemo, useCallback, useRef, useEffect } from 'react'

const TaskList = ({ tasks, filter, sort, onRemove, onToggle }) => {
  const inputRef = useRef(null)

  const processedTasks = useMemo(() => {
    let result = [...tasks]

    if (filter === 'completed') {
      result = result.filter(task => task.completed)
    } else if (filter === 'pending') {
      result = result.filter(task => !task.completed)
    }

    result.sort((a, b) => {
      if (sort === 'asc') return a.title.localeCompare(b.title)
      return b.title.localeCompare(a.title)
    })

    return result
  }, [tasks, filter, sort])

  const handleRemove = useCallback((id) => {
    onRemove(id)
  }, [onRemove])

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus()
    }
  }, [tasks.length])

  return (
    <div className="task-list-container">
      <input ref={inputRef} placeholder="Nueva tarea ... " className="task-input" />
      <ul className="task-list">
        {processedTasks.map(task => (
          <li key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <label>
              <input
                type="checkbox"
                checked={task.completed || false}
                onChange={() => onToggle(task.id)}
              />
              <span>{task.title}</span>
            </label>
            <button onClick={() => handleRemove(task.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TaskList
