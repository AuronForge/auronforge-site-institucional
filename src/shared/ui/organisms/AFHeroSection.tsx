import Box from '@mui/material/Box'
import AFCTAGroup from '../molecules/AFCTAGroup'
import AFTypography from '../atoms/AFTypography'
import AFIcon from '../atoms/AFIcon'

export type AFHeroSectionProps = {
  title: string
  subtitle: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
}

const AFHeroSection = ({ title, subtitle, primaryCta, secondaryCta }: AFHeroSectionProps) => {
  return (
    <Box
      component="section"
      className="af-hero"
      sx={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        paddingY: { xs: 10, md: 12 },
        position: 'relative',
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            textAlign: 'center',
            justifyItems: 'center',
          }}
        >
          <AFTypography variant="display" align="center">
            {title}
          </AFTypography>
          <AFTypography variant="body" muted align="center">
            {subtitle}
          </AFTypography>
          <AFCTAGroup primary={primaryCta} secondary={secondaryCta} align="center" />
        </Box>
      </div>
      <Box
        className="af-scroll-indicator"
        sx={{
          position: 'absolute',
          bottom: { xs: 24, md: 32 },
          left: '50%',
        }}
      >
        <AFIcon name="ArrowDownward" tone="muted" size={22} />
      </Box>
    </Box>
  )
}

export default AFHeroSection
