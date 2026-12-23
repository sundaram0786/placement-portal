import { DashboardView } from '../dashboards'
import { adminStats } from '../dashboardData'

export default function Dashboard() {
  return <DashboardView subtitle="Overview of your institute's placement activity." stats={adminStats} />
}
