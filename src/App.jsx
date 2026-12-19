import { useEffect, useRef, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import './App.css'

const EMAIL = 'jerichos.santur.contact@gmail.com'
const LINKEDIN_URL = 'https://www.linkedin.com/in/jericho-santur-565338407/'
const WEB3FORMS_KEY = '4a77ae2b-5e8b-4b8d-a64e-20699e8a7362'
const ONLINEJOBS_URL = 'https://www.onlinejobs.ph/jobseekers/info/5557776'

const menuLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Sample Work' },
  { href: '#services', label: 'Services' },
  { href: '#packages', label: 'Starter Packages' },
  { href: '#credentials', label: 'Education & Credentials' },
  { href: '#tools', label: 'Tools I Use' },
  { href: '#process', label: 'How We Work Together' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Start With a Message' },
]

const ICONS = {
  calendar: (
    <>
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </>
  ),
  inbox: (
    <>
      <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
      <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
    </>
  ),
  plane: (
    <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </>
  ),
  folder: (
    <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" />
  ),
  message: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />,
  moon: <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </>
  ),
}

function Icon({ name, size = 22 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  )
}

const trust = ['Fully remote', 'Chat-based: Slack, email, Notion']

const services = [
  {
    icon: 'calendar',
    title: 'Calendar & Scheduling',
    desc: 'I manage your calendar, schedule meetings by email or chat, and prevent double-bookings across time zones.',
  },
  {
    icon: 'inbox',
    title: 'Inbox & Email Management',
    desc: 'I sort your inbox, draft replies, and flag what needs your attention first.',
  },
  {
    icon: 'plane',
    title: 'Travel & Event Planning',
    desc: 'I research and organize trips, itineraries, and meetings from start to finish.',
  },
  {
    icon: 'search',
    title: 'Research & Reports',
    desc: 'I gather information and turn it into clear, easy-to-read summaries.',
  },
  {
    icon: 'folder',
    title: 'Data Entry & Documents',
    desc: 'I keep your spreadsheets, files, and records accurate and organized.',
  },
  {
    icon: 'message',
    title: 'Customer Support',
    desc: 'I answer client questions politely and quickly through email and chat.',
  },
]

const packages = [
  {
    name: 'Starter',
    hours: '10 hours/week',
    best: 'Best for busy founders who need a few things off their plate.',
    items: [
      'Calendar management',
      'Inbox sorting and draft replies',
      'Simple data entry',
      'Written updates by email or Slack',
    ],
  },
  {
    name: 'Standard',
    hours: '20 hours/week',
    best: 'Best for ongoing day-to-day support.',
    items: [
      'Everything in Starter',
      'Travel and event planning',
      'Meeting agendas and follow-up summaries',
      'Weekly written summary report',
    ],
  },
  {
    name: 'Plus',
    hours: '35 hours/week',
    best: 'Best for teams that need a dedicated, near full-time assistant.',
    items: [
      'Everything in Standard',
      'Research and reports',
      'Shared task board (Notion or Trello) with live status',
      'Customer email support',
    ],
  },
]

const tools = [
  { name: 'Slack', use: 'Day-to-day messaging and updates' },
  { name: 'Notion', use: 'Task boards and team wikis' },
  { name: 'Google Workspace', use: 'Calendar, Gmail, Docs, Sheets' },
  { name: 'Trello', use: 'Project tracking' },
]

const filters = ['All', 'Scheduling', 'Email', 'Documents', 'Tools']

