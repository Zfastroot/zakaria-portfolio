import { Github, Linkedin, Mail } from 'lucide-react'
import { createElement } from 'react'
import { Container } from './Container.jsx'

const socialLinks = [
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/zakaria-amchich' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/Zfastroot/' },
  { icon: Mail, label: 'Email', href: 'mailto:zakaria.amchih1@gmail.com' },
]

export function Footer() {
  return (
    <footer className="site-footer">
      <Container className="site-footer__inner">
        <div className="site-footer__brand">
          <a className="brand" href="/" aria-label="Zakaria Amchich home">
            <span>Z</span>
            <span>A</span>
          </a>
          <p>Building intelligent solutions that make a difference.</p>
        </div>

        <p className="site-footer__copyright">
          &copy; 2026 Zakaria Amchich. All rights reserved.
        </p>

        <div className="site-footer__socials" aria-label="Social links">
          {socialLinks.map(({ icon: Icon, label, href }) => (
            <a
              href={href}
              aria-label={label}
              key={label}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
            >
              {createElement(Icon, { 'aria-hidden': true, size: 20 })}
            </a>
          ))}
        </div>
      </Container>
    </footer>
  )
}
