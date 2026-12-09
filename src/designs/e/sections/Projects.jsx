import { useRef } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '../data.js'
import { gsap, SplitText, useGsap } from '../lib.js'

const TITLE = 'Dicor oleh BRIK Mix, berdiri di seluruh Jabodetabek.'

export default function Projects({ bp }) {
  const root = useRef(null)
  const xl = bp === 'xl'
  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.pj__h'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })
    el.querySelectorAll('.pj__card').forEach((c, i) => {
      gsap.fromTo(c.querySelector('img'), { yPercent: -9 }, { yPercent: 9, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from(c, { opacity: 0, y: 70, duration: 1.2, ease: 'pe.out', delay: (i % 3) * 0.08, scrollTrigger: { trigger: c, start: 'top 90%' } })
    })
    return () => split.revert()
  }, [bp], root)

  return (
    <section ref={root} id="e-proyek" className="pj" aria-labelledby="pj-h">
      <div className="pj__head">
        <h2 id="pj-h" className="pj__h">{TITLE}</h2>
        {xl
          ? <a href="#e-proyek" className="pj__all" data-magnetic data-cursor="link">Semua Proyek <ArrowRight size={16} strokeWidth={2} /></a>
          : <a href="#e-proyek" className="pe-link" data-cursor="link">Semua Proyek <ArrowRight size={16} strokeWidth={2} /></a>}
      </div>
      <div className="pj__grid">
        {PROJECTS.map((p, i) => (
          <article key={p.title} className={`pj__card pj__card--${i}`} data-cursor="view">
            <div className="pj__media"><img src={p.img} alt={p.title} loading="lazy" /></div>
            <div className="pj__shade" aria-hidden="true" />
            <div className="pj__cap">
              <h3 className="pj__title">{p.title}</h3>
              <a href="#e-proyek" className="pj__go" aria-label={`Lihat proyek ${p.title}`}><ArrowUpRight size={xl ? 20 : 16} strokeWidth={2} /></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
