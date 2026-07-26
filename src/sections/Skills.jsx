import { Plus, X } from 'lucide-react'
import { useState } from 'react'
import { Container } from '../components/layout/Container.jsx'
import { skillGroups } from '../data/skills.js'

const visibleSkillCount = 4

export function Skills() {
  const [openGroups, setOpenGroups] = useState({})

  function toggleGroup(title) {
    setOpenGroups((current) => ({
      ...current,
      [title]: !current[title],
    }))
  }

  return (
    <section className="skills section-band" id="skills" aria-labelledby="skills-title">
      <Container>
        <p className="section-kicker">Skills</p>
        <h2 className="visually-hidden" id="skills-title">
          Skills
        </h2>
        <div className="skill-grid">
          {skillGroups.map((group) => {
            const isOpen = Boolean(openGroups[group.title])
            const visibleSkills = isOpen ? group.skills : group.skills.slice(0, visibleSkillCount)
            const hiddenCount = Math.max(group.skills.length - visibleSkillCount, 0)
            const ToggleIcon = isOpen ? X : Plus

            return (
              <article className={`skill-card ${isOpen ? 'skill-card--open' : ''}`} data-reveal key={group.title}>
                <div className="skill-card__header">
                  <h3>{group.title}</h3>
                  {hiddenCount > 0 ? (
                    <button
                      className="skill-card__toggle"
                      type="button"
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${group.title} skills`}
                      onClick={() => toggleGroup(group.title)}
                    >
                      <ToggleIcon aria-hidden="true" size={16} />
                    </button>
                  ) : null}
                </div>
                <div className="skill-pills">
                  {visibleSkills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                  {!isOpen && hiddenCount > 0 ? (
                    <button
                      className="skill-pill-more"
                      type="button"
                      aria-label={`Show ${hiddenCount} more ${group.title} skills`}
                      onClick={() => toggleGroup(group.title)}
                    >
                      +{hiddenCount}
                    </button>
                  ) : null}
                </div>
              </article>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
