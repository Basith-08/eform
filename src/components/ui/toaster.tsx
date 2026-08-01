import { XMarkIcon } from '@heroicons/react/24/outline'

import { useToastStore } from '../../store/toast-store'

export function Toaster() {
  const { items, remove } = useToastStore()

  return (
    <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-3">
      {items.map((item) => (
        <div
          key={item.id}
          className={`pointer-events-auto rounded-2xl border px-4 py-3 shadow-lg ${
            item.variant === 'error'
              ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/70 dark:text-rose-200'
              : 'border-emerald-200 bg-white text-slate-800 dark:border-slate-800 dark:bg-slate-900 dark:text-white'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <p className="text-sm font-medium">{item.title}</p>
            <button type="button" onClick={() => remove(item.id)}>
              <XMarkIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
