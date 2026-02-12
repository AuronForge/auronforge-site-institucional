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
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'transform 200ms ease, border-color 200ms ease',
        ...(isClickable && {
          '&:hover': {
            transform: 'translateY(-2px)',
            borderColor: 'primary.main',
          },
        }),
      }}
    >
      <CardContent
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 2,
          padding: 2,
          '&:last-child': { paddingBottom: 2 },
        }}
      >
        <AFIcon name={iconName} size={24} tone="primary" />
        <Box sx={{ display: 'grid', gap: 0.25 }}>
          <AFTypography variant="caption" muted>
            {label}
          </AFTypography>
          <AFTypography variant="body">{value}</AFTypography>
        </Box>
      </CardContent>
    </Card>
  )
}

export default AFContactItem
