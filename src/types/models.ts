export type UserRole = 'admin' | 'user'
export type UserStatus = 'active' | 'inactive' | 'pending'
export type DocumentType = 'cv' | 'ktp' | 'npwp'

export interface ApiEnvelope<T> {
  success: boolean
  message: string
  data: T
}

export interface PaginationMeta {
  page: number
  limit: number
  total: number
}

export interface DocumentItem {
  id: string
  type: DocumentType
  fileName: string
  filePath: string
  mimeType: string
  sizeBytes: number
}

export interface Employee {
  id: string
  role: UserRole
  status: UserStatus
  email: string
  fullName: string
  phone: string
  ktpNumber: string
  joinDate?: string | null
  entryDate?: string | null
  birthPlace: string
  birthDate?: string | null
  gender: string
  whatsapp: string
  bankAccount: string
  npwpNumber: string
  position: string
  ktpAddress: string
  currentAddress: string
  religion: string
  maritalStatus: string
  dependents: number
  education: string
  bloodType: string
  instituteName: string
  emergencyContactName: string
  emergencyContactPhone: string
  emergencyContactAddress: string
  emergencyContactRelation: string
  lastLoginAt?: string | null
  profileCompletion: number
  documents: DocumentItem[]
  createdAt: string
  updatedAt: string
}

export interface TokenPair {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export interface AuthPayload {
  token: TokenPair
  user: Employee
}

export interface EmployeeListResponse {
  items: Employee[]
  pagination: PaginationMeta
}

export interface AdminDashboard {
  totalEmployees: number
  newEmployees: number
  activeEmployees: number
  inactiveEmployees: number
  latestEmployees: Employee[]
}

export interface UserDashboard {
  profile: Employee
  profileCompletion: number
  uploadedDocuments: DocumentItem[]
}

export interface EmployeeFilters {
  search: string
  status: string
  page: number
  limit: number
  sortBy: string
  sortOrder: 'asc' | 'desc'
}

export interface EmployeeFormValues {
  email: string
  password: string
  fullName: string
  phone: string
  ktpNumber: string
  joinDate: string
  entryDate: string
  birthPlace: string
  birthDate: string
  gender: string
  whatsapp: string
  bankAccount: string
  npwpNumber: string
  position: string
  ktpAddress: string
  currentAddress: string
  religion: string
  maritalStatus: string
  dependents: number
  education: string
  bloodType: string
  instituteName: string
  emergencyContactName: string
  emergencyContactPhone: string
  emergencyContactAddress: string
  emergencyContactRelation: string
  cvFile?: File | null
  ktpFile?: File | null
  npwpFile?: File | null
}
