import { DashboardView } from '../dashboards'
import { studentStats } from '../dashboardData'

export default function Dashboard() {
  return <DashboardView subtitle="Here is a snapshot of your placement journey." stats={studentStats} />
}
