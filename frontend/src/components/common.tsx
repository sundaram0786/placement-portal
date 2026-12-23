import { useEffect, useState } from 'react'
import { Box, IconButton, Paper, Stack, Tooltip, Typography } from '@mui/material'
import DarkModeRounded from '@mui/icons-material/DarkModeRounded'
import LightModeRounded from '@mui/icons-material/LightModeRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import { animate, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { toggleMode } from '../store/slices'
import { useAppDispatch, useAppSelector } from '../store'
import { BRAND_GRADIENT } from '../theme/theme'

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2.5,
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          background: light ? 'rgba(255,255,255,0.2)' : BRAND_GRADIENT,
          backdropFilter: 'blur(8px)',
        }}
      >
        <SchoolRounded />
      </Box>
      <Typography variant="h6" noWrap sx={{ fontSize: 18, color: light ? '#fff' : 'text.primary', letterSpacing: '-0.01em' }}>
        Placement Portal
      </Typography>
    </Stack>
  )
}

export function ThemeToggle({ light = false }: { light?: boolean }) {
  const dispatch = useAppDispatch()
  const mode = useAppSelector((s) => s.ui.mode)
  return (
    <Tooltip title={mode === 'dark' ? 'Switch to light' : 'Switch to dark'}>
      <IconButton onClick={() => dispatch(toggleMode())} sx={{ color: light ? '#fff' : 'inherit' }}>
        {mode === 'dark' ? <LightModeRounded /> : <DarkModeRounded />}
      </IconButton>
    </Tooltip>
  )
}

export function StatCard({
  label,
  value,
  icon,
  color = '#6366f1',
  delay = 0,
}: {
  label: string
  value: number
  icon: ReactNode
  color?: string
  delay?: number
}) {
  const [shown, setShown] = useState(0)
  useEffect(() => {
    const controls = animate(0, value, { duration: 1.2, delay, onUpdate: (v) => setShown(Math.round(v)) })
    return () => controls.stop()
  }, [value, delay])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -4 }}
    >
      <Paper variant="outlined" sx={{ p: 2.5, borderRadius: 3 }}>
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Typography variant="body2" color="text.secondary">
              {label}
            </Typography>
            <Typography variant="h4" sx={{ mt: 0.5 }}>
              {shown}
            </Typography>
          </Box>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 3,
              display: 'grid',
              placeItems: 'center',
              color,
              bgcolor: `${color}1f`,
            }}
          >
            {icon}
          </Box>
        </Stack>
      </Paper>
    </motion.div>
  )
}
