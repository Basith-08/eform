import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'

import { Input } from '../../components/ui/input'
import { useToast } from '../../hooks/use-toast'
import { forgotPassword, type ForgotPasswordPayload } from '../../services/auth-service'

const schema = yup.object({
  email: yup.string().email('Email tidak valid.').required('Email wajib diisi.'),
})

export function ForgotPasswordPage() {
  const toast = useToast()
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordPayload>({ resolver: yupResolver(schema) })

  const mutation = useMutation({
    mutationFn: forgotPassword,
    onSuccess: (data) => {
      toast.push({
        title: data.resetToken
          ? `Token reset: ${data.resetToken}`
          : 'Instruksi reset password telah dikirim ke email Anda.',
      })
    },
    onError: () => toast.push({ title: 'Gagal memproses permintaan.', variant: 'error' }),
  })

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white px-8 py-8 shadow-md">
        <h1 className="mb-1 text-2xl font-bold text-slate-900">Lupa Password</h1>
        <p className="mb-6 text-sm text-slate-500">
          Masukkan email terdaftar. Kami akan mengirimkan instruksi reset password.
        </p>

        <form
          id="forgot-password-form"
          className="space-y-5"
          onSubmit={handleSubmit((values) => mutation.mutate(values))}
        >
          <div className="space-y-1.5">
            <label htmlFor="fp-email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <Input id="fp-email" type="email" placeholder="Masukkan email Anda" {...register('email')} />
            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <button
            id="fp-submit-btn"
            type="submit"
            disabled={mutation.isPending}
            className="w-full rounded-lg bg-brand py-2.5 text-sm font-bold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            {mutation.isPending ? 'Memproses...' : 'Kirim Instruksi'}
          </button>

          <div className="text-center">
            <Link
              to="/login"
              className="text-sm text-slate-500 underline hover:text-slate-700"
            >
              Kembali ke Login
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
