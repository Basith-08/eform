import { Navigate } from 'react-router-dom'

/** Admin dashboard just shows the employee list (per the design reference). */
export function AdminDashboardPage() {
  return <Navigate to="/admin/employees" replace />
}
