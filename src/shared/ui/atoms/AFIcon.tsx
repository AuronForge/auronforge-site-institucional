import type { ElementType } from 'react'
import BoltIcon from '@mui/icons-material/Bolt'
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined'
import MemoryIcon from '@mui/icons-material/Memory'
import CodeIcon from '@mui/icons-material/Code'
import ScienceIcon from '@mui/icons-material/Science'
import EmailIcon from '@mui/icons-material/Email'
import PhoneIcon from '@mui/icons-material/Phone'
import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward'
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt'
import HelpOutlineIcon from '@mui/icons-material/HelpOutline'
import LightbulbOutlinedIcon from '@mui/icons-material/LightbulbOutlined'
import LayersOutlinedIcon from '@mui/icons-material/LayersOutlined'

export type AFIconTone = 'default' | 'muted' | 'primary' | 'dark'

export type AFIconProps = {
  name: string
  size?: number
  tone?: AFIconTone
}

const iconMap: Record<string, ElementType> = {
  Bolt: BoltIcon,
  BoltOutlined: BoltOutlinedIcon,
  Memory: MemoryIcon,
  Code: CodeIcon,
  Science: ScienceIcon,
  Email: EmailIcon,
  Phone: PhoneIcon,
  GitHub: GitHubIcon,
  LinkedIn: LinkedInIcon,
  ArrowDownward: ArrowDownwardIcon,
  ArrowRight: ArrowRightAltIcon,
  HelpOutline: HelpOutlineIcon,
  Lightbulb: LightbulbOutlinedIcon,
  Layers: LayersOutlinedIcon,
}

const toneColorMap: Record<AFIconTone, string> = {
  default: '#e6edf3',
  muted: '#9aa4b2',
  primary: '#5bbcff',
  dark: '#1a1a1a',
}

const AFIcon = ({ name, size = 20, tone = 'default' }: AFIconProps) => {
  const IconComponent = iconMap[name] ?? HelpOutlineIcon
  const color = toneColorMap[tone]

  return <IconComponent sx={{ fontSize: size, color }} />
}

export default AFIcon
