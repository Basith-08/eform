import api from './http'

import type { AdminDashboard, ApiEnvelope, UserDashboard } from '../types/models'

export async function getAdminDashboard(): Promise<AdminDashboard> {
  const response = await api.get<ApiEnvelope<AdminDashboard>>('/dashboard/admin')
  return response.data.data
}

export async function getUserDashboard(): Promise<UserDashboard> {
  const response = await api.get<ApiEnvelope<UserDashboard>>('/dashboard/user')
  return response.data.data
}
