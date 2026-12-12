import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { ITodo } from '../Interfaces/todo'

interface TodoItemProps {
  todo: ITodo
  onUpdate: (id: string, updates: Partial<Pick<ITodo, 'title' | 'completed'>>) => void
  onDelete: (id: string) => void
}

export function TodoItem({ todo, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(todo.title)

  const handleSave = () => {
    const trimmed = draftTitle.trim()
    if (!trimmed) return
    onUpdate(todo.id, { title: trimmed })
    setIsEditing(false)
  }

  const handleCancel = () => {
    setDraftTitle(todo.title)
    setIsEditing(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSave()
    } else if (event.key === 'Escape') {
      handleCancel()
    }
  }

  return (
    <li className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg bg-white border border-orange-100 px-4 py-3 hover:border-orange-200 transition-colors">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onUpdate(todo.id, { completed: !todo.completed })}
          aria-label={todo.completed ? 'Tamamlanmadı olarak işaretle' : 'Tamamlandı olarak işaretle'}
          className="h-4 w-4 shrink-0 rounded border-orange-300 accent-orange-400 cursor-pointer"
        />

        <div className="min-w-0 flex-1">
          {isEditing ? (
            <input
              type="text"
              value={draftTitle}
              onChange={(event) => setDraftTitle(event.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              className="w-full rounded-md bg-orange-50/40 border border-orange-300 px-2.5 py-1 text-sm text-stone-800 focus:outline-none focus:border-orange-400"
            />
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-sm break-words ${
                  todo.completed ? 'line-through text-stone-400' : 'text-stone-800'
                }`}
              >
                {todo.title}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full ${
                  todo.completed
                    ? 'bg-orange-100 text-orange-700'
                    : 'bg-stone-100 text-stone-500'
                }`}
              >
                {todo.completed ? 'Tamamlandı' : 'Bekliyor'}
              </span>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {isEditing ? (
          <>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-md bg-orange-400 hover:bg-orange-500 text-white text-xs font-medium px-3 py-1.5 transition-colors cursor-pointer"
            >
              Kaydet
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-md border border-stone-200 hover:bg-stone-50 text-stone-600 text-xs font-medium px-3 py-1.5 transition-colors cursor-pointer"
            >
              İptal
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setDraftTitle(todo.title)
                setIsEditing(true)
              }}
              className="rounded-md border border-orange-200 bg-orange-50/60 hover:bg-orange-100/70 text-orange-700 text-xs font-medium px-3 py-1.5 transition-colors cursor-pointer"
            >
              Güncelle
            </button>
            <button
              type="button"
              onClick={() => onDelete(todo.id)}
              className="rounded-md border border-stone-200 hover:border-red-200 hover:bg-red-50 hover:text-red-600 text-stone-600 text-xs font-medium px-3 py-1.5 transition-colors cursor-pointer"
            >
              Sil
            </button>
          </>
        )}
      </div>
    </li>
  )
}
