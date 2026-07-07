import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { fetchTodos, createTodo, updateTodo, deleteTodo } from '../api/todoApi'

const TodoContext = createContext(null)

export function TodoProvider({ children }) {
  const [todos, setTodos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [actionError, setActionError] = useState(null)

  const loadTodos = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchTodos()
      const normalized = (Array.isArray(data) ? data : []).map((t) => ({
        status: 'Not Started',
        priority: 'Medium',
        category: 'Umumiy',
        description: '',
        image: '',
        ...t,
        time: typeof t.time === 'number' ? t.time : 0,
        date: typeof t.date === 'number' ? t.date : Math.floor(Date.now() / 1000)
      }))
      normalized.sort((a, b) => a.date - b.date || a.time - b.time)
      setTodos(normalized)
    } catch (err) {
      console.error(err)
      setError("Vazifalarni yuklab bo'lmadi. Internet aloqasini yoki API manzilini tekshiring.")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTodos()
  }, [loadTodos])

  const addTodo = async (payload) => {
    setActionError(null)
    try {
      const created = await createTodo(payload)
      setTodos((prev) => [...prev, created].sort((a, b) => a.date - b.date || a.time - b.time))
      return created
    } catch (err) {
      console.error(err)
      setActionError("Vazifa qo'shib bo'lmadi. Qaytadan urinib ko'ring.")
      throw err
    }
  }

  const editTodo = async (id, payload) => {
    setActionError(null)
    const previous = todos
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...payload } : t)))
    try {
      const updated = await updateTodo(id, payload)
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, ...updated } : t)))
      return updated
    } catch (err) {
      console.error(err)
      setTodos(previous)
      setActionError("Vazifani yangilab bo'lmadi. Qaytadan urinib ko'ring.")
      throw err
    }
  }

  const removeTodo = async (id) => {
    setActionError(null)
    const previous = todos
    setTodos((prev) => prev.filter((t) => t.id !== id))
    try {
      await deleteTodo(id)
    } catch (err) {
      console.error(err)
      setTodos(previous)
      setActionError("Vazifani o'chirib bo'lmadi. Qaytadan urinib ko'ring.")
      throw err
    }
  }

  const toggleComplete = async (id) => {
    const target = todos.find((t) => t.id === id)
    if (!target) return
    const nextStatus = target.status === 'Completed' ? 'Not Started' : 'Completed'
    await editTodo(id, { status: nextStatus })
  }

  const stats = {
    total: todos.length,
    completed: todos.filter((t) => t.status === 'Completed').length,
    inProgress: todos.filter((t) => t.status === 'In Progress').length,
    notStarted: todos.filter((t) => t.status === 'Not Started').length
  }
  stats.completionRate = stats.total ? Math.round((stats.completed / stats.total) * 100) : 0

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        error,
        actionError,
        setActionError,
        loadTodos,
        addTodo,
        editTodo,
        removeTodo,
        toggleComplete,
        stats
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}

export function useTodos() {
  const ctx = useContext(TodoContext)
  if (!ctx) throw new Error('useTodos must be used within TodoProvider')
  return ctx
}
