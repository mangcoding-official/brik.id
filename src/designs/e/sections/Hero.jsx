import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import { IMG } from '../../../data/content.js'
import { HERO_TITLE, HERO_CAP_L, HERO_CAP_R } from '../data.js'
import { gsap, SplitText, useGsap } from '../lib.js'

const TICKS = Array.from({ length: 41 }, (_, i) => i)

/** blueprint line system over the hero photo (client revision: "add line ornaments") */
function Ornaments({ xl }) {
  return (
    <div className="orn" aria-hidden="true">
      <span className="orn__fr orn__fr--t" /><span className="orn__fr orn__fr--b" />
      <span className="orn__fr orn__fr--l" /><span className="orn__fr orn__fr--r" />
      <span className="orn__corner orn__corner--tl" /><span className="orn__corner orn__corner--tr" />
      <span className="orn__corner orn__corner--bl" /><span className="orn__corner orn__corner--br" />
      <span className="orn__g orn__g--l" /><span className="orn__g orn__g--r" /><span className="orn__g orn__g--m" />
      <div className="orn__dim orn__dim--h">
        <span className="orn__dline" /><i /><i />
        <span className="orn__lbl">1.200 m³</span>
      </div>
      <div className="orn__dim orn__dim--v">
        <span className="orn__dline" /><i /><i />
        <span className="orn__lbl">14 JAM</span>
      </div>
      <span className="orn__x orn__x--a"><i /><i /><b /></span>
      <span className="orn__x orn__x--b"><i /><i /><b /></span>
      <span className="orn__coord">X 106.49 · Y −06.10</span>
      {xl && (
        <div className="orn__base">
          <span className="orn__bline" />
          <div className="orn__ticks">{TICKS.map((t) => <i key={t} className={t % 5 ? '' : 'is-major'} />)}</div>
        </div>
      )}
    </div>
  )
}

export default function Hero({ bp }) {
  const root = useRef(null)
  const xl = bp === 'xl'

  useGsap(() => {
    const el = root.current
    const img = el.querySelector('.hero__img')
    const title = el.querySelector('.hero__title')
    const caps = el.querySelectorAll('.hero__cap')
    const extras = el.querySelectorAll('.hero__chev')
    const q = (s) => [...el.querySelectorAll(s)].filter((n) => getComputedStyle(n).display !== 'none')

    const split = SplitText.create(title, { type: 'lines,words', mask: 'lines', linesClass: 'pe-line' })
    gsap.set(split.lines, { yPercent: 110 })
    gsap.set(img, { scale: 1.2 })
    gsap.set(caps, { opacity: 0 })
    gsap.set(extras, { opacity: 0 })
    // ornaments stay hidden until the intro draws them
    const hLines = q('.orn__fr--t, .orn__fr--b, .orn__dim--h .orn__dline, .orn__bline, .hero__rule')
    const vLines = q('.orn__fr--l, .orn__fr--r, .orn__g, .orn__dim--v .orn__dline')
    const ticks = q('.orn__ticks i, .hero__ticks i, .orn__dim i')
    const marks = q('.orn__corner, .orn__x')
    const labels = q('.orn__lbl, .orn__coord')
    gsap.set(hLines, { scaleX: 0, transformOrigin: 'left center' })
    gsap.set(vLines, { scaleY: 0, transformOrigin: 'center top' })
    gsap.set(ticks, { scaleY: 0, transformOrigin: 'center bottom' })
    gsap.set(marks, { opacity: 0, scale: 0.4, rotate: -45 })
    gsap.set(labels, { opacity: 0 })

    const scramble = (c, i) => {
      const txt = c.dataset.text || c.textContent
      c.dataset.text = txt
      gsap.set(c, { opacity: 1 })
      gsap.fromTo(c, { scrambleText: { text: ' ' } }, { duration: 1.3, delay: i * 0.12, scrambleText: { text: txt, chars: '0123456789°′—·ABCDEFGHIJKLMNOPQRSTUVWXYZ', speed: 0.6, revealDelay: 0.25 }, ease: 'none' })
    }
    const tl = gsap.timeline({ paused: true })
    tl.to(img, { scale: 1, duration: 2.2, ease: 'pe.out' }, 0)
      .to(hLines, { scaleX: 1, duration: 1.3, ease: 'pe.inOut', stagger: 0.08 }, 0.05)
      .to(vLines, { scaleY: 1, duration: 1.3, ease: 'pe.inOut', stagger: 0.08 }, 0.15)
      .to(split.lines, { yPercent: 0, duration: 1.25, ease: 'pe.out', stagger: 0.09 }, 0.25)
      .to(ticks, { scaleY: 1, duration: 0.4, ease: 'power2.out', stagger: 0.012 }, 0.8)
      .to(marks, { opacity: 1, scale: 1, rotate: 0, duration: 0.8, ease: 'back.out(2)', stagger: 0.08 }, 0.9)
      .to(extras, { opacity: 1, duration: 0.8, ease: 'power2.out' }, 0.9)
      .add(() => [...caps, ...labels].forEach(scramble), 1.0)

    const start = () => tl.play()
    const host = el.closest('.pe')
    if (host?.dataset.introDone) start()
    else host?.addEventListener('pe:intro', start, { once: true })

    if (el.querySelector('.hero__chev')) gsap.to('.hero__chev svg', { y: 6, duration: 1.1, ease: 'sine.inOut', repeat: -1, yoyo: true })
    // photo and line system parallax at different rates while the hero scrolls out
    gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.orn', { yPercent: 7, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
    gsap.to('.hero__inner', { yPercent: -12, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: el, start: 'center center', end: 'bottom top', scrub: true } })

    return () => { host?.removeEventListener('pe:intro', start); split.revert() }
  }, [bp], root)

  return (
    <section ref={root} className={`hero ${xl ? 'hero--xl' : ''}`} aria-label="Beranda">
      <div className="hero__media" aria-hidden="true">
        <img className="hero__img" src={IMG.heroE} alt="" fetchPriority="high" />
        <div className="hero__shade" />
      </div>
      <Ornaments xl={xl} />
      <div className="hero__inner">
        {xl ? (
          <>
            <div className="hero__head">
              <h1 className="hero__title">{HERO_TITLE}</h1>
              <a href="#e-blueprint" className="hero__chev" aria-label="Gulir ke bawah" data-cursor="link"><ChevronDown size={26} strokeWidth={2} /></a>
            </div>
            <p className="hero__cap hero__cap--l" data-text={HERO_CAP_L}>{HERO_CAP_L}</p>
            <p className="hero__cap hero__cap--r" data-text={HERO_CAP_R}>{HERO_CAP_R}</p>
          </>
        ) : (
          <div className="hero__bottom">
            <h1 className="hero__title">{HERO_TITLE}</h1>
            <div className="hero__rule">
              <div className="hero__ticks" aria-hidden="true">{TICKS.map((t) => <i key={t} className={t % 5 ? '' : 'is-major'} />)}</div>
            </div>
            <div className="hero__caps">
              <p className="hero__cap" data-text={HERO_CAP_L}>{HERO_CAP_L}</p>
              <p className="hero__cap" data-text={HERO_CAP_R}>{HERO_CAP_R}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
