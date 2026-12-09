import { useRef } from 'react'
import { LOGO_GRID, LOGO_ROWS } from '../data.js'
import { gsap, ScrollTrigger, SplitText, useGsap } from '../lib.js'

const TITLE = '47+ developer, kontraktor & brand nasional mempercayakan betonnya kepada BRIK'

export default function Trusted({ bp }) {
  const root = useRef(null)
  const xl = bp === 'xl'
  const gridCount = bp === 'lg' ? 18 : 12

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.tr__title'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })

    if (!xl) {
      gsap.from(el.querySelectorAll('.tr__cell'), {
        opacity: 0, y: 28, scale: 0.96, duration: 0.8, ease: 'pe.out',
        stagger: { each: 0.045, grid: 'auto', from: 'start' },
        scrollTrigger: { trigger: el.querySelector('.tr__grid'), start: 'top 85%' },
      })
      return () => split.revert()
    }

    // 1920: three marquee rows, direction alternates, speed + skew follow scroll velocity
    const tracks = [...el.querySelectorAll('.tr__track')]
    const loops = tracks.map((t, i) => {
      const half = t.children[t.children.length / 2].offsetLeft
      const dir = i % 2 ? 1 : -1
      const base = Number(t.dataset.offset)
      const x = gsap.utils.wrap(-half, 0)
      return gsap.fromTo(t, { x: dir < 0 ? base : base - half }, {
        x: dir < 0 ? base - half : base,
        duration: 46 + i * 6, ease: 'none', repeat: -1,
        modifiers: { x: (v) => `${x(parseFloat(v))}px` },
      })
    })
    const skewTo = tracks.map((t) => gsap.quickTo(t, 'skewX', { duration: 0.5, ease: 'power3' }))
    let boost = 1
    const st = ScrollTrigger.create({
      trigger: el, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity()
        const skew = gsap.utils.clamp(-8, 8, v / -300)
        skewTo.forEach((q, i) => q(i % 2 ? -skew : skew))
        boost = 1 + Math.min(Math.abs(v) / 600, 4)
        loops.forEach((l) => l.timeScale(boost))
        gsap.to(loops, { timeScale: 1, duration: 1.2, ease: 'power2.out', overwrite: true, delay: 0.1 })
      },
    })
    gsap.from(el.querySelectorAll('.tr__row'), { opacity: 0, x: (i) => (i % 2 ? -80 : 80), duration: 1.4, ease: 'pe.out', stagger: 0.12, scrollTrigger: { trigger: el.querySelector('.tr__rows'), start: 'top 85%' } })
    return () => { st.kill(); split.revert() }
  }, [bp], root)

  return (
    <section ref={root} className="tr" aria-labelledby="tr-title">
      <div className="tr__head">
        <h2 id="tr-title" className="tr__title">{TITLE}</h2>
      </div>
      {xl ? (
        <div className="tr__rows">
          {LOGO_ROWS.map((row, r) => (
            <div className="tr__row" key={r}>
              <ul className="tr__track" data-offset={row.offset} style={{ transform: `translateX(${row.offset}px)` }}>
                {[...row.items, ...row.items].map((l, i) => (
                  <li className="tr__logo" key={i} aria-hidden={i >= row.items.length ? 'true' : undefined}>
                    <img src={l.src} alt={i < row.items.length ? l.name : ''} loading="lazy" />
                  </li>
                ))}
              </ul>
              <span className="tr__fade tr__fade--l" aria-hidden="true" />
              <span className="tr__fade tr__fade--r" aria-hidden="true" />
            </div>
          ))}
        </div>
      ) : (
        <ul className="tr__grid">
          {LOGO_GRID.slice(0, gridCount).map((l, i) => (
            <li className="tr__cell" key={i}><img src={l.src} alt={l.name} loading="lazy" /></li>
          ))}
        </ul>
      )}
    </section>
  )
}
