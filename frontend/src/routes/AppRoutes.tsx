import { Navigate, Route, Routes } from 'react-router-dom'
import type { ReactNode } from 'react'
import AuthLayout from '../layouts/AuthLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import ComingSoon from '../pages/ComingSoon'
import AdminDashboard from '../pages/admin/Dashboard'
import CompanyDashboard from '../pages/company/Dashboard'
import Login from '../pages/auth/Login'
import RegisterCompany from '../pages/auth/RegisterCompany'
import RegisterStudent from '../pages/auth/RegisterStudent'
import StudentDashboard from '../pages/student/Dashboard'
import { useAppSelector } from '../store'
import type { Role } from '../types/user'

function Guard({ role, children }: { role: Role; children: ReactNode }) {
  const user = useAppSelector((s) => s.auth.user)
  if (!user) return <Navigate to="/login" replace />
  if (user.role !== role) return <Navigate to={`/${user.role}`} replace />
  return <>{children}</>
}

// Logged-in users never see login/register; they go straight to their dashboard.
function GuestOnly({ children }: { children: ReactNode }) {
  const user = useAppSelector((s) => s.auth.user)
  if (user) return <Navigate to={`/${user.role}`} replace />
  return <>{children}</>
}

function Home() {
  const user = useAppSelector((s) => s.auth.user)
  return <Navigate to={user ? `/${user.role}` : '/login'} replace />
}

const dashboards: Record<Role, ReactNode> = {
  student: <StudentDashboard />,
  company: <CompanyDashboard />,
  admin: <AdminDashboard />,
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        element={
          <GuestOnly>
            <AuthLayout />
          </GuestOnly>
        }
      >
        <Route path="/login" element={<Login />} />
        <Route path="/register/student" element={<RegisterStudent />} />
        <Route path="/register/company" element={<RegisterCompany />} />
      </Route>
      {(['student', 'company', 'admin'] as Role[]).map((role) => (
        <Route
          key={role}
          path={`/${role}`}
          element={
            <Guard role={role}>
              <DashboardLayout role={role} />
            </Guard>
          }
        >
          <Route index element={dashboards[role]} />
          <Route path="*" element={<ComingSoon />} />
        </Route>
      ))}
      <Route path="*" element={<Home />} />
    </Routes>
  )
}
