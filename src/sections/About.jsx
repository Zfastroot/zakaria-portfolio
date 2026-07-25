import { Download } from 'lucide-react'
import { Container } from '../components/layout/Container.jsx'
import { Button } from '../components/ui/Button.jsx'
import { assetPath } from '../utils/assetPath.js'

export function About() {
  return (
    <section className="about section-band" id="about" aria-labelledby="about-title">
      <Container>
        <div className="about-card" data-reveal>
          <div className="about-card__media">
            <img
              className="about-card__image about-card__image--light"
              src={assetPath('/images/about-zakaria-light.png')}
              alt="Zakaria Amchich portrait"
              width="1254"
              height="1254"
              loading="lazy"
            />
            <img
              className="about-card__image about-card__image--dark"
              src={assetPath('/images/about-zakaria-dark.png')}
              alt="Zakaria Amchich portrait"
              width="1254"
              height="1254"
              loading="lazy"
            />
          </div>

          <div className="about-card__content">
            <p className="section-kicker">About Me</p>
            <h2 id="about-title">
              Turning ideas into <span>impactful</span> digital solutions.
            </h2>
            <p>
              I&apos;m Zakaria Amchich, a Software Engineer and Data Scientist
              with a B.Sc. in Computer Science. I build modern web and mobile
              applications and work with data, machine learning and artificial
              intelligence.
            </p>
            <p>
              My objective is not only to write code. I first understand the
              real problem, design a practical solution and then build the
              technology needed to deliver it.
            </p>
            <Button href={assetPath('/cv/zakaria-amchich-cv.pdf')} icon={Download} variant="secondary">
              Download CV
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
