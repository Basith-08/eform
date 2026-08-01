import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'

import { EmployeeForm } from '../../components/employee/employee-form'
import { NavbarLogo } from '../../components/layout/logo'
import { register as registerEmployee } from '../../services/auth-service'
import { useAuthStore } from '../../store/auth-store'
import { useToast } from '../../hooks/use-toast'
import { toEmployeeFormData } from '../../utils/form-data'

export function RegisterPage() {
  const navigate = useNavigate()
  const auth = useAuthStore()
  const toast = useToast()

  const mutation = useMutation({
    mutationFn: registerEmployee,
    onSuccess: (data) => {
      auth.setAuth(data)
      navigate('/user/dashboard', { replace: true })
      toast.push({ title: 'Registrasi berhasil.' })
    },
    onError: () => toast.push({ title: 'Registrasi gagal.', variant: 'error' }),
  })

  return (
    // Registration has its own page layout (no auth shell – it uses the auth layout with top bar)
    <div className="w-full">
      {/* Top bar with brand and log in link */}
      <div className="fixed left-0 right-0 top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
        <NavbarLogo />
        <Link
          id="go-to-login-link"
          to="/login"
          className="text-sm font-medium text-slate-700 underline hover:text-slate-900"
        >
          Log in
        </Link>
      </div>

      {/* Form body - offset for fixed navbar */}
      <div className="min-h-screen bg-[#f1f5f9] pt-[72px]">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <EmployeeForm
            title="Entry Data Karyawan"
            submitLabel="Simpan"
            mode="register"
            busy={mutation.isPending}
            onSubmit={async (values) => {
              await mutation.mutateAsync(toEmployeeFormData(values, true))
            }}
          />
        </div>
      </div>
    </div>
  )
}
