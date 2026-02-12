import type { ReactNode } from 'react'
import Box from '@mui/material/Box'
import type { SxProps, Theme } from '@mui/material/styles'
import AFSectionKicker from '../atoms/AFSectionKicker'
import AFTypography from '../atoms/AFTypography'

export type AFSectionProps = {
  id?: string
  kicker?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  compact?: boolean
  containerClassName?: string
  containerSx?: SxProps<Theme>
  sectionSx?: SxProps<Theme>
  children: ReactNode
}

const AFSection = ({
  id,
  kicker,
  title,
  subtitle,
  align = 'left',
  compact = false,
  containerClassName = 'container',
  containerSx,
  sectionSx,
  children,
}: AFSectionProps) => {
  const paddingClass = compact ? 'py-4' : 'py-5'
  const headingMaxWidth = '760px'

  return (
    <Box
      component="section"
      id={id}
      className={paddingClass}
      sx={{
        backgroundColor: 'transparent',
        paddingTop: { xs: compact ? '1.5rem' : '3.75rem', md: compact ? '1.5rem' : '5rem' },
        paddingBottom: {
          xs: compact ? '1.5rem' : '3.75rem',
          md: compact ? '1.5rem' : '5rem',
        },
        ...(sectionSx ?? {}),
      }}
    >
      <Box component="div" className={containerClassName} sx={containerSx}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: align,
            alignItems: align === 'center' ? 'center' : 'flex-start',
            maxWidth: headingMaxWidth,
            width: '100%',
            marginX: align === 'center' ? 'auto' : 0,
            marginBottom: { xs: 5, md: 7 },
            gap: { xs: 1.25, md: 1.75 },
            '& .MuiTypography-h2': {
              fontSize: { xs: '32px', sm: '38px', md: '44px' },
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
            },
          }}
        >
          {kicker && <AFSectionKicker text={kicker} align={align} />}
          <Box sx={{ marginBottom: subtitle ? { xs: '0.5rem', md: '0.75rem' } : 0 }}>
            <AFTypography variant="h2" align={align}>
              {title}
            </AFTypography>
          </Box>
          {subtitle && (
            <Box
              sx={{
                maxWidth: '700px',
                marginX: align === 'center' ? 'auto' : 0,
              }}
            >
              <AFTypography variant="body" muted align={align}>
                {subtitle}
              </AFTypography>
            </Box>
          )}
        </Box>
        {children}
      </Box>
    </Box>
  )
}

export default AFSection
