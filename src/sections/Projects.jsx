import { ArrowRight, FolderKanban } from 'lucide-react'
import { Container } from '../components/layout/Container.jsx'
import { assetPath } from '../utils/assetPath.js'

const projects = [
  {
    title: 'Criov',
    status: 'Founder Project',
    description:
      'A digital platform developed and managed from the product idea through the technical implementation.',
    technologies: ['Full-stack development', 'Product planning', 'Web technologies'],
    image: '/images/project-criov-logo.png',
    imageStyle: 'logo',
    detailPath: '#/projects/criov',
  },
  {
    title: 'AI Chat Application',
    status: 'PFE Project',
    description:
      'A full-stack intelligent chat application built as a PFE project at Holberton School in partnership with ALX.',
    technologies: ['MERN', 'Vite', 'Clerk', 'Gemini API'],
    image: '/images/project-ai-chat-generated.png',
    detailPath: '#/projects/ai-chat-application',
  },
  {
    title: 'AI Image Generator',
    status: 'Academic Project',
    description:
      'A Python desktop application that uses a pretrained Hugging Face model to generate images from text prompts.',
    technologies: ['Python', 'Hugging Face', 'Tkinter'],
    image: '/images/project-ai-image-generator-generated.png',
    detailPath: '#/projects/ai-image-generator',
  },
  {
    title: 'GoChat Mobile Application',
    status: 'Graduation Project',
    description:
      'A cross-platform real-time messaging application developed as my Computer Science final-year PFE project.',
    technologies: ['Flutter', 'WebSocket.io'],
    image: '/images/project-gochat-logo.png',
    imageStyle: 'logo',
    detailPath: '#/projects/gochat-mobile-application',
  },
  {
    title: 'CRM Aven',
    status: 'Business Platform',
    description:
      'CRM Aven est un logiciel de gestion tout-en-un conçu pour les petites et moyennes entreprises, combinant la gestion de projets, le suivi financier et la relation client.',
    technologies: ['CRM', 'Project management', 'Finance tracking'],
    image: '/images/project-crm-aven-screenshot.png',
    detailPath: '#/projects/crm-aven',
  },
  {
    title: 'Fhamni Academi',
    status: 'School App',
    description:
      'A school application where students can find courses, teachers and a full program for 2bac and 1er bac.',
    technologies: ['Education platform', 'Courses', 'Teachers'],
    image: '/images/project-fhamni-logo.jpeg',
    imageStyle: 'logo',
    detailPath: '#/projects/fhamni-academi',
  },
]

export function Projects() {
  return (
    <section className="projects section-band" id="projects" aria-labelledby="projects-title">
      <Container>
        <p className="section-kicker">Projects</p>
        <h2 className="visually-hidden" id="projects-title">
          Projects
        </h2>
        <div className="project-grid">
          {projects.map((project) => (
            <article
              className={`project-card ${
                project.imageStyle === 'logo' ? 'project-card--logo' : ''
              }`.trim()}
              data-reveal
              key={project.title}
            >
              <div className="project-card__media">
                {project.image ? (
                  <img
                    src={assetPath(project.image)}
                    alt={`${project.title} preview`}
                    width="640"
                    height="360"
                    loading="lazy"
                  />
                ) : (
                  <div className="project-card__placeholder">
                    <project.icon aria-hidden="true" size={48} />
                  </div>
                )}
                <span>{project.status}</span>
              </div>
              <div className="project-card__body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tech" aria-label={`${project.title} technologies`}>
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>
                <a
                  href={project.detailPath || '#contact'}
                  aria-label={`View ${project.title} project details`}
                >
                  View Project
                  <ArrowRight aria-hidden="true" size={16} />
                </a>
              </div>
            </article>
          ))}
          <a className="project-archive-card" data-reveal href="#/projects">
            <FolderKanban aria-hidden="true" size={42} />
            <strong>+33</strong>
            <span>projects realized</span>
            <small>
              Open the full project archive with all completed work.
            </small>
            <em>
              View All
              <ArrowRight aria-hidden="true" size={16} />
            </em>
          </a>
        </div>
      </Container>
    </section>
  )
}
