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
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        paddingTop: { xs: '120px', md: '100px' },
        paddingBottom: { xs: '80px', md: '120px' },
        position: 'relative',
      }}
    >
      <div className="container" style={{ width: '100%' }}>
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 2, md: 3.5 },
            textAlign: 'center',
            justifyItems: 'center',
            maxWidth: '900px',
            margin: '0 auto',
          }}
        >
          <AFTypography variant="display" align="center" className="hero-title">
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
