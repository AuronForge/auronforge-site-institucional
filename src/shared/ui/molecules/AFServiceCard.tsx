import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Box from '@mui/material/Box'
import AFBadge from '../atoms/AFBadge'
import AFTypography from '../atoms/AFTypography'

export type AFServiceCardProps = {
  categoryTag: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

const AFServiceCard = ({
  categoryTag,
  title,
  description,
  imageSrc,
  imageAlt,
}: AFServiceCardProps) => {
  return (
    <Card
      className="af-glass"
      sx={{
        transition: 'transform 200ms ease, box-shadow 200ms ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 18px 50px rgba(6, 10, 18, 0.45)',
        },
      }}
    >
      <CardContent
        sx={{
          display: 'grid',
          gap: 2,
          padding: 0,
        }}
      >
        <Box sx={{ padding: 3, display: 'grid', gap: 1.5 }}>
          <AFBadge label={categoryTag} variant="secondary" />
          <AFTypography variant="h3">{title}</AFTypography>
          <AFTypography variant="body" muted>
            {description}
          </AFTypography>
        </Box>
        <Box
          component="img"
          src={imageSrc}
          alt={imageAlt}
          sx={{
            width: '100%',
            height: 200,
            objectFit: 'cover',
            borderRadius: '0 0 14px 14px',
          }}
        />
      </CardContent>
    </Card>
  )
}

export default AFServiceCard
