import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import { EmployeeForm } from '../../components/employee/employee-form'
import { useToast } from '../../hooks/use-toast'
import { getMyProfile, updateMyProfile } from '../../services/employee-service'
import { useAuthStore } from '../../store/auth-store'
import { toEmployeeFormData } from '../../utils/form-data'

export function EditProfilePage() {
  const queryClient = useQueryClient()
  const toast = useToast()
  const authStore = useAuthStore()

  // Try to fetch from API; if offline, fall back to auth store user
  const query = useQuery({
    queryKey: ['my-profile'],
    queryFn: getMyProfile,
    retry: false,
  })

  const employee = query.data ?? authStore.user

  const mutation = useMutation({
    mutationFn: updateMyProfile,
    onSuccess: async (updatedEmployee) => {
      authStore.updateUser(updatedEmployee)
      toast.push({ title: 'Profil berhasil diperbarui.' })
      await queryClient.invalidateQueries({ queryKey: ['my-profile'] })
      await queryClient.invalidateQueries({ queryKey: ['user-dashboard'] })
    },
    onError: () => toast.push({ title: 'Gagal memperbarui profil.', variant: 'error' }),
  })

  if (!employee) return null

  return (
    <EmployeeForm
      title="Edit Data Karyawan"
      submitLabel="Simpan"
      mode="profile"
      employee={employee}
      busy={mutation.isPending}
      onSubmit={async (values) => {
        await mutation.mutateAsync(toEmployeeFormData(values, false))
      }}
    />
  )
}
