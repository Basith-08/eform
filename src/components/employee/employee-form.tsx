import { type ReactNode, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import { UserPlusIcon, EyeIcon, EyeSlashIcon, BookmarkIcon } from '@heroicons/react/24/outline'
import { XMarkIcon } from '@heroicons/react/24/solid'
import { useNavigate } from 'react-router-dom'

import type { Employee, EmployeeFormValues } from '../../types/models'
import { formatDocumentHint, validateDocument } from '../../utils/document'
import { Input } from '../ui/input'
import { Select } from '../ui/select'
import { Textarea } from '../ui/textarea'
import { DocumentPreview } from './document-preview'

const baseSchema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(8),
  fullName: yup.string().required(),
  phone: yup.string().required(),
  ktpNumber: yup.string().required(),
  joinDate: yup.string().optional(),
  entryDate: yup.string().optional(),
  birthPlace: yup.string().optional(),
  birthDate: yup.string().optional(),
  gender: yup.string().optional(),
  whatsapp: yup.string().optional(),
  bankAccount: yup.string().optional(),
  npwpNumber: yup.string().optional(),
  position: yup.string().optional(),
  ktpAddress: yup.string().optional(),
  currentAddress: yup.string().optional(),
  religion: yup.string().optional(),
  maritalStatus: yup.string().optional(),
  dependents: yup.number().min(0).required(),
  education: yup.string().optional(),
  bloodType: yup.string().optional(),
  instituteName: yup.string().optional(),
  emergencyContactName: yup.string().optional(),
  emergencyContactPhone: yup.string().optional(),
  emergencyContactAddress: yup.string().optional(),
  emergencyContactRelation: yup.string().optional(),
})

const defaultValues: EmployeeFormValues = {
  email: '',
  password: '',
  fullName: '',
  phone: '',
  ktpNumber: '',
  joinDate: '',
  entryDate: '',
  birthPlace: '',
  birthDate: '',
  gender: '',
  whatsapp: '',
  bankAccount: '',
  npwpNumber: '',
  position: '',
  ktpAddress: '',
  currentAddress: '',
  religion: '',
  maritalStatus: '',
  dependents: 0,
  education: '',
  bloodType: '',
  instituteName: '',
  emergencyContactName: '',
  emergencyContactPhone: '',
  emergencyContactAddress: '',
  emergencyContactRelation: '',
  cvFile: null,
  ktpFile: null,
  npwpFile: null,
}

function mapEmployeeToForm(employee?: Employee | null): EmployeeFormValues {
  if (!employee) return defaultValues
  return {
    ...defaultValues,
    email: employee.email,
    fullName: employee.fullName,
    phone: employee.phone,
    ktpNumber: employee.ktpNumber,
    joinDate: employee.joinDate?.slice(0, 10) ?? '',
    entryDate: employee.entryDate?.slice(0, 10) ?? '',
    birthPlace: employee.birthPlace ?? '',
    birthDate: employee.birthDate?.slice(0, 10) ?? '',
    gender: employee.gender ?? '',
    whatsapp: employee.whatsapp ?? '',
    bankAccount: employee.bankAccount ?? '',
    npwpNumber: employee.npwpNumber ?? '',
    position: employee.position ?? '',
    ktpAddress: employee.ktpAddress ?? '',
    currentAddress: employee.currentAddress ?? '',
    religion: employee.religion ?? '',
    maritalStatus: employee.maritalStatus ?? '',
    dependents: employee.dependents ?? 0,
    education: employee.education ?? '',
    bloodType: employee.bloodType ?? '',
    instituteName: employee.instituteName ?? '',
    emergencyContactName: employee.emergencyContactName ?? '',
    emergencyContactPhone: employee.emergencyContactPhone ?? '',
    emergencyContactAddress: employee.emergencyContactAddress ?? '',
    emergencyContactRelation: employee.emergencyContactRelation ?? '',
  }
}

