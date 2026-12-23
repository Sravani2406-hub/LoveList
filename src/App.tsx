import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import heroPortrait from './assets/vithika-official-youtube.jpg'
import {
  ArrowRight, Heart, Camera, Menu, Search, X, MapPin,
  CalendarDays, Sparkles, Mail, ArrowUpRight
} from 'lucide-react'
import './App.css'

const brands = [
  { id: 1, name: 'House of Aavya', category: 'Designer Fashion', location: 'Hyderabad', price: '₹₹₹', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', note: 'Contemporary Indian silhouettes', featured: true },
  { id: 2, name: 'Mehr & Moti', category: 'Jewellery', location: 'Mumbai', price: '₹₹', image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85', note: 'Jewellery made to become heirlooms', featured: true },
  { id: 3, name: 'The Loom Atelier', category: 'Handlooms & Textiles', location: 'Chennai', price: '₹₹₹', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85', note: 'Weaves, stories and slow craft', featured: true },
  { id: 4, name: 'Pahari Bloom', category: 'Home & Lifestyle', location: 'New Delhi', price: '₹₹', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85', note: 'Objects for considered homes', featured: false },
  { id: 5, name: 'Gulabi Project', category: 'Accessories', location: 'Jaipur', price: '₹₹', image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=900&q=85', note: 'A modern ode to handcraft', featured: false },
  { id: 6, name: 'Nimri Kitchen', category: 'Gourmet Experiences', location: 'Hyderabad', price: '₹', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=85', note: 'Beautiful bites with a family history', featured: false },
]

const categories = [
  { name: 'Designer Fashion', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85' },
  { name: 'Jewellery', image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=900&q=85' },
  { name: 'Handlooms & Textiles', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85' },
  { name: 'Home & Lifestyle', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [liked, setLiked] = useState<number[]>(() => {
    try { return JSON.parse(localStorage.getItem('lovelist-liked') || '[]') } catch { return [] }
  })
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [modal, setModal] = useState<'quiz' | 'visitor' | 'exhibitor' | 'brand' | null>(null)
  const [selectedBrand, setSelectedBrand] = useState<(typeof brands)[0] | null>(null)
  const [toast, setToast] = useState('')
  const [quizStep, setQuizStep] = useState(0)
  const [exhibitorStep, setExhibitorStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => localStorage.setItem('lovelist-liked', JSON.stringify(liked)), [liked])
  useEffect(() => {
    setSubmitted(false)
    setQuizStep(0)
    setExhibitorStep(1)
  }, [modal])
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setModal(null)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  const toggleLike = (id: number) => {
    setLiked(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    setToast(liked.includes(id) ? 'Removed from My LoveList' : 'Saved to My LoveList')
    window.setTimeout(() => setToast(''), 1800)
  }

  const openBrand = (brand: (typeof brands)[0]) => {
    setSelectedBrand(brand)
    setModal('brand')
  }

  const visibleBrands = brands.filter(b =>
    (category === 'All' || b.category === category) &&
    (b.name.toLowerCase().includes(search.toLowerCase()) || b.category.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="app">
      <header className="nav">
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={22} /></button>
        <a className="wordmark" href="#top">Love<span>List</span><Heart size={12} fill="currentColor" /></a>
        <nav className="nav-links" aria-label="Main navigation">
          <a href="#story">Our Story</a>
          <a href="#edits">The Edits</a>
          <a href="#brands">Discover Brands</a>
          <a href="#diaries">Diaries</a>
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Search brands" onClick={() => document.getElementById('brands')?.scrollIntoView({ behavior: 'smooth' })}><Search size={20} /></button>
          <button className="heart-button" aria-label="My LoveList" onClick={() => document.getElementById('lovelist')?.scrollIntoView({ behavior: 'smooth' })}>
            <Heart size={20} fill={liked.length ? 'currentColor' : 'none'} /><span>{liked.length}</span>
          </button>
          <button className="exhibitor-link" onClick={() => setModal('exhibitor')}>Become an Exhibitor</button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="mobile-menu" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}>
            <div className="mobile-menu-head"><a className="wordmark" href="#top" onClick={() => setMenuOpen(false)}>Love<span>List</span></a><button onClick={() => setMenuOpen(false)}><X /></button></div>
            {[
              ['Our Story', '#story'],
              ['The Edits', '#edits'],
              ['Discover Brands', '#brands'],
              ['LoveList Diaries', '#diaries'],
              ['My LoveList', '#lovelist'],
              ['Become an Exhibitor', '#top'],
              ['Contact', 'mailto:hello@lovelist.example'],
            ].map(([item, href]) => (
              <a
                key={item}
                href={href}
                onClick={() => {
                  setMenuOpen(false)
                  if (item === 'Become an Exhibitor') setModal('exhibitor')
                }}
              >
                {item}<ArrowRight size={17} />
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>An independent world of Indian creativity</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12 }}>For the love of<br /><em>beautiful things.</em></motion.h1>
            <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>A thoughtfully curated world of fashion, creativity, craftsmanship and meaningful connections.</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .35 }}>
              <a className="primary-button" href="#edits">Discover The LoveList <ArrowRight size={17} /></a>
              <button className="text-button" onClick={() => setModal('exhibitor')}>Become an Exhibitor</button>
            </motion.div>
          </div>
          <div className="hero-art">
            <div className="hero-frame">
              <img src={heroPortrait} alt="Vithika Sheru, official YouTube channel portrait" />
            </div>
            <div className="floating-note">handpicked with<br /><em>heart</em></div>
            <div className="flower-mark">✣</div>
            <div className="hero-swatch"><span /><span /><span /></div>
          </div>
        </section>

        <section className="notice-strip">
          <p><Sparkles size={15} /> Unofficial creative concept · Demo experience · No live registrations or payments</p>
        </section>

        <section className="story section" id="story">
          <div className="story-images">
            <img className="story-main" src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=85" alt="Indian craft and textiles" />
            <img className="story-small" src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=500&q=85" alt="Handcrafted detail" />
          </div>
          <div className="story-copy">
            <p className="eyebrow">The story behind LoveList</p>
            <h2>A gathering place for people who make, <em>create & care.</em></h2>
            <p>LoveList brings independent designers, thoughtful makers and curious visitors together for experiences that feel personal. It celebrates the human stories behind beautiful objects—and the connections that begin when creativity is shared.</p>
            <p className="founder-label">Inspired by a founder’s world of DIY, fashion, art and meaningful celebration.</p>
            <a className="text-link" href="#diaries">Read our story <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="royal section" id="edits">
          <div className="scrapbook-head">
            <p className="eyebrow">Our first chapter</p>
            <h2>The Royal Edit</h2>
            <div className="event-meta"><span><CalendarDays size={16} /> 19–20 December 2026</span><span><MapPin size={16} /> The Address Convention, Hyderabad</span></div>
          </div>
          <div className="scrapbook-grid">
            <div className="scrap-main"><img src="https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=1000&q=85" alt="Royal Edit exhibition mood" /><span className="hand-label">a chapter of colour & craft</span></div>
            <div className="scrap-copy"><p className="chapter">Chapter One</p><h3>When tradition finds a new expression.</h3><p>The Royal Edit imagined a day where heirloom beauty met contemporary Indian style.</p><button className="text-link" onClick={() => setModal('visitor')}>Relive the Experience <ArrowRight size={16} /></button></div>
            <div className="scrap-small"><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85" alt="Fashion detail" /></div>
          </div>
        </section>

        <section className="discover section" id="brands">
          <div className="section-heading">
            <div><p className="eyebrow">Discover beautiful things</p><h2>Made with a story.</h2></div>
            <button className="text-link" onClick={() => setModal('quiz')}>Find your edit <ArrowRight size={16} /></button>
          </div>
          <div className="category-grid">
            {categories.map((c, i) => (
              <button className={`category-card category-${i}`} key={c.name} onClick={() => { setCategory(c.name); document.getElementById('brand-directory')?.scrollIntoView({ behavior: 'smooth' }) }}>
                <img src={c.image} alt="" /><span>{c.name}<ArrowUpRight size={18} /></span>
              </button>
            ))}
          </div>

          <div className="directory" id="brand-directory">
            <div className="directory-tools">
              <label className="search-box"><Search size={18} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search brands or categories" /></label>
              <div className="filter-row">
                {['All','Designer Fashion','Jewellery','Handlooms & Textiles','Home & Lifestyle','Accessories','Gourmet Experiences'].map(c =>
                  <button className={category === c ? 'active' : ''} key={c} onClick={() => setCategory(c)}>{c}</button>
                )}
              </div>
            </div>
            <div className="brand-grid">
              {visibleBrands.map(brand => (
                <motion.article className="brand-card" key={brand.id} layout>
                  <button className="brand-image" onClick={() => openBrand(brand)}>
                    <img src={brand.image} alt={brand.name} />
                    {brand.featured && <span className="featured-label">LoveList favourite</span>}
                  </button>
                  <div className="brand-info">
                    <div><p>{brand.category}</p><button className="brand-name" onClick={() => openBrand(brand)}>{brand.name}</button></div>
                    <button className={`like-button ${liked.includes(brand.id) ? 'liked' : ''}`} onClick={() => toggleLike(brand.id)} aria-label={`Save ${brand.name}`}><Heart size={19} fill={liked.includes(brand.id) ? 'currentColor' : 'none'} /></button>
                  </div>
                  <p className="brand-note">{brand.note}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="lovelist section" id="lovelist">
          <div className="lovelist-copy">
            <p className="eyebrow">My LoveList</p>
            <h2>Beautiful things deserve a little <em>heart.</em></h2>
            <p>Save discoveries, build a personal moodboard and plan which makers you will meet next.</p>
            {liked.length === 0 ? <div className="empty-love"><Heart size={24} /><p>Every beautiful collection begins with something you love.</p></div> :
              <div className="saved-strip">{brands.filter(b => liked.includes(b.id)).map(b => <button key={b.id} onClick={() => openBrand(b)}><img src={b.image} alt="" /><span>{b.name}</span></button>)}</div>}
          </div>
          <div className="moodboard" aria-label="My LoveList preview">
            <div className="mood-card mood-one"><img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=85" alt="" /></div>
            <div className="mood-card mood-two"><img src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=500&q=85" alt="" /></div>
            <div className="mood-heart"><Heart size={30} fill="currentColor" /></div>
            <p>My favourite discoveries</p>
          </div>
        </section>

        <section className="diaries section" id="diaries">
          <div className="section-heading"><div><p className="eyebrow">The LoveList Diaries</p><h2>Notes from a<br /><em>beautiful world.</em></h2></div><a className="text-link" href="#diaries">Explore all stories <ArrowRight size={16} /></a></div>
          <div className="diary-grid">
            <article><img src="https://images.unsplash.com/photo-1597983073493-88cd35cf93b0?auto=format&fit=crop&w=850&q=85" alt="Exhibition memories" /><p>Exhibition Memories · 5 min read</p><h3>Inside the making of The Royal Edit</h3></article>
            <article><img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=850&q=85" alt="Creative living" /><p>Creative Living · 3 min read</p><h3>A home dressed in flowers and feeling</h3></article>
            <article><img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=850&q=85" alt="Styling inspiration" /><p>Styling Inspiration · 4 min read</p><h3>The art of finding your own festive colour</h3></article>
          </div>
        </section>

        <section className="next-chapter">
          <p className="eyebrow">Our next chapter</p>
          <h2>Something beautiful is in the making.</h2>
          <p>Be the first to hear about what comes next.</p>
          <button className="primary-button" onClick={() => setModal('visitor')}>Register your interest <ArrowRight size={17} /></button>
        </section>

        <section className="newsletter">
          <div><p className="eyebrow">A little love in your inbox</p><h2>Notes from the LoveList.</h2></div>
          <form onSubmit={e => { e.preventDefault(); setToast('You’re on the LoveList!'); window.setTimeout(() => setToast(''), 2200) }}>
            <label><Mail size={18} /><input type="email" required placeholder="Your email address" /></label><button type="submit">Subscribe <ArrowRight size={16} /></button>
          </form>
        </section>
      </main>

      <footer>
        <div className="footer-brand"><a className="wordmark" href="#top">Love<span>List</span><Heart size={12} fill="currentColor" /></a><p>Handcrafted luxury.<br />Curated with love.</p></div>
        <div><h4>Explore</h4><a href="#story">Our Story</a><a href="#edits">The Edits</a><a href="#brands">Discover Brands</a></div>
        <div><h4>Connect</h4><button onClick={() => setModal('exhibitor')}>Become an Exhibitor</button><button onClick={() => setModal('visitor')}>Visitor Registration</button><a href="https://instagram.com" target="_blank"><Camera size={15} /> Instagram</a></div>
        <p className="copyright">© 2026 LoveList Concept · Unofficial prototype</p>
      </footer>

      <AnimatePresence>
        {modal && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={() => setModal(null)}>
            <motion.div className="modal" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }} onMouseDown={e => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setModal(null)} aria-label="Close"><X /></button>
              {modal === 'brand' && selectedBrand && <div className="brand-modal"><img src={selectedBrand.image} alt={selectedBrand.name} /><p className="eyebrow">{selectedBrand.category} · {selectedBrand.location}</p><h2>{selectedBrand.name}</h2><p>{selectedBrand.note}. This is a clearly labelled sample brand profile created for the LoveList demonstration.</p><div className="modal-actions"><button className="primary-button" onClick={() => toggleLike(selectedBrand.id)}><Heart size={17} fill={liked.includes(selectedBrand.id) ? 'currentColor' : 'none'} /> {liked.includes(selectedBrand.id) ? 'Saved' : 'Save to My LoveList'}</button><button className="text-button">Send an enquiry</button></div></div>}
              {modal === 'quiz' && <div className="quiz"><p className="eyebrow">Find your edit</p><h2>{['What draws you in?', 'What are you shopping for?', 'Choose your mood.'][quizStep]}</h2><div className="quiz-options">{[['Jewellery','Textiles','Fashion','Home objects'],['A celebration','A thoughtful gift','Something for me','A new discovery'],['Romantic','Classic','Playful','Minimal']][quizStep].map(o => <button key={o} onClick={() => quizStep < 2 ? setQuizStep(quizStep + 1) : setModal(null)}>{o}<ArrowRight size={16} /></button>)}</div>{quizStep === 2 && <p className="quiz-result">Your moodboard brings together: contemporary silhouettes, warm metals and handwoven details.</p>}</div>}
              {modal === 'visitor' && <div className="form-modal"><p className="eyebrow">Visitor registration</p><h2>Join the next chapter.</h2>{submitted ? <div className="success-state"><Heart size={32} /><h3>You’re on the LoveList</h3><p>Demo registration saved. No email has been sent.</p><button className="primary-button" onClick={() => setModal(null)}>Done</button></div> : <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }}><label>Full name<input required placeholder="Your name" /></label><label>Email address<input type="email" required placeholder="you@example.com" /></label><label>Number of guests<select><option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4+ guests</option></select></label><button className="primary-button" type="submit">Create my demo pass <ArrowRight size={17} /></button></form>}</div>}
              {modal === 'exhibitor' && <div className="form-modal exhibitor-modal"><p className="eyebrow">Exhibitor application</p><h2>Show us your beautiful creations.</h2><div className="progress"><span className={exhibitorStep >= 1 ? 'active' : ''}>01</span><span className={exhibitorStep >= 2 ? 'active' : ''}>02</span><span className={exhibitorStep >= 3 ? 'active' : ''}>03</span></div>{submitted ? <div className="success-state"><Heart size={32} /><h3>Application received</h3><p>Demo reference: LL-2026-1842</p><button className="primary-button" onClick={() => setModal(null)}>Close</button></div> : <form onSubmit={e => { e.preventDefault(); if (exhibitorStep < 3) setExhibitorStep(exhibitorStep + 1); else setSubmitted(true) }}>{exhibitorStep === 1 && <><label>Brand name<input required placeholder="Your brand name" /></label><label>Category<select><option>Designer Fashion</option><option>Jewellery</option><option>Handlooms & Textiles</option><option>Home & Lifestyle</option></select></label><label>Brand description<textarea required placeholder="Tell us what makes your work special" /></label></>}{exhibitorStep === 2 && <><label>Contact person<input required placeholder="Full name" /></label><label>Email<input type="email" required placeholder="brand@example.com" /></label><label>City<input required placeholder="City" /></label></>}{exhibitorStep === 3 && <><label>Preferred exhibition<select><option>The Royal Edit</option><option>Future chapter</option></select></label><label>Stall preference<select><option>Compact</option><option>Standard</option><option>Large</option></select></label><label>Special requirements<textarea placeholder="Accessibility, power or display needs" /></label></>}<div className="form-actions">{exhibitorStep > 1 && <button type="button" className="text-button" onClick={() => setExhibitorStep(exhibitorStep - 1)}>Back</button>}<button className="primary-button" type="submit">{exhibitorStep === 3 ? 'Submit application' : 'Continue'} <ArrowRight size={16} /></button></div></form>}</div>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>{toast && <motion.div className="toast" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}><Heart size={16} fill="currentColor" /> {toast}</motion.div>}</AnimatePresence>
    </div>
  )
}

export default App
