import { TreeMark } from './Icons.jsx'

const links = [
  { id: 'shop', label: 'Shop' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Header({ view }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#shop" className="brand" aria-label="Riverside Woodworks, shop">
          <TreeMark />
          <span>riverside woodworks</span>
        </a>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={view === l.id ? 'page' : undefined}>{l.label}</a>
          ))}
        </nav>
      </div>
    </header>
  )
}
