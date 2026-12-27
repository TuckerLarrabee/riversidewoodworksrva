import { useEffect, useRef, useState } from 'react'
import { Arrow } from './Icons.jsx'

export function ProductCard({ product, onOpen }) {
  const main = product.images[0]
  return (
    <button className="card" onClick={onOpen}>
      <div className={`card__media${main.cutout ? ' is-cutout' : ''}`}>
        <img src={main.src} alt={main.alt} loading="lazy" />
      </div>
      <div className="card__body">
        <p className="card__maker">Riverside Woodworks</p>
        <div className="card__row">
          <h3>{product.name}</h3>
          {product.price && <span className="card__price">{product.price}</span>}
        </div>
        {product.subtitle && <p className="card__meta">{product.subtitle}</p>}
      </div>
    </button>
  )
}

export function ProductModal({ product, onClose }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const d = ref.current
    if (product) { setActive(0); d.showModal() } else if (d.open) d.close()
  }, [product])


  return (
    <dialog
      ref={ref}
      className="modal"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      {product && (
        <div className="modal__inner">
          <button className="modal__close" onClick={onClose} aria-label="Close">×</button>
          <div className="modal__media">
            <div className={`modal__main${product.images[active].cutout ? ' is-cutout' : ''}`}>
              <img key={active} src={product.images[active].src} alt={product.images[active].alt} />
            </div>
            <div className="modal__thumbs">
              {product.images.map((img, i) => (
                <button
                  key={img.src}
                  className={i === active ? 'is-active' : ''}
                  onClick={() => setActive(i)}
                  aria-label={`Show photo ${i + 1}`}
                >
                  <img src={img.src} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div className="modal__info">
            <p className="card__maker">Riverside Woodworks</p>
            <h3>{product.name}</h3>
            {product.price && <p className="modal__price">{product.price}</p>}
            <p className="modal__desc">
              {[].concat(product.description).map((part, i) =>
                typeof part === 'string' ? part : (
                  <a key={i} className="text-link" href={part.href} target="_blank" rel="noreferrer">{part.text}</a>
                )
              )}
            </p>
            <ul className="modal__details">
              {product.details.map((d) => <li key={d}>{d}</li>)}
            </ul>
            {product.stripeLink ? (
              <a className="btn btn--buy" href={product.stripeLink}>Buy now <Arrow /></a>
            ) : (
              <button className="btn btn--buy" disabled>Coming soon</button>
            )}
            <p className="secure-note">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
              Secure checkout with Stripe
            </p>
          </div>
        </div>
      )}
    </dialog>
  )
}
