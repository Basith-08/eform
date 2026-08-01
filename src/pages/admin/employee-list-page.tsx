import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PlusIcon } from '@heroicons/react/24/outline'

import { EmployeeTable } from '../../components/employee/employee-table'
import { Modal } from '../../components/ui/modal'
import { useToast } from '../../hooks/use-toast'
import { deleteEmployee, listEmployees } from '../../services/employee-service'
import type { Employee, EmployeeFilters } from '../../types/models'

const initialFilters: EmployeeFilters = {
  search: '',
  status: '',
  page: 1,
  limit: 10,
  sortBy: 'createdAt',
  sortOrder: 'desc',
}

export function EmployeeListPage() {
  const [filters, setFilters] = useState<EmployeeFilters>(initialFilters)
  const [selected, setSelected] = useState<Employee | null>(null)
  const queryClient = useQueryClient()
  const toast = useToast()

  const query = useQuery({
    queryKey: ['employees', filters],
    queryFn: () => listEmployees(filters),
  })

  const removeMutation = useMutation({
    mutationFn: (id: string) => deleteEmployee(id),
    onSuccess: async () => {
      toast.push({ title: 'Data karyawan dihapus.' })
      setSelected(null)
      await queryClient.invalidateQueries({ queryKey: ['employees'] })
    },
    onError: () => toast.push({ title: 'Gagal menghapus data.', variant: 'error' }),
  })

  return (
    <div className="space-y-4">
      {/* Card containing the table */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        {/* Daftar button top-right */}
        <div className="mb-4 flex justify-end">
          <Link id="add-employee-btn" to="/admin/employees/new">
            <button className="inline-flex items-center gap-2 rounded-md bg-[#2980b9] px-4 py-2 text-sm font-semibold text-white hover:bg-[#2471a3]">
              Daftar
              <PlusIcon className="h-4 w-4" />
            </button>
          </Link>
        </div>

        <EmployeeTable employees={query.data?.items ?? []} onDelete={setSelected} />

        {/* Pagination */}
        {(query.data?.pagination.total ?? 0) > 0 && (
          <div className="mt-4 flex items-center justify-between">
            <button
              className="rounded border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              disabled={filters.page === 1}
              onClick={() => setFilters((s) => ({ ...s, page: Math.max(1, s.page - 1) }))}
            >
              Previous
            </button>
            <p className="text-sm text-slate-500">
              Halaman {query.data?.pagination.page ?? 1} dari{' '}
              {Math.max(1, Math.ceil((query.data?.pagination.total ?? 0) / (query.data?.pagination.limit ?? 10)))}
            </p>
            <button
              className="rounded border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              onClick={() => setFilters((s) => ({ ...s, page: s.page + 1 }))}
              disabled={(query.data?.items.length ?? 0) < filters.limit}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* Delete confirmation modal */}
      <Modal
        open={Boolean(selected)}
        onOpenChange={(open) => !open && setSelected(null)}
        title="Apakah Anda yakin?"
        description="Data akan dihapus secara permanen!"
      >
        <div className="flex justify-center gap-3">
          <button
            id="confirm-delete-btn"
            onClick={() => selected && removeMutation.mutate(selected.id)}
            disabled={removeMutation.isPending}
            className="rounded-md bg-[#e74c3c] px-6 py-2 text-sm font-semibold text-white hover:bg-[#c0392b] disabled:opacity-50"
          >
            Ya, hapus!
          </button>
          <button
            id="cancel-delete-btn"
            onClick={() => setSelected(null)}
            className="rounded-md bg-[#2980b9] px-6 py-2 text-sm font-semibold text-white hover:bg-[#2471a3]"
          >
            Batal
          </button>
        </div>
      </Modal>
    </div>
  )
}
