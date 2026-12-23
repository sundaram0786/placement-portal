import { useState } from 'react'
import { Alert, Box, Button, CircularProgress, Link, TextField, Typography } from '@mui/material'
import HourglassTopRounded from '@mui/icons-material/HourglassTopRounded'
import { Link as RouterLink } from 'react-router-dom'
import { registerCompany } from '../../services/authService'
import { AuthCard, FormStack, Item, PasswordField, PasswordStrength, SuccessBadge } from './parts'
import { emailOk } from './validation'

export default function RegisterCompany() {
  const [f, setF] = useState({ companyName: '', contactPerson: '', email: '', phone: '', website: '', password: '', confirm: '' })
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState('')
  const [shake, setShake] = useState(0)
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value })

  const errs = {
    companyName: !f.companyName.trim() && 'Company name is required',
    contactPerson: !f.contactPerson.trim() && 'Contact person is required',
    email: !emailOk(f.email) && 'Enter a valid work email',
    phone: !/^\d{10}$/.test(f.phone) && 'Enter a 10 digit phone number',
    website: f.website !== '' && !/^https?:\/\/.+\..+/.test(f.website) && 'Use a full URL, e.g. https://example.com',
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
      await registerCompany({ companyName: f.companyName, contactPerson: f.contactPerson, email: f.email, phone: f.phone, website: f.website, password: f.password })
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
      <AuthCard title="Registration submitted" subtitle="Your company is now pending approval.">
        <FormStack gap={20}>
          <Item>
            <Box sx={{ display: 'grid', placeItems: 'center' }}>
              <SuccessBadge color="#f59e0b">
                <HourglassTopRounded sx={{ fontSize: 44 }} />
              </SuccessBadge>
            </Box>
          </Item>
          <Item>
            <Typography color="text.secondary" sx={{ textAlign: 'center' }}>
              The institute admin will review your profile. You can create placement drives once you are approved.
            </Typography>
          </Item>
          <Item>
            <Button component={RouterLink} to="/login" variant="contained" size="large" fullWidth>
              Back to sign in
            </Button>
          </Item>
        </FormStack>
      </AuthCard>
    )

  return (
    <AuthCard title="Register your company" subtitle="Each institute portal needs its own registration." width={560} shake={shake}>
      <Box component="form" onSubmit={submit} noValidate>
        <FormStack>
          {error && (
            <Item>
              <Alert severity="error">{error}</Alert>
            </Item>
          )}
          <Item>
            <TextField label="Company name" value={f.companyName} onChange={set('companyName')} error={bad('companyName')} helperText={show('companyName')} fullWidth />
          </Item>
          <Item>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField label="Contact person" value={f.contactPerson} onChange={set('contactPerson')} error={bad('contactPerson')} helperText={show('contactPerson')} fullWidth />
              <TextField label="Phone" value={f.phone} onChange={set('phone')} error={bad('phone')} helperText={show('phone')} fullWidth />
            </Box>
          </Item>
          <Item>
            <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}>
              <TextField label="Work email" type="email" value={f.email} onChange={set('email')} error={bad('email')} helperText={show('email')} fullWidth />
              <TextField label="Website (optional)" value={f.website} onChange={set('website')} error={bad('website')} helperText={show('website')} fullWidth />
            </Box>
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
              {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit for approval'}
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
