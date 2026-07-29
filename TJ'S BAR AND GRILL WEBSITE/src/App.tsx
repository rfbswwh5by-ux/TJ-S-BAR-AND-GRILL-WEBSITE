import { useState, useEffect } from 'react'
import {
  restaurant,
  hours,
  menu,
  reviews,
  reviewSummary,
  photos,
  getOpenStatus,
} from './data'
import './App.css'

const logoSrc = '/images/TJ_BAR_AND_GRILL_LOGO.png'

function useRoute() {
  const [route, setRoute] = useState(window.location.hash.replace('#', '') || 'home')
  useEffect(() => {
    const handler = () => setRoute(window.location.hash.replace('#', '') || 'home')
    window.addEventListener('hashchange', handler)
    return () => window.removeEventListener('hashchange', handler)
  }, [])
  return route
}

const SECTION_IDS = ['hours', 'photos', 'reviews', 'location']

function navigate(path: string) {
  const current = window.location.hash.replace('#', '') || 'home'
  if (current === path) {
    if (SECTION_IDS.includes(path)) {
      document.getElementById(path)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo(0, 0)
    }
    return
  }
  window.location.hash = path
  if (!SECTION_IDS.includes(path)) {
    window.scrollTo(0, 0)
  }
}

function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => {
        if (i < full) return <span key={i} className="star star-full" style={{ fontSize: size }}>★</span>
        if (i === full && half) return <span key={i} className="star star-half" style={{ fontSize: size }}>★</span>
        return <span key={i} className="star star-empty" style={{ fontSize: size }}>★</span>
      })}
    </span>
  )
}

