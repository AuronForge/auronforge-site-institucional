import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Box from '@mui/material/Box'
import AFBadge from '../atoms/AFBadge'
import AFIcon from '../atoms/AFIcon'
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
  const iconMap: Record<string, string> = {
    Hardware: 'Lightbulb',
    Embedded: 'Memory',
    Interactive: 'Layers',
    Software: 'Code',
  }

  const iconName = iconMap[categoryTag] ?? 'HelpOutline'

  return (
    <Card
      className="af-glass"
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        borderRadius: 1,
        minHeight: { xs: 360, sm: 380, md: 420 },
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: 'rgba(91, 188, 255, 0.3)',
          boxShadow: '0 22px 60px rgba(6, 14, 28, 0.45)',
        },
      }}
    >
      <CardContent
        className="af-card"
        sx={{
          display: 'flex',
          flexDirection: 'column',
          gap: { xs: 2.5, md: 3 },
          padding: 0,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 1.5,
            paddingTop: 0.5,
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 0.5,
              backgroundColor: 'rgba(12, 16, 22, 0.9)',
              border: '1px solid rgba(42, 51, 69, 0.6)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AFIcon name={iconName} size={22} tone="default" />
          </Box>
          <AFBadge label={categoryTag} variant="outline" />
        </Box>
        <Box sx={{ display: 'grid', gap: 1 }}>
          <AFTypography variant="h3">{title}</AFTypography>
          <AFTypography variant="body" muted>
            {description}
          </AFTypography>
        </Box>
        <Box
          sx={{
            overflow: 'hidden',
            borderRadius: 1,
            marginTop: 0,
          }}
        >
          <Box
            component="img"
            src={imageSrc}
            alt={imageAlt}
            sx={{
              width: '100%',
              height: { xs: 170, sm: 200, md: 240 },
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </Box>
      </CardContent>
    </Card>
  )
}

export default AFServiceCard
