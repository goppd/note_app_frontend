import { useState } from 'react'
import styles from './styles.module.css'

function NoteForm({ onAdd }) {
  const [title, setTitle] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim()) return

    onAdd(title)
    setTitle('')
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        className={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter todo..."
      />
      <button className={styles.button} type="submit">
        Add
      </button>
    </form>
  )
}

export default NoteForm
