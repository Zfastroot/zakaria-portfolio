import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { Container } from '../components/layout/Container.jsx'

export function ProjectDetail({ project }) {
  const hasGallery = project.gallery?.length > 0

  return (
    <main className="project-detail" id="main-content">
      <Container>
        <a className="project-detail__back" href="#projects">
          <ArrowLeft aria-hidden="true" size={18} />
          Back to projects
        </a>

        <section className="project-detail__hero" aria-labelledby="project-detail-title">
          <div className="project-detail__copy" data-reveal>
            <p className="section-kicker">{project.eyebrow}</p>
            <h1 id="project-detail-title">{project.title}</h1>
            <p>{project.summary}</p>
          </div>

          <div className="project-detail__meta" data-reveal>
            <span>
              <strong>Role</strong>
              {project.role}
            </span>
            <span>
              <strong>Timeline</strong>
              {project.timeline}
            </span>
          </div>
        </section>

        {hasGallery ? (
          <section className="project-detail__gallery" aria-label={`${project.title} screenshots`}>
            {project.gallery.map((image) => (
              <figure
                className={`project-shot ${image.featured ? 'project-shot--featured' : ''}`}
                data-reveal
                key={image.src}
              >
                <img src={image.src} alt={image.alt} width="736" height="440" />
              </figure>
            ))}
          </section>
        ) : (
          <section className="project-detail__blueprint" aria-label={`${project.title} project structure`}>
            <article data-reveal>
              <strong>Application type</strong>
              <span>{project.applicationType}</span>
            </article>
            <article data-reveal>
              <strong>Problem solved</strong>
              <span>{project.problem}</span>
            </article>
            <article data-reveal>
              <strong>How it works</strong>
              <span>{project.workflow}</span>
            </article>
          </section>
        )}

        <section className="project-detail__body" aria-label={`${project.title} full description`}>
          <article className="project-detail__description" data-reveal>
            <h2>Project overview</h2>
            <p>{project.description}</p>
            {project.demoUrl ? (
              <div className="project-detail__demo">
                <iframe
                  src={project.demoUrl}
                  title={`${project.title} demo video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
            ) : null}
            <Button href={project.externalUrl} icon={ArrowUpRight} target="_blank" rel="noreferrer">
              Go to Project
            </Button>
          </article>

          <aside className="project-detail__side" data-reveal>
            <div>
              <h2>Core features</h2>
              <ul>
                {project.features.map((feature) => (
                  <li key={feature}>
                    <CheckCircle2 aria-hidden="true" size={18} />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2>Technologies</h2>
              <div className="project-detail__tags">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </Container>
    </main>
  )
}
