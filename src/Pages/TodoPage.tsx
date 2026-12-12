import { useEffect, useState } from 'react'
import { TodoForm } from '../Components/TodoForm'
import { TodoList } from '../Components/TodoList'
import type { ITodo } from '../Interfaces/todo'

const STORAGE_KEY = 'tncweb-todos'

function loadTodos(): ITodo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed: unknown = JSON.parse(raw)
    return Array.isArray(parsed) ? (parsed as ITodo[]) : []
  } catch {
    return []
  }
}

export function TodoPage() {
  const [todos, setTodos] = useState<ITodo[]>(loadTodos)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const handleAdd = (title: string) => {
    const newTodo: ITodo = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      createdAt: new Date().toLocaleDateString('tr-TR'),
    }
    setTodos((prev) => [newTodo, ...prev])
  }

  const handleUpdate = (
    id: string,
    updates: Partial<Pick<ITodo, 'title' | 'completed'>>,
  ) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    )
  }

  const handleDelete = (id: string) => {
    setTodos((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <main className="min-h-screen bg-orange-50/40 text-stone-800 px-4 py-12">
      <div className="max-w-2xl mx-auto bg-white border border-orange-100 rounded-2xl shadow-sm p-6 sm:p-8 space-y-6">
        <header className="border-b border-orange-100 pb-4 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-semibold text-stone-800">Yapılacaklar Listesi</h1>
            <p className="text-sm text-stone-500 mt-0.5">
              Görevlerinizi ekleyin ve düzenleyin.
            </p>
          </div>
          <span className="text-xs font-medium bg-orange-100 text-orange-700 px-2.5 py-1 rounded-full shrink-0">
            {todos.length} görev
          </span>
        </header>

        <TodoForm onAdd={handleAdd} />

        <TodoList
          todos={todos}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      </div>
    </main>
  )
}
