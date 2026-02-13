import AFSection from './AFSection'
import AFContactItem from '../molecules/AFContactItem'

export type AFContactSectionItem = {
  iconName: string
  label: string
  value: string
  href?: string
}

export type AFContactSectionProps = {
  id?: string
  title: string
  subtitle?: string
  contacts: AFContactSectionItem[]
}

const AFContactSection = ({ id, title, subtitle, contacts }: AFContactSectionProps) => {
  return (
    <AFSection id={id} title={title} subtitle={subtitle} align="center">
      <div className="row g-4 justify-content-center align-items-stretch">
        {contacts.map((contact) => (
          <div
            key={`${contact.label}-${contact.value}`}
            className="col-12 col-md-6 col-lg-3 d-flex"
          >
            <AFContactItem
              iconName={contact.iconName}
              label={contact.label}
              value={contact.value}
              href={contact.href}
            />
          </div>
        ))}
      </div>
    </AFSection>
  )
}

export default AFContactSection
