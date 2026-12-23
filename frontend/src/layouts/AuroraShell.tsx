import { Box, Paper, Stack, Typography } from '@mui/material'
import { alpha } from '@mui/material/styles'
import { AnimatePresence, motion } from 'motion/react'
import { Outlet, useLocation } from 'react-router-dom'
import { BrandLogo, ThemeToggle } from '../components/common'
import AuroraBackground from './AuroraBackground'
import { useAuthRole } from './authRole'
import { HERO } from './heroContent'

/** Login/register layout: animated aurora background with one centered glass card. */
export default function AuroraShell() {
  const { role } = useAuthRole()
  const { pathname } = useLocation()
  const cardWidth = pathname.includes('company') ? 700 : pathname.includes('student') ? 620 : 540

  return (
    <Box sx={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', bgcolor: '#070914', display: 'flex', flexDirection: 'column' }}>
      <AuroraBackground role={role} />

      <Stack direction="row" sx={{ position: 'relative', p: 2.5, justifyContent: 'space-between', alignItems: 'center' }}>
        <BrandLogo light />
        <ThemeToggle light />
      </Stack>

      <Box sx={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', px: 2, pb: 6 }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            style={{ textAlign: 'center', marginBottom: 20, maxWidth: 560 }}
          >
            <Typography variant="h5" sx={{ color: '#fff' }}>
              {HERO[role].headline}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)', mt: 0.5 }}>
              {HERO[role].sub}
            </Typography>
          </motion.div>
        </AnimatePresence>

        <Paper
          sx={(t) => ({
            width: '100%',
            maxWidth: cardWidth,
            p: { xs: 3, sm: 5 },
            borderRadius: '28px',
            display: 'grid',
            placeItems: 'center',
            bgcolor: alpha(t.palette.background.paper, t.palette.mode === 'dark' ? 0.55 : 0.88),
            backdropFilter: 'blur(26px) saturate(160%)',
            border: '1px solid rgba(255,255,255,0.18)',
            boxShadow: '0 30px 80px rgba(0,0,0,0.45)',
            transition: 'max-width .4s ease',
          })}
        >
          <Outlet />
        </Paper>
      </Box>
    </Box>
  )
}
