import './App.css'

const services = [
  {
    title: 'Calendar & Scheduling',
    desc: 'I manage your calendar, book meetings, and prevent double-bookings across time zones.',
  },
  {
    title: 'Inbox & Email Management',
    desc: 'I sort your inbox, draft replies, and flag what needs your attention first.',
  },
  {
    title: 'Travel & Event Planning',
    desc: 'I research and organize trips, itineraries, and meetings from start to finish.',
  },
  {
    title: 'Research & Reports',
    desc: 'I gather information and turn it into clear, easy-to-read summaries.',
  },
  {
    title: 'Data Entry & Documents',
    desc: 'I keep your spreadsheets, files, and records accurate and organized.',
  },
  {
    title: 'Customer Support',
    desc: 'I answer client questions politely and quickly through email and chat.',
  },
]

const tools = ['Google Workspace', 'Notion', 'Slack', 'Zoom', 'Trello']

const steps = [
  { n: '1', t: 'Discovery call', d: 'We talk about your needs and workflow.' },
  { n: '2', t: 'Trial task', d: 'I complete a small task so you can see my work.' },
  { n: '3', t: 'Ongoing support', d: 'Regular updates and reliable delivery.' },
]

export default function App() {
  return (
    <>
      <header className="nav">
        <strong>Jericho S. Santur</strong>
        <nav>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <img src="/received_29763863489924715.jpeg" alt="Jericho S. Santur" className="photo" />
          <h1>Jericho S. Santur</h1>
          <p className="role">Executive Assistant</p>
          <p className="tagline">
            I handle the admin so you can focus on growing your business.
          </p>
          <p className="status">● Available for new clients</p>
          <div className="buttons">
            <a className="btn" href="#contact">Book a Free Call</a>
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
            so you can focus on the work that matters.
          </p>
        </section>

        <section id="services">
          <h2>Services</h2>
          <div className="grid">
            {services.map((s) => (
              <article key={s.title} className="card">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="tools">
          <h2>Tools I Use</h2>
          <div className="tags">
            {tools.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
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

        <section id="contact">
          <h2>Let's Work Together</h2>
          <p>
            <a href="mailto:jerichos.santur.contact@gmail.com">jerichos.santur@gmail.com</a>
          </p>
          <p>
            <a href="https://www.linkedin.com/in/jericho-santur-565338407/?lipi=urn%3Ali%3Apage%3Ap_mwlite_feed%3BpenXVRJBQQC7DkfvhKP4gA%3D%3D">LinkedIn</a> ·{' '}
            <a href="https://cal.com/jericho-santur/discovery-call">Book a call</a>
          </p>
        </section>
      </main>

      <footer>© {new Date().getFullYear()} Jericho S. Santur</footer>
    </>
  )
}