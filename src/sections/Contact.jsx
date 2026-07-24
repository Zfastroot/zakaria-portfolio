import { Github, Globe2, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { createElement } from 'react'
import { useState } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Container } from '../components/layout/Container.jsx'

const contactCards = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Casablanca, Morocco',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'zakaria.amchih1@gmail.com',
    href: 'mailto:zakaria.amchih1@gmail.com',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+212 608 040 500',
    href: 'https://wa.me/212608040500',
  },
  {
    icon: Globe2,
    label: 'Website',
    value: 'zakariaamchich.me',
    href: 'https://zakariaamchich.me',
  },
]

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  })

  function updateField(event) {
    setForm((currentForm) => ({
      ...currentForm,
      [event.target.name]: event.target.value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const whatsappMessage = encodeURIComponent(
      `Hello Zakaria,\n\nName: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`,
    )

    window.open(`https://wa.me/212608040500?text=${whatsappMessage}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section className="contact section-band" id="contact" aria-labelledby="contact-title">
      <Container>
        <div className="contact-panel" data-reveal>
          <div className="contact-panel__intro">
            <p className="section-kicker">Let&apos;s Connect</p>
            <h2 id="contact-title">Have a project in mind?</h2>
            <p>
              Tell me about your idea, business challenge or technical problem.
              Let&apos;s define the right solution and build something useful.
            </p>
            <div className="contact-actions">
              <Button
                href="https://wa.me/212608040500"
                icon={MessageCircle}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </Button>
              <a
                href="https://github.com/Zfastroot/"
                aria-label="View GitHub profile"
                target="_blank"
                rel="noreferrer"
              >
                <Github aria-hidden="true" size={18} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/zakaria-amchich"
                aria-label="View LinkedIn profile"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin aria-hidden="true" size={18} />
                LinkedIn
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                <span>Name</span>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={updateField}
                  autoComplete="name"
                  required
                />
              </label>
              <label>
                <span>Email</span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  autoComplete="email"
                  required
                />
              </label>
            </div>
            <label>
              <span>Phone number</span>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={updateField}
                autoComplete="tel"
                required
              />
            </label>
            <label>
              <span>Message</span>
              <textarea
                name="message"
                value={form.message}
                onChange={updateField}
                rows="5"
                required
              />
            </label>
            <Button icon={Send} type="submit">
              Send to WhatsApp
            </Button>
          </form>
        </div>

        <div className="contact-card-grid" aria-label="Contact details">
          {contactCards.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <>
                {createElement(Icon, { 'aria-hidden': true, size: 30 })}
                <span>
                  <strong>{label}</strong>
                  {value}
                </span>
              </>
            )

            return href ? (
              <a
                className="contact-card"
                href={href}
                key={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noreferrer' : undefined}
                data-reveal
              >
                {content}
              </a>
            ) : (
              <div className="contact-card" data-reveal key={label}>
                {content}
              </div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
