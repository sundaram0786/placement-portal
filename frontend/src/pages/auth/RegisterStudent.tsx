import { useState } from 'react'
import { Alert, Box, Button, CircularProgress, Link, TextField, Typography } from '@mui/material'
import CheckRounded from '@mui/icons-material/CheckRounded'
import { Link as RouterLink } from 'react-router-dom'
import { registerStudent } from '../../services/authService'
import { AuthCard, FormStack, Item, PasswordField, PasswordStrength, SuccessBadge } from './parts'
import { emailOk } from './validation'

export default function RegisterStudent() {
  const [f, setF] = useState({ fullName: '', email: '', phone: '', rollNumber: '', password: '', confirm: '' })
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(0)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })

  const errs = {
    fullName: !f.fullName.trim() && 'Full name is required',
    email: !emailOk(f.email) && 'Enter a valid email address',
    phone: !/^\d{10}$/.test(f.phone) && 'Enter a 10 digit phone number',
    rollNumber: !f.rollNumber.trim() && 'Roll number is required',
    password: f.password.length < 8 && 'Use at least 8 characters',
    confirm: f.confirm !== f.password && 'Passwords do not match',
  }
  const show = (k: keyof typeof errs) => (touched && errs[k] ? String(errs[k]) : ' ')
  const bad = (k: keyof typeof errs) => touched && !!errs[k]

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (Object.values(errs).some(Boolean)) {
      setShake((n) => n + 1)
      return
    }
    setLoading(true)
    setError('')
    try {
      await registerStudent({ fullName: f.fullName, email: f.email, phone: f.phone, rollNumber: f.rollNumber, password: f.password })
      setDone(true)
    } catch {
      setError('Registration failed. Please try again.')
      setShake((n) => n + 1)
    } finally {
      setLoading(false)
    }
  }

  if (done)
    return (
      <AuthCard title="You're all set!" subtitle="Your student account has been created.">
        <FormStack gap={20}>
          <Item>
            <Box sx={{ display: 'grid', placeItems: 'center' }}>
              <SuccessBadge color="#10b981">
                <CheckRounded sx={{ fontSize: 48 }} />
              </SuccessBadge>
            </Box>
          </Item>
          <Item>
            <Button component={RouterLink} to="/login" variant="contained" size="large" fullWidth>
              Go to sign in
            </Button>
          </Item>
        </FormStack>
      </AuthCard>
    )

  return (
    <AuthCard title="Create student account" subtitle="Join your institute's placement portal." width={520} shake={shake}>
      <Box component="form" onSubmit={submit} noValidate>
        <FormStack>
          {error && (
            <Item>
              <Alert severity="error">{error}</Alert>
            </Item>
          )}
          <Item>
            <TextField label="Full name" value={f.fullName} onChange={set('fullName')} error={bad('fullName')} helperText={show('fullName')} fullWidth />
          </Item>
          <Item>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField label="Roll / enrollment no." value={f.rollNumber} onChange={set('rollNumber')} error={bad('rollNumber')} helperText={show('rollNumber')} fullWidth />
              <TextField label="Phone" value={f.phone} onChange={set('phone')} error={bad('phone')} helperText={show('phone')} fullWidth />
            </Box>
          </Item>
          <Item>
            <TextField label="Email" type="email" value={f.email} onChange={set('email')} error={bad('email')} helperText={show('email')} fullWidth />
          </Item>
          <Item>
            <PasswordField label="Password" value={f.password} onChange={set('password')} error={bad('password')} helperText={show('password')} />
            <PasswordStrength value={f.password} />
          </Item>
          <Item>
            <PasswordField label="Confirm password" value={f.confirm} onChange={set('confirm')} error={bad('confirm')} helperText={show('confirm')} />
          </Item>
          <Item>
            <Button type="submit" variant="contained" size="large" disabled={loading} fullWidth>
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Create account'}
            </Button>
          </Item>
          <Item>
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', pt: 1 }}>
              Already registered?{' '}
              <Link component={RouterLink} to="/login" underline="hover" sx={{ fontWeight: 700 }}>
                Sign in
              </Link>
            </Typography>
          </Item>
        </FormStack>
      </Box>
    </AuthCard>
  )
}
