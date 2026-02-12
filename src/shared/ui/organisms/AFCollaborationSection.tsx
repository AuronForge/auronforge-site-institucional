import AFSection from './AFSection'
import AFButton from '../atoms/AFButton'
import AFTypography from '../atoms/AFTypography'

export type AFCollaborationSectionProps = {
  id?: string
  title: string
  subtitle?: string
  cta: { label: string; href: string }
}

const AFCollaborationSection = ({ id, title, subtitle, cta }: AFCollaborationSectionProps) => {
  return (
    <AFSection id={id} title={title} subtitle={subtitle} align="center">
      <div style={{ display: 'grid', justifyItems: 'center' }}>
        <div className="af-glass" style={{ padding: 24, maxWidth: 720, textAlign: 'center' }}>
          {subtitle && (
            <AFTypography variant="body" muted align="center">
              {subtitle}
            </AFTypography>
          )}
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'center' }}>
            <AFButton label={cta.label} href={cta.href} variant="primary" />
          </div>
        </div>
      </div>
    </AFSection>
  )
}

export default AFCollaborationSection
