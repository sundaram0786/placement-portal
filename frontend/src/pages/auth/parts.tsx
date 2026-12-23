import { useEffect, useState } from 'react'
import { Box, IconButton, InputAdornment, TextField, Typography } from '@mui/material'
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded'
import RadioButtonUncheckedRounded from '@mui/icons-material/RadioButtonUncheckedRounded'
import VisibilityOffRounded from '@mui/icons-material/VisibilityOffRounded'
import VisibilityRounded from '@mui/icons-material/VisibilityRounded'
import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import type { ReactNode } from 'react'
import type { TextFieldProps } from '@mui/material'
import { STRENGTH, passwordRules, passwordScore } from './validation'

/** Card wrapper: fades in on mount and shakes whenever `shake` changes. */
export function AuthCard({
  title,
  subtitle,
  children,
  width = 440,
  shake = 0,
}: {
  title: string
  subtitle: string
  children: ReactNode
  width?: number
  shake?: number
}) {
  const controls = useAnimationControls()
  useEffect(() => {
    if (shake > 0) void controls.start({ x: [0, -12, 12, -9, 9, -4, 0], transition: { duration: 0.5 } })
  }, [shake, controls])

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{ width: '100%', maxWidth: width }}
    >
      <motion.div animate={controls}>
        <Box sx={{ mb: 3 }}>
          <Typography variant="h4">{title}</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>
            {subtitle}
          </Typography>
        </Box>
        {children}
      </motion.div>
    </motion.div>
  )
}

/** Staggers its <Item> children in one after another. */
export function FormStack({ children, gap = 8 }: { children: ReactNode; gap?: number }) {
  return (
    <motion.div
      initial="hidden"
      animate="show"
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
      style={{ display: 'flex', flexDirection: 'column', gap }}
    >
      {children}
    </motion.div>
  )
}

export function Item({ children }: { children: ReactNode }) {
  return (
    <motion.div variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } }}>
      {children}
    </motion.div>
  )
}

export function PasswordField(props: TextFieldProps) {
  const [show, setShow] = useState(false)
  return (
    <TextField
      {...props}
      type={show ? 'text' : 'password'}
      fullWidth
      slotProps={{
        input: {
          endAdornment: (
            <InputAdornment position="end">
              <IconButton onClick={() => setShow((v) => !v)} edge="end" aria-label="Toggle password visibility">
                {show ? <VisibilityOffRounded /> : <VisibilityRounded />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
    />
  )
}

/** Animated 4-segment strength bar plus a live rules checklist. */
export function PasswordStrength({ value }: { value: string }) {
  const score = passwordScore(value)
  const info = STRENGTH[score]
  return (
    <AnimatePresence initial={false}>
      {value && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          style={{ overflow: 'hidden' }}
        >
          <Box sx={{ pb: 1 }}>
            <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center' }}>
              {[0, 1, 2, 3].map((i) => (
                <Box key={i} sx={{ flex: 1, height: 6, borderRadius: 3, bgcolor: 'action.hover', overflow: 'hidden' }}>
                  <motion.div
                    initial={false}
                    animate={{ width: i < score ? '100%' : '0%', backgroundColor: info.color }}
                    transition={{ duration: 0.3 }}
                    style={{ height: '100%' }}
                  />
                </Box>
              ))}
              <Typography variant="caption" sx={{ width: 60, textAlign: 'right', fontWeight: 700, color: info.color }}>
                {info.label}
              </Typography>
            </Box>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 0.25, mt: 1 }}>
              {passwordRules.map((r) => {
                const ok = r.test(value)
                return (
                  <Box key={r.label} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, color: ok ? 'success.main' : 'text.secondary' }}>
                    <motion.span
                      key={String(ok)}
                      initial={{ scale: 0.4 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 18 }}
                      style={{ display: 'flex' }}
                    >
                      {ok ? <CheckCircleRounded sx={{ fontSize: 16 }} /> : <RadioButtonUncheckedRounded sx={{ fontSize: 16 }} />}
                    </motion.span>
                    <Typography variant="caption">{r.label}</Typography>
                  </Box>
                )
              })}
            </Box>
          </Box>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/** Big icon that pops in with a spring and a soft pulsing ring. */
export function SuccessBadge({ children, color }: { children: ReactNode; color: string }) {
  return (
    <Box sx={{ position: 'relative', width: 104, height: 104, display: 'grid', placeItems: 'center' }}>
      <motion.div
        style={{ position: 'absolute', inset: 0, borderRadius: '50%', background: color }}
        animate={{ scale: [1, 1.5], opacity: [0.35, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
      />
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 16 }}
        style={{
          width: 84,
          height: 84,
          borderRadius: '50%',
          display: 'grid',
          placeItems: 'center',
          color: '#fff',
          background: color,
          position: 'relative',
        }}
      >
        {children}
      </motion.div>
    </Box>
  )
}
