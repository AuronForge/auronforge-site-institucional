import AFTypography from '../shared/ui/atoms/AFTypography'

const LandingPage = () => {
  return (
    <section className="af-section" style={{ paddingInline: 24 }}>
      <div style={{ maxWidth: 960, margin: '0 auto', display: 'grid', gap: 12 }}>
        <AFTypography variant="display">AuronForge Typography</AFTypography>
        <AFTypography variant="h2">Design system scale</AFTypography>
        <AFTypography variant="h3">Readable and intentional</AFTypography>
        <AFTypography variant="body">
          This block previews the base body rhythm and spacing for the UI copy.
        </AFTypography>
        <AFTypography variant="caption" muted>
          Caption with muted tone
        </AFTypography>
      </div>
    </section>
  )
}

export default LandingPage