export function EmployeeForm({
  title,
  submitLabel,
  mode,
  employee,
  busy,
  onSubmit,
}: {
  title: string
  submitLabel: string
  mode: 'register' | 'create' | 'edit' | 'profile'
  employee?: Employee | null
  busy?: boolean
  onSubmit: (values: EmployeeFormValues) => Promise<unknown>
}) {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const schema = useMemo(() => {
    if (mode === 'register' || mode === 'create') {
      return baseSchema.shape({
        password: yup.string().required().min(8),
      })
    }
    return baseSchema
  }, [mode])

  const {
    register,
    handleSubmit,
    setError,
    setValue,
    formState: { errors },
  } = useForm<EmployeeFormValues>({
    defaultValues: mapEmployeeToForm(employee),
    values: mapEmployeeToForm(employee),
  })

  const submit = handleSubmit(async (values) => {
    try {
      await schema.validate(values, { abortEarly: false })
    } catch (error) {
      if (error instanceof yup.ValidationError) {
        for (const issue of error.inner) {
          if (issue.path) {
            setError(issue.path as keyof EmployeeFormValues, { message: issue.message })
          }
        }
      }
      return
    }

    const fileChecks = [
      { key: 'cvFile' as const, type: 'cv' as const },
      { key: 'ktpFile' as const, type: 'ktp' as const },
      { key: 'npwpFile' as const, type: 'npwp' as const },
    ]

    for (const item of fileChecks) {
      const error = validateDocument(values[item.key], item.type)
      if (error) {
        window.alert(error)
        return
      }
    }

    if ((mode === 'register' || mode === 'create') && (!values.cvFile || !values.ktpFile || !values.npwpFile)) {
      window.alert('CV, KTP, dan NPWP wajib diunggah.')
      return
    }

    await onSubmit(values)
  })

  const isEditMode = mode === 'edit' || mode === 'profile'
  const isProfileMode = mode === 'profile'

  return (
    <form id="employee-form" className="space-y-0" onSubmit={submit}>
      {/* Main white card */}
      <div className="rounded-2xl border border-slate-200 bg-white">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-slate-200 px-6 py-5">
          <UserPlusIcon className="h-6 w-6 text-slate-700" />
          <h2 className="text-xl font-bold text-slate-900">{title}</h2>
        </div>

        {/* Form fields */}
        <div className="p-6">
          {/* Row 1: Email + Password */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            <Field label="Email" error={errors.email?.message}>
              <Input
                id="field-email"
                disabled={isProfileMode}
                placeholder="Enter email"
                className={isProfileMode ? 'bg-slate-100 text-slate-500' : ''}
                {...register('email')}
              />
            </Field>

            {!isEditMode ? (
              <Field
                label="Password"
                required
                hint="(Minimal 8 karakter)"
                error={errors.password?.message}
              >
                <div className="relative">
                  <Input
                    id="field-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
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
              </Field>
            ) : (
              <Field label="Password" hint="Kosongkan jika tidak ingin mengubah." error={errors.password?.message}>
                <div className="relative">
                  <Input
                    id="field-password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter password"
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
              </Field>
            )}

            <Field label="Tanggal Masuk">
              <Input id="field-entry-date" type="date" placeholder="Pilih tanggal..." {...register('entryDate')} />
            </Field>

            <Field label="Tanggal Join">
              <Input id="field-join-date" type="date" placeholder="Pilih tanggal..." {...register('joinDate')} />
            </Field>

            <Field label="Nama Lengkap" required error={errors.fullName?.message}>
              <Input id="field-full-name" placeholder="Masukkan nama lengkap" {...register('fullName')} />
            </Field>

            <Field label="Tempat Lahir">
              <Input id="field-birth-place" placeholder="Masukkan tempat lahir" {...register('birthPlace')} />
            </Field>

            <Field label="Tanggal Lahir">
              <Input id="field-birth-date" type="date" placeholder="Pilih tanggal..." {...register('birthDate')} />
            </Field>

            <Field label="Jenis Kelamin">
              <Select id="field-gender" {...register('gender')}>
                <option value="">-- Pilih jenis kelamin --</option>
                <option value="male">Laki-laki</option>
                <option value="female">Perempuan</option>
                <option value="other">Lainnya</option>
              </Select>
            </Field>

            <Field label="Nomor HP" required error={errors.phone?.message}>
              <Input id="field-phone" placeholder="Masukkan nomor hp" {...register('phone')} />
            </Field>

            <Field label="Nomor WhatsApp">
              <Input id="field-whatsapp" placeholder="Masukkan nomor whatsapp" {...register('whatsapp')} />
            </Field>

            <Field label="Nomor Rekening">
              <Input id="field-bank-account" placeholder="Nomor Rekening" {...register('bankAccount')} />
            </Field>

            <Field label="Nomor KTP" required error={errors.ktpNumber?.message}>
              <Input id="field-ktp-number" placeholder="Masukkan nomor KTP" {...register('ktpNumber')} />
            </Field>

            <Field label="Nomor NPWP">
              <Input id="field-npwp-number" placeholder="Nomor NPWP" {...register('npwpNumber')} />
            </Field>

            <Field label="Posisi">
              <Input id="field-position" placeholder="Posisi" {...register('position')} />
            </Field>

            <Field label="Alamat KTP">
              <Textarea id="field-ktp-address" placeholder="Alamat KTP" rows={3} {...register('ktpAddress')} />
            </Field>

            <Field label="Alamat Domisili">
              <Textarea id="field-current-address" placeholder="Alamat Domisili" rows={3} {...register('currentAddress')} />
            </Field>

            <Field label="Agama">
              <Input id="field-religion" placeholder="Agama" {...register('religion')} />
            </Field>

            <Field label="Status Pernikahan">
              <Input id="field-marital-status" placeholder="Status Pernikahan" {...register('maritalStatus')} />
            </Field>

            <Field label="Tanggungan">
              <Input
                id="field-dependents"
                type="number"
                min={0}
                placeholder="0"
                {...register('dependents', { valueAsNumber: true })}
              />
            </Field>

            <Field label="Pendidikan">
              <Input id="field-education" placeholder="Pendidikan" {...register('education')} />
            </Field>

            <Field label="Golongan Darah">
              <Input id="field-blood-type" placeholder="Golongan Darah" {...register('bloodType')} />
            </Field>

            <Field label="Nama Institusi">
              <Input id="field-institute-name" placeholder="Nama Institusi" {...register('instituteName')} />
            </Field>
          </div>

          {/* Divider */}
          <div className="my-6 border-t border-slate-200" />

          {/* Emergency Contact + Documents */}
          <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
            {/* Emergency Contact - Left */}
            <div className="space-y-5 rounded-xl border border-slate-200 p-4">
              <Field label="Nama Kontak Darurat">
                <Input id="field-emergency-name" placeholder="Masukkan nama kontak darurat" {...register('emergencyContactName')} />
              </Field>
              <Field label="Nomor HP Kontak Darurat">
                <Input id="field-emergency-phone" placeholder="Masukkan nomor hp kontak darurat" {...register('emergencyContactPhone')} />
              </Field>
              <Field label="Alamat Kontak Darurat">
                <Textarea
                  id="field-emergency-address"
                  placeholder="Masukkan alamat kontak darurat"
                  rows={3}
                  {...register('emergencyContactAddress')}
                />
              </Field>
              <Field label="Hubungan dengan Kontak Darurat:">
                <Select id="field-emergency-relation" {...register('emergencyContactRelation')}>
                  <option value="">-- Pilih Hubungan --</option>
                  <option value="Orang Tua">Orang Tua</option>
                  <option value="Pasangan">Pasangan</option>
                  <option value="Kakak Kandung">Kakak Kandung</option>
                  <option value="Adik Kandung">Adik Kandung</option>
                  <option value="Saudara">Saudara</option>
                  <option value="Teman">Teman</option>
                  <option value="Lainnya">Lainnya</option>
                </Select>
              </Field>
            </div>

            {/* Documents - Right */}
            <div className="space-y-5">
              {(['cv', 'ktp', 'npwp'] as const).map((type) => {
                const required = mode === 'register' || mode === 'create'
                const docType = type.toUpperCase() as string
                return (
                  <div key={type} className="space-y-2 rounded-xl border border-slate-200 p-4">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {docType}
                        {required && <span className="ml-1 text-red-500">*</span>}
                      </p>
                      <p className="text-xs italic text-slate-400">{formatDocumentHint(type)}</p>
                    </div>
                    {employee?.documents.find((document) => document.type === type) ? (
                      <DocumentPreview document={employee.documents.find((document) => document.type === type)!} />
                    ) : null}
                    <label className="flex cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
                      <span className="rounded bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                        Choose File
                      </span>
                      <span className="text-xs text-slate-400">No file chosen</span>
                      <input
                        type="file"
                        className="hidden"
                        onChange={(event) => {
                          const file = event.target.files?.[0] ?? null
                          const field = type === 'cv' ? 'cvFile' : type === 'ktp' ? 'ktpFile' : 'npwpFile'
                          setValue(field, file, { shouldDirty: true })
                        }}
                      />
                    </label>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      {isEditMode ? (
        <div className="flex items-center justify-between pt-4">
          <button
            type="button"
            id="cancel-btn"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-md bg-slate-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"
          >
            <XMarkIcon className="h-4 w-4" />
            Batal
          </button>
          <button
            id="save-btn"
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-md bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
          >
            <BookmarkIcon className="h-4 w-4" />
            {busy ? 'Menyimpan...' : submitLabel}
          </button>
        </div>
      ) : (
        <button
          id="save-btn"
          type="submit"
          disabled={busy}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-50"
        >
          <BookmarkIcon className="h-5 w-5" />
          {busy ? 'Menyimpan...' : submitLabel}
        </button>
      )}
    </form>
  )
}

function Field({
  label,
  hint,
  required,
  error,
  children,
}: {
  label: string
  hint?: string
  required?: boolean
  error?: string
  children: ReactNode
}) {
  return (
    <label className="block space-y-1.5">
      <div className="flex items-baseline gap-1.5">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        {required && <span className="text-red-500">*</span>}
        {hint && <span className="text-xs italic text-slate-400">{hint}</span>}
      </div>
      {children}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </label>
  )
}