const samples = [
  {
    title: 'Weekly Calendar Plan',
    category: 'Scheduling',
    format: 'Google Sheets',
    desc: 'A color-coded weekly schedule with meetings, focus blocks, and buffer time across two time zones.',
    skills: ['Scheduling', 'Time Management', 'Organization'],
    link: 'https://docs.google.com/spreadsheets/d/1XhTPAakRrxZ5y3LFLUiZuh7ohDcAqQsC-2CWQvuNfIU/edit?usp=drivesdk',
  },
  {
    title: 'Email Triage Template',
    category: 'Email',
    format: 'Google Docs',
    desc: 'An email organization system that categorizes messages by urgency and required action.',
    skills: ['Email Management', 'Prioritization', 'Communication'],
    link: 'https://docs.google.com/document/d/1Npy_DM4IfwD3zV6_Jj05XJs6IK4zBHEUgIKSExiKcos/edit?usp=drivesdk',
  },
  {
    title: 'Business Travel Itinerary',
    category: 'Scheduling',
    format: 'Google Docs',
    desc: 'A three-day business trip plan covering flights, transfers, meetings, and backup arrangements.',
    skills: ['Travel Planning', 'Research', 'Coordination'],
    link: 'https://docs.google.com/document/d/1imPmYCqTt42ji7O7hfkXRiLJYG6u_JelmpnFtrEWRlw/edit?usp=drivesdk',
  },
  {
    title: 'Task Management Board',
    category: 'Tools',
    format: 'Notion',
    desc: 'A Notion workspace that organizes tasks by status, priority, and due date.',
    skills: ['Task Management', 'Notion', 'Organization'],
    link: 'https://app.notion.com/p/Task-Board-Mr-Reyes-426a8661ea4f80eeb203f5504a6972c1?source=copy_link',
  },
  {
    title: 'Team Wiki',
    category: 'Tools',
    format: 'Notion',
    desc: 'A centralized Notion workspace containing working hours, communication guidelines, and team routines.',
    skills: ['Documentation', 'Notion', 'Team Support'],
    link: 'https://app.notion.com/p/Team-Wiki-Mr-Reyes-Team-426a8661ea4f80fa9a5de7554956cda2?source=copy_link',
  },
  {
    title: 'Project Tracking Board',
    category: 'Tools',
    format: 'Trello',
    desc: 'A Trello board with task lists, labels, deadlines, and checklists for a client onboarding project.',
    skills: ['Project Tracking', 'Trello', 'Coordination'],
    link: 'https://trello.com/b/uHTBcChk/client-onboarding-project',
  },
  {
    title: 'Meeting Agenda and Notes',
    category: 'Documents',
    format: 'Google Docs',
    desc: 'A meeting documentation sample with discussion points, decisions, and follow-up action items.',
    skills: ['Documentation', 'Meeting Support', 'Organization'],
    link: 'https://docs.google.com/document/d/1BKPZQzQaQghciqOQHUjKOdhrQOIFTEULEiakWrsFewE/edit?usp=drivesdk',
  },
  {
    title: 'Weekly Progress Report',
    category: 'Documents',
    format: 'Document',
    desc: 'A one-page summary of completed tasks, work in progress, and next steps for the week.',
    skills: ['Reporting', 'Communication', 'Organization'],
    link: 'https://docs.google.com/document/d/1hrBb9Bv5RmKbOlg-s36DzhgCE2jCRRD1PSxWk5w6Tvc/edit?usp=drivesdk',
  },
  {
    title: 'Slack Team Workspace',
    category: 'Tools',
    format: 'Slack',
    desc: 'Organized channels for scheduling, urgent updates, and weekly reports, with important messages pinned.',
    skills: ['Slack', 'Communication', 'Team Coordination'],
    wide: true,
    images: [
      {
        src: '/slack-scheduling.png',
        alt: 'Slack scheduling channel showing a sample daily schedule',
      },
      {
        src: '/slack-urgent.png',
        alt: 'Slack urgent channel showing a sample update',
      },
      {
        src: '/slack-weekly-reports.png',
        alt: 'Slack weekly reports channel showing a sample progress update',
      },
    ],
  },
]

const credentials = [
  { title: 'BS Information Technology', meta: '4th year student, Philippines' },
  {
    title: 'AWS Academy Graduate: Cloud Foundations',
    meta: 'AWS Academy, Dec 2026, 20 hours',
    link: '/aws-cloud-foundations-badge.pdf',
    linkLabel: 'View certificate',
  },
]

const testimonials = []

