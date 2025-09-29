import React from 'react'
import { useSelector } from 'react-redux'

import TodoItem from '../TodoItem/TodoItem'

const TodoList = () => {
  const tasks = useSelector((store) => store.tasks)
  console.log(tasks)

  if (tasks.length <= 0) {
    return <h1>Список задач пуст</h1>
  }
  return (
    <div>
      {tasks.map((task) => (
        <TodoItem key={task.id} task={task} />
      ))}
    </div>
  )
}

export default TodoList
