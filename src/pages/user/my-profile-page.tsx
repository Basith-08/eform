import { Navigate } from 'react-router-dom'

/** Profile page redirects to dashboard which shows the full detail view. */
export function MyProfilePage() {
  return <Navigate to="/user/dashboard" replace />
}
