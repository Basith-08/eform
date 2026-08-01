import { format } from 'date-fns'

export function formatDate(value?: string | null): string {
  if (!value) return '-'
  return format(new Date(value), 'dd-MM-yyyy')
}

export function formatDateTime(value?: string | null): string {
  if (!value) return '-'
  return format(new Date(value), 'dd-MM-yyyy HH:mm')
}
