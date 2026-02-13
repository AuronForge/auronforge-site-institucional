import Box from '@mui/material/Box'
import AFCTAGroup from '../molecules/AFCTAGroup'
import AFIcon from '../atoms/AFIcon'
import AFSectionKicker from '../atoms/AFSectionKicker'

export type AFHeroSectionProps = {
  kicker?: string
  title: string
  subtitle: string
  primaryCta: { label: string; href: string; endIconName?: string }
  secondaryCta: { label: string; href: string; endIconName?: string }
}

const AFHeroSection = ({
  kicker,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: AFHeroSectionProps) => {
  return (
    <Box
      component="section"
      className="af-hero"
      aria-labelledby="hero-title"
      sx={{
        minHeight: { xs: '70vh', sm: '80vh', md: '100vh' },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: { xs: '112px', sm: '120px', md: '120px' },
        paddingBottom: { xs: '64px', sm: '80px', md: '120px' },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background handled globally for continuity */}

      {/* Content wrapper */}
      <Box
        sx={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
        }}
      >
        <div className="container af-container-pad" style={{ width: '100%' }}>
          <Box
            sx={{
              display: 'grid',
              gap: { xs: 3.5, md: 4.5 },
              textAlign: 'center',
              justifyItems: 'center',
              maxWidth: { xs: '520px', md: '750px' },
              margin: '0 auto',
            }}
          >
            {kicker && <AFSectionKicker text={kicker} align="center" />}

            <Box
              component="h1"
              id="hero-title"
              sx={{
                fontSize: { xs: '36px', sm: '44px', md: '60px', lg: '72px' },
                fontWeight: 700,
                lineHeight: { xs: 1.7, md: 1.4 },
                background: 'linear-gradient(135deg, #e6edf3 0%, #5bbcff 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                maxWidth: { xs: '320px', sm: '420px', md: '640px' },
                margin: 0,
              }}
              className="hero-title"
            >
              {title}
            </Box>

            <Box
              sx={{
                maxWidth: { xs: '320px', sm: '480px', md: '600px' },
                fontSize: { xs: '0.95rem', sm: '1rem', md: '1.125rem' },
                lineHeight: { xs: 1.6, md: 1.7 },
                color: 'rgba(230, 237, 243, 0.8)',
              }}
            >
              {subtitle}
            </Box>

            <Box sx={{ marginTop: { xs: 1, md: 2 }, width: '100%' }}>
              <AFCTAGroup primary={primaryCta} secondary={secondaryCta} align="center" />
            </Box>
          </Box>
        </div>
      </Box>

      {/* Scroll indicator */}
      <Box
        className="af-scroll-indicator"
        sx={{
          position: 'absolute',
          bottom: { xs: 24, md: 48 },
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          opacity: { xs: 0.35, md: 0.6 },
          transition: 'opacity 300ms ease',
          display: { xs: 'none', sm: 'flex' },
          '&:hover': {
            opacity: 0.9,
          },
        }}
      >
        <AFIcon name="ArrowDownward" tone="muted" size={24} />
      </Box>
    </Box>
  )
}

export default AFHeroSection