function OpenStatus() {
  const [status, setStatus] = useState(getOpenStatus())

  useEffect(() => {
    const id = setInterval(() => setStatus(getOpenStatus()), 60_000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={`open-badge ${status.isOpen ? 'is-open' : 'is-closed'}`}>
      <span className={`status-dot ${status.isOpen ? 'dot-open' : 'dot-closed'}`} />
      <strong>{status.statusText}</strong>
      {status.nextText && <span className="status-next">· {status.nextText}</span>}
    </div>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const links = [
    { label: 'Home', path: 'home' },
    { label: 'Menu', path: 'menu' },
    { label: 'Vodka', path: 'vodka' },
    { label: 'Hours', path: 'hours' },
    { label: 'Photos', path: 'photos' },
    { label: 'Reviews', path: 'reviews' },
    { label: 'Visit', path: 'location' },
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <a href="#home" className="navbar-logo" onClick={(e) => { e.preventDefault(); setOpen(false); navigate('home') }}>
          <img src={logoSrc} alt="TJ's Bar & Grill" className="navbar-logo-img" />
        </a>
        <button
          className={`menu-toggle ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span></span><span></span><span></span>
        </button>
        <ul className={`navbar-links ${open ? 'open' : ''}`}>
          {links.map((l) => (
            <li key={l.path}>
              <a href={`#${l.path}`} onClick={(e) => { e.preventDefault(); setOpen(false); navigate(l.path) }}>{l.label}</a>
            </li>
          ))}
          <li className="navbar-call">
            <a href={`tel:${restaurant.phone.replace(/[^0-9]/g, '')}`}>Call Us</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

function PhotoPlaceholder({ label, className }: { label?: string; className?: string }) {
  return (
    <div className={`photo-placeholder ${className ?? ''}`}>
      <div className="photo-placeholder-inner">
        <span className="photo-placeholder-icon">TJ'S PHOTO</span>
        <span className="photo-placeholder-text">Add Picture Here</span>
        {label && <span className="photo-placeholder-label">{label}</span>}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <header id="top" className="hero">
      <div className="hero-overlay" />
      <div className="hero-content">
        <img src={logoSrc} alt="TJ's Bar & Grill" className="hero-logo" />
        <OpenStatus />
        <p className="hero-tagline">{restaurant.tagline}</p>
        <div className="hero-meta">
          <div className="hero-rating">
            <Stars rating={restaurant.rating} size={20} />
            <span className="hero-rating-text">{restaurant.rating} ({restaurant.reviewCount} reviews)</span>
          </div>
          <span className="hero-divider">·</span>
          <span>{restaurant.type}</span>
          <span className="hero-divider">·</span>
          <span>{restaurant.priceRange}</span>
        </div>
        <div className="hero-highlights">
          {restaurant.highlights.map((h) => (
            <span key={h} className="highlight-chip">{h}</span>
          ))}
        </div>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => navigate('menu')}>View Menu</button>
          <button className="btn btn-outline" onClick={() => navigate('location')}>Find Us</button>
        </div>
      </div>
      <div className="hero-scroll">
        <span className="scroll-arrow" />
      </div>
    </header>
  )
}

function InfoBar() {
  return (
    <section className="infobar">
      <div className="infobar-inner">
        <div className="infobar-item">
          <span className="infobar-icon">🍔</span>
          <div><strong>Fresh Food</strong><span>Never frozen</span></div>
        </div>
        <div className="infobar-item">
          <span className="infobar-icon">🎮</span>
          <div><strong>Games & Pool</strong><span>Plenty to play</span></div>
        </div>
        <div className="infobar-item">
          <span className="infobar-icon">🎵</span>
          <div><strong>Live Music</strong><span>Great atmosphere</span></div>
        </div>
        <div className="infobar-item">
          <span className="infobar-icon">🍸</span>
          <div><strong>Cocktails</strong><span>Great selection</span></div>
        </div>
      </div>
    </section>
  )
}

function PriceRow({ name, price, detail, tag }: { name: string; price?: string; detail?: string; tag?: string }) {
  return (
    <div className="price-row">
      <span className="price-name">
        {name}
        {detail && <span className="price-detail">{detail}</span>}
        {tag && <span className="item-tag">{tag}</span>}
      </span>
      {price && <span className="price-val">{price}</span>}
    </div>
  )
}

function MenuPage() {
  const [activeTab, setActiveTab] = useState<'food' | 'drinks'>('food')

  const foodCats = [
    { id: 'burgers', label: 'Burgers' },
    { id: 'wings', label: 'Wings' },
    { id: 'favorites', label: 'Favorites' },
    { id: 'deals', label: '$10 Deals' },
  ]
  const drinkCats = [
    { id: 'beer', label: 'Draft Beer' },
    { id: 'cocktails', label: 'Cocktails' },
    { id: 'signature', label: 'Signature' },
  ]
  const cats = activeTab === 'food' ? foodCats : drinkCats

  const scrollTo = (id: string) => {
    document.getElementById(`m-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="page menu-page">
      <div className="page-header">
        <span className="section-eyebrow">The Menu</span>
        <h1 className="page-title">What We're Serving</h1>
        <p className="section-sub">Fresh, made-to-order food · Kitchen closes at 9:00 PM</p>
      </div>

      <div className="menu-controls">
        <div className="menu-tabs">
          <button
            className={`menu-tab ${activeTab === 'food' ? 'active' : ''}`}
            onClick={() => setActiveTab('food')}
          >
            Food
          </button>
          <button
            className={`menu-tab ${activeTab === 'drinks' ? 'active' : ''}`}
            onClick={() => setActiveTab('drinks')}
          >
            Drinks
          </button>
        </div>
        <div className="menu-cats">
          {cats.map((c) => (
            <button key={c.id} className="menu-cat-pill" onClick={() => scrollTo(c.id)}>
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'food' && (
        <div className="menu-flow">
          <section className="menu-section" id="m-burgers">
            <div className="menu-section-head">
              <h2 className="menu-section-title">Burgers</h2>
              <p className="menu-section-note">{menu.burgers.note}</p>
            </div>
            <div className="menu-items">
              {menu.burgers.items.map((item) => (
                <PriceRow key={item.name + (item.detail ?? '')} {...item} />
              ))}
            </div>
            <div className="menu-featured">
              <span className="menu-featured-tag">{menu.burgers.featured.label}</span>
              <div className="menu-featured-row">
                <div>
                  <span className="menu-featured-name">{menu.burgers.featured.name}</span>
                  <p className="menu-featured-desc">{menu.burgers.featured.desc}</p>
                </div>
                <span className="menu-featured-price">{menu.burgers.featured.price}</span>
              </div>
            </div>
            <div className="menu-addons">
              <span className="menu-addons-label">Add-Ons</span>
              <div className="menu-addons-row">
                {menu.burgers.addons.map((a) => (
                  <span key={a.name} className="menu-addon-chip">
                    {a.name} <em>{a.price}</em>
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="menu-section" id="m-wings">
            <div className="menu-section-head">
              <h2 className="menu-section-title">Wings</h2>
              <p className="menu-section-note">Choose your size and flavor</p>
            </div>
            <div className="menu-items">
              {menu.wings.sizes.map((s) => (
                <PriceRow key={s.name} name={s.name} price={s.price} />
              ))}
            </div>
            <div className="menu-flavors">
              <span className="menu-addons-label">Flavors</span>
              <div className="menu-addons-row">
                {menu.wings.flavors.map((f) => (
                  <span key={f} className="menu-flavor-chip">{f}</span>
                ))}
              </div>
            </div>
          </section>

          <section className="menu-section" id="m-favorites">
            <div className="menu-section-head">
              <h2 className="menu-section-title">Other Favorites</h2>
            </div>
            <div className="menu-items">
              {menu.favorites.items.map((item) => (
                <PriceRow key={item.name} name={item.name} price={item.price} tag={'tag' in item ? item.tag : undefined} />
              ))}
            </div>
          </section>

          <section className="menu-section" id="m-deals">
            <div className="menu-section-head">
              <h2 className="menu-section-title">$10 Deals</h2>
              <p className="menu-section-note">{menu.deals.note}</p>
            </div>
            <div className="menu-items">
              {menu.deals.items.map((item) => (
                <PriceRow key={item.name} name={item.name} price={item.price} detail={'detail' in item ? item.detail : undefined} />
              ))}
            </div>
          </section>
        </div>
      )}

      {activeTab === 'drinks' && (
        <div className="menu-flow">
          <section className="menu-section" id="m-beer">
            <div className="menu-section-head">
              <h2 className="menu-section-title">Draft Beer</h2>
              <p className="menu-section-note">8 beers on tap</p>
            </div>
            <div className="menu-beer-grid">
              {menu.beer.items.map((b) => (
                <span key={b} className="menu-beer-item">{b}</span>
              ))}
            </div>
          </section>

          <section className="menu-section" id="m-cocktails">
            <div className="menu-section-head">
              <h2 className="menu-section-title">Margaritas &amp; Cocktails</h2>
            </div>
            <div className="menu-items">
              {menu.cocktails.items.map((item) => (
                <PriceRow key={item.name} name={item.name} price={item.price} />
              ))}
            </div>
          </section>

          <section className="menu-section" id="m-signature">
            <div className="menu-section-head">
              <h2 className="menu-section-title">Signature Drinks</h2>
            </div>
            <div className="menu-sig-grid">
              {menu.signature.items.map((item) => (
                <div key={item.name} className="menu-sig-item">
                  <div className="menu-sig-top">
                    <span className="menu-sig-name">{item.name}</span>
                    <span className="menu-sig-price">{item.price}</span>
                  </div>
                  {'desc' in item && item.desc && <p className="menu-sig-desc">{item.desc}</p>}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}

function VodkaBanner() {
  return (
    <section className="vodka-banner">
      <div className="vodka-banner-inner">
        <div className="vodka-banner-content">
          <span className="vodka-banner-eyebrow">Our Own Brand</span>
          <h2 className="vodka-banner-title">TJ's Signature Vodka</h2>
          <p className="vodka-banner-text">
            Handcrafted, premium vodka bottled right here under our own label.
            Come taste the difference.
          </p>
          <button className="btn btn-vodka-cta" onClick={() => navigate('vodka')}>
            Explore Our Vodka
            <span className="vodka-cta-arrow">→</span>
          </button>
        </div>
        <div className="vodka-banner-bottle">
          <PhotoPlaceholder label="Vodka Bottle" />
        </div>
      </div>
    </section>
  )
}

function VodkaPage() {
  const bottles = [
    { name: 'Bottle 1', desc: 'Description coming soon' },
    { name: 'Bottle 2', desc: 'Description coming soon' },
    { name: 'Bottle 3', desc: 'Description coming soon' },
  ]

  return (
    <div className="page vodka-page">
      <div className="page-header">
        <span className="section-eyebrow">Our Own Brand</span>
        <h1 className="page-title">TJ's Signature Vodka</h1>
        <p className="section-sub">Premium vodka, crafted under our own label</p>
      </div>
      <p className="vodka-intro">
        We're proud to bottle our own brand of vodka. Check back soon as we add
        our full lineup of bottles with tasting notes and descriptions.
      </p>
      <div className="vodka-grid">
        {bottles.map((b) => (
          <div key={b.name} className="vodka-card">
            <PhotoPlaceholder label={b.name} className="vodka-card-photo" />
            <div className="vodka-card-body">
              <h3 className="vodka-card-title">{b.name}</h3>
              <p className="vodka-card-desc">{b.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function MenuPreview() {
  return (
    <section className="section menu-preview-section">
      <div className="section-header">
        <span className="section-eyebrow">The Menu</span>
        <h2 className="section-title">What We're Serving</h2>
        <p className="section-sub">Fresh, made-to-order food · Kitchen closes at 9:00 PM</p>
      </div>
      <div className="menu-preview-grid">
        {[
          { title: 'Burgers', desc: 'Smash burgers, bacon BBQ, jalapeño & more', path: 'menu' },
          { title: 'Wings', desc: 'BBQ, Buffalo, Garlic Parmesan, Habanero', path: 'menu' },
          { title: 'Other Favorites', desc: 'Philly cheesesteak, queso, salads & more', path: 'menu' },
          { title: '$10 Deals', desc: 'Wraps, quesadillas, taco rolls', path: 'menu' },
          { title: 'Draft Beer', desc: '8 beers on tap', path: 'menu' },
          { title: 'Cocktails', desc: 'Margaritas, signature drinks & more', path: 'menu' },
        ].map((cat) => (
          <button key={cat.title} className="menu-preview-card" onClick={() => navigate(cat.path)}>
            <PhotoPlaceholder label={cat.title} className="menu-preview-photo" />
            <div className="menu-preview-body">
              <h3 className="menu-preview-title">{cat.title}</h3>
              <p className="menu-preview-desc">{cat.desc}</p>
              <span className="menu-preview-link">View Menu →</span>
            </div>
          </button>
        ))}
      </div>
      <div className="menu-preview-cta">
        <button className="btn btn-primary" onClick={() => navigate('menu')}>View Full Menu</button>
      </div>
    </section>
  )
}

function HoursSection() {
  const today = new Date().getDay()
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
  const todayName = dayNames[today]
  const [status] = useState(getOpenStatus())

  return (
    <section id="hours" className="section hours-section">
      <div className="section-header">
        <span className="section-eyebrow">When We're Open</span>
 <h2 className="section-title">Hours</h2>
        <div className={`hours-status-badge ${status.isOpen ? 'is-open' : 'is-closed'}`}>
          <span className={`status-dot ${status.isOpen ? 'dot-open' : 'dot-closed'}`} />
          <strong>{status.statusText}</strong>
          {status.nextText && <span>— {status.nextText}</span>}
        </div>
      </div>
      <div className="hours-card">
        <ul className="hours-list">
          {hours.map((h) => {
            const isToday = h.day === todayName
            const isClosed = h.label === 'Closed'
            return (
              <li key={h.day} className={`hours-row ${isToday ? 'is-today' : ''} ${isClosed ? 'is-closed' : ''}`}>
                <span className="hours-day">
                  {h.day}
                  {isToday && <span className="today-badge">Today</span>}
                </span>
                <span className={`hours-time ${isClosed ? 'closed-label' : ''}`}>{h.label}</span>
              </li>
            )
          })}
        </ul>
        <p className="hours-kitchen-note">Kitchen closes at 9:00 PM</p>
      </div>
    </section>
  )
}

function PhotosSection() {
  return (
    <section id="photos" className="section photos-section">
      <div className="section-header">
        <span className="section-eyebrow">Photos</span>
        <h2 className="section-title">A Look Inside</h2>
        <p className="section-sub">Great food, great drinks, great times.</p>
      </div>
      <div className="photo-grid">
        {photos.map((p, i) => (
          <div key={i} className="photo-tile">
            <PhotoPlaceholder label={p.caption} />
          </div>
        ))}
      </div>
    </section>
  )
}

function ReviewsSection() {
  return (
    <section id="reviews" className="section reviews-section">
      <div className="section-header">
        <span className="section-eyebrow">Reviews</span>
        <h2 className="section-title">What People Say</h2>
        <div className="reviews-summary">
          <span className="reviews-rating-big">{restaurant.rating}</span>
          <Stars rating={restaurant.rating} size={18} />
          <span className="reviews-count">{restaurant.reviewCount} Google reviews</span>
        </div>
      </div>
      <p className="reviews-ai-summary">{reviewSummary}</p>
      <div className="reviews-grid">
        {reviews.map((r, i) => (
          <div key={i} className="review-card">
            <div className="review-top">
              <div className="review-avatar">G</div>
              <div>
                <div className="review-author">Google Review</div>
                <div className="review-date">Recent</div>
              </div>
            </div>
            <Stars rating={r.rating} size={14} />
            <p className="review-text">"{r.text}"</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function LocationSection() {
  return (
    <section id="location" className="section location-section">
      <div className="section-header">
        <span className="section-eyebrow">Visit Us</span>
        <h2 className="section-title">Find TJ's</h2>
      </div>
      <div className="location-grid">
        <div className="location-info">
          <div className="location-detail">
            <span className="location-icon">📍</span>
            <div>
              <strong>Address</strong>
              <p>{restaurant.address}</p>
            </div>
          </div>
          <div className="location-detail">
            <span className="location-icon">📞</span>
            <div>
              <strong>Phone</strong>
              <p><a href={`tel:${restaurant.phone.replace(/[^0-9]/g, '')}`}>{restaurant.phone}</a></p>
            </div>
          </div>
          <div className="location-detail">
            <span className="location-icon">🕒</span>
            <div>
              <strong>Hours</strong>
              <p>Tues–Thurs 11:30 AM–11 PM<br />Fri 11:30 AM–1:30 AM<br />Sat 4:00 PM–1:30 AM<br />Sun–Mon Closed</p>
            </div>
          </div>
          <a href={restaurant.mapUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary location-btn">
            Get Directions
          </a>
        </div>
        <div className="location-map">
          <iframe
            title="TJ's Bar & Grill location"
            src={restaurant.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <img src={logoSrc} alt="TJ's Bar & Grill" className="footer-logo" />
        <p className="footer-tagline">{restaurant.tagline}</p>
        <p className="footer-copy">© {new Date().getFullYear()} TJ's Bar & Grill · {restaurant.address}</p>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <Hero />
      <InfoBar />
      <VodkaBanner />
      <MenuPreview />
      <HoursSection />
      <PhotosSection />
      <ReviewsSection />
      <LocationSection />
    </>
  )
}

export default function App() {
  const route = useRoute()
  const isSection = SECTION_IDS.includes(route)
  const pageRoute = isSection ? 'home' : route

  useEffect(() => {
    if (isSection) {
      requestAnimationFrame(() => {
        document.getElementById(route)?.scrollIntoView({ behavior: 'smooth' })
      })
    }
  }, [route, isSection])

  return (
    <>
      <Navbar />
      {pageRoute === 'menu' ? <MenuPage /> : pageRoute === 'vodka' ? <VodkaPage /> : <HomePage />}
      <Footer />
    </>
  )
}
