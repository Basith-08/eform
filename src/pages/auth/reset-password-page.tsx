import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'

import { Input } from '../../components/ui/input'
import { useToast } from '../../hooks/use-toast'
import { resetPassword, type ResetPasswordPayload } from '../../services/auth-service'

const schema = yup.object({
  token: yup.string().required('Token wajib diisi.'),
  newPassword: yup.string().required('Password baru wajib diisi.').min(8, 'Minimal 8 karakter.'),
})

export function ResetPasswordPage() {
  const toast = useToast()
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ResetPasswordPayload>({ resolver: yupResolver(schema) })

  const mutation = useMutation({
    mutationFn: resetPassword,
    onSuccess: () => toast.push({ title: 'Password berhasil direset. Silakan login.' }),
    onError: () => toast.push({ title: 'Reset password gagal. Token mungkin tidak valid.', variant: 'error' }),
  })

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white px-8 py-8 shadow-md">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Reset Password</h1>
        <p className="mb-6 text-sm text-slate-500">Masukkan token reset dan password baru Anda.</p>

        <form
          id="reset-password-form"
          className="space-y-5"
          onSubmit={handleSubmit((values) => mutation.mutate(values))}
        >
          <div className="space-y-1.5">
            <label htmlFor="rp-token" className="block text-sm font-medium text-slate-700">
              Reset Token
            </label>
            <Input id="rp-token" placeholder="Masukkan reset token" {...register('token')} />
            {errors.token && <p className="text-xs text-red-500">{errors.token.message}</p>}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="rp-password" className="block text-sm font-medium text-slate-700">
              Password Baru <span className="text-xs text-slate-400">(Minimal 8 karakter)</span>
            </label>
            <div className="relative">
              <Input
                id="rp-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Masukkan password baru"
                className="pr-10"
                {...register('newPassword')}
              />
              <button
                type="button"
                tabIndex={-1}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
              </button>
            </div>
            {errors.newPassword && <p className="text-xs text-red-500">{errors.newPassword.message}</p>}
          </div>

          <button
            id="rp-submit-btn"
            type="submit"
            disabled={mutation.isPending}
            className="w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            {mutation.isPending ? 'Memproses...' : 'Reset Password'}
          </button>

          <div className="text-center">
            <Link to="/login" className="text-sm text-slate-500 underline hover:text-slate-700">
              Kembali ke Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
