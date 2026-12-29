import { useEffect, useState } from 'react'
import { profile, roles, about, details, services, skills, featured, projects } from './data.js'

const mailto = `mailto:${profile.email}`
const whatsappUrl = `https://wa.me/${profile.whatsapp.replace(/\D/g, '')}`

const links = [
  ['home', 'Accueil'],
  ['about', 'À Propos'],
  ['services', 'Services'],
  ['skills', 'Compétences'],
  ['projects', 'Projets'],
  ['contact', 'Contact'],
]

const socials = [
  ['GitHub', profile.github, 'fa-brands fa-github'],
  ['LinkedIn', profile.linkedin, 'fa-brands fa-linkedin-in'],
  ['Email', mailto, 'fa-solid fa-envelope'],
]

const external = { target: '_blank', rel: 'noopener noreferrer' }

// Fait apparaître les blocs quand ils arrivent à l'écran.
function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.1 },
    )
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

// Effet "machine à écrire" sur la liste des rôles.
function useTyping(words) {
  const [state, setState] = useState({ word: 0, length: 0, deleting: false })

  useEffect(() => {
    const { word, length, deleting } = state
    const full = words[word]
    const done = !deleting && length === full.length
    const delay = done ? 1500 : deleting ? 40 : 90

    const timer = setTimeout(() => {
      if (done) setState({ word, length, deleting: true })
      else if (deleting && length === 0) setState({ word: (word + 1) % words.length, length: 0, deleting: false })
      else setState({ word, length: length + (deleting ? -1 : 1), deleting })
    }, delay)

    return () => clearTimeout(timer)
  }, [state, words])

  return words[state.word].slice(0, state.length)
}

// Barre de progression, lien actif du menu et lumière qui suit la souris.
function useScrollEffects() {
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      document.documentElement.style.setProperty('--progress', max > 0 ? window.scrollY / max : 0)
      let current = 'home'
      links.forEach(([id]) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id
      })
      setActive(max - window.scrollY < 2 ? 'contact' : current)
    }
    const onMove = (e) => {
      const card = e.target.closest?.('.glass-card')
      if (!card) return
      const box = card.getBoundingClientRect()
      card.style.setProperty('--mx', `${e.clientX - box.left}px`)
      card.style.setProperty('--my', `${e.clientY - box.top}px`)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return active
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const active = useScrollEffects()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar-header${scrolled ? ' shrink' : ''}`}>
      <div className="scroll-progress" />
      <div className="navbar-container">
        <a href="#home" className="logo">
          <span className="logo-accent">&lt;</span>Rachid<span className="logo-accent">.O /&gt;</span>
        </a>
        <nav className="nav-menu">
          <ul>
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className={`nav-link${active === id ? ' active' : ''}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="nav-actions">
          <button className="btn-icon mobile-menu-btn" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'}`} />
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-nav">
          <ul>
            {links.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} className="mobile-link" onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}

function SectionHeader({ label, title }) {
  return (
    <div className="section-header">
      <span className="subtitle-highlight">{label}</span>
      <h2 className="section-title">{title}</h2>
      <div className="header-line" />
    </div>
  )
}

