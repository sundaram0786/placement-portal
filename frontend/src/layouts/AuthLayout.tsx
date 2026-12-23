import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { Role } from '../types/user'
import AuroraShell from './AuroraShell'
import { AuthRoleContext } from './authRole'

export default function AuthLayout() {
  const { pathname } = useLocation()
  const [loginRole, setRole] = useState<Role>('student')
  // Register pages fix the role from the URL; the login page lets the user pick.
  const pathRole: Role | null = pathname.startsWith('/register/company')
    ? 'company'
    : pathname.startsWith('/register/student')
      ? 'student'
      : null
  const value = useMemo(() => ({ role: pathRole ?? loginRole, setRole }), [pathRole, loginRole])

  return (
    <AuthRoleContext.Provider value={value}>
      <AuroraShell />
    </AuthRoleContext.Provider>
  )
}
