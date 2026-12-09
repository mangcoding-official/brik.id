import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { Menu, User, X } from 'lucide-react'
import { motionOK } from '../../lib/env.js'
import { NAV_LINKS } from './data.js'
import { gsap, ScrollTrigger, useBp, finePointer, lenisRef, scrollToY } from './lib.js'
import Hero from './sections/Hero.jsx'
import Trusted from './sections/Trusted.jsx'
import Blueprint from './sections/Blueprint.jsx'
import Spec from './sections/Spec.jsx'
import Catalog from './sections/Catalog.jsx'
import Process from './sections/Process.jsx'
import Solutions from './sections/Solutions.jsx'
import Interstitial from './sections/Interstitial.jsx'
import Projects from './sections/Projects.jsx'
import Editorial from './sections/Editorial.jsx'
import MapSection from './sections/MapSection.jsx'
import Network from './sections/Network.jsx'
import Footer from './sections/Footer.jsx'
import './e.css'

const LINK_TARGETS = ['#e-katalog', '#e-blueprint', '#e-proyek', '#e-cta', '#e-jaringan']

function Nav({ bp, onMenu }) {
  if (bp === 'xl') {
    return (
      <div className="nav__pill">
        <a href="#e-top" className="pe-logo pe-logo--xl" aria-label="BRIK beranda">BRIK</a>
        <ul className="nav__links">
          {NAV_LINKS.map((l, i) => (
            <li key={l}><a href={LINK_TARGETS[i]} className={i === 0 ? 'is-on' : ''} data-cursor="link">{i === 0 && <i className="nav__dot" />}{l}</a></li>
          ))}
        </ul>
        <a href="#e-cta" className="nav__portal nav__portal--xl" data-magnetic data-cursor="link"><i className="nav__dot" />Portal Pelanggan</a>
      </div>
    )
  }
  return (
    <div className="nav__bar">
      <a href="#e-top" className="pe-logo" aria-label="BRIK beranda">BRIK</a>
      {bp === 'lg' && (
        <ul className="nav__links">
          {NAV_LINKS.map((l, i) => <li key={l}><a href={LINK_TARGETS[i]} data-cursor="link">{l}</a></li>)}
        </ul>
      )}
      {bp === 'lg' ? (
        <a href="#e-cta" className="nav__portal" data-magnetic data-cursor="link">Portal Pelanggan</a>
      ) : (
        <div className="nav__right">
          {bp === 'md' && <a href="#e-cta" className="nav__portal nav__portal--y">Portal Pelanggan <User size={16} strokeWidth={2} /></a>}
          <button type="button" className="nav__menu" onClick={onMenu} aria-label="Buka menu" aria-expanded="false"><Menu size={20} strokeWidth={2} /></button>
        </div>
      )}
    </div>
  )
}

function MobileMenu({ open, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    lenisRef.current?.stop()
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    ref.current?.querySelector('button')?.focus()
    let ctx
    if (motionOK()) {
      ctx = gsap.context(() => {
        gsap.fromTo(ref.current, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'pe.inOut' })
        gsap.from(ref.current.querySelectorAll('.mm__links li'), { yPercent: 120, opacity: 0, duration: 0.8, ease: 'pe.out', stagger: 0.06, delay: 0.25 })
      })
    }
    return () => { ctx?.revert(); window.removeEventListener('keydown', key); lenisRef.current?.start() }
  }, [open, onClose])
  if (!open) return null
  return (
    <div ref={ref} className="mm" role="dialog" aria-modal="true" aria-label="Menu navigasi">
      <div className="mm__top">
        <span className="pe-logo">BRIK</span>
        <button type="button" className="nav__menu" onClick={onClose} aria-label="Tutup menu"><X size={20} strokeWidth={2} /></button>
      </div>
      <ul className="mm__links">
        {NAV_LINKS.map((l, i) => <li key={l}><a href={LINK_TARGETS[i]} onClick={onClose}><span>{String(i + 1).padStart(2, '0')}</span>{l}</a></li>)}
      </ul>
      <a href="#e-cta" className="nav__portal nav__portal--y mm__portal" onClick={onClose}>Portal Pelanggan <User size={16} strokeWidth={2} /></a>
    </div>
  )
}

