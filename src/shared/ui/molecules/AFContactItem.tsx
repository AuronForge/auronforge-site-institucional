import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Box from '@mui/material/Box'
import AFIcon from '../atoms/AFIcon'
import AFTypography from '../atoms/AFTypography'

export type AFContactItemProps = {
  iconName: string
  label: string
  value: string
  href?: string
}

const AFContactItem = ({ iconName, label, value, href }: AFContactItemProps) => {
  const isClickable = Boolean(href)

  const handleClick = () => {
    if (href) {
      window.open(href, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <Card
      className="af-glass"
      onClick={isClickable ? handleClick : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      aria-label={isClickable ? `${label}: ${value}` : undefined}
      sx={{
        height: '100%',
        display: 'flex',
        width: '100%',
        minHeight: { xs: 72, md: 84 },
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        ...(isClickable && {
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: 'rgba(91, 188, 255, 0.4)',
          },
        }),
      }}
    >
      <CardContent
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          padding: { xs: 2, sm: 2.5 },
          flex: 1,
          '&:last-child': { paddingBottom: 2 },
        }}
      >
        <AFIcon name={iconName} size={24} tone="primary" />
        <Box sx={{ display: 'grid', gap: 0.25 }}>
          <AFTypography variant="body" className="af-contact-value">
            {value}
          </AFTypography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default AFContactItem
