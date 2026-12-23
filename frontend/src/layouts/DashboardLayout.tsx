import { useState } from 'react'
import {
  AppBar,
  Avatar,
  Box,
  Chip,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import AssignmentRounded from '@mui/icons-material/AssignmentRounded'
import BusinessRounded from '@mui/icons-material/BusinessRounded'
import DashboardRounded from '@mui/icons-material/DashboardRounded'
import HistoryRounded from '@mui/icons-material/HistoryRounded'
import LogoutRounded from '@mui/icons-material/LogoutRounded'
import MenuRounded from '@mui/icons-material/MenuRounded'
import PersonRounded from '@mui/icons-material/PersonRounded'
import PeopleRounded from '@mui/icons-material/PeopleRounded'
import WorkRounded from '@mui/icons-material/WorkRounded'
import FactCheckRounded from '@mui/icons-material/FactCheckRounded'
import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { BrandLogo, ThemeToggle } from '../components/common'
import { useAppDispatch, useAppSelector } from '../store'
import { signedOut } from '../store/slices'
import { BRAND_GRADIENT } from '../theme/theme'
import { ROLE_LABELS } from '../types/user'
import type { Role } from '../types/user'

interface NavItem {
  label: string
  path: string
  icon: ReactNode
}

const NAV: Record<Role, NavItem[]> = {
  student: [
    { label: 'Dashboard', path: '/student', icon: <DashboardRounded /> },
    { label: 'Drives', path: '/student/drives', icon: <WorkRounded /> },
    { label: 'My Applications', path: '/student/applications', icon: <AssignmentRounded /> },
    { label: 'Profile', path: '/student/profile', icon: <PersonRounded /> },
    { label: 'Placement History', path: '/student/history', icon: <HistoryRounded /> },
  ],
  company: [
    { label: 'Dashboard', path: '/company', icon: <DashboardRounded /> },
    { label: 'My Drives', path: '/company/drives', icon: <WorkRounded /> },
    { label: 'Applicants', path: '/company/applicants', icon: <PeopleRounded /> },
    { label: 'Company Profile', path: '/company/profile', icon: <BusinessRounded /> },
  ],
  admin: [
    { label: 'Dashboard', path: '/admin', icon: <DashboardRounded /> },
    { label: 'Approvals', path: '/admin/approvals', icon: <FactCheckRounded /> },
    { label: 'Students', path: '/admin/students', icon: <PeopleRounded /> },
    { label: 'Companies', path: '/admin/companies', icon: <BusinessRounded /> },
    { label: 'Drives', path: '/admin/drives', icon: <WorkRounded /> },
    { label: 'Audit Log', path: '/admin/audit', icon: <HistoryRounded /> },
  ],
}

const WIDTH = 264

export default function DashboardLayout({ role }: { role: Role }) {
  const theme = useTheme()
  const desktop = useMediaQuery(theme.breakpoints.up('md'))
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const user = useAppSelector((s) => s.auth.user)

  const logout = () => {
    dispatch(signedOut())
    navigate('/login', { replace: true })
  }

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
      <Box sx={{ px: 1, py: 1.5, mb: 2 }}>
        <BrandLogo />
      </Box>
      <List sx={{ flex: 1 }}>
        {NAV[role].map((item) => {
          const selected = pathname === item.path
          return (
            <ListItemButton
              key={item.path}
              selected={selected}
              onClick={() => {
                navigate(item.path)
                setOpen(false)
              }}
              sx={{
                borderRadius: 3,
                mb: 0.5,
                '&.Mui-selected': { background: BRAND_GRADIENT, color: '#fff', '&:hover': { opacity: 0.95 } },
                '&.Mui-selected .MuiListItemIcon-root': { color: '#fff' },
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} slotProps={{ primary: { sx: { fontWeight: 600, fontSize: 14 } } }} />
            </ListItemButton>
          )
        })}
      </List>
      <Chip label={ROLE_LABELS[role]} size="small" color="primary" variant="outlined" sx={{ alignSelf: 'flex-start' }} />
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <Drawer
        variant={desktop ? 'permanent' : 'temporary'}
        open={desktop || open}
        onClose={() => setOpen(false)}
        sx={{ width: desktop ? WIDTH : 0, '& .MuiDrawer-paper': { width: WIDTH, borderRight: '1px solid', borderColor: 'divider' } }}
      >
        {drawer}
      </Drawer>
      <Box sx={{ flex: 1, minWidth: 0 }}>
        <AppBar
          position="sticky"
          color="transparent"
          elevation={0}
          sx={{ backdropFilter: 'blur(14px)', bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider', opacity: 0.97 }}
        >
          <Toolbar>
            {!desktop && (
              <IconButton edge="start" onClick={() => setOpen(true)} sx={{ mr: 1 }}>
                <MenuRounded />
              </IconButton>
            )}
            <Box sx={{ flex: 1 }} />
            <ThemeToggle />
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center',  mx: 1.5 }}>
              <Avatar sx={{ width: 36, height: 36, background: BRAND_GRADIENT }}>{user?.name.charAt(0)}</Avatar>
              <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                <Typography variant="body2" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                  {user?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {ROLE_LABELS[role]}
                </Typography>
              </Box>
            </Stack>
            <Tooltip title="Log out">
              <IconButton onClick={logout}>
                <LogoutRounded />
              </IconButton>
            </Tooltip>
          </Toolbar>
        </AppBar>
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          style={{ padding: 24 }}
        >
          <Outlet />
        </motion.main>
      </Box>
    </Box>
  )
}
