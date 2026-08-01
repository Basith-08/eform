import api from './http'

import type { ApiEnvelope, Employee, EmployeeFilters, EmployeeListResponse } from '../types/models'

export async function listEmployees(filters: EmployeeFilters): Promise<EmployeeListResponse> {
  const response = await api.get<ApiEnvelope<EmployeeListResponse>>('/employees', {
    params: filters,
  })
  return response.data.data
}

export async function getEmployee(id: string): Promise<Employee> {
  const response = await api.get<ApiEnvelope<Employee>>(`/employees/${id}`)
  return response.data.data
}

export async function createEmployee(payload: FormData): Promise<Employee> {
  const response = await api.post<ApiEnvelope<Employee>>('/employees', payload)
  return response.data.data
}

export async function updateEmployee(id: string, payload: FormData): Promise<Employee> {
  const response = await api.put<ApiEnvelope<Employee>>(`/employees/${id}`, payload)
  return response.data.data
}

export async function deleteEmployee(id: string): Promise<void> {
  await api.delete(`/employees/${id}`)
}

export async function activateEmployee(id: string): Promise<void> {
  await api.patch(`/employees/${id}/activate`)
}

export async function deactivateEmployee(id: string): Promise<void> {
  await api.patch(`/employees/${id}/deactivate`)
}

export async function resetEmployeePassword(id: string, newPassword: string): Promise<void> {
  await api.post(`/employees/${id}/reset-password`, { newPassword })
}

export async function getMyProfile(): Promise<Employee> {
  const response = await api.get<ApiEnvelope<Employee>>('/profile/me')
  return response.data.data
}

export async function updateMyProfile(payload: FormData): Promise<Employee> {
  const response = await api.put<ApiEnvelope<Employee>>('/profile/me', payload)
  return response.data.data
}
