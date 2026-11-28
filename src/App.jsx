import { useEffect, useRef, useState } from 'react'
import './App.css'

const EMAIL = 'jerichos.santur.contact@gmail.com'
const BOOKING_URL = 'https://cal.com/jericho-santur/discovery-call'
const LINKEDIN_URL = 'https://www.linkedin.com/in/jericho-santur-565338407/'
const PHONE = '09098901209'
const WEB3FORMS_KEY = '4a77ae2b-5e8b-4b8d-a64e-20699e8a7362'
const ONLINEJOBS_URL = 'https://www.onlinejobs.ph/jobseekers/info/5557776'

const menuLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Starter Packages' },
  { href: '#work', label: 'Sample Work' },
  { href: '#credentials', label: 'Education & Credentials' },
  { href: '#tools', label: 'Tools I Use' },
  { href: '#process', label: 'How I Work' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: "Let's Work Together" },
]

const services = [
  {
    icon: '📅',
    title: 'Calendar & Scheduling',
    desc: 'I manage your calendar, book meetings, and prevent double-bookings across time zones.',
  },
  {
    icon: '📥',
    title: 'Inbox & Email Management',
    desc: 'I sort your inbox, draft replies, and flag what needs your attention first.',
  },
  {
    icon: '✈️',
    title: 'Travel & Event Planning',
    desc: 'I research and organize trips, itineraries, and meetings from start to finish.',
  },
  {
    icon: '🔎',
    title: 'Research & Reports',
    desc: 'I gather information and turn it into clear, easy-to-read summaries.',
  },
  {
    icon: '🗂️',
    title: 'Data Entry & Documents',
    desc: 'I keep your spreadsheets, files, and records accurate and organized.',
  },
  {
    icon: '💬',
    title: 'Customer Support',
    desc: 'I answer client questions politely and quickly through email and chat.',
  },
]

const packages = [
  {
    name: 'Starter',
    hours: '5 hours/week',
    best: 'Best for busy founders who need a few things off their plate.',
    items: ['Calendar management', 'Inbox sorting and draft replies', 'Simple data entry'],
  },
  {
    name: 'Standard',
    hours: '10 hours/week',
    best: 'Best for ongoing day-to-day support.',
    items: [
      'Everything in Starter',
      'Travel and event planning',
      'Meeting notes and follow-ups',
      'Weekly summary report',
    ],
  },
  {
    name: 'Plus',
    hours: '15 hours/week',
    best: 'Best for teams that want a dependable part-time assistant.',
    items: [
      'Everything in Standard',
      'Research and reports',
      'Task board setup (Notion or Trello)',
      'Customer email support',
    ],
  },
]

const tools = [
  { name: 'Google Workspace', use: 'Calendar, Gmail, Docs, Sheets' },
  { name: 'Notion', use: 'Task boards and team wikis' },
  { name: 'Trello', use: 'Project tracking' },
  { name: 'Slack', use: 'Team communication' },
  { name: 'Zoom', use: 'Meeting setup and notes' },
]

const samples = [
  {
    title: 'Weekly calendar plan',
    desc: 'A color-coded week with meetings, focus blocks, and buffer time across two time zones.',
    link: 'https://docs.google.com/spreadsheets/d/1XhTPAakRrxZ5y3LFLUiZuh7ohDcAqQsC-2CWQvuNfIU/edit?usp=drivesdk',
  },
  {
    title: 'Email triage template',
    desc: 'A simple system for labeling emails as urgent, reply today, or can wait.',
    link: 'https://docs.google.com/document/d/1Npy_DM4IfwD3zV6_Jj05XJs6IK4zBHEUgIKSExiKcos/edit?usp=drivesdk',
  },
  {
    title: 'Sample travel itinerary',
    desc: 'A 3-day business trip with flights, transfers, meetings, and backup options.',
    link: 'https://docs.google.com/document/d/1imPmYCqTt42ji7O7hfkXRiLJYG6u_JelmpnFtrEWRlw/edit?usp=drivesdk',
  },
  {
    title: 'Task board',
    desc: 'A Notion board that tracks tasks by status, due date, and priority.',
    link: 'https://app.notion.com/p/Task-Board-Mr-Reyes-426a8661ea4f80eeb203f5504a6972c1?source=copy_link',
  },
  {
    title: 'Team wiki',
    desc: 'A simple Notion wiki with working hours, communication rules, and weekly routines.',
    link: 'https://app.notion.com/p/Team-Wiki-Mr-Reyes-Team-426a8661ea4f80fa9a5de7554956cda2?source=copy_link',
  },
  {
    title: 'Project tracking board',
    desc: 'A Trello board with lists, labels, due dates, and checklists for a client onboarding project.',
    link: 'https://trello.com/b/uHTBcChk/client-onboarding-project',
  },
  {
    title: 'Slack team workspace',
    desc: 'Organized channels for scheduling, urgent updates, and weekly reports, with key messages pinned.',
    images: [
      { src: '/slack-scheduling.png', alt: 'Slack #scheduling channel with a pinned daily schedule message' },
      { src: '/slack-urgent.png', alt: 'Slack #urgent channel with a pinned call update' },
      { src: '/slack-weekly-reports.png', alt: 'Slack #weekly-reports channel with a weekly update' },
    ],
  },
  {
    title: 'Meeting agenda and notes',
    desc: 'A Zoom meeting agenda with decisions and action items, ready to send after the call.',
    link: 'https://docs.google.com/document/d/1BKPZQzQaQghciqOQHUjKOdhrQOIFTEULEiakWrsFewE/edit?usp=drivesdk',
  },
]

