import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

import { EmployeeForm } from '../../components/employee/employee-form'
import { useToast } from '../../hooks/use-toast'
import { createEmployee } from '../../services/employee-service'
import { toEmployeeFormData } from '../../utils/form-data'

export function EmployeeCreatePage() {
  const navigate = useNavigate()
  const toast = useToast()

  const mutation = useMutation({
    mutationFn: createEmployee,
    onSuccess: (employee) => {
      toast.push({ title: 'Karyawan berhasil dibuat.' })
      navigate(`/admin/employees/${employee.id}`)
    },
    onError: () => toast.push({ title: 'Gagal membuat karyawan.', variant: 'error' }),
  })

  return (
    <EmployeeForm
      title="Entry Data Karyawan"
      submitLabel="Simpan"
      mode="create"
      busy={mutation.isPending}
      onSubmit={async (values) => {
        await mutation.mutateAsync(toEmployeeFormData(values, true))
      }}
    />
  )
}
