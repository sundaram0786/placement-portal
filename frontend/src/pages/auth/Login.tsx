import { useState } from 'react'
import { Alert, Box, Button, CircularProgress, Link, TextField, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import AdminPanelSettingsRounded from '@mui/icons-material/AdminPanelSettingsRounded'
import BusinessRounded from '@mui/icons-material/BusinessRounded'
import SchoolRounded from '@mui/icons-material/SchoolRounded'
import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { useAuthRole } from '../../layouts/authRole'
import { login } from '../../services/authService'
import { useAppDispatch } from '../../store'
import { signedIn } from '../../store/slices'
import { ROLE_LABELS } from '../../types/user'
import type { Role } from '../../types/user'
import { AuthCard, FormStack, Item, PasswordField } from './parts'
import { emailOk } from './validation'

const roleIcons: Record<Role, ReactNode> = {
  student: <SchoolRounded fontSize="small" />,
  company: <BusinessRounded fontSize="small" />,
  admin: <AdminPanelSettingsRounded fontSize="small" />,
}

export default function Login() {
  const { role, setRole } = useAuthRole()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(0)
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const emailError = touched && !emailOk(email)
  const passError = touched && password.length === 0

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (!emailOk(email) || !password) {
      setShake((n) => n + 1)
      return
    }
    setLoading(true)
    setError('')
    try {
      const user = await login(role, email, password)
      dispatch(signedIn(user))
      navigate(`/${user.role}`, { replace: true })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed')
      setShake((n) => n + 1)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title="Welcome back" subtitle="Sign in to your institute's placement portal." shake={shake}>
      <Box component="form" onSubmit={submit} noValidate>
        <FormStack gap={20}>
          <Item>
            <ToggleButtonGroup
              value={role}
              exclusive
              fullWidth
              size="small"
              color="primary"
              onChange={(_, v: Role | null) => v && setRole(v)}
              sx={{ '& .MuiToggleButton-root': { borderRadius: 3, py: 1, gap: 0.75, textTransform: 'none', fontWeight: 600 } }}
            >
              {(['student', 'company', 'admin'] as Role[]).map((r) => (
                <ToggleButton key={r} value={r}>
                  {roleIcons[r]}
                  {r === 'admin' ? 'Admin' : ROLE_LABELS[r]}
                </ToggleButton>
              ))}
            </ToggleButtonGroup>
          </Item>

          <AnimatePresence>
            {error && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                <Alert severity="error">{error}</Alert>
              </motion.div>
            )}
          </AnimatePresence>

          <Item>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={emailError}
              helperText={emailError ? 'Enter a valid email address' : ' '}
              fullWidth
              autoComplete="email"
            />
          </Item>
          <Item>
            <PasswordField
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={passError}
              helperText={passError ? 'Password is required' : ' '}
              autoComplete="current-password"
            />
          </Item>

          <Item>
            <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
              {loading ? <CircularProgress size={24} color="inherit" /> : `Sign in as ${ROLE_LABELS[role]}`}
            </Button>
          </Item>

          <Item>
            {role !== 'admin' ? (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                New here?{' '}
                <Link component={RouterLink} to={`/register/${role}`} underline="hover" sx={{ fontWeight: 700 }}>
                  Create a {role} account
                </Link>
              </Typography>
            ) : (
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                Admin accounts are created by your institute. Public signup is not available.
              </Typography>
            )}
          </Item>
          <Item>
            <Alert severity="info" variant="outlined">
              Demo mode: any valid email and password will sign you in.
            </Alert>
          </Item>
        </FormStack>
      </Box>
    </AuthCard>
  )
}
