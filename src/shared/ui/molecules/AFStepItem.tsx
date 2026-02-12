import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import AFTypography from '../atoms/AFTypography'
import { tokens } from '../../theme/tokens'

export type AFStepItemProps = {
  title: string
  description: string
  index?: number
  iconName?: string
}

const AFStepItem = ({ title, description, index }: AFStepItemProps) => {
  const stepNumber = index !== undefined ? String(index).padStart(2, '0') : undefined

  return (
    <Box
      sx={{
        position: 'relative',
        paddingTop: { xs: 3, md: 3.5 },
        paddingBottom: { xs: 2.5, md: 3 },
        paddingX: 0,
        minHeight: { xs: 'auto', md: 220 },
      }}
    >
      {stepNumber && (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: { xs: '-6px auto auto 0', md: '-12px auto auto 0' },
            fontSize: { xs: '28px', sm: '36px', md: '52px' },
            fontWeight: 600,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            color: alpha(tokens.palette.textPrimary, 0.09),
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          {stepNumber}
        </Box>
      )}
      <Box sx={{ position: 'relative', zIndex: 1, display: 'grid', gap: 1.25 }}>
        <Box
          sx={{
            width: { xs: 44, md: 56 },
            height: 0,
            borderTop: `1px solid ${alpha(tokens.palette.textPrimary, 0.28)}`,
            marginTop: 0,
            marginBottom: 0,
            display: 'block',
            transform: 'translateY(12px)',
            alignSelf: 'flex-start',
            zIndex: 2,
          }}
        />
        <Box sx={{ marginTop: { xs: '10px', md: '12px' }, display: 'grid', gap: 0.75 }}>
          <AFTypography variant="h3">{title}</AFTypography>
          <AFTypography variant="body" muted>
            {description}
          </AFTypography>
        </Box>
      </Box>
    </Box>
  )
}

export default AFStepItem