// Add certificates and courses as you earn them, for example:
// { title: 'Google Project Management Certificate', meta: 'Coursera, 2026' }
const credentials = [
  { title: 'BS Information Technology', meta: '4th year student, Philippines' },
]

// Add real testimonials here. The section stays hidden while this list is empty.
// Example: { quote: 'Jericho was fast and careful.', name: 'Client Name', role: 'Founder, Company' }
const testimonials = []

const steps = [
  { n: '1', t: 'Discovery call', d: 'We talk about your needs and workflow.' },
  { n: '2', t: 'Trial task', d: 'I complete a small task so you can see my work.' },
  { n: '3', t: 'Ongoing support', d: 'Regular updates and reliable delivery.' },
]

const faqs = [
  {
    q: 'What are your working hours?',
    a: 'I am based in the Philippines (UTC+8) and can overlap with US and Australian business hours. Tell me your schedule and we will find a good fit.',
  },
  {
    q: 'How fast do you reply?',
    a: 'I reply to messages within one business day, and sooner when something is marked urgent.',
  },
  {
    q: 'What does the trial task involve?',
    a: 'A small, real task such as organizing a week of your calendar or sorting part of your inbox, so you can judge my work before committing.',
  },
  {
    q: 'How do you handle private information?',
    a: 'I treat everything as confidential and I am happy to sign an NDA before we start.',
  },
  {
    q: 'What are your rates?',
    a: 'Rates depend on the scope of work. Book a free call and I will send a clear quote after we talk.',
  },
]

