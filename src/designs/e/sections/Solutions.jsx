import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { SOLUTIONS_E } from '../data.js'
import { gsap, SplitText, useGsap } from '../lib.js'
import { motionOK } from '../../../lib/env.js'

const TITLE = 'Satu mitra beton untuk setiap jenis proyek.'
const SUB = 'Mutu, volume, dan jadwal suplai kami sesuaikan dengan karakter proyek Anda.'

// Expanded-panel share of the row (from the 1440 / 1920 designs). Images and the expanded content
// get this FIXED width, so during the resize only the crop changes: nothing rescales, no text rewraps.
const WIDE = { lg: 632 / 1232, xl: 784 / 1552 }
const GAP = 16

/**
 * Each panel holds two layers:
 *  - .so__slim: index, "+" and the short title (shown when collapsed)
 *  - .so__full: "0x / 04", big title, description, chips, link (shown when expanded)
 * The CSS describes the settled state for `.is-on`; GSAP only animates the transition and clears
 * every inline style at the end, so the final state is always exactly the CSS state.
 */
export default function Solutions({ bp }) {
  const root = useRef(null)
  const tl = useRef(null)
  const from = useRef(null)
  const [active, setActive] = useState(0)
  const xl = bp === 'xl'
  const md = bp === 'md'
  const sm = bp === 'sm'
  const desk = bp === 'xl' || bp === 'lg'

  // fixed width of the expanded panel, as a CSS variable
  useLayoutEffect(() => {
    const row = root.current.querySelector('.so__panels')
    if (!desk) { row.style.removeProperty('--so-wide'); return undefined }
    const set = () => row.style.setProperty('--so-wide', `${Math.round((row.clientWidth - GAP * 3) * WIDE[bp])}px`)
    set()
    const ro = new ResizeObserver(set)
    ro.observe(row)
    return () => ro.disconnect()
  }, [bp, desk])

  const open = (i) => {
    if (i === active) return
    const el = root.current
    if (!motionOK()) { setActive(i); return }
    if (tl.current) tl.current.kill()

    if (md) {
      // 768 reorders the grid (active panel on top), so cross-fade instead of resizing
      const row = el.querySelector('.so__panels')
      tl.current = gsap.to(row, {
        autoAlpha: 0, y: 12, duration: 0.22, ease: 'power2.in',
        onComplete: () => { from.current = { mode: 'fade' }; setActive(i) },
      })
      return
    }

    // capture what is on screen right now (also mid-animation), before React swaps the classes
    const prop = sm ? 'height' : 'width'
    const panels = [...el.querySelectorAll('.so__panel')]
    from.current = {
      mode: 'size',
      prop,
      size: panels.map((p) => p.getBoundingClientRect()[prop]),
      full: panels.map((p) => +getComputedStyle(p.querySelector('.so__full')).opacity),
      slim: panels.map((p) => +getComputedStyle(p.querySelector('.so__slim')).opacity),
    }
    setActive(i)
  }

  useLayoutEffect(() => {
    const f = from.current
    from.current = null
    if (!f) return
    const el = root.current

    if (f.mode === 'fade') {
      tl.current = gsap.fromTo(el.querySelector('.so__panels'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'all' })
      return
    }

    const { prop } = f
    const panels = [...el.querySelectorAll('.so__panel')]
    const fulls = panels.map((p) => p.querySelector('.so__full'))
    const slims = panels.map((p) => p.querySelector('.so__slim'))
    const kids = fulls.map((n) => [...n.querySelectorAll('.so__anim')])
    const allKids = kids.flat()

    // 1) settle to the new CSS state and measure the targets
    gsap.set(panels, { clearProps: prop })
    gsap.set([...fulls, ...slims, ...allKids], { clearProps: 'opacity,visibility,transform' })
    const target = panels.map((p) => p.getBoundingClientRect()[prop])
    const onIdx = panels.findIndex((p) => p.classList.contains('is-on'))

    // 2) put the previous frame back (before paint, so nothing flickers)
    panels.forEach((p, k) => {
      gsap.set(p, { [prop]: f.size[k] })
      gsap.set(fulls[k], { autoAlpha: f.full[k] })
      gsap.set(slims[k], { autoAlpha: f.slim[k] })
    })

    // 3) old details out -> sizes -> new details in
    const t = gsap.timeline({
      onComplete: () => {
        gsap.set(panels, { clearProps: prop })
        gsap.set([...fulls, ...slims, ...allKids], { clearProps: 'opacity,visibility,transform' })
        tl.current = null
      },
    })
    panels.forEach((p, k) => {
      if (k === onIdx) {
        t.to(slims[k], { autoAlpha: 0, duration: 0.2, ease: 'power1.out' }, 0)
      } else {
        t.to(fulls[k], { autoAlpha: 0, y: 8, duration: 0.2, ease: 'power2.in' }, 0)
        t.to(slims[k], { autoAlpha: 1, duration: 0.35, ease: 'power1.out' }, 0.5)
      }
    })
    t.to(panels, { [prop]: (k) => target[k], duration: 0.75, ease: 'power3.inOut' }, 0.12)
    t.set(fulls[onIdx], { autoAlpha: 1, y: 0 }, 0.55)
    t.fromTo(kids[onIdx], { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06 }, 0.55)
    tl.current = t
  }, [active])

  useLayoutEffect(() => () => { if (tl.current) tl.current.kill() }, [])

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.so__h'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })
    gsap.from(el.querySelector('.so__sub'), { opacity: 0, y: 16, duration: 0.9, ease: 'pe.out', delay: 0.2, scrollTrigger: { trigger: el, start: 'top 75%' } })
    gsap.fromTo(el.querySelectorAll('.so__panel'), { clipPath: 'inset(0% 0% 100% 0% round var(--so-r))' }, {
      clipPath: 'inset(0% 0% 0% 0% round var(--so-r))', duration: 1.2, ease: 'pe.inOut', stagger: 0.1, clearProps: 'clipPath',
      scrollTrigger: { trigger: el.querySelector('.so__panels'), start: 'top 85%' },
    })
    gsap.from(el.querySelectorAll('.so__panel .so__img'), { scale: 1.3, duration: 1.6, ease: 'pe.out', stagger: 0.1, scrollTrigger: { trigger: el.querySelector('.so__panels'), start: 'top 85%' } })
    return () => split.revert()
  }, [bp], root)

  // 768: active panel goes on top, the others share a row below
  const order = md ? [active, ...SOLUTIONS_E.map((_, i) => i).filter((i) => i !== active)] : SOLUTIONS_E.map((_, i) => i)

  const panel = (i) => {
    const s = SOLUTIONS_E[i]
    const on = i === active
    return (
      <article key={s.idx} className={`so__panel ${on ? 'is-on' : ''}`} onClick={() => open(i)} data-cursor={on ? undefined : 'view'}>
        <img className="so__img" src={s.img} alt="" loading="lazy" />
        <div className="so__shade" aria-hidden="true" />
        <div className="so__slim" aria-hidden={on}>
          <div className="so__top">
            <span className="so__idx">{s.idx}</span>
            <button type="button" className="so__plus" aria-expanded={on} aria-label={`Buka ${s.title}`} tabIndex={on ? -1 : 0} onClick={(e) => { e.stopPropagation(); open(i) }}>
              <Plus size={xl ? 20 : 14} strokeWidth={2} />
            </button>
          </div>
          <h3 className="so__title">{s.title}</h3>
        </div>
        <div className="so__full" aria-hidden={!on}>
          <span className="so__idx so__anim">{s.idx} / 04</span>
          <div className="so__body">
            <h3 className="so__ftitle so__anim">{s.title}</h3>
            <div className="so__more">
              <p className="so__desc so__anim">{s.desc}</p>
              <ul className="so__chips so__anim">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              <a href="#e-proyek" className="pe-link pe-link--y so__link so__anim" data-cursor="link" tabIndex={on ? 0 : -1}>Lihat Solusi <ArrowRight size={16} strokeWidth={2} /></a>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <section ref={root} className="so" aria-labelledby="so-h">
      <div className="so__head">
        <h2 id="so-h" className="so__h">{TITLE}</h2>
        <p className="so__sub">{SUB}</p>
      </div>
      <div className="so__panels">
        {md ? (
          <>
            {panel(order[0])}
            <div className="so__rest">{order.slice(1).map(panel)}</div>
          </>
        ) : order.map(panel)}
      </div>
    </section>
  )
}