export default function DesignE() {
  const root = useRef(null)
  const nav = useRef(null)
  const bp = useBp()
  const [menu, setMenu] = useState(false)
  const [loading, setLoading] = useState(() => motionOK())

  // in-page anchors: never touch location.hash (App uses #d / #e to pick the design)
  useEffect(() => {
    const el = root.current
    const click = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a || !el.contains(a)) return
      e.preventDefault()
      const id = a.getAttribute('href').slice(1)
      const t = id === 'e-top' ? 0 : document.getElementById(id)
      if (t !== null) setTimeout(() => scrollToY(t), 30)
    }
    el.addEventListener('click', click)
    return () => el.removeEventListener('click', click)
  }, [])

  // Lenis + global scroll UI (progress bar, hide-on-scroll nav)
  useEffect(() => {
    const el = root.current
    if (!motionOK()) {
      el.dataset.introDone = '1'
      return undefined
    }
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true })
    lenisRef.current = lenis
    if (el.querySelector('.pl')) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)
    const raf = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    const ctx = gsap.context(() => {
      gsap.fromTo('.pe-progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })
      let hidden = false
      let scrolled = false
      ScrollTrigger.create({
        start: 0, end: 'max',
        onUpdate: (self) => {
          const y = self.scroll()
          const sc = y > 60
          if (sc !== scrolled) {
            scrolled = sc
            const bar = nav.current?.querySelector('.nav__bar, .nav__pill')
            if (bar) gsap.to(bar, bar.classList.contains('nav__pill')
              ? { backgroundColor: sc ? 'rgba(22,28,45,0.86)' : 'rgba(22,28,45,1)', boxShadow: sc ? '0 16px 40px rgba(0,0,0,0.3)' : '0 0 0 rgba(0,0,0,0)', backdropFilter: sc ? 'blur(14px)' : 'blur(0px)', duration: 0.5 }
              : { backgroundColor: sc ? 'rgba(22,28,45,0.82)' : 'rgba(22,28,45,0)', backdropFilter: sc ? 'blur(14px)' : 'blur(0px)', duration: 0.5, ease: 'power2.out' })
          }
          const hide = self.direction > 0 && y > 400
          if (hide !== hidden) {
            hidden = hide
            gsap.to(nav.current, { yPercent: hide ? -130 : 0, duration: 0.6, ease: hide ? 'power3.in' : 'pe.out', overwrite: true })
          }
        },
      })
    }, el)

    // refresh pins/triggers once images and fonts have settled
    let to
    const refresh = () => { clearTimeout(to); to = setTimeout(() => ScrollTrigger.refresh(), 150) }
    const imgs = [...el.querySelectorAll('img')].filter((i) => !i.complete)
    imgs.forEach((i) => i.addEventListener('load', refresh, { once: true }))
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      clearTimeout(to)
      imgs.forEach((i) => i.removeEventListener('load', refresh))
      window.removeEventListener('load', refresh)
      ctx.revert()
      gsap.ticker.remove(raf)
      gsap.ticker.lagSmoothing(500, 33)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // breakpoint switch re-creates section animations; recompute positions after them
  useLayoutEffect(() => {
    if (motionOK()) ScrollTrigger.refresh()
  }, [bp])

  // preloader: mono counter, then a navy curtain wipes up into the hero intro
  useLayoutEffect(() => {
    if (!loading) return undefined
    const el = root.current
    window.scrollTo(0, 0)
    const counter = { v: 0 }
    const num = el.querySelector('.pl__num')
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setLoading(false)
          lenisRef.current?.start()
        },
      })
      tl.to(counter, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(3, '0') } })
        .to('.pl__bar i', { scaleX: 1, duration: 1.3, ease: 'power2.inOut' }, 0)
        .to('.pl__row', { yPercent: -120, opacity: 0, duration: 0.45, ease: 'power3.in' }, '+=0.05')
        .add(() => { el.dataset.introDone = '1'; el.dispatchEvent(new Event('pe:intro')) })
        .to('.pl', { yPercent: -100, duration: 0.85, ease: 'pe.inOut' }, '<')
    }, el)
    return () => ctx.revert()
  }, [loading])

  // custom cursor (fine pointers only) + magnetic buttons
  useEffect(() => {
    if (!motionOK() || !finePointer()) return undefined
    const el = root.current
    const dot = el.querySelector('.cur__dot')
    const ring = el.querySelector('.cur__ring')
    const label = ring.querySelector('span')
    el.classList.add('has-cursor')
    gsap.set([dot, ring], { xPercent: -50, yPercent: -50, opacity: 0 })
    const dx = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3' })
    const dy = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3' })
    const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' })
    const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' })
    let mode = ''
    let shown = false
    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      if (!shown) { shown = true; gsap.to([dot, ring], { opacity: 1, duration: 0.3 }) }
      const t = e.target.closest?.('[data-cursor], a, button')
      const m = t ? (t.dataset.cursor === 'view' && !e.target.closest('a, button') ? 'view' : 'link') : ''
      if (m !== mode) {
        mode = m
        ring.dataset.mode = m
        const S = { '': [36, 'rgba(255,255,255,0.55)', 'rgba(255,205,3,0)', 0], link: [64, '#FFCD03', 'rgba(255,205,3,0.08)', 0], view: [88, '#FFCD03', 'rgba(255,205,3,1)', 1] }[m]
        gsap.to(ring, { width: S[0], height: S[0], borderColor: S[1], backgroundColor: S[2], duration: 0.4, ease: 'power3.out', overwrite: 'auto' })
        gsap.to(label, { opacity: S[3], duration: 0.25, overwrite: 'auto' })
        gsap.to(dot, { scale: m === 'view' ? 0 : 1, duration: 0.25, overwrite: 'auto' })
      }
    }
    const leave = () => { shown = false; gsap.to([dot, ring], { opacity: 0, duration: 0.3 }) }
    window.addEventListener('mousemove', move)
    document.documentElement.addEventListener('mouseleave', leave)

    // hover micro-interactions (GSAP, delegated)
    const HOVERS = [
      ['.kt__card', (t, on) => [[t.querySelector('.kt__media img'), { scale: on ? 1.06 : 1, duration: 1.1, ease: 'pe.out' }], [t.querySelector('.kt__go'), { rotate: on ? 45 : 0, backgroundColor: on ? '#FFCD03' : '#FFFFFF', duration: 0.45, ease: 'power3.out' }]]],
      ['.pj__card', (t, on) => [[t.querySelector('.pj__media'), { scale: on ? 1.05 : 1, duration: 1.1, ease: 'pe.out' }], [t.querySelector('.pj__go'), { rotate: on ? 45 : 0, duration: 0.45, ease: 'power3.out' }]]],
      ['.so__panel', (t, on) => [[t.querySelector('.so__img'), { scale: on && !t.classList.contains('is-on') ? 1.06 : 1, duration: 1.1, ease: 'pe.out' }], [t.querySelector('.so__plus'), { rotate: on ? 90 : 0, duration: 0.45, ease: 'power3.out' }]]],
      ['.pe-link', (t, on) => [[t.querySelector('svg'), { x: on ? 4 : 0, duration: 0.35, ease: 'power3.out' }]]],
      ['.nav__links a', (t, on) => [[t, { '--u': on ? 1 : 0, duration: 0.45, ease: 'pe.inOut' }]]],
      ['.tr__cell', (t, on) => [[t, { y: on ? -3 : 0, boxShadow: on ? '0 10px 24px rgba(22,28,45,0.08)' : '0 0 0 rgba(22,28,45,0)', duration: 0.4, ease: 'power3.out' }]]],
      ['.mp__pin', (t, on) => [[t.querySelector('i'), { scale: on ? 1.3 : 1, duration: 0.35, ease: 'back.out(2)' }]]],
      ['.nw__row[data-img]', (t, on) => [[t.querySelector('.nw__name'), { x: on ? 10 : 0, duration: 0.45, ease: 'power3.out' }]]],
    ]
    const hover = (on) => (e) => {
      const t = e.target
      if (!(t instanceof Element)) return
      HOVERS.forEach(([sel, fn]) => {
        if (t.matches(sel)) fn(t, on).forEach(([n, v]) => n && gsap.to(n, { ...v, overwrite: 'auto' }))
      })
    }
    const hin = hover(true)
    const hout = hover(false)
    el.addEventListener('mouseenter', hin, true)
    el.addEventListener('mouseleave', hout, true)

    const mags = [...el.querySelectorAll('[data-magnetic]')]
    const offs = mags.map((m) => {
      const mx = gsap.quickTo(m, 'x', { duration: 0.5, ease: 'power3' })
      const my = gsap.quickTo(m, 'y', { duration: 0.5, ease: 'power3' })
      const mm = (e) => {
        const r = m.getBoundingClientRect()
        mx((e.clientX - (r.left + r.width / 2)) * 0.3)
        my((e.clientY - (r.top + r.height / 2)) * 0.4)
      }
      const ml = () => { gsap.to(m, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' }) }
      m.addEventListener('mousemove', mm)
      m.addEventListener('mouseleave', ml)
      return () => { m.removeEventListener('mousemove', mm); m.removeEventListener('mouseleave', ml); gsap.killTweensOf(m); gsap.set(m, { clearProps: 'transform' }) }
    })
    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      offs.forEach((f) => f())
      el.removeEventListener('mouseenter', hin, true)
      el.removeEventListener('mouseleave', hout, true)
      gsap.killTweensOf([dot, ring, label])
      el.classList.remove('has-cursor')
    }
  }, [bp])

  return (
    <div ref={root} className="pe" id="e-top">
      <a href="#e-main" className="pe-skip">Langsung ke konten</a>
      <div className="pe-progress" aria-hidden="true" />
      <header ref={nav} className={`nav nav--${bp}`}>
        <nav aria-label="Navigasi utama"><Nav bp={bp} onMenu={() => setMenu(true)} /></nav>
      </header>
      <MobileMenu open={menu} onClose={() => setMenu(false)} />
      <main id="e-main">
        <Hero bp={bp} />
        <Trusted bp={bp} />
        <Blueprint bp={bp} />
        <Spec bp={bp} />
        <Catalog bp={bp} />
        <Process bp={bp} />
        <Solutions bp={bp} />
        <Interstitial bp={bp} />
        <Projects bp={bp} />
        <Editorial bp={bp} />
        <MapSection bp={bp} />
        <Network bp={bp} />
      </main>
      <Footer bp={bp} />
      {loading && (
        <div className="pl" aria-hidden="true">
          <div className="pl__row">
            <span className="pe-logo">BRIK</span>
            <span className="pl__lbl">MEMUAT BATCHING PLANT</span>
          </div>
          <div className="pl__row pl__row--b">
            <div className="pl__bar"><i /></div>
            <span className="pl__count"><span className="pl__num">000</span>%</span>
          </div>
        </div>
      )}
      <div className="cur__dot" aria-hidden="true" />
      <div className="cur__ring" aria-hidden="true"><span>LIHAT</span></div>
    </div>
  )
}
