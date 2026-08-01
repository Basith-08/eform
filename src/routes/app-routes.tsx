import { createBrowserRouter } from 'react-router-dom'

import { AppShell } from '../components/layout/app-shell'
import { AuthLayout } from '../components/layout/auth-layout'
import { AdminDashboardPage } from '../pages/admin/admin-dashboard-page'
import { EmployeeCreatePage } from '../pages/admin/employee-create-page'
import { EmployeeDetailPage } from '../pages/admin/employee-detail-page'
import { EmployeeEditPage } from '../pages/admin/employee-edit-page'
import { EmployeeListPage } from '../pages/admin/employee-list-page'
import { ForgotPasswordPage } from '../pages/auth/forgot-password-page'
import { LoginPage } from '../pages/auth/login-page'
import { RegisterPage } from '../pages/auth/register-page'
import { ResetPasswordPage } from '../pages/auth/reset-password-page'
import { ChangePasswordPage } from '../pages/user/change-password-page'
import { EditProfilePage } from '../pages/user/edit-profile-page'
import { MyProfilePage } from '../pages/user/my-profile-page'
import { UserDashboardPage } from '../pages/user/user-dashboard-page'
import { ProtectedRoute, PublicOnlyRoute, RootRedirect } from './route-elements'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootRedirect />,
  },
  {
    element: <PublicOnlyRoute />,
    children: [
      {
        element: <AuthLayout />,
        children: [
          { path: '/login', element: <LoginPage /> },
          { path: '/forgot-password', element: <ForgotPasswordPage /> },
          { path: '/reset-password', element: <ResetPasswordPage /> },
        ],
      },
      // Register has its own full-page layout (navbar + scrollable form)
      { path: '/register', element: <RegisterPage /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppShell />,
        children: [
          {
            element: <ProtectedRoute roles={['admin']} />,
            children: [
              { path: '/admin/dashboard', element: <AdminDashboardPage /> },
              { path: '/admin/employees', element: <EmployeeListPage /> },
              { path: '/admin/employees/new', element: <EmployeeCreatePage /> },
              { path: '/admin/employees/:id', element: <EmployeeDetailPage /> },
              { path: '/admin/employees/:id/edit', element: <EmployeeEditPage /> },
            ],
          },
          {
            element: <ProtectedRoute roles={['user']} />,
            children: [
              { path: '/user/dashboard', element: <UserDashboardPage /> },
              { path: '/user/profile', element: <MyProfilePage /> },
              { path: '/user/profile/edit', element: <EditProfilePage /> },
              { path: '/user/change-password', element: <ChangePasswordPage /> },
            ],
          },
        ],
      },
    ],
  },
])
