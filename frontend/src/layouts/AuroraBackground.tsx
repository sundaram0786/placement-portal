import { useEffect, useMemo } from 'react'
import { Box } from '@mui/material'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { Role } from '../types/user'

const ACCENTS: Record<Role, [string, string, string]> = {
  student: ['#6366f1', '#ec4899', '#22d3ee'],
  company: ['#14b8a6', '#3b82f6', '#a3e635'],
  admin: ['#8b5cf6', '#6366f1', '#f472b6'],
}

const BLOBS = [
  { size: 520, top: '-18%', left: '-10%', dx: 160, dy: 90, duration: 11 },
  { size: 460, top: '48%', left: '62%', dx: -170, dy: -110, duration: 13 },
  { size: 380, top: '8%', left: '45%', dx: 120, dy: 140, duration: 10 },
  { size: 340, top: '62%', left: '8%', dx: 150, dy: -90, duration: 12 },
  { size: 280, top: '30%', left: '78%', dx: -110, dy: 120, duration: 9 },
]

// Deterministic pseudo-random so sparkles stay stable between renders.
function sparkles(count: number) {
  let seed = 7
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: count }, () => ({
    left: rand() * 100,
    size: 2 + rand() * 3.5,
    duration: 9 + rand() * 11,
    delay: -rand() * 18,
  }))
}

/** Animated aurora backdrop: drifting blobs, colour sweep, moving grid, sparkles, cursor glow. */
export default function AuroraBackground({ role }: { role: Role }) {
  const reduce = useReducedMotion()
  const colors = ACCENTS[role]
  const dots = useMemo(() => sparkles(26), [])

  // Pointer position (0..1), smoothed with a spring.
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const sx = useSpring(mx, { stiffness: 45, damping: 18 })
  const sy = useSpring(my, { stiffness: 45, damping: 18 })
  const parallaxX = useTransform(sx, [0, 1], [-45, 45])
  const parallaxY = useTransform(sy, [0, 1], [-35, 35])
  const glowLeft = useTransform(sx, (v) => `${v * 100}%`)
  const glowTop = useTransform(sy, (v) => `${v * 100}%`)

  useEffect(() => {
    if (reduce) return
    const onMove = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth)
      my.set(e.clientY / window.innerHeight)
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [reduce, mx, my])

  return (
    <Box sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      {/* Slowly rotating colour sweep */}
      <motion.div
        initial={false}
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: '-40%',
          opacity: 0.28,
          filter: 'blur(90px)',
          background: `conic-gradient(from 0deg, ${colors[0]}, transparent 25%, ${colors[1]} 50%, transparent 75%, ${colors[0]})`,
        }}
      />

      {/* Drifting blobs, nudged by the cursor (parallax) */}
      <motion.div style={{ position: 'absolute', inset: 0, x: parallaxX, y: parallaxY }}>
        {BLOBS.map((b, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{
              backgroundColor: colors[i % 3],
              ...(reduce ? {} : { x: [0, b.dx, -b.dx / 2, 0], y: [0, b.dy, -b.dy / 2, 0], scale: [1, 1.25, 0.88, 1] }),
            }}
            transition={{
              backgroundColor: { duration: 1.2 },
              x: { duration: b.duration, repeat: Infinity, ease: 'easeInOut' },
              y: { duration: b.duration * 1.2, repeat: Infinity, ease: 'easeInOut' },
              scale: { duration: b.duration * 0.9, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={{
              position: 'absolute',
              width: b.size,
              height: b.size,
              top: b.top,
              left: b.left,
              borderRadius: '50%',
              filter: 'blur(95px)',
              opacity: 0.5,
            }}
          />
        ))}
      </motion.div>

      {/* Moving grid */}
      <motion.div
        initial={false}
        animate={reduce ? undefined : { backgroundPosition: ['0px 0px', '44px 44px'] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: 0,
          opacity: 0.08,
          backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
          backgroundSize: '44px 44px',
          maskImage: 'radial-gradient(ellipse at center, #000 25%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, #000 25%, transparent 75%)',
        }}
      />

      {/* Rising sparkles */}
      {!reduce &&
        dots.map((d, i) => (
          <motion.span
            key={i}
            initial={{ y: '0vh', opacity: 0 }}
            animate={{ y: '-110vh', opacity: [0, 0.9, 0.9, 0] }}
            transition={{ duration: d.duration, delay: d.delay, repeat: Infinity, ease: 'linear' }}
            style={{
              position: 'absolute',
              bottom: -10,
              left: `${d.left}%`,
              width: d.size,
              height: d.size,
              borderRadius: '50%',
              background: '#fff',
              boxShadow: `0 0 ${d.size * 3}px ${colors[i % 3]}`,
            }}
          />
        ))}

      {/* Soft glow that follows the cursor */}
      {!reduce && (
        <motion.div
          style={{
            position: 'absolute',
            left: glowLeft,
            top: glowTop,
            width: 460,
            height: 460,
            marginLeft: -230,
            marginTop: -230,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${colors[0]}55 0%, transparent 65%)`,
          }}
        />
      )}
    </Box>
  )
}
