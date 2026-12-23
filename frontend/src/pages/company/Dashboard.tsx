import { DashboardView } from '../dashboards'
import { companyStats } from '../dashboardData'

export default function Dashboard() {
  return <DashboardView subtitle="Here is how your recruitment drives are doing." stats={companyStats} />
}
