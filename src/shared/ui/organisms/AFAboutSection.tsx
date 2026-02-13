import AFSection from './AFSection'
import AFInfoCard from '../molecules/AFInfoCard'

export type AFAboutSectionCard = {
  iconName: string
  title: string
  description: string
}

export type AFAboutSectionProps = {
  id?: string
  kicker?: string
  title: string
  subtitle?: string
  cards: AFAboutSectionCard[]
}

const AFAboutSection = ({ id, kicker, title, subtitle, cards }: AFAboutSectionProps) => {
  return (
    <AFSection
      id={id}
      kicker={kicker}
      title={title}
      subtitle={subtitle}
      align="center"
      containerClassName="container-fluid"
      containerSx={{
        maxWidth: { xs: '100%', lg: '1320px', xl: '1380px' },
        paddingX: { xs: 2.5, sm: 3, lg: 0 },
      }}
    >
      <div className="row g-3 g-lg-4">
        {cards.map((card) => (
          <div key={card.title} className="col-12 col-md-6 col-lg-4">
            <AFInfoCard
              iconName={card.iconName}
              title={card.title}
              description={card.description}
              hoverable
            />
          </div>
        ))}
      </div>
    </AFSection>
  )
}

export default AFAboutSection
