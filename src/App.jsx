import { useState } from 'react'
import Header from './components/Header.jsx'
import { icons, Treeline, TreeMark } from './components/Icons.jsx'
import { business, about, services, process, gallery } from './content.js'

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__content">
        <p className="eyebrow">{business.location}</p>
        <h1>Riverside<br /><span>Woodworks</span></h1>
        <p className="hero__tagline">{business.tagline}</p>
        <div className="hero__actions">
          <a href="#contact" className="btn">Start a Project</a>
          <a href="#gallery" className="btn btn--ghost">See the Work</a>
        </div>
      </div>
      <Treeline />
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <div>
          <p className="eyebrow eyebrow--dark">About the shop</p>
          <h2>{about.heading}</h2>
          {about.paragraphs.map((p, i) => <p key={i} className="lead">{p}</p>)}
        </div>
        <ul className="stats">
          {about.stats.map((s) => (
            <li key={s.label}><strong>{s.value}</strong><span>{s.label}</span></li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section section--tint" id="work">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow eyebrow--dark">What we make</p>
          <h2>Pieces for every room</h2>
        </div>
        <div className="cards">
          {services.map((s) => (
            <article className="card" key={s.title}>
              <div className="card__icon">{icons[s.icon]}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <ol className="process">
          {process.map((p) => (
            <li key={p.step}>
              <span className="process__num">{p.step}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Gallery() {
  return (
    <section className="section" id="gallery">
      <div className="container">
        <div className="section__head">
          <p className="eyebrow eyebrow--dark">Recent work</p>
          <h2>From the shop</h2>
        </div>
        <div className="gallery">
          {gallery.map((g, i) => (
            <figure key={i} className={`tile tile--${g.tone || 'oak'}`}>
              {g.src ? <img src={g.src} alt={g.title} loading="lazy" /> : <div className="tile__grain" aria-hidden="true" />}
              <figcaption>{g.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [form, setForm] = useState({ name: '', message: '' })
  const update = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No server needed: opens the visitor's email app with the message filled in.
  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Project inquiry from ${form.name || 'website'}`)
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}`)
    window.location.href = `mailto:${business.email}?subject=${subject}&body=${body}`
  }

  return (
    <section className="section section--dark" id="contact">
      <div className="container contact">
        <div>
          <p className="eyebrow">Get in touch</p>
          <h2>Let's build something</h2>
          <p className="lead">Have an idea for a piece? Send a note with what you're picturing and we'll get back to you within a couple of days.</p>
          <ul className="contact__list">
            <li><span>Email</span><a href={`mailto:${business.email}`}>{business.email}</a></li>
            <li><span>Phone</span><a href={`tel:${business.phone.replace(/[^\d+]/g, '')}`}>{business.phone}</a></li>
            {business.instagram && <li><span>Instagram</span><a href={business.instagram} target="_blank" rel="noreferrer">Follow along</a></li>}
            <li><span>Based in</span>{business.location}</li>
          </ul>
        </div>
        <form className="form" onSubmit={submit}>
          <label>
            Your name
            <input required value={form.name} onChange={update('name')} placeholder="Jane Smith" />
          </label>
          <label>
            What are you looking for?
            <textarea required rows={5} value={form.message} onChange={update('message')} placeholder="A walnut dining table for six, about 7 feet long…" />
          </label>
          <button className="btn btn--wide" type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="brand brand--small"><TreeMark size={20} /> Riverside Woodworks RVA</span>
        <span>© {new Date().getFullYear()} · Handmade in Richmond, VA</span>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
