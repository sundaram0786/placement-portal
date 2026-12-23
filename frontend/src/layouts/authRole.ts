import { createContext, useContext } from 'react'
import type { Role } from '../types/user'

interface AuthRoleValue {
  role: Role
  setRole: (role: Role) => void
}

/** Lets the login form tell the hero panel which role is selected. */
export const AuthRoleContext = createContext<AuthRoleValue>({ role: 'student', setRole: () => {} })

export const useAuthRole = () => useContext(AuthRoleContext)