const steps = [
  {
    n: '1',
    t: 'Intro chat',
    d: 'Message me or send the short form about your needs and workflow. I reply in writing.',
  },
  {
    n: '2',
    t: 'Trial task',
    d: 'I complete one small, real task so you can judge my work on your own time.',
  },
  {
    n: '3',
    t: 'Ongoing chat-based support',
    d: 'I work in your shared tools and send written updates and a weekly summary. Questions go in Slack or email.',
  },
]

const faqs = [
  {
    q: 'Do I need to join video calls?',
    a: 'No, it is not required. I work through Slack, email, and Notion, so everything is handled in writing. If you want to feel confident before committing, the trial task lets you see my work first, and I am happy to sign an NDA.',
  },
  {
    q: 'How do we communicate day to day?',
    a: 'Through your preferred written channel, such as Slack or email. Tell me what your team already uses and I will adapt.',
  },
  {
    q: 'What does a typical week look like?',
    a: 'I check your inbox and calendar, work through tasks on a shared board, and send a written summary at the end of the week.',
  },
  {
    q: 'How will I know what you are working on?',
    a: 'Your shared Notion or Trello board shows the status of every task, and I send short written updates so you are never left guessing.',
  },
  {
    q: 'What if something is urgent?',
    a: 'Mark it urgent in Slack or in your email subject line, and I will reply sooner than one business day.',
  },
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
    a: 'Rates depend on the scope of work. Message me and I will send a clear written quote.',
  },
]

