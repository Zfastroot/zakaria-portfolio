import { BarChart3, Calculator, GraduationCap, Landmark } from 'lucide-react'
import { createElement } from 'react'
import { Container } from '../components/layout/Container.jsx'
import { education } from '../data/education.js'

const icons = {
  graduation: GraduationCap,
  chart: BarChart3,
  university: Landmark,
  calculator: Calculator,
}

export function Education() {
  return (
    <section className="education section-band" id="education" aria-labelledby="education-title">
      <Container>
        <div className="education__heading">
          <p className="section-kicker">Education</p>
          <h2 id="education-title">Education path</h2>
        </div>

        <div className="education-timeline" aria-label="Education timeline">
          {education.map((item) => {
            const Icon = icons[item.icon] || GraduationCap

            return (
              <article className="education-card" data-reveal key={`${item.title}-${item.period}`}>
                <div className="education-card__marker" aria-hidden="true">
                  {createElement(Icon, { size: 24 })}
                </div>

                <div className="education-card__content">
                  <p className="education-card__period">{item.period}</p>
                  <h3>{item.title}</h3>
                  <p className="education-card__organization">{item.organization}</p>
                  <p>{item.description}</p>

                  <div className="education-tags" aria-label={`${item.title} highlights`}>
                    {item.highlights.map((highlight) => (
                      <span key={highlight}>{highlight}</span>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
