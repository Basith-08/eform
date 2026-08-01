import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { PencilSquareIcon, UserIcon } from '@heroicons/react/24/outline'

import { DocumentPreview } from '../../components/employee/document-preview'
import { getEmployee } from '../../services/employee-service'
import { formatDate } from '../../utils/date'

export function EmployeeDetailPage() {
  const params = useParams()
  const query = useQuery({
    queryKey: ['employee', params.id],
    queryFn: () => getEmployee(params.id ?? ''),
    enabled: Boolean(params.id),
  })

  const employee = query.data
  if (!employee) return null

  const rows = [
    { label: 'Nama Lengkap', value: employee.fullName },
    { label: 'Email', value: employee.email },
    { label: 'Alamat', value: employee.currentAddress || employee.ktpAddress || '-' },
    { label: 'Nomor HP', value: employee.phone },
    { label: 'Nomor WhatsApp', value: employee.whatsapp || '-' },
    { label: 'NIK KTP', value: employee.ktpNumber },
    { label: 'Nomor NPWP', value: employee.npwpNumber || '-' },
    { label: 'Nomor Rekening', value: employee.bankAccount || '-' },
    { label: 'Posisi', value: employee.position || '-' },
    { label: 'Tanggal Masuk', value: formatDate(employee.entryDate) || '-' },
    { label: 'Tanggal Join', value: formatDate(employee.joinDate) || '-' },
    { label: 'Tempat Lahir', value: employee.birthPlace || '-' },
    { label: 'Tanggal Lahir', value: formatDate(employee.birthDate) || '-' },
    { label: 'Jenis Kelamin', value: employee.gender === 'male' ? 'Laki-laki' : employee.gender === 'female' ? 'Perempuan' : '-' },
    { label: 'Agama', value: employee.religion || '-' },
    { label: 'Status Pernikahan', value: employee.maritalStatus || '-' },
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
            {/* Avatar placeholder - cartoon style */}
            <div className="mx-auto flex h-32 w-32 items-center justify-center overflow-hidden rounded-full bg-slate-100">
              <svg viewBox="0 0 100 100" className="h-28 w-28" xmlns="http://www.w3.org/2000/svg">
                {/* Simple person silhouette */}
                <circle cx="50" cy="35" r="20" fill="#94a3b8" />
                <ellipse cx="50" cy="80" rx="28" ry="20" fill="#94a3b8" />
              </svg>
            </div>
            <h3 className="mt-4 text-base font-bold text-slate-900">{employee.fullName}</h3>
            <p className="mt-1 text-xs text-slate-500">{employee.ktpNumber}</p>
            <Link
              to={`/admin/employees/${employee.id}/edit`}
              className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[#0cc0df] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#0aacca]"
            >
              <PencilSquareIcon className="h-4 w-4" />
              Edit
            </Link>
          </div>

          {/* Right: Data list */}
          <div className="rounded-xl bg-white shadow-sm">
            <dl className="divide-y divide-slate-100">
              {rows.map(({ label, value }) => (
                <div key={label} className="flex items-baseline px-5 py-3">
                  <dt className="w-40 flex-shrink-0 text-sm text-slate-500">{label}</dt>
                  <dd className="text-sm font-semibold text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* Documents section */}
      {employee.documents.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold text-slate-700">Dokumen</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {employee.documents.map((document) => (
              <DocumentPreview key={document.id} document={document} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