function getInitialTheme() {
  let saved = null
  try {
    saved = localStorage.getItem('theme')
  } catch {
    saved = null
  }
  if (saved === 'light' || saved === 'dark') return saved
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
          botcheck: e.target.botcheck.checked,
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
        What do you need help with?
        <textarea
          name="message"
          rows="4"
          minLength={10}
          value={form.message}
          onChange={update}
          required
        />
      </label>
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: 'none' }}
      />
      <button className="btn" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending...' : 'Send message'}
      </button>
      <p
        className={`form-status${status === 'success' ? ' ok' : ''}${status === 'error' ? ' bad' : ''}`}
        role="status"
        aria-live="polite"
      >
        {status === 'success' && 'Thank you! Your message was sent. I will reply in writing within one business day.'}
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
  const [filter, setFilter] = useState('All')
  const navRef = useRef(null)
  const buttonRef = useRef(null)

  const visibleSamples = samples.filter((s) => filter === 'All' || s.category === filter)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      return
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

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 600)
      if (window.scrollY < 200) setActiveId('')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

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

  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  const scrollToTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  const navClass = (id) => `nav-link${activeId === id ? ' active' : ''}`
  const navCurrent = (id) => (activeId === id ? 'true' : undefined)

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav" ref={navRef}>
        <strong>Jericho Santur</strong>

        <nav aria-label="Main">
          <a className={navClass('about')} href="#about" aria-current={navCurrent('about')}>About</a>
          <a className={navClass('work')} href="#work" aria-current={navCurrent('work')}>Work</a>
          <a className={navClass('services')} href="#services" aria-current={navCurrent('services')}>Services</a>
          <a className={navClass('faq')} href="#faq" aria-current={navCurrent('faq')}>FAQ</a>
          <a className={navClass('contact')} href="#contact" aria-current={navCurrent('contact')}>Contact</a>

          <button
            type="button"
            className="theme-btn"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={toggleTheme}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={20} />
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
                    aria-current={navCurrent(id)}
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
            alt="Portrait of Jericho Santur"
            className="photo"
            width="150"
            height="150"
          />
          <h1>Hi, I'm Jericho Santur</h1>
          <p className="role">Virtual Assistant | Executive & Admin Support</p>
          <p className="tagline">
            Reliable admin support, fully by chat. I manage your calendar, inbox,
            and task boards through Slack, email, and Notion, with clear written
            updates.
          </p>
          <ul className="trust">
            {trust.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="status">● Available for new clients</p>
          <div className="buttons">
            <a className="btn" href="#contact">Start a Free Intro Chat</a>
            <a className="btn outline" href="/resume.pdf" download>Resume</a>
          </div>
          <p className="cta-note">I reply in writing within one business day.</p>
        </section>

        <section id="about" className="about reveal">
          <h2>About</h2>
          <div className="card about-card">
            <p>
              I'm a 4th-year BSIT student based in the Philippines (UTC+8),
              training to work as a remote executive assistant. I do my best
              work in writing: clear messages, organized task boards, and
              updates that are quick to read. I'm comfortable with Google
              Workspace, Notion, Trello, and Slack, and I keep your calendar,
              inbox, and documents in order so you can focus on the work that
              matters. I work primarily through Slack, email, and Notion, and my
              time zone means progress can continue while you're offline. I
              reply within one business day, and my trial task lets you see my
              work before you commit.
            </p>
          </div>
        </section>

        <section id="work" className="reveal">
          <h2>Sample Work</h2>
          <p className="lead">Examples of the written, organized deliverables I create.</p>
          <p className="sample-note">
            All samples use fictional names and mock data. No real client
            information is shown.
          </p>

          <div className="filters" role="group" aria-label="Filter sample work">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                className={`filter-btn${filter === f ? ' active' : ''}`}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid sample-grid">
            {visibleSamples.map((s) => (
              <article key={s.title} className={`card sample-card${s.wide ? ' wide' : ''}`}>
                <span className="sample-type">{s.format}</span>

                <h3>{s.title}</h3>
                <p>{s.desc}</p>

                {s.skills && (
                  <div className="sample-skills">
                    {s.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                )}

                {s.images && (
                  <div className="shots">
                    {s.images.map((img) => (
                      <a
                        key={img.src}
                        href={img.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View larger image: ${img.alt}`}
                      >
                        <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                      </a>
                    ))}
                  </div>
                )}

                {s.link && !s.link.startsWith('(') ? (
                  <p className="card-link">
                    <a href={s.link} target="_blank" rel="noopener noreferrer">
                      View sample <span aria-hidden="true">→</span>
                    </a>
                  </p>
                ) : (
                  !s.images && <p className="sample-soon">Link coming soon</p>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="services" className="reveal">
          <h2>Services</h2>
          <div className="grid">
            {services.map((s) => (
              <article key={s.title} className="card">
                <span className="icon" aria-hidden="true">
                  <Icon name={s.icon} />
                </span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="packages" className="reveal">
          <h2>Starter Packages</h2>
          <p className="lead">
            Hours-based support, delivered in writing. A clear quote follows our intro chat.
          </p>
          <div className="grid grid-3">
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
          <div className="buttons pkg-cta">
            <a className="btn" href="#contact">Ask About a Package</a>
          </div>
          <p className="cta-note">Message me and I'll reply in writing.</p>
        </section>

        <section id="credentials" className="reveal">
          <h2>Education & Credentials</h2>
          <ul className="list">
            {credentials.map((c) => (
              <li key={c.title}>
                <strong>{c.title}</strong>
                <span>{c.meta}</span>
                {c.link && (
                  <a href={c.link} target="_blank" rel="noopener noreferrer">
                    {c.linkLabel || 'View credential'}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        {testimonials.length > 0 && (
          <section id="testimonials" className="reveal">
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

        <section id="tools" className="reveal">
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

        <section id="process" className="reveal">
          <h2>How We Work Together</h2>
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

        <section id="faq" className="reveal">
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

        <section id="contact" className="reveal">
          <h2>Start With a Message</h2>
          <p className="lead">
            Tell me what you need help with. I'll reply in writing within one
            business day.
          </p>
          <div className="buttons left">
            <a className="btn" href={`mailto:${EMAIL}`}>
              Email Me
            </a>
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
          <p className="reply-note">Reach me by email, Slack, or the form below.</p>
          <ContactForm />
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Jericho Santur</footer>

      <button
        type="button"
        className={`to-top${showTop ? ' show' : ''}`}
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        onClick={scrollToTop}
      >
        <span aria-hidden="true">↑</span>
      </button>

      <Analytics />
    </>
  )
}