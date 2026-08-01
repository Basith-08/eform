import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { UserIcon, PencilSquareIcon } from '@heroicons/react/24/outline'

import { useAuthStore } from '../../store/auth-store'
import { DocumentPreview } from '../../components/employee/document-preview'
import { getUserDashboard } from '../../services/dashboard-service'
import { formatDate } from '../../utils/date'
import type { Employee } from '../../types/models'

export function UserDashboardPage() {
  const authUser = useAuthStore((s) => s.user)

  // Best-effort API call — if offline, fall back to auth store data
  const query = useQuery({
    queryKey: ['user-dashboard'],
    queryFn: getUserDashboard,
    retry: false,
  })

  // Use API data when available, otherwise fall back to cached auth store user
  const profile: Employee | null = (query.data?.profile) ?? authUser
  const uploadedDocuments = query.data?.uploadedDocuments ?? authUser?.documents ?? []

  if (!profile) return null

  const rows = [
    { label: 'Nama Lengkap', value: profile.fullName },
    { label: 'Email', value: profile.email },
    { label: 'Alamat', value: profile.currentAddress || profile.ktpAddress || '-' },
    { label: 'Nomor HP', value: profile.phone },
    { label: 'Nomor WhatsApp', value: profile.whatsapp || '-' },
    { label: 'NIK KTP', value: profile.ktpNumber },
    { label: 'Nomor NPWP', value: profile.npwpNumber || '-' },
    { label: 'Nomor Rekening', value: profile.bankAccount || '-' },
    { label: 'Posisi', value: profile.position || '-' },
    { label: 'Tanggal Masuk', value: formatDate(profile.entryDate) || '-' },
    { label: 'Tanggal Join', value: formatDate(profile.joinDate) || '-' },
    { label: 'Tempat Lahir', value: profile.birthPlace || '-' },
    { label: 'Tanggal Lahir', value: formatDate(profile.birthDate) || '-' },
    {
      label: 'Jenis Kelamin',
      value:
        profile.gender === 'male'
          ? 'Laki-laki'
          : profile.gender === 'female'
            ? 'Perempuan'
            : '-',
    },
    { label: 'Agama', value: profile.religion || '-' },
    { label: 'Status Pernikahan', value: profile.maritalStatus || '-' },
  ]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-6 py-6">
      {/* Section heading */}
      <div className="mb-6 flex items-center gap-2">
        <UserIcon className="h-6 w-6 text-slate-600" />
        <h2 className="text-lg font-bold text-slate-900">Detail Karyawan</h2>
      </div>

      <div className="rounded-xl bg-[#f1f5f9] p-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[280px_1fr]">
          {/* Left: Avatar card */}
          <div className="rounded-xl bg-white p-6 text-center shadow-sm">
            <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-slate-100">
              <AvatarPlaceholder />
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">{profile.fullName}</h3>
            <p className="mt-1 text-xs text-slate-500">{profile.ktpNumber}</p>
            <Link
              id="edit-profile-btn"
              to="/user/profile/edit"
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#0cc0df] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#0aacca]"
            >
              <PencilSquareIcon className="h-4 w-4" />
              Edit
            </Link>
          </div>

          {/* Right: Data rows */}
          <div className="rounded-xl bg-white shadow-sm">
            <dl className="divide-y divide-slate-100">
              {rows.map(({ label, value }) => (
                <div key={label} className="flex items-baseline px-5 py-3">
                  <dt className="w-44 flex-shrink-0 text-sm text-slate-500">{label}</dt>
                  <dd className="text-sm font-semibold text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Uploaded documents */}
      {uploadedDocuments.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">Dokumen</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {uploadedDocuments.map((document) => (
              <DocumentPreview key={document.id} document={document} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function AvatarPlaceholder() {
  return (
    <svg viewBox="0 0 100 100" className="h-28 w-28" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="36" r="22" fill="#94a3b8" />
      <ellipse cx="50" cy="82" rx="30" ry="20" fill="#94a3b8" />
    </svg>
  )
}
