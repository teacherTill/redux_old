import { ADD_TODO, REMOVE_TODO, TOGGLE_TODO } from './actionTypes'

export const addTodoAction = (id, text) => ({
  type: ADD_TODO,
  payload: {
    id,
    text,
    completed: false,
  },
})
export const removeTodoAction = (id) => ({
  type: REMOVE_TODO,
  payload: {
    id,
  },
})
export const toggleTodoAction = (id) => ({
  type: TOGGLE_TODO,
  payload: {
    id,
  },
})
