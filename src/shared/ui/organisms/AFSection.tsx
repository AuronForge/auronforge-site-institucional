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
  sectionClassName?: string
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
  sectionClassName,
  containerClassName = 'container af-container-pad',
  containerSx,
  sectionSx,
  children,
}: AFSectionProps) => {
  const paddingClass = compact ? 'af-section-pad af-section-pad-compact' : 'af-section-pad'
  const headingMaxWidth = align === 'center' ? '820px' : '760px'
  const subtitleMaxWidth = align === 'center' ? '760px' : '640px'
  const sectionClass = sectionClassName ? `${paddingClass} ${sectionClassName}` : paddingClass
  const titleId = id ? `${id}-title` : undefined

  return (
    <Box
      component="section"
      id={id}
      aria-labelledby={titleId}
      className={sectionClass}
      sx={{
        backgroundColor: 'transparent',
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
            marginBottom: { xs: 4, md: 6 },
            gap: { xs: 1, md: 1.25 },
            '& .MuiTypography-h2': {
              fontSize: { xs: '32px', sm: '38px', md: '44px' },
              lineHeight: 1.1,
              letterSpacing: '-0.01em',
            },
          }}
        >
          {kicker && <AFSectionKicker text={kicker} align={align} />}
          <Box id={titleId} sx={{ marginBottom: subtitle ? { xs: '0.65rem', md: '0.85rem' } : 0 }}>
            <AFTypography variant="h2" align={align}>
              {title}
            </AFTypography>
          </Box>
          {subtitle && (
            <Box
              sx={{
                maxWidth: subtitleMaxWidth,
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
