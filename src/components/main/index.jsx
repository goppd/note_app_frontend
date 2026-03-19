import React from 'react'
import NoteForm from '../noteForm'
import NoteList from '../noteList'
import styles from './styles.module.css'

function Main() {
  return (
    <div className={styles.main}>
      <NoteList />
    </div>
  )
}

export default Main
