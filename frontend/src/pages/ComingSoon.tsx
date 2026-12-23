import { Box, Typography } from '@mui/material'
import ConstructionRounded from '@mui/icons-material/ConstructionRounded'

export default function ComingSoon() {
  return (
    <Box sx={{ textAlign: 'center', py: 10, color: 'text.secondary' }}>
      <ConstructionRounded sx={{ fontSize: 56, mb: 1 }} />
      <Typography variant="h5" color="text.primary">
        Coming in an upcoming step
      </Typography>
      <Typography>This screen is not built yet.</Typography>
    </Box>
  )
}
