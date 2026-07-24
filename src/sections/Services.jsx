import { BarChart3, BrainCircuit, Globe2, Rocket } from 'lucide-react'
import { createElement } from 'react'
import { Container } from '../components/layout/Container.jsx'

const services = [
  {
    icon: Globe2,
    title: 'Web Applications',
    description:
      'Modern, responsive and scalable websites, dashboards and management applications.',
  },
  {
    icon: BrainCircuit,
    title: 'AI Solutions',
    description:
      'AI integrations, intelligent assistants, automation and computer-vision concepts.',
  },
  {
    icon: BarChart3,
    title: 'Data Analysis',
    description:
      'Data cleaning, statistical analysis, visualization, machine learning and business insights.',
  },
  {
    icon: Rocket,
    title: 'Freelance Development',
    description:
      'End-to-end technical support, from problem definition and planning to development and delivery.',
  },
]

export function Services() {
  return (
    <section className="services section-band" id="services" aria-labelledby="services-title">
      <Container>
        <p className="section-kicker">Services</p>
        <h2 className="visually-hidden" id="services-title">
          Services
        </h2>
        <div className="service-grid">
          {services.map(({ icon: Icon, title, description }) => (
            <article className="service-card" data-reveal key={title}>
              {createElement(Icon, { 'aria-hidden': true, size: 44 })}
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
