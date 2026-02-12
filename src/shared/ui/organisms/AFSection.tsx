import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import AFSectionKicker from '../atoms/AFSectionKicker'
import AFTypography from '../atoms/AFTypography'

export type AFSectionProps = {
  id?: string
  kicker?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  compact?: boolean
  children: ReactNode
}

const AFSection = ({
  id,
  kicker,
  title,
  subtitle,
  align = 'left',
  compact = false,
  children,
}: AFSectionProps) => {
  const paddingClass = compact ? 'py-4' : 'py-5'

  return (
    <Box
      component="section"
      id={id}
      className={paddingClass}
      sx={{
        paddingTop: { xs: compact ? '1.5rem' : '3.75rem', md: compact ? '1.5rem' : '5rem' },
        paddingBottom: { xs: compact ? '1.5rem' : '3.75rem', md: compact ? '1.5rem' : '5rem' },
      }}
    >
      <div className="container">
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            marginBottom: 4,
            textAlign: align,
          }}
        >
          {kicker && <AFSectionKicker text={kicker} align={align} />}
          <AFTypography variant="h2" align={align}>
            {title}
          </AFTypography>
          {subtitle && (
            <AFTypography variant="body" muted align={align}>
              {subtitle}
            </AFTypography>
          )}
        </Box>
        {children}
      </div>
    </Box>
  )
}

export default AFSection
