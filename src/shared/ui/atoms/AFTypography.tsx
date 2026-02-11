import type { ReactNode } from 'react'
import Typography from '@mui/material/Typography'

export type AFTypographyVariant = 'display' | 'h2' | 'h3' | 'body' | 'caption'

export type AFTypographyProps = {
  variant: AFTypographyVariant
  children: ReactNode
  align?: 'left' | 'center' | 'right'
  muted?: boolean
  className?: string
}

const variantMap: Record<AFTypographyVariant, 'h1' | 'h2' | 'h3' | 'body1' | 'caption'> = {
  display: 'h1',
  h2: 'h2',
  h3: 'h3',
  body: 'body1',
  caption: 'caption',
}

const AFTypography = ({
  variant,
  children,
  align,
  muted = false,
  className,
}: AFTypographyProps) => (
  <Typography
    variant={variantMap[variant]}
    align={align}
    className={className}
    sx={muted ? { color: 'text.secondary' } : undefined}
  >
    {children}
  </Typography>
)

export default AFTypography
