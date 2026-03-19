import { useState, useEffect } from 'react'
import styles from './styles.module.css'

function NoteItem({ todo, onDelete, onEdit, onUpdate, editingTodo }) {
  const isEditing = editingTodo?._id === todo._id
  const [newTitle, setNewTitle] = useState(todo.title)

  useEffect(() => {
    setNewTitle(todo.title)
  }, [todo])

  function handleSubmit(e) {
    e.preventDefault()
    onUpdate(todo._id, newTitle)
  }

  return (
    <div className={styles.card}>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <input
            className={styles.input}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            autoFocus
          />
        </form>
      ) : (
        <h4 className={styles.title} onDoubleClick={() => onEdit(todo)}>
          {todo.title}
        </h4>
      )}

      <button className={styles.button} onClick={() => onDelete(todo._id)}>
        Delete
      </button>
    </div>
  )
}

export default NoteItem
