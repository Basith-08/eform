import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { yupResolver } from '@hookform/resolvers/yup'
import { EyeIcon, EyeSlashIcon } from '@heroicons/react/24/outline'

import { login, type LoginPayload } from '../../services/auth-service'
import { useAuthStore } from '../../store/auth-store'
import { useToast } from '../../hooks/use-toast'
import { Input } from '../../components/ui/input'

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(8).required(),
})

export function LoginPage() {
  const navigate = useNavigate()
  const { setAuth } = useAuthStore()
  const toast = useToast()
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(schema),
    defaultValues: { email: '', password: '' },
  })

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      setAuth(data)
      navigate(data.user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard', { replace: true })
      toast.push({ title: 'Login berhasil.' })
    },
    onError: () => toast.push({ title: 'Login gagal. Periksa kembali email dan password.', variant: 'error' }),
  })

  return (
    <div className="w-full max-w-md">
      <div className="rounded-2xl bg-white px-8 py-8 shadow-md">
        <form
          id="login-form"
          className="space-y-5"
          onSubmit={handleSubmit((values) => mutation.mutate(values))}
        >
          {/* Email */}
          <div className="space-y-1.5">
            <label htmlFor="login-email" className="block text-sm font-medium text-slate-700">
              Email
            </label>
            <Input id="login-email" type="email" {...register('email')} />
            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label htmlFor="login-password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <Input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                className="pr-10"
                {...register('password')}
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
            {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
          </div>

          {/* Remember me */}
          <div className="flex items-center gap-2">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-brand accent-brand"
            />
            <label htmlFor="remember-me" className="text-sm text-slate-600">
              Remember me
            </label>
          </div>

          {/* Links + Submit */}
          <div className="flex items-center justify-between">
            <Link
              id="register-link"
              to="/register"
              className="text-sm text-slate-600 underline hover:text-slate-900"
            >
              Register
            </Link>
            <Link
              id="forgot-password-link"
              to="/forgot-password"
              className="text-sm text-slate-600 underline hover:text-slate-900"
            >
              Forgot password?
            </Link>
            <button
              id="login-submit-btn"
              type="submit"
              disabled={mutation.isPending}
              className="rounded-lg bg-slate-900 px-5 py-2 text-sm font-bold text-white hover:bg-slate-700 disabled:opacity-50"
            >
              {mutation.isPending ? 'Memproses...' : 'LOG IN'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
