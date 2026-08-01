import { Navigate, Outlet } from 'react-router-dom'

import { useAuthStore } from '../store/auth-store'

export function RootRedirect() {
  const user = useAuthStore((state) => state.user)
  if (!user) return <Navigate to="/login" replace />
  return <Navigate to={user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard'} replace />
}

export function ProtectedRoute({ roles }: { roles?: Array<'admin' | 'user'> }) {
  const { initialized, user } = useAuthStore()
  if (!initialized) return null
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />
  return <Outlet />
}

export function PublicOnlyRoute() {
  const user = useAuthStore((state) => state.user)
  if (user) return <Navigate to="/" replace />
  return <Outlet />
}
