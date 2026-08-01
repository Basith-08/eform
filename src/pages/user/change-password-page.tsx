import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { EyeIcon, EyeSlashIcon, LockClosedIcon } from '@heroicons/react/24/outline'

import { Input } from '../../components/ui/input'
import { useToast } from '../../hooks/use-toast'
import { changePassword, type ChangePasswordPayload } from '../../services/auth-service'

const schema = yup.object({
  currentPassword: yup.string().required('Password saat ini wajib diisi.').min(8),
  newPassword: yup.string().required('Password baru wajib diisi.').min(8, 'Minimal 8 karakter.'),
})

export function ChangePasswordPage() {
  const toast = useToast()
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ChangePasswordPayload>({ resolver: yupResolver(schema) })

  const mutation = useMutation({
    mutationFn: changePassword,
    onSuccess: () => {
      reset()
      toast.push({ title: 'Password berhasil diubah.' })
    },
    onError: () => toast.push({ title: 'Gagal mengubah password. Periksa password saat ini.', variant: 'error' }),
  })

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      {/* Heading */}
      <div className="mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
        <LockClosedIcon className="h-5 w-5 text-slate-600" />
        <h2 className="text-lg font-bold text-slate-900">Ubah Password</h2>
      </div>

      <form
        id="change-password-form"
        className="max-w-sm space-y-5"
        onSubmit={handleSubmit((values) => mutation.mutate(values))}
      >
        {/* Current password */}
        <div className="space-y-1.5">
          <label htmlFor="cp-current" className="block text-sm font-medium text-slate-700">
            Password Saat Ini
          </label>
          <div className="relative">
            <Input
              id="cp-current"
              type={showCurrent ? 'text' : 'password'}
              placeholder="Masukkan password saat ini"
              className="pr-10"
              {...register('currentPassword')}
            />
            <button
              type="button"
              tabIndex={-1}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              onClick={() => setShowCurrent((v) => !v)}
            >
              {showCurrent ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
          </div>
          {errors.currentPassword && (
            <p className="text-xs text-red-500">{errors.currentPassword.message}</p>
          )}
        </div>

        {/* New password */}
        <div className="space-y-1.5">
          <label htmlFor="cp-new" className="block text-sm font-medium text-slate-700">
            Password Baru{' '}
            <span className="text-xs font-normal text-slate-400">(Minimal 8 karakter)</span>
          </label>
          <div className="relative">
            <Input
              id="cp-new"
              type={showNew ? 'text' : 'password'}
              placeholder="Masukkan password baru"
              className="pr-10"
              {...register('newPassword')}
            />
            <button
              type="button"
              tabIndex={-1}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              onClick={() => setShowNew((v) => !v)}
            >
              {showNew ? <EyeSlashIcon className="h-5 w-5" /> : <EyeIcon className="h-5 w-5" />}
            </button>
          </div>
          {errors.newPassword && (
            <p className="text-xs text-red-500">{errors.newPassword.message}</p>
          )}
        </div>

        <button
          id="cp-submit-btn"
          type="submit"
          disabled={mutation.isPending}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        >
          {mutation.isPending ? 'Menyimpan...' : 'Simpan'}
        </button>
      </form>
    </div>
  )
}
