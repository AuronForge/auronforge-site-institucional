import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import AFBadge from '../atoms/AFBadge'
import AFTypography from '../atoms/AFTypography'
import AFButton from '../atoms/AFButton'

export type AFProjectCardProps = {
  tag: string
  title: string
  description: string
  href?: string
  linkLabel?: string
}

const AFProjectCard = ({
  tag,
  title,
  description,
  href,
  linkLabel = 'Explore o projeto',
}: AFProjectCardProps) => {
  return (
    <Card
      className="af-glass"
      sx={{
        transition: 'transform 200ms ease, border-color 200ms ease',
        '&:hover': {
          transform: 'translateY(-2px)',
        },
      }}
    >
      <CardContent
        sx={{
          display: 'grid',
          gap: 2,
          padding: 3,
        }}
      >
        <AFBadge label={tag} variant="secondary" />
        <AFTypography variant="h3">{title}</AFTypography>
        <AFTypography variant="body" muted>
          {description}
        </AFTypography>
        {href && (
          <div style={{ marginTop: 8 }}>
            <AFButton label={linkLabel} variant="link" href={href} target="_blank" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default AFProjectCard
