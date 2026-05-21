export const ACTIONS = {
  ADD: 'ADD_TASK',
  REMOVE: 'REMOVE_TASK',
  FILTER: 'FILTER_TASKS',
  SORT: 'SORT_TASKS',
  TOGGLE: 'TOGGLE_TASK'
}

export const initialState = { items: [], filter: 'all', sort: 'asc' }

function tasksReducer(state, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return {
        ...state,
        items: [...state.items, action.payload]
      }

    case ACTIONS.REMOVE:
      return {
        ...state,
        items: state.items.filter(task => task.id !== action.payload)
      }

    case ACTIONS.TOGGLE:
      return {
        ...state,
        items: state.items.map(task =>
          task.id === action.payload ? { ...task, completed: !task.completed } : task
        )
      }

    case ACTIONS.FILTER:
      return {
        ...state,
        filter: action.payload
      }

    case ACTIONS.SORT:
      return {
        ...state,
        sort: action.payload
      }

    default:
      return state
  }
}

export default tasksReducer
