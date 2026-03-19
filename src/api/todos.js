const BASE_URL = 'http://localhost:3333/todos'

async function getTodos() {
  const res = await fetch(BASE_URL)
  return res.json()
}

async function createTodo(title) {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title }),
  })
  return res.json()
}

async function deleteTodo(id) {
  await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  })
}

async function updateTodo(id, data) {
  await fetch(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })
}

export { getTodos, createTodo, deleteTodo, updateTodo }
