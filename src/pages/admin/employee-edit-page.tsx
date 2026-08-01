import { useMutation, useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'

import { EmployeeForm } from '../../components/employee/employee-form'
import { useToast } from '../../hooks/use-toast'
import { getEmployee, updateEmployee } from '../../services/employee-service'
import { toEmployeeFormData } from '../../utils/form-data'

export function EmployeeEditPage() {
  const params = useParams()
  const navigate = useNavigate()
  const toast = useToast()

  const query = useQuery({
    queryKey: ['employee', params.id],
    queryFn: () => getEmployee(params.id ?? ''),
    enabled: Boolean(params.id),
  })

  const mutation = useMutation({
    mutationFn: (payload: FormData) => updateEmployee(params.id ?? '', payload),
    onSuccess: (employee) => {
      toast.push({ title: 'Data karyawan diperbarui.' })
      navigate(`/admin/employees/${employee.id}`)
    },
    onError: () => toast.push({ title: 'Gagal memperbarui data.', variant: 'error' }),
  })

  if (!query.data) return null

  return (
    <EmployeeForm
      title="Edit Data Karyawan"
      submitLabel="Simpan"
      mode="edit"
      employee={query.data}
      busy={mutation.isPending}
      onSubmit={async (values) => {
        await mutation.mutateAsync(toEmployeeFormData(values, false))
      }}
    />
  )
}
