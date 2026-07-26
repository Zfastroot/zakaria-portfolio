import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { Container } from '../components/layout/Container.jsx'
import { serviceIconMap } from '../data/services.js'

export function ServiceDetail({ service }) {
  const DetailIcon = serviceIconMap[service.slug] || service.icon

  return (
    <main className="project-detail service-detail" id="main-content">
      <Container>
        <a className="project-detail__back" href="#services">
          <ArrowLeft aria-hidden="true" size={18} />
          Back to services
        </a>

        <section className="project-detail__hero" aria-labelledby="service-detail-title">
          <div className="project-detail__copy" data-reveal>
            <p className="section-kicker">Service</p>
            <h1 id="service-detail-title">{service.title}</h1>
            <p>{service.summary}</p>
          </div>

          <div className="project-detail__meta service-detail__meta" data-reveal>
            <DetailIcon aria-hidden="true" size={34} />
            <span>
              <strong>Focus</strong>
              {service.applicationType}
            </span>
          </div>
        </section>

        <section className="project-detail__blueprint" aria-label={`${service.title} service structure`}>
          <article data-reveal>
            <strong>Service type</strong>
            <span>{service.applicationType}</span>
          </article>
          <article data-reveal>
            <strong>Problem solved</strong>
            <span>{service.problem}</span>
          </article>
          <article data-reveal>
            <strong>How we work</strong>
            <span>{service.workflow}</span>
          </article>
        </section>

        <section className="project-detail__body" aria-label={`${service.title} service details`}>
          <article className="project-detail__description" data-reveal>
            <h2>Service overview</h2>
            <p>{service.description}</p>
            <Button href="#contact" icon={ArrowUpRight}>
              Request This Service
            </Button>
          </article>

          <aside className="project-detail__side" data-reveal>
            <div>
              <h2>What I can deliver</h2>
              <ul>
                {service.deliverables.map((deliverable) => (
                  <li key={deliverable}>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    {deliverable}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2>Tools & skills</h2>
              <div className="project-detail__tags">
                {service.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>

            <div>
              <h2>Related work</h2>
              <div className="project-detail__tags">
                {service.relatedProjects.map((project) => (
                  <span key={project}>{project}</span>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </Container>
    </main>
  )
}
