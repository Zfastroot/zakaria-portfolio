import { Container } from '../components/layout/Container.jsx'
import { skillGroups } from '../data/skills.js'

export function Skills() {
  return (
    <section className="skills section-band" id="skills" aria-labelledby="skills-title">
      <Container>
        <p className="section-kicker">Skills</p>
        <h2 className="visually-hidden" id="skills-title">
          Skills
        </h2>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" data-reveal key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-pills">
                {group.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}
