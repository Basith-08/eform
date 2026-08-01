import api from './http'

import type { ApiEnvelope, AuthPayload } from '../types/models'

export interface LoginPayload {
  email: string
  password: string
}

export interface ForgotPasswordPayload {
  email: string
}

export interface ResetPasswordPayload {
  token: string
  newPassword: string
}

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
}

export async function login(payload: LoginPayload): Promise<AuthPayload> {
  const response = await api.post<ApiEnvelope<AuthPayload>>('/auth/login', payload)
  return response.data.data
}

export async function register(payload: FormData): Promise<AuthPayload> {
  const response = await api.post<ApiEnvelope<AuthPayload>>('/auth/register', payload)
  return response.data.data
}

export async function forgotPassword(payload: ForgotPasswordPayload): Promise<Record<string, string>> {
  const response = await api.post<ApiEnvelope<Record<string, string>>>('/auth/forgot-password', payload)
  return response.data.data
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<void> {
  await api.post('/auth/reset-password', payload)
}

export async function changePassword(payload: ChangePasswordPayload): Promise<void> {
  await api.post('/auth/change-password', payload)
}

export async function logout(): Promise<void> {
  const refreshToken = JSON.parse(localStorage.getItem('eform-auth') ?? '{}')?.token?.refreshToken
  if (!refreshToken) return
  await api.post('/auth/logout', { refreshToken })
}
