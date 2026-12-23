import AssignmentRounded from '@mui/icons-material/AssignmentRounded'
import BusinessRounded from '@mui/icons-material/BusinessRounded'
import EmojiEventsRounded from '@mui/icons-material/EmojiEventsRounded'
import PeopleRounded from '@mui/icons-material/PeopleRounded'
import PendingActionsRounded from '@mui/icons-material/PendingActionsRounded'
import WorkRounded from '@mui/icons-material/WorkRounded'
import type { Stat } from './dashboards'

export const studentStats: Stat[] = [
  { label: 'Open drives', value: 12, icon: <WorkRounded />, color: '#6366f1' },
  { label: 'Applications', value: 5, icon: <AssignmentRounded />, color: '#ec4899' },
  { label: 'In progress', value: 3, icon: <PendingActionsRounded />, color: '#f59e0b' },
  { label: 'Offers', value: 1, icon: <EmojiEventsRounded />, color: '#10b981' },
]

export const companyStats: Stat[] = [
  { label: 'Active drives', value: 4, icon: <WorkRounded />, color: '#6366f1' },
  { label: 'Applicants', value: 86, icon: <PeopleRounded />, color: '#ec4899' },
  { label: 'Shortlisted', value: 21, icon: <PendingActionsRounded />, color: '#f59e0b' },
  { label: 'Selected', value: 6, icon: <EmojiEventsRounded />, color: '#10b981' },
]

export const adminStats: Stat[] = [
  { label: 'Students', value: 540, icon: <PeopleRounded />, color: '#6366f1' },
  { label: 'Companies', value: 38, icon: <BusinessRounded />, color: '#ec4899' },
  { label: 'Drives', value: 52, icon: <WorkRounded />, color: '#f59e0b' },
  { label: 'Applications', value: 1280, icon: <AssignmentRounded />, color: '#10b981' },
]
