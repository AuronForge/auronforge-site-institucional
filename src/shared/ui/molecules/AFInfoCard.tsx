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
        height: '100%',
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        ...(hoverable && {
          '&:hover': {
            transform: 'translateY(-6px)',
            borderColor: 'rgba(91, 188, 255, 0.4)',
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