// Start with the saved choice, or the device's light/dark setting if none is saved
function getInitialTheme() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch {
    // storage unavailable, fall back to the device setting
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `Inquiry from ${form.name || 'your portfolio'}`,
          from_name: 'Portfolio website',
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })
      const data = await res.json()
      if (data.success) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Your name
        <input name="name" value={form.name} onChange={update} required autoComplete="name" />
      </label>
      <label>
        Your email
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          required
          autoComplete="email"
        />
      </label>
      <label>
        How can I help?
        <textarea name="message" rows="4" value={form.message} onChange={update} required />
      </label>
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
      <p className="form-status" role="status" aria-live="polite">
        {status === 'success' && 'Thank you! Your message was sent. I will reply within one business day.'}
        {status === 'error' && `Sorry, something went wrong. Please email me directly at ${EMAIL}.`}
      </p>
    </form>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)
  const navRef = useRef(null)
  const buttonRef = useRef(null)

  // Apply the theme to the page
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // storage unavailable, the choice just won't be remembered
    }
  }

  useEffect(() => {
    if (!menuOpen) return

    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        buttonRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])

  // Show the back-to-top button after scrolling, and clear the highlight at the very top
  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600)
      if (window.scrollY < 200) setActiveId('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section the visitor is reading
  useEffect(() => {
    const sections = menuLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-30% 0px -60% 0px' }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const navClass = (id) => `nav-link${activeId === id ? ' active' : ''}`

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav" ref={navRef}>
        <strong>Jericho S. Santur</strong>

        <nav aria-label="Main">
          <a className={navClass('services')} href="#services" aria-current={activeId === 'services' ? 'true' : undefined}>Services</a>
          <a className={navClass('work')} href="#work" aria-current={activeId === 'work' ? 'true' : undefined}>Work</a>
          <a className={navClass('faq')} href="#faq" aria-current={activeId === 'faq' ? 'true' : undefined}>FAQ</a>
          <a className={navClass('contact')} href="#contact" aria-current={activeId === 'contact' ? 'true' : undefined}>Contact</a>

          <button
            type="button"
            className="theme-btn"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
          </button>

          <button
            ref={buttonRef}
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span aria-hidden="true">{menuOpen ? '✕' : '☰'}</span>
          </button>
        </nav>

        {menuOpen && (
          <ul id="site-menu" className="menu">
            {menuLinks.map((l) => {
              const id = l.href.slice(1)
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={activeId === id ? 'active' : undefined}
                    aria-current={activeId === id ? 'true' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {l.label}
                  </a>
                </li>
              )
            })}
          </ul>
        )}
      </header>

      <main id="main">
        <section className="hero">
          <img
            src="/jericho.jpg"
            alt="Portrait of Jericho S. Santur"
            className="photo"
            width="150"
            height="150"
          />
          <h1>Jericho S. Santur</h1>
          <p className="role">Executive Assistant</p>
          <p className="tagline">
            I handle the admin so founders, coaches, and small teams can focus on
            growing their business.
          </p>
          <p className="status">● Available for new clients</p>
          <div className="buttons">
            <a
              className="btn"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Free Call
            </a>
            <a className="btn outline" href="/resume.pdf" download>Resume</a>
          </div>
        </section>

        <section id="about">
          <h2>About</h2>
          <p>
            I'm a 4th-year BSIT student based in the Philippines (UTC+8),
            training to work as a remote executive assistant. I'm organized,
            detail-oriented, and comfortable with Google Workspace, Notion,
            and Trello. I keep your calendar, inbox, and documents in order
            so you can focus on the work that matters. I chose this career
            because I enjoy turning messy schedules and inboxes into clear,
            organized systems. I reply to messages within one business day and
            communicate clearly in written English.
          </p>
        </section>

        <section id="services">
          <h2>Services</h2>
          <div className="grid">
            {services.map((s) => (
              <article key={s.title} className="card">
                <span className="icon" aria-hidden="true">{s.icon}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="packages">
          <h2>Starter Packages</h2>
          <p className="lead">Simple ways to work together. Quote after the call.</p>
          <div className="grid">
            {packages.map((p) => (
              <article key={p.name} className="card">
                <h3>{p.name}</h3>
                <p className="pkg-hours">{p.hours}</p>
                <p>{p.best}</p>
                <ul className="pkg-list">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="buttons left pkg-cta">
            <a
              className="btn"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Free Call
            </a>
          </div>
        </section>

        <section id="work">
          <h2>Sample Work</h2>
          <p className="lead">A look at the kind of deliverables I create.</p>
          <div className="grid">
            {samples.map((s) => (
              <article key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {s.images && (
                  <div className="shots">
                    {s.images.map((img) => (
                      <a key={img.src} href={img.src} target="_blank" rel="noopener noreferrer">
                        <img src={img.src} alt={img.alt} loading="lazy" />
                      </a>
                    ))}
                  </div>
                )}
                {s.link && (
                  <p className="card-link">
                    <a href={s.link} target="_blank" rel="noopener noreferrer">
                      View sample
                    </a>
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="credentials">
          <h2>Education & Credentials</h2>
          <ul className="list">
            {credentials.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <span>{c.meta}</span>
              </li>
            ))}
          </ul>
        </section>

        {testimonials.length > 0 && (
          <section id="testimonials">
            <h2>What Clients Say</h2>
            <div className="grid">
              {testimonials.map((t) => (
                <blockquote key={t.name} className="card">
                  <p>“{t.quote}”</p>
                  <footer>
                    {t.name}
                    {t.role ? `, ${t.role}` : ''}
                  </footer>
                </blockquote>
              ))}
            </div>
          </section>
        )}

        <section id="tools">
          <h2>Tools I Use</h2>
          <ul className="tool-list">
            {tools.map((t) => (
              <li key={t.name}>
                <span className="tag">{t.name}</span>
                <span className="tool-use">{t.use}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="process">
          <h2>How I Work</h2>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.n} className="step">
                <span className="num">{s.n}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="faq">
          <h2>FAQ</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact">
          <h2>Let's Work Together</h2>
          <p className="lead">
            Send a message below, or reach me directly by email or LinkedIn.
          </p>
          <div className="buttons left">
            <a className="btn" href={`mailto:${EMAIL}`}>
              Email Me
            </a>
            {PHONE && (
              <a className="btn" href={`tel:${PHONE}`}>
                Call Me
              </a>
            )}
            <a
              className="btn outline"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            {ONLINEJOBS_URL && (
              <a
                className="btn outline"
                href={ONLINEJOBS_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                OnlineJobs.ph
              </a>
            )}
          </div>
          <ContactForm />
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Jericho S. Santur</footer>

      <button
        type="button"
        className={`to-top${showTop ? ' show' : ''}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={scrollToTop}
      >
        <span aria-hidden="true">↑</span>
      </button>
    </>
  )
}