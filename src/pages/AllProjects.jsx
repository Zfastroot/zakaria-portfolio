import { ArrowLeft, ArrowUpRight, FolderKanban } from 'lucide-react'
import { Container } from '../components/layout/Container.jsx'
import { projectArchive } from '../data/projectArchive.js'

export function AllProjects() {
  return (
    <main className="all-projects" id="main-content">
      <Container>
        <a className="project-detail__back" href="#projects">
          <ArrowLeft aria-hidden="true" size={18} />
          Back to selected projects
        </a>

        <section className="all-projects__hero" aria-labelledby="all-projects-title">
          <div data-reveal>
            <p className="section-kicker">Project Archive</p>
            <h1 id="all-projects-title">33 projects realized</h1>
            <p>
              A broader archive of completed work across full-stack development,
              AI, data, mobile apps and business platforms.
            </p>
          </div>
          <div className="all-projects__stat" data-reveal>
            <strong>+33</strong>
            <span>projects</span>
          </div>
        </section>

        <section className="archive-grid" aria-label="All projects">
          {projectArchive.map((project, index) => {
            const isExternal = project.href.startsWith('http')

            return (
              <article className="archive-card" data-reveal key={`${project.title}-${index}`}>
                <div className="archive-card__icon" aria-hidden="true">
                  <FolderKanban size={24} />
                </div>
                <p>{project.category}</p>
                <h2>{project.title}</h2>
                <span>{project.description}</span>
                <div className="archive-card__tags">
                  {project.technologies.map((technology) => (
                    <small key={technology}>{technology}</small>
                  ))}
                </div>
                <a
                  href={project.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noreferrer' : undefined}
                  aria-label={`Open ${project.title}`}
                >
                  Go to Project
                  <ArrowUpRight aria-hidden="true" size={16} />
                </a>
              </article>
            )
          })}
        </section>
      </Container>
    </main>
  )
}
