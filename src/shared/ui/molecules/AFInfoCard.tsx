import Card from '@mui/material/Card'
import CardActionArea from '@mui/material/CardActionArea'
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
      onClick={onClick}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        cursor: isClickable ? 'pointer' : 'default',
        transition: 'all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        backgroundColor: 'rgba(24, 39, 63, 0.8)',
        borderColor: 'rgba(42, 62, 95, 0.7)',
        boxShadow: '0 18px 45px rgba(6, 16, 32, 0.38)',
        ...(hoverable && {
          '&:hover': {
            transform: 'translateY(-6px)',
            borderColor: 'rgba(91, 188, 255, 0.35)',
            boxShadow: '0 24px 60px rgba(8, 20, 44, 0.5)',
          },
        }),
      }}
    >
      {isClickable ? (
        <CardActionArea
          onClick={onClick}
          aria-label={title}
          sx={{
            height: '100%',
            alignItems: 'stretch',
            '&.Mui-focusVisible': {
              outline: '2px solid rgba(91, 188, 255, 0.9)',
              outlineOffset: 3,
            },
          }}
        >
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              flexGrow: 1,
              gap: 1.5,
              padding: { xs: 2.5, sm: 3, md: 4 },
              minHeight: { xs: 190, md: 230 },
              '& .MuiTypography-h3': {
                fontSize: { xs: '17px', md: '20px' },
                lineHeight: 1.3,
              },
            }}
          >
            <AFIcon name={iconName} size={26} tone="primary" />
            <AFTypography variant="h3">{title}</AFTypography>
            <AFTypography variant="body" muted>
              {description}
            </AFTypography>
          </CardContent>
        </CardActionArea>
      ) : (
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            gap: 1.5,
            padding: { xs: 2.5, sm: 3, md: 4 },
            minHeight: { xs: 190, md: 230 },
            '& .MuiTypography-h3': {
              fontSize: { xs: '17px', md: '20px' },
              lineHeight: 1.3,
            },
          }}
        >
          <AFIcon name={iconName} size={26} tone="primary" />
          <AFTypography variant="h3">{title}</AFTypography>
          <AFTypography variant="body" muted>
            {description}
          </AFTypography>
        </CardContent>
      )}
    </Card>
  )
}

export default AFInfoCard
