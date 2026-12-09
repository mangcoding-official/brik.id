import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import {
  Smartphone, Clock, Search, User, UserRound, ArrowRight, ArrowLeft, MessageCircle, Menu, X, ArrowUpRight, Plus, MapPin,
  Calculator, CalendarCheck, FlaskConical, Leaf, Mail, ShieldCheck, PaintRoller, Store,
} from 'lucide-react'
import { PRODUCTS, LOGOS, LOCATION_GROUPS, SOON, PHONE, EMAIL } from '../../data/content.js'
import { NAV_LINKS, LOGO_ROWS, SOLUTIONS_D, PROJECTS, REGIONS, PLANTS, FEATURES, CONTACTS, MARQUEE_WORDS } from './data.js'
import { InstagramIcon, LinkedinIcon } from './icons.jsx'
import { useMotion, useMedia } from './hooks.js'
import { motionOK } from '../../lib/env.js'
import { gsap, Flip, ScrollTrigger, setupPage } from './anim.js'
import MapD from './MapD.jsx'
import './d.css'

const cx = (...a) => a.filter(Boolean).join(' ')
const TEL = `tel:${PHONE.replace(/[^+\d]/g, '')}`

/* ------------------------------------------------------------------ NAV */
function Logo({ className }) {
  return (
    <a href="#d" className={cx('pd-logo', className)} aria-label="BRIK Mix, beranda">
      <span className="pd-logo__box">BRIK</span>
      <span className="pd-logo__tag" aria-hidden="true">READY-MIX</span>
    </a>
  )
}

function Header({ solid, onMenu }) {
  const nav = useRef(null)
  useLayoutEffect(() => {
    if (!solid || !motionOK()) return
    const tw = gsap.fromTo(nav.current, { yPercent: -100 }, { yPercent: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' })
    return () => { tw.kill(); gsap.set(nav.current, { clearProps: 'transform' }) }
  }, [solid])
  return (
    <header className="pd-header">
      <div className="pd-util">
        <div className="pd-util__grp">
          <a href={TEL} className="pd-util__it"><Smartphone aria-hidden="true" />{PHONE}</a>
          <span className="pd-util__it"><Clock aria-hidden="true" />Dispatch sentral · Senin – Minggu</span>
        </div>
        <div className="pd-util__grp pd-util__grp--r">
          <span className="pd-util__find">
            <span>Temukan Kami:</span>
            <a href="#d" aria-label="Instagram BRIK"><InstagramIcon /></a>
            <a href="#d" aria-label="LinkedIn BRIK"><LinkedinIcon /></a>
          </span>
          <button type="button" className="pd-util__lang">IND / ENG</button>
        </div>
      </div>
      <div ref={nav} className={cx('pd-nav', solid && 'is-solid')}>
        <div className="pd-nav__in">
          <Logo />
          <nav aria-label="Navigasi utama" className="pd-nav__links">
            {NAV_LINKS.map((l, i) => (
              <a key={l} href="#d" className={cx('pd-nav__a', i === 0 && 'is-active')} aria-current={i === 0 ? 'page' : undefined}>{l}<span className="pd-nav__bar" aria-hidden="true" /></a>
            ))}
          </nav>
          <div className="pd-nav__r">
            <button type="button" className="pd-nav__search" aria-label="Cari"><Search aria-hidden="true" /></button>
            <a href="#d" className="pd-btn pd-btn--portal">
              <UserRound className="pd-ic-wide" aria-hidden="true" />
              <span>Portal Pelanggan</span>
              <User className="pd-ic-std" aria-hidden="true" />
            </a>
            <button type="button" className="pd-nav__menu" aria-label="Buka menu" onClick={onMenu}><Menu aria-hidden="true" /></button>
          </div>
        </div>
      </div>
    </header>
  )
}

function MobileMenu({ open, onClose }) {
  const closeRef = useRef(null)
  const box = useRef(null)
  useLayoutEffect(() => {
    if (!open || !motionOK()) return
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from(box.current, { autoAlpha: 0, y: -12, duration: 0.35 })
        .from('.pd-menu__links a', { autoAlpha: 0, y: 24, duration: 0.5, stagger: 0.045 }, 0.05)
        .from('.pd-menu__foot', { autoAlpha: 0, duration: 0.4 }, 0.25)
    }, box)
    return () => ctx.revert()
  }, [open])
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])
  return (
    <div ref={box} className={cx('pd-menu', open && 'is-open')} role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open} inert={!open ? true : undefined}>
      <div className="pd-menu__top">
        <Logo />
        <button ref={closeRef} type="button" className="pd-nav__menu" aria-label="Tutup menu" onClick={onClose}><X aria-hidden="true" /></button>
      </div>
      <nav className="pd-menu__links" aria-label="Navigasi seluler">
        {NAV_LINKS.map((l, i) => (
          <a key={l} href="#d" onClick={onClose} className={cx(i === 0 && 'is-active')} style={{ '--i': i }}>{l}</a>
        ))}
      </nav>
      <div className="pd-menu__foot">
        <a href="#d" className="pd-btn pd-btn--yellow pd-btn--full" onClick={onClose}><span>Portal Pelanggan</span><User aria-hidden="true" /></a>
        <a href={TEL} className="pd-menu__tel"><Smartphone aria-hidden="true" />{PHONE}</a>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ HERO */
