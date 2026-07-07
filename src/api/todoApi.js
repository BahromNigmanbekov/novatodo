import axios from 'axios'

// MockAPI.io endpoint — todo resurslari shu yerda saqlanadi
const BASE_URL = 'https://6a4d3ee4e1cf82a4a17e4001.mockapi.io/todo/api/v1'

const client = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' }
})

export async function fetchTodos() {
  const { data } = await client.get('/todo')
  return data
}

export async function fetchTodoById(id) {
  const { data } = await client.get(`/todo/${id}`)
  return data
}

export async function createTodo(payload) {
  const { data } = await client.post('/todo', payload)
  return data
}

export async function updateTodo(id, payload) {
  const { data } = await client.put(`/todo/${id}`, payload)
  return data
}

export async function deleteTodo(id) {
  const { data } = await client.delete(`/todo/${id}`)
  return data
}

export default client
