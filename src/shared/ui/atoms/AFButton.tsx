import Button from '@mui/material/Button'
import AFIcon from './AFIcon'

export type AFButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'link' | 'destructive'

export type AFButtonSize = 'sm' | 'md' | 'lg'

export type AFButtonProps = {
  label: string
  variant?: AFButtonVariant
  size?: AFButtonSize
  startIconName?: string
  endIconName?: string
  href?: string
  onClick?: () => void
  disabled?: boolean
  fullWidth?: boolean
  target?: '_blank' | '_self'
  ariaLabel?: string
}

const variantMap: Record<
  AFButtonVariant,
  { variant: 'contained' | 'outlined' | 'text'; color?: 'primary' | 'secondary' | 'error' }
> = {
  primary: { variant: 'contained', color: 'primary' },
  secondary: { variant: 'contained', color: 'secondary' },
  outline: { variant: 'outlined', color: 'primary' },
  ghost: { variant: 'text', color: 'primary' },
  link: { variant: 'text', color: 'primary' },
  destructive: { variant: 'contained', color: 'error' },
}

const sizeMap: Record<AFButtonSize, 'small' | 'medium' | 'large'> = {
  sm: 'small',
  md: 'medium',
  lg: 'large',
}

const iconSizeMap: Record<AFButtonSize, number> = {
  sm: 18,
  md: 20,
  lg: 22,
}

const AFButton = ({
  label,
  variant = 'primary',
  size = 'md',
  startIconName,
  endIconName,
  href,
  onClick,
  disabled = false,
  fullWidth = false,
  target = '_self',
  ariaLabel,
}: AFButtonProps) => {
  const mapped = variantMap[variant]
  const iconSize = iconSizeMap[size]
  const isLink = Boolean(href)

  // Para botões primary, usar ícone com cor preta/escura
  const iconTone = variant === 'primary' ? 'dark' : 'default'

  const startIcon = startIconName ? (
    <AFIcon name={startIconName} size={iconSize} tone={iconTone} />
  ) : undefined
  const endIcon = endIconName ? (
    <AFIcon name={endIconName} size={iconSize} tone={iconTone} />
  ) : undefined

  return (
    <Button
      variant={mapped.variant}
      color={mapped.color}
      size={sizeMap[size]}
      startIcon={startIcon}
      endIcon={endIcon}
      onClick={onClick}
      disabled={disabled}
      fullWidth={fullWidth}
      aria-label={ariaLabel}
      {...(isLink && {
        component: 'a',
        href: href,
        target: target,
        rel: target === '_blank' ? 'noreferrer' : undefined,
      })}
      sx={{
        borderRadius: 999,
        textTransform: 'none',
        fontWeight: 600,
        ...(variant === 'ghost' && {
          backgroundColor: 'transparent',
          '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.08)' },
        }),
        ...(variant === 'link' && {
          paddingInline: 0,
          minWidth: 'auto',
          backgroundColor: 'transparent',
          '&:hover': { textDecoration: 'underline', backgroundColor: 'transparent' },
        }),
      }}
    >
      {label}
    </Button>
  )
}

export default AFButton
