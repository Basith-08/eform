import { cn } from '../../utils/cn'
import type { UserStatus } from '../../types/models'

const statusClass: Record<UserStatus, string> = {
  active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  inactive: 'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
  pending: 'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
}

export function StatusBadge({ status }: { status: UserStatus }) {
  return (
    <span className={cn('inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize', statusClass[status])}>
      {status}
    </span>
  )
}
