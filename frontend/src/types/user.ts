export type Role = 'admin' | 'company' | 'student'

export interface SessionUser {
  name: string
  role: Role
}

export const ROLE_LABELS: Record<Role, string> = {
  admin: 'Institute Admin',
  company: 'Company',
  student: 'Student',
}
