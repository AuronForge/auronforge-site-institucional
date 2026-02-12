import AFSection from './AFSection'
import AFStepItem from '../molecules/AFStepItem'

export type AFProcessSectionStep = {
  title: string
  description: string
  iconName?: string
}

export type AFProcessSectionProps = {
  id?: string
  kicker?: string
  title: string
  subtitle?: string
  steps: AFProcessSectionStep[]
}

const AFProcessSection = ({ id, kicker, title, subtitle, steps }: AFProcessSectionProps) => {
  return (
    <AFSection id={id} kicker={kicker} title={title} subtitle={subtitle} align="center">
      <div className="row g-4 g-lg-5 mt-4 mt-md-5">
        {steps.map((step, index) => (
          <div key={`${step.title}-${index}`} className="col-12 col-md-6 col-lg-3">
            <AFStepItem
              title={step.title}
              description={step.description}
              iconName={step.iconName}
              index={index + 1}
            />
          </div>
        ))}
      </div>
    </AFSection>
  )
}

export default AFProcessSection
