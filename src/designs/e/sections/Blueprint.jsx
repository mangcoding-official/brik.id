import { useRef } from 'react'
import plantSvg from '../plant-staged.svg?raw'
import { BLUEPRINT_TEXT, CALLOUTS, STAGES } from '../data.js'
import { gsap, SplitText, useGsap } from '../lib.js'

const SHAPES = 'line, rect, path, circle, polyline, polygon, ellipse'
const pad3 = (n) => String(n).padStart(3, '0')

export default function Blueprint({ bp }) {
  const root = useRef(null)
  const showCallouts = bp !== 'sm'

  useGsap(() => {
    const el = root.current
    const stage = el.querySelector('.bp__stage')
    const svg = el.querySelector('.bp__svg svg')
    const num = el.querySelector('.bp__num')
    const cap = el.querySelector('.bp__cap')
    const meter = el.querySelector('.bp__meter')
    const groups = [...svg.querySelectorAll('[data-stage]')]
    const leaders = [...svg.querySelectorAll('[data-leader]')]
    const callouts = [...el.querySelectorAll('.bp__callout-box')]

    const desk = bp === 'xl' || bp === 'lg'
    const pinCfg = desk
      ? { trigger: stage, start: 'center center', end: `+=${bp === 'xl' ? 1100 : 900}`, pin: true, scrub: 0.5, anticipatePin: 1 }
      : bp === 'md'
        ? { trigger: stage, start: 'center center', end: '+=500', pin: true, scrub: 0.4 }
        : { trigger: stage, start: 'top 85%', end: 'bottom 30%', scrub: 0.5 }

    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: pinCfg })
    if (import.meta.env.DEV) window.__peBp = tl.scrollTrigger
    const fades = []
    groups.forEach((g, i) => {
      const at = i * 0.9
      const els = [...g.querySelectorAll(SHAPES)]
      const draw = []
      els.forEach((s) => {
        const dashed = s.hasAttribute('stroke-dasharray')
        const fill = s.getAttribute('fill')
        if (dashed || (fill && fill !== 'none')) fades.push([s, at, dashed])
        else draw.push(s)
      })
      if (draw.length) {
        gsap.set(draw, { drawSVG: '0%' })
        tl.to(draw, { drawSVG: '100%', duration: 1, ease: 'power1.inOut', stagger: { amount: 0.6, from: i === 0 || i === 8 ? 'center' : 'start' } }, at)
      }
      if (i === 6) tl.fromTo(g, { x: 760 }, { x: 0, duration: 1.6, ease: 'power2.out' }, at)
      if (i === 7) tl.fromTo(g.querySelectorAll('line'), { strokeDashoffset: 60 }, { strokeDashoffset: 0, duration: 1.4 }, at)
    })
    fades.forEach(([s, at, dashed]) => {
      gsap.set(s, { opacity: 0 })
      tl.to(s, { opacity: 1, duration: dashed ? 0.6 : 0.4 }, at + (dashed ? 0.5 : 0.7))
    })
    const end = groups.length * 0.9 + 0.4
    leaders.forEach((g, i) => {
      const line = g.querySelector('line')
      const dots = g.querySelectorAll('circle')
      gsap.set(line, { drawSVG: '0%', opacity: 1 })
      tl.to(line, { drawSVG: '100%', duration: 0.5 }, end + i * 0.12)
      tl.fromTo(dots, { scale: 0, transformOrigin: '50% 50%', opacity: 0 }, { scale: 1, opacity: (j) => (j ? 0.6 : 1), duration: 0.35, ease: 'back.out(3)' }, end + i * 0.12 + 0.3)
    })
    callouts.forEach((c, i) => {
      tl.fromTo(c, { opacity: 0, y: 10, scale: 0.92, clipPath: 'inset(0 100% 0 0)' }, { opacity: 1, y: 0, scale: 1, clipPath: 'inset(0 0% 0 0)', duration: 0.45, ease: 'power3.out' }, end + 0.25 + i * 0.12)
    })
    tl.to({}, { duration: 0.2 })
    const total = tl.duration()
    // progress readout: fades out at the very end so 100% matches the reference exactly
    tl.to(meter, { opacity: 0, y: -12, duration: 0.45, ease: 'power2.in' }, total - 0.45)

    let last = -1
    tl.eventCallback('onUpdate', () => {
      const p = Math.round(tl.progress() * 100)
      if (p !== last) {
        last = p
        num.textContent = `${pad3(p)}%`
        const si = Math.min(STAGES.length - 1, Math.floor((tl.time() / (groups.length * 0.9)) * STAGES.length))
        cap.textContent = p >= 100 ? 'SELESAI' : `TAHAP ${String(si + 1).padStart(2, '0')} / 09 · ${STAGES[si]}`
      }
    })
    gsap.set(meter, { opacity: 1 })

    const split = SplitText.create(el.querySelector('.bp__text'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.1, scrollTrigger: { trigger: el.querySelector('.bp__text'), start: 'top 85%' } })
    return () => split.revert()
  }, [bp], root)

  return (
    <section ref={root} id="e-blueprint" className="bp" aria-label="Batching plant">
      {bp === 'xl' && <div className="bp__grid" aria-hidden="true" />}
      <div className="bp__stage">
        <div className="bp__art">
          <div className="bp__svg" role="img" aria-label="Ilustrasi garis batching plant BRIK: silo semen, mixer tower, konveyor agregat, bin agregat dan truk mixer" dangerouslySetInnerHTML={{ __html: plantSvg }} />
          {showCallouts && CALLOUTS.map((c) => (
            <span key={c.label} className="bp__callout" style={{ left: `${(c.cx / 1400) * 100}%`, top: `${(c.cy / 660) * 100}%` }}>
              <span className="bp__callout-box">{c.label}</span>
            </span>
          ))}
          <div className="bp__meter" aria-hidden="true">
            <span className="bp__num">000%</span>
            <span className="bp__cap">TAHAP 01 / 09 · FONDASI</span>
          </div>
        </div>
      </div>
      <p className="bp__text">{BLUEPRINT_TEXT}</p>
    </section>
  )
}
