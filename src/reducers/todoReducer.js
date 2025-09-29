import { ADD_TODO, REMOVE_TODO, TOGGLE_TODO } from '../actions/actionTypes'

const initialState = {
  tasks: [],
}

export const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TODO:
      return { ...state, tasks: [...state.tasks, action.payload] }
    case REMOVE_TODO: {
      const tasks = state.tasks.filter((task) => task.id !== action.payload.id)
      return { ...state, tasks }
    }
    case TOGGLE_TODO: {
      const tasks = state.tasks.map((task) =>
        task.id === action.payload.id
          ? { ...task, completed: !task.completed }
          : task
      )
      return {
        ...state,
        tasks: tasks,
      }
    }
    default:
      return state
  }
}
