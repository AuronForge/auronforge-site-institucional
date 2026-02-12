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
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: { xs: '120px', md: '100px' },
        paddingBottom: { xs: '80px', md: '120px' },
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
        <div className="container" style={{ width: '100%' }}>
          <Box
            sx={{
              display: 'grid',
              gap: { xs: 2.5, md: 3.5 },
              textAlign: 'center',
              justifyItems: 'center',
              maxWidth: { xs: '600px', md: '750px' },
              margin: '0 auto',
            }}
          >
            {kicker && <AFSectionKicker text={kicker} align="center" />}

            <Box
              sx={{
                fontSize: { xs: '48px', md: '72px' },
                fontWeight: 700,
                lineHeight: 2.0,
                background: 'linear-gradient(135deg, #e6edf3 0%, #5bbcff 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
              className="hero-title"
            >
              {title}
            </Box>

            <Box
              sx={{
                maxWidth: '600px',
                fontSize: { xs: '1rem', md: '1.125rem' },
                lineHeight: 1.7,
                color: 'rgba(230, 237, 243, 0.8)',
              }}
            >
              {subtitle}
            </Box>

            <Box sx={{ marginTop: { xs: 1, md: 2 } }}>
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
          bottom: { xs: 32, md: 48 },
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          opacity: 0.6,
          transition: 'opacity 300ms ease',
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
