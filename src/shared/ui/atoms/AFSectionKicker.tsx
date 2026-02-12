import AFTypography from './AFTypography'
import AFIcon from './AFIcon'

export type AFSectionKickerProps = {
  text: string
  iconName?: string
  align?: 'left' | 'center' | 'right'
}

const AFSectionKicker = ({ text, iconName, align = 'left' }: AFSectionKickerProps) => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        justifyContent:
          align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
      }}
    >
      {iconName && <AFIcon name={iconName} size={16} tone="muted" />}
      <AFTypography variant="caption" muted align={align} className="af-kicker">
        {text}
      </AFTypography>
    </div>
  )
}

export default AFSectionKicker
