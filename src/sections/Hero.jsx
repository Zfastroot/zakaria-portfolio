import {
  ArrowRight,
  BarChart3,
  BrainCircuit,
  BriefcaseBusiness,
  Clapperboard,
  Code2,
  MessageCircle,
} from 'lucide-react'
import { createElement } from 'react'
import { Container } from '../components/layout/Container.jsx'
import { Button } from '../components/ui/Button.jsx'
import { assetPath } from '../utils/assetPath.js'

const featureCards = [
  {
    icon: Code2,
    title: 'Full-Stack Development',
    description: 'End-to-end solutions',
    href: '#/services/full-stack-development',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Data Science',
    description: 'Intelligent insights',
    href: '#/services/ai-data-science',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Freelance Solutions',
    description: 'Client-focused delivery',
    href: '#/services/freelance-development',
  },
  {
    icon: Clapperboard,
    title: 'Multimedia Services',
    description: 'Visual content support',
    href: '#/services/multimedia-services',
  },
]

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Container className="hero__grid">
        <div className="hero__content" data-reveal>
          <p className="availability">
            <span aria-hidden="true" />
            Available for freelance
          </p>

          <h1 id="hero-title">
            <span>Zakaria</span>
            <span>Amchich</span>
          </h1>

          <p className="hero__role">
            Software Engineer <span aria-hidden="true" /> Data Scientist
            <span aria-hidden="true" /> Problem Solver
          </p>

          <p className="hero__intro">
            I build software and intelligent solutions that solve real-world
            problems.
          </p>

          <div className="button-row hero__actions" aria-label="Hero actions">
            <Button href="#projects" icon={ArrowRight}>
              View Projects
            </Button>
            <Button
              href="#contact"
              icon={MessageCircle}
              variant="secondary"
            >
              Let&apos;s Talk
            </Button>
          </div>

          <div className="hero__feature-grid" aria-label="Core services">
            {featureCards.map(({ icon: Icon, title, description, href }) => (
              <a className="hero-feature" data-reveal href={href} key={title}>
                {createElement(Icon, { 'aria-hidden': true, size: 30 })}
                <div>
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="hero__visual" data-reveal aria-label="Zakaria Amchich portrait">
          <div className="hero__code" aria-hidden="true">
            import solutions
            <br />
            def build():
            <br />
            &nbsp;&nbsp;return impact
          </div>
          <div className="hero__dots" aria-hidden="true" />
          <div className="hero__orb" aria-hidden="true" />
          <div className="hero__orbit hero__orbit--one" aria-hidden="true" />
          <div className="hero__orbit hero__orbit--two" aria-hidden="true" />

          <img
            className="hero__portrait"
            src={assetPath('/images/hero-zakaria-supplied-transparent.png')}
            alt="Zakaria Amchich standing in a beige overshirt"
            width="1086"
            height="1448"
            fetchPriority="high"
          />

          <div className="floating-card floating-card--stack">
            <Code2 aria-hidden="true" size={28} />
            <ul>
              <li>Build</li>
              <li>Analyze</li>
              <li>Optimize</li>
            </ul>
          </div>

          <div className="floating-card floating-card--chart">
            <BarChart3 aria-hidden="true" size={38} />
          </div>

          <a className="hero-project-badge" href="#/projects" aria-label="View all 33 projects">
            <strong>+33</strong>
            <span>projects realized</span>
          </a>
        </div>
      </Container>
    </section>
  )
}
