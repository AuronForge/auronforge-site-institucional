import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import AFIcon from '../atoms/AFIcon'
import AFTypography from '../atoms/AFTypography'

export type AFInfoCardProps = {
  iconName: string
  title: string
  description: string
  hoverable?: boolean
  onClick?: () => void
}

const AFInfoCard = ({
  iconName,
  title,
  description,
  hoverable = false,
  onClick,
}: AFInfoCardProps) => {
  const isClickable = Boolean(onClick)

  return (
    <Card
      className="af-glass"
      onClick={onClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      sx={{
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'transform 200ms ease, border-color 200ms ease',
        ...(hoverable && {
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: 'primary.main',
          },
        }),
      }}
    >
      <CardContent
        sx={{
          display: 'grid',
          gap: 2,
          padding: 3,
        }}
      >
        <AFIcon name={iconName} size={32} tone="primary" />
        <AFTypography variant="h3">{title}</AFTypography>
        <AFTypography variant="body" muted>
          {description}
        </AFTypography>
      </CardContent>
    </Card>
  )
}

export default AFInfoCard