function Hero() {
  const typed = useTyping(roles)
  return (
    <section id="home" className="hero-section">
      <div className="section-container hero-container">
        <div className="hero-content">
          <div className="hero-badge"><span className="badge-dot" /><span>Disponible pour opportunités</span></div>
          <h1 className="hero-title">
            <span>Bonjour, je suis</span>
            <span className="highlight-text">{profile.name}</span>
          </h1>
          <h2 className="hero-subtitle"><span>Je suis </span><span className="typing-text">{typed}</span></h2>
          <p className="hero-description">{profile.pitch}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">Voir mes Projets <i className="fa-solid fa-arrow-right" /></a>
            <a href="#contact" className="btn btn-outline">Me Contacter <i className="fa-solid fa-envelope" /></a>
          </div>
          <div className="hero-socials">
            <span className="socials-label">Suivez-moi :</span>
            {socials.map(([title, url, icon]) => (
              <a key={title} href={url} className="social-link" title={title} aria-label={title} {...external}><i className={icon} /></a>
            ))}
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="image-border-glow" />
          <div className="image-container">
            <img src={`${import.meta.env.BASE_URL}photo.jpg`} alt={profile.name} className="hero-profile-img" />
          </div>
          <div className="tech-floating-badges">
            <div className="floating-badge badge-1"><i className="fa-solid fa-bug text-python" /> QA Testing</div>
            <div className="floating-badge badge-2"><i className="fa-brands fa-js text-js" /> JavaScript</div>
            <div className="floating-badge badge-3"><i className="fa-brands fa-react text-react" /> React</div>
          </div>
        </div>
      </div>
      <a href="#about" className="scroll-indicator" aria-label="Défiler">
        <span className="mouse-icon"><span className="scroll-wheel" /></span>
      </a>
    </section>
  )
}

