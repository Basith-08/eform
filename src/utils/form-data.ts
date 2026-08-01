import type { EmployeeFormValues } from '../types/models'

export function toEmployeeFormData(values: EmployeeFormValues, includePassword: boolean): FormData {
  const formData = new FormData()

  const appendValue = (key: string, value: string | number | File | null | undefined): void => {
    if (value === null || value === undefined || value === '') return
    formData.append(key, value instanceof File ? value : String(value))
  }

  appendValue('email', values.email)
  if (includePassword || values.password) appendValue('password', values.password)
  appendValue('fullName', values.fullName)
  appendValue('phone', values.phone)
  appendValue('ktpNumber', values.ktpNumber)
  appendValue('joinDate', values.joinDate)
  appendValue('entryDate', values.entryDate)
  appendValue('birthPlace', values.birthPlace)
  appendValue('birthDate', values.birthDate)
  appendValue('gender', values.gender)
  appendValue('whatsapp', values.whatsapp)
  appendValue('bankAccount', values.bankAccount)
  appendValue('npwpNumber', values.npwpNumber)
  appendValue('position', values.position)
  appendValue('ktpAddress', values.ktpAddress)
  appendValue('currentAddress', values.currentAddress)
  appendValue('religion', values.religion)
  appendValue('maritalStatus', values.maritalStatus)
  appendValue('dependents', values.dependents)
  appendValue('education', values.education)
  appendValue('bloodType', values.bloodType)
  appendValue('instituteName', values.instituteName)
  appendValue('emergencyContactName', values.emergencyContactName)
  appendValue('emergencyContactPhone', values.emergencyContactPhone)
  appendValue('emergencyContactAddress', values.emergencyContactAddress)
  appendValue('emergencyContactRelation', values.emergencyContactRelation)
  appendValue('cv', values.cvFile)
  appendValue('ktp', values.ktpFile)
  appendValue('npwp', values.npwpFile)

  return formData
}
