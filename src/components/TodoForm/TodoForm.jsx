import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodoAction } from '../../actions/todoActions'

function TodoForm() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(addTodoAction(+Date.now(), text))
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        type="text"
      />
      <button type="submit">создать задачу</button>
    </form>
  )
}

export default TodoForm