// Le message du formulaire s'ouvre dans WhatsApp, prêt à être envoyé.
function sendToWhatsapp(event) {
  event.preventDefault()
  const data = new FormData(event.currentTarget)
  const text = `Bonjour Rachid,\n\nNom : ${data.get('name')}\nEmail : ${data.get('email')}\n\n${data.get('message')}`
  window.open(`${whatsappUrl}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer')
}

function Contact() {
  const items = [
    ['fa-solid fa-envelope', 'Email', profile.email, mailto],
    ['fa-brands fa-linkedin-in', 'LinkedIn', profile.name, profile.linkedin],
    ['fa-brands fa-whatsapp', 'WhatsApp', profile.whatsapp, whatsappUrl],
    ['fa-solid fa-location-dot', 'Localisation', profile.location, null],
  ]

  return (
    <section id="contact">
      <div className="section-container reveal">
        <SectionHeader label="Contact" title="Travaillons Ensemble" />
        <div className="contact-grid">
          <div className="contact-info glass-card">
            <h3>Mes Coordonnées</h3>
            <p>Envoyez-moi le lien de votre application et les fonctionnalités à tester. Ma boîte de réception est ouverte.</p>
            <div className="contact-details-list">
              {items.map(([icon, label, value, url]) => (
                <div className="contact-item" key={label}>
                  <div className="contact-icon"><i className={icon} /></div>
                  <div className="contact-text">
                    <span className="label">{label}</span>
                    {url ? <a href={url} className="value" {...external}>{value}</a> : <span className="value">{value}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className="status-indicator"><div className="pulse-ring" /><span>Ouvert aux missions de test QA</span></div>
          </div>
          <div className="contact-form-card glass-card">
            <form onSubmit={sendToWhatsapp}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Nom</label>
                  <input type="text" id="name" name="name" required placeholder="Votre nom" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email">Adresse Email</label>
                  <input type="email" id="email" name="email" required placeholder="vous@exemple.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required placeholder="Bonjour Rachid, je souhaite travailler avec vous sur..." />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-block">
                Envoyer sur WhatsApp <i className="fa-brands fa-whatsapp" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  useReveal()

  return (
    <>
      <div className="ambient-glow bg-glow-1" />
      <div className="ambient-glow bg-glow-2" />
      <div className="ambient-glow bg-glow-3" />
      <Header />

      <main>
        <Hero />

        <section id="about">
          <div className="section-container reveal">
            <SectionHeader label="À Propos" title="Qui est Rachid ?" />
            <div className="about-grid">
              <div className="about-card-intro glass-card">
                <h3>Testeur QA et Développeur Web</h3>
                {about.map((text) => <p key={text}>{text}</p>)}
              </div>
              <div className="about-details">
                {details.map((d) => (
                  <div className="detail-card glass-card" key={d.title}>
                    <div className="detail-icon"><i className={`fa-solid ${d.icon}`} /></div>
                    <div className="detail-text">
                      <h4>{d.title}</h4>
                      <p>{d.text}</p>
                      <span className="detail-sub">{d.sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="section-container reveal">
            <SectionHeader label="Services" title="Ce que je propose" />
            <div className="services-grid">
              {services.map((s) => (
                <article className="service-card glass-card" key={s.title}>
                  <i className={`fa-solid ${s.icon}`} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="section-container reveal">
            <SectionHeader label="Compétences" title="Mon Savoir-Faire" />
            <div className="skills-grid">
              {skills.map((card) => (
                <div className="skills-category-card glass-card" key={card.title}>
                  <div className="category-header">
                    <i className={`fa-solid ${card.icon} category-icon`} />
                    <h3>{card.title}</h3>
                  </div>
                  <div className="skills-list">
                    {card.bars.map(([name, level]) => (
                      <div className="skill-item" key={name}>
                        <span className="skill-name">{name}</span>
                        <div className="skill-bar"><div className="skill-progress" style={{ width: `${level}%` }} /></div>
                      </div>
                    ))}
                    <div className="project-tags">{card.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="section-container reveal">
            <SectionHeader label="Mon Portfolio" title="Projets Récents" />
            <div className="projects-container">
              <div className="project-featured glass-card">
                <div className="project-featured-img">
                  <div className="project-img-overlay" />
                  <div className="project-mockup-wrapper">
                    <div className="mockup-header">
                      <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
                      <span className="mockup-url">rachidoutagh-ai.github.io/Systeme_Information</span>
                    </div>
                    <div className="mockup-body">
                      <div className="fake-dashboard">
                        <div className="fake-sidebar">
                          <div className="fake-dot" /><div className="fake-line short" />
                          <div className="fake-line" /><div className="fake-line" /><div className="fake-line" />
                        </div>
                        <div className="fake-main">
                          <div className="fake-nav" />
                          <div className="fake-widgets">
                            <div className="fake-widget" /><div className="fake-widget" /><div className="fake-widget" />
                          </div>
                          <div className="fake-chart" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="project-featured-info">
                  <div className="project-badge">Projet Phare</div>
                  <h3 className="project-title">{featured.title}</h3>
                  <p className="project-desc">{featured.text}</p>
                  <div className="project-tags">{featured.tags.map((t) => <span key={t}>{t}</span>)}</div>
                  <div className="project-links">
                    <a href={featured.demo} className="btn btn-sm btn-primary" {...external}>Demo Live <i className="fa-solid fa-up-right-from-square" /></a>
                    <a href={featured.code} className="btn btn-sm btn-outline" {...external}>GitHub <i className="fa-brands fa-github" /></a>
                  </div>
                </div>
              </div>
              <div className="projects-grid">
                {projects.map((p) => (
                  <div className="project-card glass-card" key={p.title}>
                    <div className="project-card-header">
                      <i className={`fa-solid ${p.icon} project-card-icon`} />
                      <span className="project-type">{p.type}</span>
                    </div>
                    <h4 className="project-card-title">{p.title}</h4>
                    <p className="project-card-desc">{p.text}</p>
                    <div className="project-card-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                    <div className="project-card-footer">
                      <a href={p.code ?? profile.github} className="card-link" {...external}>Code Source <i className="fa-solid fa-arrow-right-long" /></a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="main-footer">
        <div className="footer-container">
          <div className="footer-logo"><span className="logo-accent">&lt;</span>Rachid<span className="logo-accent">.O /&gt;</span></div>
          <p className="copyright">&copy; {new Date().getFullYear()} {profile.name}. Tous droits réservés.</p>
          <div className="footer-socials">
            {socials.map(([title, url, icon]) => (
              <a key={title} href={url} aria-label={title} {...external}><i className={icon} /></a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}
