import Chip from '@mui/material/Chip'
import AFIcon from './AFIcon'

export type AFBadgeVariant = 'default' | 'secondary' | 'outline' | 'destructive'

export type AFBadgeProps = {
  label: string
  variant?: AFBadgeVariant
  iconName?: string
}

const AFBadge = ({ label, variant = 'default', iconName }: AFBadgeProps) => {
  const icon = iconName ? <AFIcon name={iconName} size={16} /> : undefined

  const getChipProps = () => {
    switch (variant) {
      case 'outline':
        return { variant: 'outlined' as const, color: 'default' as const }
      case 'destructive':
        return { variant: 'filled' as const, color: 'error' as const }
      case 'secondary':
        return { variant: 'filled' as const, color: 'secondary' as const }
      case 'default':
      default:
        return { variant: 'filled' as const, color: 'default' as const }
    }
  }

  const chipProps = getChipProps()
  const isOutline = chipProps.variant === 'outlined'

  return (
    <Chip
      label={label}
      icon={icon}
      variant={chipProps.variant}
      color={chipProps.color}
      size="small"
      sx={{
        borderRadius: 999,
        fontWeight: 600,
        fontSize: '11px',
        height: 24,
        paddingX: 0.5,
        backgroundColor: isOutline ? 'transparent' : 'rgba(27, 34, 48, 0.9)',
        border: '1px solid rgba(42, 51, 69, 0.8)',
        color: 'text.secondary',
        '& .MuiChip-label': {
          paddingX: 0.75,
        },
      }}
    />
  )
}

export default AFBadge
