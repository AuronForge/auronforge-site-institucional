import Box from '@mui/material/Box'
import AFSection from './AFSection'
import AFCTAGroup from '../molecules/AFCTAGroup'

export type AFFinalCTASectionProps = {
  id?: string
  title: string
  subtitle?: string
  primaryCta: { label: string; href: string }
  secondaryCta: { label: string; href: string }
}

const AFFinalCTASection = ({
  id,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
}: AFFinalCTASectionProps) => {
  return (
    <AFSection id={id} title={title} subtitle={subtitle} align="center" compact>
      <Box
        className="af-glass"
        sx={{
          padding: { xs: 3, sm: 4, md: 5 },
          display: 'grid',
          gap: 3,
          justifyItems: 'center',
          position: 'relative',
          overflow: 'hidden',
          transition: 'all 300ms ease',
          '&:hover': {
            borderColor: 'rgba(91, 188, 255, 0.3)',
          },
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: '-30% auto auto -30%',
            width: 260,
            height: 260,
            background: 'radial-gradient(circle, rgba(91, 188, 255, 0.2), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            inset: 'auto -30% -30% auto',
            width: 260,
            height: 260,
            background: 'radial-gradient(circle, rgba(242, 166, 90, 0.18), transparent 70%)',
            pointerEvents: 'none',
          }}
        />
        <AFCTAGroup primary={primaryCta} secondary={secondaryCta} align="center" />
      </Box>
    </AFSection>
  )
}

export default AFFinalCTASection
