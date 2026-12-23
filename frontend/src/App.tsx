import { CssBaseline, ThemeProvider } from '@mui/material'
import { useMemo } from 'react'
import { BrowserRouter } from 'react-router-dom'
import AppRoutes from './routes/AppRoutes'
import { useAppSelector } from './store'
import { buildTheme } from './theme/theme'

export default function App() {
  const mode = useAppSelector((s) => s.ui.mode)
  const theme = useMemo(() => buildTheme(mode), [mode])
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  )
}
