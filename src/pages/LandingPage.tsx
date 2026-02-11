import AFTypography from '../shared/ui/atoms/AFTypography'
import AFIcon from '../shared/ui/atoms/AFIcon'

const LandingPage = () => {
  return (
    <section className="af-section" style={{ paddingInline: 24 }}>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gap: 16 }}>
        <AFTypography variant="display">AuronForge Typography</AFTypography>
        <AFTypography variant="h2">Design system scale</AFTypography>
        <AFTypography variant="h3">Readable and intentional</AFTypography>
        <AFTypography variant="body">
          This block previews the base body rhythm and spacing for the UI copy.
        </AFTypography>
        <AFTypography variant="caption" muted>
          Caption with muted tone
        </AFTypography>
        <div className="af-glass" style={{ padding: 16, display: 'grid', gap: 12 }}>
          <AFTypography variant="body" muted>
            Icon tokens preview
          </AFTypography>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <AFIcon name="Bolt" tone="primary" size={22} />
            <AFIcon name="Memory" tone="muted" size={20} />
            <AFIcon name="Code" tone="default" size={20} />
            <AFIcon name="Science" tone="default" size={20} />
            <AFIcon name="GitHub" tone="muted" size={20} />
            <AFIcon name="LinkedIn" tone="primary" size={20} />
            <AFIcon name="Email" tone="default" size={20} />
            <AFIcon name="Phone" tone="muted" size={20} />
            <AFIcon name="ArrowDownward" tone="default" size={20} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingPage
