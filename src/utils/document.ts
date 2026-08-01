import type { DocumentType } from '../types/models'

const DOCUMENT_RULES: Record<DocumentType, { extensions: string[]; maxBytes: number }> = {
  cv: { extensions: ['pdf', 'doc', 'docx'], maxBytes: 1024 * 1024 },
  ktp: { extensions: ['png', 'jpg', 'jpeg'], maxBytes: 1024 * 1024 },
  npwp: { extensions: ['png', 'jpg', 'jpeg'], maxBytes: 1024 * 1024 },
}

export function validateDocument(file: File | null | undefined, type: DocumentType): string | null {
  if (!file) return null

  const extension = file.name.split('.').pop()?.toLowerCase() ?? ''
  const rule = DOCUMENT_RULES[type]

  if (!rule.extensions.includes(extension)) {
    return `${type.toUpperCase()} hanya menerima ${rule.extensions.join(', ')}`
  }

  if (file.size > rule.maxBytes) {
    return `${type.toUpperCase()} maksimal 1 MB`
  }

  return null
}

export function formatDocumentHint(type: DocumentType): string {
  const rule = DOCUMENT_RULES[type]
  return `Format: ${rule.extensions.join(', ').toUpperCase()} | Maks. 1 MB`
}
