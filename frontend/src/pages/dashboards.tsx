import { Box, Typography } from '@mui/material'
import type { ReactNode } from 'react'
import { StatCard } from '../components/common'
import { useAppSelector } from '../store'

export interface Stat {
  label: string
  value: number
  icon: ReactNode
  color: string
}

export function DashboardView({ subtitle, stats }: { subtitle: string; stats: Stat[] }) {
  const user = useAppSelector((s) => s.auth.user)
  return (
    <Box>
      <Typography variant="h4">Hello, {user?.name} 👋</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        {subtitle}
      </Typography>
      <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' } }}>
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 0.08} />
        ))}
      </Box>
    </Box>
  )
}
