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
  const isExternal = Boolean(href && href.startsWith('http'))
  const ariaLabel = isClickable
    ? `${label}: ${value}${isExternal ? ' (abre em nova aba)' : ''}`
    : undefined

  return (
    <Card
      className="af-glass"
      component={isClickable ? 'a' : 'div'}
      href={isClickable ? href : undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={ariaLabel}
      sx={{
        height: '100%',
        display: 'flex',
        width: '100%',
        minHeight: { xs: 72, md: 84 },
        cursor: isClickable ? 'pointer' : 'default',
        textDecoration: 'none',
        color: 'inherit',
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