function Hero({ solid, onMenu }) {
  return (
    <section className="pd-hero" aria-label="Beranda">
      <div className="pd-hero__bg" aria-hidden="true"><img src="/images/hero.jpg" alt="" fetchPriority="high" /></div>
      <div className="pd-hero__shade" aria-hidden="true" />
      <div className="pd-hero__shade2" aria-hidden="true" />
      <Header solid={solid} onMenu={onMenu} />
      <div className="pd-hero__copy">
        <h1 className="pd-hero__h1 pd-in" style={{ '--d': '.15s' }}>Beton jujur untuk proyek yang tidak bisa menunggu.</h1>
        <p className="pd-hero__p pd-in" style={{ '--d': '.3s' }}>Tidak main kualitas, tidak kurang volume. Dari 10 batching plant, diantar armada milik BRIK Mix tepat di jam cor Anda.</p>
        <div className="pd-hero__btns pd-in" style={{ '--d': '.45s' }}>
          <a href="#kontak" className="pd-btn pd-btn--yellow pd-btn--hero"><span>Pesan Beton</span><ArrowRight className="pd-arrow" aria-hidden="true" /></a>
          <a href="#kontak" className="pd-btn pd-btn--ghost pd-btn--hero pd-btn--flip"><span>Konsultasi dengan Sales</span><MessageCircle aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ DIPERCAYA */
function Dipercaya() {
  return (
    <section className="pd-sec pd-trust" aria-labelledby="pd-trust-h">
      <h2 id="pd-trust-h" className="pd-h2 pd-trust__h" data-r="">47+ developer, kontraktor &amp; brand nasional mempercayakan betonnya kepada BRIK</h2>
      <ul className="pd-trust__grid" aria-label="Logo klien">
        {LOGOS.map((src, i) => (
          <li key={src} className="pd-trust__cell" data-r="" style={{ '--i': i % 6 }}><img src={src} alt={`Logo klien ${i + 1}`} loading="lazy" /></li>
        ))}
      </ul>
      <div className="pd-trust__rows" aria-hidden="true">
        {LOGO_ROWS.map((row, r) => (
          <div key={r} className={cx('pd-lrow', `pd-lrow--${r + 1}`)}>
            <div className="pd-lrow__track">
              {[0, 1].map((k) => (
                <div key={k} className="pd-lrow__set">
                  {row.map((l) => <div key={l.name} className="pd-lrow__logo"><img src={l.src} alt="" loading="lazy" /></div>)}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ KATALOG */
function Katalog() {
  const track = useRef(null)
  const [active, setActive] = useState(0)
  const step = () => {
    const el = track.current
    const a = el?.children[0], b = el?.children[1]
    return a && b ? b.offsetLeft - a.offsetLeft : 0
  }
  const onScroll = () => {
    const el = track.current
    const s = step()
    if (!el || !s) return
    const max = el.scrollWidth - el.clientWidth
    setActive(el.scrollLeft >= max - 4 ? PRODUCTS.length - 1 : Math.round(el.scrollLeft / s))
  }
  const dots = useRef(null)
  const first = useRef(true)
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    if (!motionOK()) return
    const els = dots.current.children
    const tw = gsap.fromTo(els, { width: (i, el) => el.offsetWidth }, { width: (i) => (i === active ? 24 : 8), duration: 0.3, ease: 'power2.out', clearProps: 'width' })
    return () => tw.kill()
  }, [active])
  const go = (i) => track.current?.scrollTo({ left: i * step(), behavior: 'smooth' })
  const nudge = (dir) => track.current?.scrollBy({ left: dir * step(), behavior: 'smooth' })
  return (
    <section className="pd-sec pd-kat" aria-labelledby="pd-kat-h">
      <div className="pd-head">
        <h2 id="pd-kat-h" className="pd-h2 pd-head__t" data-r="">Beton untuk setiap tahap proyek, dari pondasi hingga atap.</h2>
        <div className="pd-kat__ctl" data-r="">
          <div className="pd-kat__arrows">
            <button type="button" className="pd-circ pd-circ--line" aria-label="Produk sebelumnya" onClick={() => nudge(-1)}><ArrowLeft aria-hidden="true" /></button>
            <button type="button" className="pd-circ pd-circ--navy" aria-label="Produk berikutnya" onClick={() => nudge(1)}><ArrowRight aria-hidden="true" /></button>
          </div>
        </div>
      </div>
      <ul className="pd-kat__track" ref={track} onScroll={onScroll}>
        {PRODUCTS.map((p, i) => (
          <li key={p.idx} className="pd-pcard" data-r="" style={{ '--i': i }}>
            <a href="#d" className="pd-pcard__a" aria-label={`${p.title}. ${p.desc}`}>
              <div className="pd-pcard__img"><img src={p.img} alt="" loading="lazy" /></div>
              <div className="pd-pcard__shade" aria-hidden="true" />
              <div className="pd-pcard__in">
                <span className="pd-pcard__idx">{p.idx}</span>
                <div className="pd-pcard__info">
                  <span className="pd-tag">{p.tag}</span>
                  <div className="pd-pcard__row">
                    <div className="pd-pcard__txt">
                      <h3 className="pd-pcard__t">{p.title}</h3>
                      <p className="pd-pcard__d">{p.desc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>
      <div className="pd-dots" ref={dots} role="group" aria-label="Pilih produk">
        {PRODUCTS.map((p, i) => (
          <button key={p.idx} type="button" className={cx('pd-dot', i === active && 'is-on')} aria-label={`Produk ${i + 1}`} aria-pressed={i === active} onClick={() => go(i)} />
        ))}
      </div>
      <div className="pd-kat__more" data-r="">
        <a href="#d" className="pd-btn pd-btn--outline"><span>Lihat Katalog Lengkap</span><ArrowRight className="pd-arrow" aria-hidden="true" /></a>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ KOMITMEN */
const PROMISES = [
  ['01', 'Jujur, tidak bermain kualitas & volume', 'Beton jujur, mutu sesuai PO, dan volume tepat di setiap pengiriman.'],
  ['02', 'Tersedia beton low carbon', 'Menggunakan alternatif semen SCM yang ramah lingkungan untuk mengurangi jejak karbon.'],
  ['03', 'Jamin tiba di proyek on time', 'Penjadwalan mandiri, armada truk milik BRIK Mix, dan tim dispatch sentral dengan sistem otomatis.'],
]
function Komitmen() {
  return (
    <section className="pd-sec pd-kom" aria-labelledby="pd-kom-h">
      <div className="pd-kom__vis" data-r="">
        <div className="pd-kom__accent" aria-hidden="true" />
        <div className="pd-kom__photo"><img src="/images/fleet.jpg" alt="Truk mixer BRIK Mix menuang beton di lokasi proyek" loading="lazy" /></div>
        <div className="pd-kom__badge">
          <strong>On Time</strong>
          <span>Armada milik BRIK Mix &amp; dispatch sentral</span>
        </div>
      </div>
      <div className="pd-kom__body">
        <h2 id="pd-kom-h" className="pd-h2" data-r="">Tiga janji yang kami pegang di setiap truk.</h2>
        <ol className="pd-kom__list">
          {PROMISES.map(([n, t, d], i) => (
            <li key={n} className="pd-kom__it" data-r="" style={{ '--i': i }}>
              <span className="pd-kom__n" aria-hidden="true">{n}</span>
              <div className="pd-kom__txt"><h3>{t}</h3><p>{d}</p></div>
            </li>
          ))}
        </ol>
        <div className="pd-kom__btns" data-r="">
          <a href="#kontak" className="pd-btn pd-btn--red"><span>Pesan Beton</span><ArrowRight className="pd-arrow" aria-hidden="true" /></a>
          <a href="#d" className="pd-btn pd-btn--line"><span>Pelajari Lebih Lanjut</span><ArrowRight className="pd-arrow pd-ic-wide" aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ SOLUSI (accordion) */
// Accordion motion: one GSAP timeline per change, every tween has explicit end values and every
// inline style is cleared at the end, so the final state always equals the CSS state.
// desktop: flex-grow of the 4 cards · 390: card height · 768 (grid re-order): cross-fade.
const CONTENT = '.pd-panel__idx, .pd-panel__t, .pd-panel__d, .pd-chips, .pd-panel__link'
const SLIM = '.pd-panel__top, .pd-panel__st'
const mode = () => (window.matchMedia('(min-width: 1024px)').matches ? 'desk' : window.matchMedia('(max-width: 599px)').matches ? 'mob' : 'tab')

function Solusi() {
  const [active, setActive] = useState(0)
  const hoverable = useMedia('(hover: hover) and (min-width: 1024px)')
  const row = useRef(null)
  const timer = useRef(0)
  const tl = useRef(null)
  const pending = useRef(null) // { from: number[], prev: index, m: mode }

  const panels = () => [...row.current.querySelectorAll('.pd-panel')]
  const stop = () => {
    tl.current?.kill()
    tl.current = null
    gsap.set(row.current.querySelectorAll(`${CONTENT}, ${SLIM}, .pd-panel__big, .pd-panel__slim, .pd-panel__shade, .pd-panel__shade2`), { clearProps: 'opacity,visibility,transform' })
    gsap.set(row.current, { clearProps: 'opacity,visibility' })
  }

  const select = (i) => {
    clearTimeout(timer.current)
    if (i === active && !tl.current) return
    if (!motionOK()) { setActive(i); return }
    const m = mode()
    const ps = panels()
    // current (possibly mid-tween) sizes are the start values of the next tween
    const from = ps.map((p) => (m === 'desk' ? parseFloat(getComputedStyle(p).flexGrow) : p.offsetHeight))
    stop()
    if (m === 'tab') {
      // grid re-orders: fade the row out, swap, fade it back in (see layout effect)
      pending.current = { m, prev: active }
      tl.current = gsap.to(row.current, { autoAlpha: 0, y: 0, duration: 0.2, ease: 'power2.in', onComplete: () => setActive(i) })
      return
    }
    pending.current = { m, from, prev: active }
    setActive(i)
  }

  useLayoutEffect(() => {
    const pd = pending.current
    pending.current = null
    if (!pd || !motionOK()) return
    const ps = panels()
    const now = ps[active]
    const was = ps[pd.prev]
    const t = gsap.timeline({ onComplete: () => { stop(); ScrollTrigger.refresh() } })
    tl.current = t

    if (pd.m === 'tab') {
      t.fromTo(row.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.35, ease: 'power2.out' })
      t.fromTo(now.querySelectorAll(CONTENT), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power3.out' }, 0.05)
      return () => t.kill()
    }

    const prop = pd.m === 'desk' ? 'flexGrow' : 'height'
    gsap.set(ps, { clearProps: prop })
    const to = ps.map((p) => (prop === 'flexGrow' ? parseFloat(getComputedStyle(p).flexGrow) : p.offsetHeight))

    // 1 · old card's details fade out + slide down; new card's slim title/"+" fade out
    if (was && was !== now) {
      t.set(was.querySelector('.pd-panel__big'), { autoAlpha: 1 }, 0)
      t.fromTo(was.querySelectorAll(CONTENT), { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: 10, duration: 0.2, ease: 'power2.in' }, 0)
      t.set(was.querySelector('.pd-panel__big'), { autoAlpha: 0 }, 0.2)
    }
    t.set(now.querySelector('.pd-panel__slim'), { autoAlpha: 1 }, 0)
    t.fromTo(now.querySelectorAll(SLIM), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.2, ease: 'power2.in' }, 0)
    t.set(now.querySelector('.pd-panel__slim'), { autoAlpha: 0 }, 0.2)
    // 2 · sizes (one tween per card, same timing)
    ps.forEach((p, k) => t.fromTo(p, { [prop]: pd.from[k] }, { [prop]: to[k], duration: 0.7, ease: 'power3.inOut' }, 0.12))
    t.fromTo(now.querySelector('.pd-panel__shade'), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.inOut' }, 0.12)
    t.fromTo(now.querySelector('.pd-panel__shade2'), { opacity: 1 }, { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, 0.12)
    if (was && was !== now) {
      t.fromTo(was.querySelector('.pd-panel__shade'), { opacity: 1 }, { opacity: 0, duration: 0.7, ease: 'power2.inOut' }, 0.12)
      t.fromTo(was.querySelector('.pd-panel__shade2'), { opacity: 0 }, { opacity: 1, duration: 0.7, ease: 'power2.inOut' }, 0.12)
      // the card that closed gets its slim title / "+" back
      t.fromTo(was.querySelectorAll(SLIM), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, 0.55)
    }
    // 3 · new card's details fade up
    t.fromTo(now.querySelectorAll(CONTENT), { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power3.out' }, 0.5)
    // sizes back to CSS-driven (identical values) once done
    t.set(ps, { clearProps: prop })
    return () => t.kill()
  }, [active])

  useEffect(() => () => { clearTimeout(timer.current); tl.current?.kill() }, [])

  // hover with intent: 180ms, cancelled if the pointer leaves first; never collapses on leave
  const enter = (i) => {
    if (!hoverable) return
    clearTimeout(timer.current)
    timer.current = setTimeout(() => select(i), 180)
  }
  const leave = () => clearTimeout(timer.current)

  return (
    <section className="pd-sec pd-sol" aria-labelledby="pd-sol-h">
      <div className="pd-head pd-head--sub">
        <h2 id="pd-sol-h" className="pd-h2 pd-head__t" data-r="">Satu mitra beton untuk setiap jenis proyek.</h2>
        <p className="pd-head__sub" data-r="">Mutu, volume, dan jadwal suplai kami sesuaikan dengan karakter proyek Anda.</p>
      </div>
      <div className="pd-sol__row" ref={row}>
        {SOLUTIONS_D.map((s, i) => {
          const on = i === active
          return (
            <article key={s.idx} className={cx('pd-panel', on && 'is-on')} data-r="" onMouseEnter={() => enter(i)} onMouseLeave={leave}>
              <div className="pd-panel__img"><img src={s.img} alt="" loading="lazy" /></div>
              <div className="pd-panel__shade" aria-hidden="true" />
              <div className="pd-panel__shade2" aria-hidden="true" />
              <div className="pd-panel__big" aria-hidden={!on}>
                <span className="pd-panel__idx">{s.idx} / 04</span>
                <div className="pd-panel__info">
                  <h3 className="pd-panel__t">{s.title}</h3>
                  <p className="pd-panel__d">{s.desc}</p>
                  <ul className="pd-chips">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
                  <a href="#d" className="pd-panel__link" tabIndex={on ? 0 : -1}><span>Lihat Solusi</span><ArrowRight aria-hidden="true" /></a>
                </div>
              </div>
              <button type="button" className="pd-panel__slim" aria-expanded={on} aria-label={`${s.title}, tampilkan detail`} tabIndex={on ? -1 : 0} onClick={() => select(i)}>
                <span className="pd-panel__top">
                  <span className="pd-panel__sidx">{s.idx}</span>
                  <span className="pd-panel__plus"><Plus /></span>
                </span>
                <span className="pd-panel__st">{s.title}</span>
              </button>
            </article>
          )
        })}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ PROYEK */
function ProjectCard({ p, cls, i }) {
  return (
    <a href="#d" className={cx('pd-proj', cls)} data-r="" style={{ '--i': i }}>
      <div className="pd-proj__img"><img src={p.img} alt="" loading="lazy" /></div>
      <div className="pd-proj__shade" aria-hidden="true" />
      <div className="pd-proj__cap">
        <h3 className="pd-proj__t">{p.title}</h3>
        <span className="pd-proj__go" aria-hidden="true"><ArrowUpRight /></span>
      </div>
    </a>
  )
}
function Proyek() {
  return (
    <section className="pd-sec pd-pro" aria-labelledby="pd-pro-h">
      <div className="pd-head">
        <h2 id="pd-pro-h" className="pd-h2 pd-head__t" data-r="">Dicor oleh BRIK Mix, berdiri di seluruh Jabodetabek.</h2>
        <a href="#d" className="pd-link pd-link--pill" data-r=""><span>Semua Proyek</span><ArrowRight aria-hidden="true" /></a>
      </div>
      <div className="pd-pro__grid">
        <ProjectCard p={PROJECTS[0]} cls="pd-proj--big" i={0} />
        <div className="pd-pro__col">
          <div className="pd-pro__pair">
            <ProjectCard p={PROJECTS[1]} cls="pd-proj--sm" i={1} />
            <ProjectCard p={PROJECTS[2]} cls="pd-proj--sm" i={2} />
          </div>
          <ProjectCard p={PROJECTS[3]} cls="pd-proj--wide" i={3} />
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ BATCHING */
function Batching() {
  const [region, setRegion] = useState(REGIONS[0])
  const desk = useMedia('(min-width: 1024px)')
  const cols = desk ? 4 : 2
  const shown = (p) => region === REGIONS[0] || p.region === region
  const count = PLANTS.filter(shown).length
  const rest = count % cols
  const span = rest ? cols - rest : cols // CTA fills the rest of the last row, or takes its own row
  const grid = useRef(null)
  const flip = useRef(null)

  // GSAP Flip: every cell stays in the DOM (filtered ones get display:none), so leaving cards can
  // fade/scale out while the rest reflow; React only toggles classes.
  const choose = (r) => {
    if (r === region) return
    if (motionOK()) {
      flip.current?.tl?.progress(1)
      flip.current = { state: Flip.getState(grid.current.querySelectorAll('.pd-cell')), h0: grid.current.offsetHeight }
    }
    setRegion(r)
  }
  useLayoutEffect(() => {
    const f = flip.current
    if (!f || !f.state || !motionOK()) return
    const state = f.state
    f.state = null
    // absolute:true takes the cells out of flow -> hold the grid height and tween it old -> new,
    // so the sections below glide instead of jumping under the cards
    const h1 = grid.current.offsetHeight
    gsap.fromTo(grid.current, { height: Math.max(f.h0, h1) }, { height: h1, duration: 0.6, ease: 'power3.inOut', overwrite: true, clearProps: 'height' })
    f.tl = Flip.from(state, {
      targets: grid.current.querySelectorAll('.pd-cell'),
      duration: 0.6,
      ease: 'power3.inOut',
      absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.45, delay: 0.15, ease: 'power2.out' }),
      onLeave: (els) => gsap.fromTo(els, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0.92, duration: 0.3, ease: 'power2.in' }),
      onComplete: () => ScrollTrigger.refresh(), // page height changed
    })
    return () => f.tl?.progress(1)
  }, [region])

  const toMap = () => document.getElementById('peta')?.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto', block: 'start' })

  return (
    <section className="pd-sec pd-bat" id="plant" aria-labelledby="pd-bat-h">
      <div className="pd-head pd-head--sub">
        <h2 id="pd-bat-h" className="pd-h2 pd-head__t" data-r="">10 plant, dekat dengan proyek Anda</h2>
        <p className="pd-head__sub" data-r="">Pilih plant terdekat untuk waktu tempuh singkat dan beton yang tiba dengan workability terjaga.</p>
      </div>
      <div className="pd-bat__body">
        <div className="pd-bat__bar" data-r="">
          <div className="pd-bat__chips" role="group" aria-label="Filter wilayah">
            {REGIONS.map((r) => (
              <button key={r} type="button" className={cx('pd-fchip', r === region && 'is-on')} aria-pressed={r === region} onClick={() => choose(r)}>{r}</button>
            ))}
          </div>
          <a href="#d" className="pd-link pd-link--red"><span>Semua Plant</span><ArrowRight aria-hidden="true" /></a>
        </div>
        <ul className="pd-bat__grid" ref={grid} aria-live="polite">
          {PLANTS.map((p) => (
            <li key={p.name} className={cx('pd-cell', !shown(p) && 'is-out')} data-flip-id={p.name}>
              <div className="pd-reveal" data-r="">
                <article className="pd-plant">
                  <div className="pd-plant__img"><img src={p.img} alt={`Batching plant ${p.name}`} loading="lazy" /></div>
                  <div className="pd-plant__body">
                    <div className="pd-plant__txt"><h3>{p.name}</h3><p>{p.area}</p></div>
                    <span className="pd-plant__pin" aria-hidden="true"><MapPin /></span>
                  </div>
                </article>
              </div>
            </li>
          ))}
          <li className="pd-cell pd-cell--cta" data-flip-id="cta" data-span={span}>
            <div className="pd-reveal" data-r="">
              <div className="pd-batcta">
                <p className="pd-batcta__t">Lihat semua plant di peta</p>
                <button type="button" className="pd-batcta__go" aria-label="Lihat semua plant di peta" onClick={toMap}><ArrowRight aria-hidden="true" /></button>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ PETA */
function MousePointerIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4.1 12 6" /><path d="m5.1 8-2.9-.8" /><path d="m6 12-1.9 2" /><path d="M7.2 2.2 8 5.1" />
      <path d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z" />
    </svg>
  )
}
function Peta() {
  return (
    <section className="pd-sec pd-peta" id="peta" aria-labelledby="pd-peta-h">
      <div className="pd-head">
        <h2 id="pd-peta-h" className="pd-h2 pd-head__t" data-r="">Jaringan batching plant BRIK, dari Jabodetabek hingga Bali.</h2>
        <div className="pd-peta__side" data-r="">
          <ul className="pd-legend">
            <li><i className="is-red" />10 Plant Aktif</li>
            <li><i />5 Coming Soon</li>
          </ul>
          <p className="pd-peta__hint pd-peta__hint--top"><MousePointerIcon />Arahkan kursor ke pin untuk melihat foto &amp; alamat plant</p>
        </div>
      </div>
      <div className="pd-peta__body" data-r="">
        <MapD />
        <p className="pd-peta__hint pd-peta__hint--bot">
          <span className="pd-hint-hover">Arahkan kursor ke pin untuk melihat foto &amp; alamat plant</span>
          <span className="pd-hint-touch">Ketuk pin untuk melihat foto &amp; alamat plant</span>
        </p>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ KENAPA */
const FEAT_ICON = { calculator: Calculator, calendar: CalendarCheck, flask: FlaskConical, leaf: Leaf }
function Kenapa() {
  return (
    <section className="pd-sec pd-why" aria-labelledby="pd-why-h">
      <h2 id="pd-why-h" className="pd-h2 pd-why__h" data-r="">Kenapa pesan beton di BRIK?</h2>
      <ul className="pd-why__grid">
        {FEATURES.map((f, i) => {
          const Ic = FEAT_ICON[f.icon]
          return (
            <li key={f.title} className="pd-feat" data-r="" style={{ '--i': i }}>
              <div className="pd-feat__top">
                <span className="pd-feat__ic" aria-hidden="true"><Ic /></span>
                <div className="pd-feat__txt"><h3>{f.title}</h3><p>{f.desc}</p></div>
              </div>
              <a href="#d" className="pd-link pd-link--red pd-feat__link"><span>{f.link}</span><ArrowRight aria-hidden="true" /></a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ MARQUEE */
function Marquee() {
  return (
    <section className="pd-mq" aria-label="Beton Jujur, Tiba On Time, Low Carbon, 10 Batching Plant">
      <div className="pd-mq__track" aria-hidden="true">
        {[0, 1].map((k) => (
          <div className="pd-mq__set" key={k}>
            {MARQUEE_WORDS.map((w, i) => (
              <span key={w} className="pd-mq__it"><span className={cx('pd-mq__w', i % 2 === 0 && 'is-alt')}>{w}</span><i className="pd-mq__dot" /></span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ KONTAK */
const CONTACT_ICON = { wa: MessageCircle, clock: Clock, user: UserRound, pin: MapPin }
function Kontak() {
  return (
    <section className="pd-sec pd-kon" id="kontak" aria-label="Kontak">
      <ul className="pd-kon__grid">
        {CONTACTS.map((c, i) => {
          const Ic = CONTACT_ICON[c.icon]
          return (
            <li key={c.title} className="pd-kon__it" data-r="" style={{ '--i': i }}>
              <span className="pd-kon__ic" aria-hidden="true"><Ic /></span>
              <div className="pd-kon__txt"><h3>{c.title}</h3><p>{c.desc}</p></div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/* ------------------------------------------------------------------ FOOTER */
function Socials() {
  return (
    <div className="pd-soc">
      <a href="#d" aria-label="Instagram BRIK"><InstagramIcon /></a>
      <a href="#d" aria-label="LinkedIn BRIK"><LinkedinIcon /></a>
    </div>
  )
}
const FOOT_LINKS = ['Tentang Kami', 'Katalog Produk', 'Kalkulator Volume', 'Kebijakan Privasi']
const ALL_GROUPS = [...LOCATION_GROUPS, { name: 'Coming Soon', cities: SOON.map((s) => s.name), soon: true }]

function FooterBrand() {
  return (
    <div className="pd-ft__brand">
      <a href="#d" className="pd-logo pd-logo--ft" aria-label="BRIK Mix, beranda"><span className="pd-logo__box">BRIK</span></a>
      <p className="pd-ft__desc">BRIK menyediakan semua bahan bangunan, mulai dari beton readymix hingga cat tembok, dengan harga terjangkau.</p>
      <div className="pd-ft__cat">
        <h3>Butuh Cat?</h3>
        <div className="pd-ft__catrow">
          <a href="#d" className="pd-ft__chip"><PaintRoller aria-hidden="true" />PaintPro</a>
          <a href="#d" className="pd-ft__chip"><Store aria-hidden="true" />Toko Cat 1</a>
        </div>
      </div>
    </div>
  )
}
function FooterContact() {
  return (
    <div className="pd-ft__kon">
      <h3 className="pd-ft__h">Hubungi Kami</h3>
      <a href={`mailto:${EMAIL}`} className="pd-ft__kl"><span className="pd-ft__kc"><Mail aria-hidden="true" /></span>{EMAIL}</a>
      <a href={`https://wa.me/${PHONE.replace(/[^\d]/g, '')}`} className="pd-ft__kl"><span className="pd-ft__kc"><MessageCircle aria-hidden="true" /></span>{PHONE}</a>
      <div className="pd-ft__rule" aria-hidden="true" />
      <p className="pd-ft__reg">Terdaftar &amp; Diakui Oleh</p>
      <span className="pd-ft__komdigi"><ShieldCheck aria-hidden="true" />KOMDIGI</span>
    </div>
  )
}
function FooterBottom() {
  return (
    <>
      <div className="pd-ft__rule pd-ft__rule--full" aria-hidden="true" />
      <div className="pd-ft__bot">
        <p className="pd-ft__copy">© 2026 BRIK · [Re]Constructing Construction</p>
        <div className="pd-ft__botr">
          <nav className="pd-ft__links" aria-label="Tautan footer">{FOOT_LINKS.map((l) => <a key={l} href="#d">{l}</a>)}</nav>
          <Socials />
        </div>
      </div>
    </>
  )
}

// column layout of the location groups per breakpoint (Figma: 6 cols / 3 cols round-robin / 1 col)
function FooterStd({ cols }) {
  const sets = Array.from({ length: cols }, () => [])
  ALL_GROUPS.forEach((g, i) => sets[i % cols].push(g))
  return (
    <div className="pd-ft pd-ft--std">
      <div className="pd-ft__top">
        <div className="pd-ft__toprow">
          <FooterBrand />
          <FooterContact />
        </div>
        <div className="pd-ft__loc">
          <h3 className="pd-ft__h">Lokasi Produksi</h3>
          <div className="pd-ft__cols">
            {sets.map((set, c) => (
              <div key={c} className="pd-ft__col">
                {set.map((g) => (
                  <div key={g.name} className={cx('pd-ft__grp', g.soon && 'is-soon')}>
                    <h4>{g.name}</h4>
                    <ul>{g.cities.map((x) => <li key={x}><MapPin aria-hidden="true" /><span>{x}</span></li>)}</ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <FooterBottom />
    </div>
  )
}

const WIDE_COLS = [
  [['JABODETABEK · UTARA', LOCATION_GROUPS[0].cities], ['JABODETABEK · BARAT', LOCATION_GROUPS[1].cities]],
  [['JABODETABEK · SELATAN', LOCATION_GROUPS[2].cities], ['JABODETABEK · TIMUR', LOCATION_GROUPS[3].cities]],
  [['JAWA BARAT', LOCATION_GROUPS[4].cities], ['COMING SOON', SOON.map((s) => s.name), true]],
]
function FooterWide() {
  return (
    <div className="pd-ft pd-ft--wide">
      <div className="pd-ftw__top">
        <FooterBrand />
        <div className="pd-ftw__loc">
          <h3 className="pd-ft__h">Lokasi Produksi</h3>
          <div className="pd-ftw__cols">
            {WIDE_COLS.map((col, ci) => (
              <div key={ci} className="pd-ftw__col">
                {col.map(([name, cities, soon]) => (
                  <div key={name} className={cx('pd-ftw__grp', soon && 'is-soon')}>
                    <h4>{name}</h4>
                    <ul>{cities.map((x) => <li key={x}><MapPin aria-hidden="true" /><span>{x}</span>{soon && <em>SOON</em>}</li>)}</ul>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <FooterContact />
      </div>
      <FooterBottom />
    </div>
  )
}

function Footer() {
  const wide = useMedia('(min-width: 1600px)')
  const desk = useMedia('(min-width: 1024px)')
  const tab = useMedia('(min-width: 600px)')
  return (
    <footer className="pd-sec pd-foot">
      {wide ? <FooterWide /> : <FooterStd cols={desk ? 6 : tab ? 3 : 1} />}
    </footer>
  )
}

/* ------------------------------------------------------------------ PAGE */
export default function DesignD() {
  const root = useRef(null)
  const motion = useMotion()
  const [solid, setSolid] = useState(false)
  const [menu, setMenu] = useState(false)
  // GSAP: entrance, reveals, loops, sticky-nav trigger, hovers (reverted on unmount)
  useLayoutEffect(() => {
    if (!motion || !root.current) return
    return setupPage(root.current, { onSolid: setSolid })
  }, [motion])

  // without motion the sticky nav still works, via a plain scroll check
  useEffect(() => {
    if (motion) return
    let raf = 0
    const check = () => {
      raf = 0
      const hero = root.current?.querySelector('.pd-hero')
      if (hero) setSolid(window.scrollY > hero.offsetHeight - 120)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
      cancelAnimationFrame(raf)
    }
  }, [motion])

  const closeMenu = useRef(() => setMenu(false)).current

  return (
    <div ref={root} className="pd">
      <a href="#pd-main" className="pd-skip">Langsung ke konten</a>
      <Hero solid={solid} onMenu={() => setMenu(true)} />
      <MobileMenu open={menu} onClose={closeMenu} />
      <main id="pd-main">
        <Dipercaya />
        <Katalog />
        <Komitmen />
        <Solusi />
        <Proyek />
        <Batching />
        <Peta />
        <Kenapa />
        <Marquee />
        <Kontak />
      </main>
      <Footer />
    </div>
  )
}
