import AFSection from './AFSection'
import AFServiceCard from '../molecules/AFServiceCard'

export type AFServicesSectionItem = {
  categoryTag: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

export type AFServicesSectionProps = {
  id?: string
  kicker?: string
  title: string
  subtitle?: string
  services: AFServicesSectionItem[]
}

const AFServicesSection = ({ id, kicker, title, subtitle, services }: AFServicesSectionProps) => {
  return (
    <AFSection id={id} kicker={kicker} title={title} subtitle={subtitle} align="center">
      <div className="row g-4">
        {services.map((service) => (
          <div key={service.title} className="col-12 col-md-6 col-lg-6">
            <AFServiceCard
              categoryTag={service.categoryTag}
              title={service.title}
              description={service.description}
              imageSrc={service.imageSrc}
              imageAlt={service.imageAlt}
            />
          </div>
        ))}
      </div>
    </AFSection>
  )
}

export default AFServicesSection
