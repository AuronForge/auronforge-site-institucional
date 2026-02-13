import AFSection from './AFSection'
import AFProjectCard from '../molecules/AFProjectCard'

export type AFProjectsSectionItem = {
  tag: string
  title: string
  description: string
  href?: string
}

export type AFProjectsSectionProps = {
  id?: string
  kicker?: string
  title: string
  subtitle?: string
  projects: AFProjectsSectionItem[]
}

const AFProjectsSection = ({ id, kicker, title, subtitle, projects }: AFProjectsSectionProps) => {
  return (
    <AFSection id={id} kicker={kicker} title={title} subtitle={subtitle} align="center">
      <div className="row g-4 g-lg-5">
        {projects.map((project) => (
          <div key={project.title} className="col-12 col-md-6 col-lg-4">
            <AFProjectCard
              tag={project.tag}
              title={project.title}
              description={project.description}
              href={project.href}
            />
          </div>
        ))}
      </div>
    </AFSection>
  )
}

export default AFProjectsSection
