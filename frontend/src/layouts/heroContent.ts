import type { Role } from '../types/user'

export const HERO: Record<Role, { headline: string; sub: string }> = {
  student: {
    headline: 'Your next opportunity starts here.',
    sub: 'Discover drives you qualify for, apply in one click and follow every round.',
  },
  company: {
    headline: 'Hire campus talent, without the chaos.',
    sub: 'Post drives, review applicants and run multi-round hiring from one dashboard.',
  },
  admin: {
    headline: 'Your institute, fully in control.',
    sub: 'Approve companies and drives, and keep a clear record of every placement.',
  },
}
