import { useDispatch } from 'react-redux'
import { removeTodoAction, toggleTodoAction } from '../../actions/todoActions'

const TodoItem = ({ task }) => {
  const dispatch = useDispatch()

  const handleDelete = () => {
    dispatch(removeTodoAction(task.id))
  }
  const handleChecked = () => {
    dispatch(toggleTodoAction(task.id))
  }

  return (
    <div>
      <p>{task.text}</p>
      <input
        onChange={handleChecked}
        type="checkbox"
        checked={task.completed}
      />
      <button onClick={handleDelete}>удалить</button>
    </div>
  )
}

export default TodoItem
