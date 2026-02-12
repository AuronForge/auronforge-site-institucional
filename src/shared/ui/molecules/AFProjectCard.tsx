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
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 300ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
        '&:hover': {
          transform: 'translateY(-6px)',
          borderColor: 'rgba(91, 188, 255, 0.4)',
        },
      }}
    >
      <CardContent
        sx={{
          display: 'grid',
          gap: { xs: 1.5, md: 2 },
          padding: { xs: 2.5, md: 3 },
        }}
      >
        <AFBadge label={tag} variant="secondary" />
        <AFTypography variant="h3">{title}</AFTypography>
        <AFTypography variant="body" muted>
          {description}
        </AFTypography>
        {href && (
          <div style={{ marginTop: 8 }}>
            <AFButton
              label={linkLabel}
              variant="link"
              href={href}
              target="_blank"
              ariaLabel={`${linkLabel} (abre em nova aba)`}
            />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default AFProjectCard
