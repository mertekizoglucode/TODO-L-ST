import type { ITodo } from '../Interfaces/todo'
import { TodoItem } from './TodoItem'

interface TodoListProps {
  todos: ITodo[]
  onUpdate: (id: string, updates: Partial<Pick<ITodo, 'title' | 'completed'>>) => void
  onDelete: (id: string) => void
}

export function TodoList({ todos, onUpdate, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-orange-200 bg-orange-50/30 py-8 px-4 text-center">
        <p className="text-sm text-stone-500">Henüz görev eklenmedi.</p>
      </div>
    )
  }

  return (
    <ul className="space-y-2.5">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </ul>
  )
}
