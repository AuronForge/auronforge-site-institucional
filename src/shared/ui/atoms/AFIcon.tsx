import type { ElementType } from 'react'
import BoltIcon from '@mui/icons-material/Bolt'
import MemoryIcon from '@mui/icons-material/Memory'
import CodeIcon from '@mui/icons-material/Code'
import ScienceIcon from '@mui/icons-material/Science'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'

export type AFIconTone = 'default' | 'muted' | 'primary'

export type AFIconProps = {
  name: string
  size?: number
  tone?: AFIconTone
}

const iconMap: Record<string, ElementType> = {
  Bolt: BoltIcon,
  Memory: MemoryIcon,
  Code: CodeIcon,
  Science: ScienceIcon,
  Email: EmailIcon,
  Phone: PhoneIcon,
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  ArrowDownward: ArrowDownwardIcon,
  HelpOutline: HelpOutlineIcon,
}

const toneColorMap: Record<AFIconTone, 'text.primary' | 'text.secondary' | 'primary.main'> = {
  default: 'text.primary',
  muted: 'text.secondary',
  primary: 'primary.main',
}

const AFIcon = ({ name, size = 20, tone = 'default' }: AFIconProps) => {
  const IconComponent = iconMap[name] ?? HelpOutlineIcon

  return <IconComponent sx={{ fontSize: size, color: toneColorMap[tone] }} />
}

export default AFIcon
