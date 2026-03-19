import React, { useEffect, useState } from 'react'
import NoteItem from '../noteItem'
import NoteForm from '../noteForm'
import { getTodos, createTodo, deleteTodo, updateTodo } from '../../api/todos'
import styles from './styles.module.css'

function NoteList() {
  const [todos, setTodos] = useState([])
  const [editingTodo, setEditingTodo] = useState(null)

  useEffect(() => {
    async function load() {
      const data = await getTodos()
      setTodos(data)
    }

    load()
  }, [])

  async function handleAdd(title) {
    await createTodo(title)
    const data = await getTodos()
    setTodos(data)
  }

  async function handleDelete(id) {
    await deleteTodo(id)
    const data = await getTodos()
    setTodos(data)
  }

  async function handleUpdate(id, newTitle) {
    await updateTodo(id, { title: newTitle })
    const data = await getTodos()
    setTodos(data)
    setEditingTodo(null)
  }

  return (
    <div className={styles.wrap}>
      <NoteForm onAdd={handleAdd} />

      {todos.length === 0 && <p>No todos yet</p>}

      <div className={styles.list}>
        {todos.map((todo) => (
          <NoteItem
            key={todo._id}
            todo={todo}
            onDelete={handleDelete}
            onEdit={setEditingTodo}
            onUpdate={handleUpdate}
            editingTodo={editingTodo}
          />
        ))}
      </div>
    </div>
  )
}

export default NoteList
