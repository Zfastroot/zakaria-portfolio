import { ArrowRight } from 'lucide-react'
import { createElement } from 'react'
import { Container } from '../components/layout/Container.jsx'
import { services } from '../data/services.js'

export function Services() {
  return (
    <section className="services section-band" id="services" aria-labelledby="services-title">
      <Container>
        <p className="section-kicker">Services</p>
        <h2 className="visually-hidden" id="services-title">
          Services
        </h2>
        <div className="service-grid">
          {services.map(({ icon: Icon, slug, title, shortDescription }) => (
            <a className="service-card" data-reveal href={`#/services/${slug}`} key={title}>
              {createElement(Icon, { 'aria-hidden': true, size: 44 })}
              <h3>{title}</h3>
              <p>{shortDescription}</p>
              <span className="service-card__link">
                Explore service
                <ArrowRight aria-hidden="true" size={16} />
              </span>
            </a>
          ))}
        </div>
      </Container>
    </section>
  )
}
