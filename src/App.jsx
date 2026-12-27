import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import { ProductCard, ProductModal } from './components/Product.jsx'
import { Arrow, TreeMark, SocialIcons } from './components/Icons.jsx'
import { business, about, products, social } from './content.js'

const VIEWS = ['shop', 'about', 'contact', 'thanks']
const viewFromHash = () => {
  const v = window.location.hash.slice(1)
  return VIEWS.includes(v) ? v : 'shop'
}

// The page shows one view at a time, picked by the URL hash (#shop, #about,
// #contact). Visitors land on the shop.
function useView() {
  const [view, setView] = useState(viewFromHash)
  useEffect(() => {
    const onHash = () => { setView(viewFromHash()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  return view
}

function SocialLinks({ className = '' }) {
  return (
    <nav className={`social ${className}`} aria-label="Social media">
      {[['facebook', 'Facebook'], ['instagram', 'Instagram'], ['x', 'X']].map(([key, label]) =>
        social[key] ? (
          <a key={key} href={social[key]} target="_blank" rel="noreferrer" aria-label={label} title={label}>
            {SocialIcons[key]}
          </a>
        ) : (
          <span key={key} className="is-soon" data-tip="Coming soon" tabIndex={0} aria-label={`${label}, coming soon`}>
            {SocialIcons[key]}
          </span>
        )
      )}
    </nav>
  )
}

function Shop({ onOpen }) {
  return (
    <section className="view">
      <div className="container">
        <div className="view__head">
          <h1>Shop</h1>
          <p>Handmade in {business.location}.</p>
        </div>
        <div className="grid">
          {products.map((p) => <ProductCard key={p.name} product={p} onOpen={() => onOpen(p)} />)}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="view">
      <div className="container about">
        <div className="about__text">
          <h1>About</h1>
          {about.map((para) => <p key={para}>{para}</p>)}
        </div>
        <div className="about__mark">
          <TreeMark size={240} strokeWidth={1.4} />
        </div>
      </div>
    </section>
  )
}

// Stripe sends buyers here after paying (set this as the Payment Link's
// confirmation redirect: https://riversidewoodworksrva.com/#thanks).
function Thanks() {
  return (
    <section className="view">
      <div className="container narrow">
        <h1>Thank you!</h1>
        <p className="statement">Your order is in. You'll get a receipt from Stripe by email, and I'll be in touch when it ships.</p>
        <p style={{ marginTop: '2rem' }}><a className="text-link" href="#shop">Back to the shop</a></p>
      </div>
    </section>
  )
}

function Contact() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(business.email)
    } catch {
      // Older browsers: fall back to a hidden text field.
      const t = document.createElement('textarea')
      t.value = business.email
      document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove()
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="view">
      <div className="container narrow page-text">
        <h1>Contact</h1>
        <p className="page-text__lead">Questions, orders or custom work? Send an email.</p>
        <div className="email-row">
          {/* mailto: opens the visitor's email app */}
          <a className="email" href={`mailto:${business.email}`}>{business.email} <Arrow /></a>
          <button className="copy-btn" onClick={copy} aria-live="polite">
            {copied ? 'Copied ✓' : 'Copy'}
          </button>
        </div>
        <div className="contact-social">
          <p>Follow along</p>
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const view = useView()
  const [open, setOpen] = useState(null)

  return (
    <>
      <Header view={view} />
      <main key={view} className="main">
        {view === 'shop' && <Shop onOpen={setOpen} />}
        {view === 'about' && <About />}
        {view === 'contact' && <Contact />}
        {view === 'thanks' && <Thanks />}
      </main>
      <ProductModal product={open} onClose={() => setOpen(null)} />
      <footer className="footer">
        <div className="container footer__inner">
          <span className="brand"><TreeMark size={16} /> Riverside Woodworks RVA</span>
          <div className="footer__right">
            <SocialLinks />
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </footer>
    </>
  )
}
