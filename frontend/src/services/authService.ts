import type { Role, SessionUser } from '../types/user'

// DEMO service. Components only call these functions, so replacing the
// bodies with Axios calls later will not require any UI change.

const wait = (ms = 700) => new Promise((resolve) => setTimeout(resolve, ms))

const nameFromEmail = (email: string) => {
  const base = email.split('@')[0] || 'User'
  return base.charAt(0).toUpperCase() + base.slice(1)
}

export async function login(role: Role, email: string, password: string): Promise<SessionUser> {
  await wait()
  if (!email || !password) throw new Error('Email and password are required')
  return { role, name: nameFromEmail(email) }
}

export interface StudentRegistration {
  fullName: string
  email: string
  phone: string
  rollNumber: string
  password: string
}

export interface CompanyRegistration {
  companyName: string
  contactPerson: string
  email: string
  phone: string
  website: string
  password: string
}

export async function registerStudent(data: StudentRegistration): Promise<void> {
  await wait(900)
  void data
}

export async function registerCompany(data: CompanyRegistration): Promise<void> {
  await wait(900)
  void data
}
