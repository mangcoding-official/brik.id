import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Plus } from 'lucide-react'
import { SOLUTIONS_E } from '../data.js'
import { gsap, Flip, SplitText, useGsap } from '../lib.js'
import { motionOK } from '../../../lib/env.js'

const TITLE = 'Satu mitra beton untuk setiap jenis proyek.'
const SUB = 'Mutu, volume, dan jadwal suplai kami sesuaikan dengan karakter proyek Anda.'

export default function Solutions({ bp }) {
  const root = useRef(null)
  const flipState = useRef(null)
  const [active, setActive] = useState(0)
  const xl = bp === 'xl'
  const md = bp === 'md'

  const open = (i) => {
    if (i === active) return
    if (motionOK()) flipState.current = Flip.getState(root.current.querySelectorAll('.so__panel'))
    setActive(i)
  }

  useLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, { duration: 0.85, ease: 'pe.inOut', absolute: false, simple: true })
    const info = root.current.querySelector('.so__panel.is-on .so__more')
    if (info) gsap.fromTo(info.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, ease: 'pe.out', stagger: 0.06, delay: 0.35, clearProps: 'all' })
    flipState.current = null
  }, [active])

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.so__h'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })
    gsap.from(el.querySelector('.so__sub'), { opacity: 0, y: 16, duration: 0.9, ease: 'pe.out', delay: 0.2, scrollTrigger: { trigger: el, start: 'top 75%' } })
    gsap.fromTo(el.querySelectorAll('.so__panel'), { clipPath: 'inset(0% 0% 100% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'pe.inOut', stagger: 0.1, clearProps: 'clipPath',
      scrollTrigger: { trigger: el.querySelector('.so__panels'), start: 'top 85%' },
    })
    gsap.from(el.querySelectorAll('.so__panel img'), { scale: 1.3, duration: 1.6, ease: 'pe.out', stagger: 0.1, scrollTrigger: { trigger: el.querySelector('.so__panels'), start: 'top 85%' } })
    return () => split.revert()
  }, [bp], root)

  // 768: active panel goes on top, the others share a row below
  const order = md ? [active, ...SOLUTIONS_E.map((_, i) => i).filter((i) => i !== active)] : SOLUTIONS_E.map((_, i) => i)

  const panel = (i) => {
    const s = SOLUTIONS_E[i]
    const on = i === active
    return (
      <article key={s.idx} className={`so__panel ${on ? 'is-on' : ''}`} data-flip-id={`so-${s.idx}`} onClick={() => open(i)} data-cursor={on ? undefined : 'view'}>
        <img className="so__img" src={s.img} alt="" loading="lazy" />
        <div className="so__shade" aria-hidden="true" />
        <div className="so__top">
          <span className="so__idx">{on ? `${s.idx} / 04` : s.idx}</span>
          {!on && (
            <button type="button" className="so__plus" aria-expanded="false" aria-label={`Buka ${s.title}`} onClick={(e) => { e.stopPropagation(); open(i) }}>
              <Plus size={xl ? 20 : 14} strokeWidth={2} />
            </button>
          )}
        </div>
        <div className="so__body">
          <h3 className="so__title">{s.title}</h3>
          {on && (
            <div className="so__more">
              <p className="so__desc">{s.desc}</p>
              <ul className="so__chips">{s.chips.map((c) => <li key={c}>{c}</li>)}</ul>
              <a href="#e-proyek" className="pe-link pe-link--y so__link" data-cursor="link">Lihat Solusi <ArrowRight size={16} strokeWidth={2} /></a>
            </div>
          )}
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
