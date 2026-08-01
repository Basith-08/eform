import { MagnifyingGlassIcon, TrashIcon } from '@heroicons/react/24/outline'
import { Link } from 'react-router-dom'

import type { Employee } from '../../types/models'

export function EmployeeTable({
  employees,
  onDelete,
}: {
  employees: Employee[]
  onDelete: (employee: Employee) => void
}) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-white">
            <th className="w-14 px-4 py-3 text-sm font-semibold text-slate-700">No</th>
            <th className="px-4 py-3 text-sm font-semibold text-slate-700">Nama Pegawai</th>
            <th className="px-4 py-3 text-sm font-semibold text-slate-700">Email</th>
            <th className="px-4 py-3 text-sm font-semibold text-slate-700">Alamat</th>
            <th className="px-4 py-3 text-center text-sm font-semibold text-slate-700">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {employees.length === 0 && (
            <tr>
              <td colSpan={5} className="px-4 py-8 text-center text-sm text-slate-400">
                Tidak ada data karyawan.
              </td>
            </tr>
          )}
          {employees.map((employee, index) => (
            <tr key={employee.id} className="border-t border-slate-100 hover:bg-slate-50">
              <td className="px-4 py-3 text-slate-600">{index + 1}</td>
              <td className="px-4 py-3 font-medium text-[#c0392b]">{employee.fullName}</td>
              <td className="px-4 py-3 text-slate-600">{employee.email}</td>
              <td className="px-4 py-3 text-slate-600">{employee.currentAddress || employee.ktpAddress || ''}</td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-center gap-2">
                  <Link to={`/admin/employees/${employee.id}`}>
                    <button
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#0cc0df] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0aacca] active:bg-[#099ab7]"
                    >
                      <MagnifyingGlassIcon className="h-3.5 w-3.5" />
                      Detail
                    </button>
                  </Link>
                  <button
                    onClick={() => onDelete(employee)}
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#e74c3c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#c0392b] active:bg-[#a93226]"
                  >
                    <TrashIcon className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
