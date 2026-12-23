import { alpha, createTheme } from '@mui/material/styles'
import type { PaletteMode } from '@mui/material'

export const BRAND_GRADIENT = 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #ec4899 100%)'

export const buildTheme = (mode: PaletteMode) => {
  const dark = mode === 'dark'
  return createTheme({
    palette: {
      mode,
      primary: { main: '#6366f1', light: '#818cf8', dark: '#4f46e5' },
      secondary: { main: '#ec4899' },
      success: { main: '#10b981' },
      background: {
        default: dark ? '#0b0d17' : '#f5f6fb',
        paper: dark ? '#131626' : '#ffffff',
      },
      divider: dark ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.08)',
    },
    shape: { borderRadius: 14 },
    typography: {
      fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", sans-serif',
      h3: { fontWeight: 800, letterSpacing: '-0.02em' },
      h4: { fontWeight: 800, letterSpacing: '-0.02em' },
      h5: { fontWeight: 700 },
      h6: { fontWeight: 700 },
      button: { textTransform: 'none', fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: 12, padding: '10px 20px' },
          contained: {
            '&.MuiButton-colorPrimary': { backgroundImage: BRAND_GRADIENT },
            transition: 'transform .2s, box-shadow .2s',
            '&:active': { transform: 'scale(0.98)' },
            '&:hover': {
              transform: 'translateY(-1px)',
              boxShadow: `0 10px 24px ${alpha('#6366f1', 0.4)}`,
            },
          },
        },
      },
      MuiTextField: { defaultProps: { variant: 'outlined' } },
      MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 12 } } },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    },
  })
}
