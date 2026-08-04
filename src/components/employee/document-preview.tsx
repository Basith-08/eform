import { ArrowTopRightOnSquareIcon, DocumentIcon } from '@heroicons/react/24/outline'

import type { DocumentItem } from '../../types/models'

export function DocumentPreview({ document }: { document: DocumentItem }) {
  const apiRoot = (import.meta.env.VITE_API_URL ?? 'http://localhost:8080/api/v1').replace('/api/v1', '')
  const normalizedPath = document.filePath.replaceAll('\\', '/').replace(/^\/?\.\//, '').replace(/^\/+/, '')
  const publicPath = normalizedPath.startsWith('app/uploads/')
    ? normalizedPath.slice('app/'.length)
    : normalizedPath.startsWith('uploads/')
      ? normalizedPath
      : `uploads/${normalizedPath}`
  const href = `${apiRoot}/${publicPath}`

  return (
    <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-slate-100 p-3 dark:bg-slate-800">
            <DocumentIcon className="h-5 w-5 text-slate-600 dark:text-slate-200" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase text-slate-900 dark:text-white">{document.type}</p>
            <p className="text-xs text-slate-500">{document.fileName}</p>
          </div>
        </div>
        <a className="inline-flex items-center gap-1 text-sm font-medium text-brand" href={href} rel="noreferrer" target="_blank">
          Buka <ArrowTopRightOnSquareIcon className="h-4 w-4" />
        </a>
      </div>
    </div>
  )
}
