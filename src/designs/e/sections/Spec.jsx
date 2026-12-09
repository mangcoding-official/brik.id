import { useRef } from 'react'
import { ArrowDownRight, ArrowRight, Plus } from 'lucide-react'
import { SPEC_LIST, SPEC_TEXT } from '../data.js'
import { gsap, SplitText, useGsap } from '../lib.js'

export default function Spec({ bp }) {
  const root = useRef(null)
  const xl = bp === 'xl'

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.sp__text'), { type: 'words' })
    gsap.fromTo(split.words, { opacity: 0.2 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: el.querySelector('.sp__text'), start: 'top 85%', end: 'bottom 45%', scrub: 0.6 },
    })
    gsap.from(el.querySelectorAll('.sp__rule'), {
      scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'pe.inOut', stagger: 0.12,
      scrollTrigger: { trigger: el.querySelector('.sp__list'), start: 'top 85%' },
    })
    gsap.from(el.querySelectorAll('.sp__item > *'), {
      opacity: 0, x: -14, duration: 0.8, ease: 'pe.out', stagger: 0.06,
      scrollTrigger: { trigger: el.querySelector('.sp__list'), start: 'top 85%' },
    })
    if (xl) {
      gsap.fromTo('.sp__glow', { xPercent: -12, scale: 0.85 }, { xPercent: 8, scale: 1.08, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
      gsap.from('.sp__btn', { opacity: 0, y: 20, duration: 0.9, ease: 'pe.out', scrollTrigger: { trigger: el.querySelector('.sp__btn'), start: 'top 92%' } })
    }
    return () => split.revert()
  }, [bp], root)

  const list = (
    <ul className="sp__list">
      {SPEC_LIST.map((t, i) => (
        <li key={t} className="sp__li">
          <span className="sp__rule" aria-hidden="true" />
          <div className="sp__item">
            {xl ? <ArrowDownRight className="sp__ic" size={18} strokeWidth={2} aria-hidden="true" /> : <span className="sp__n">{String(i + 1).padStart(2, '0')}</span>}
            <span className="sp__t">{t}</span>
          </div>
        </li>
      ))}
      <li className="sp__li sp__li--end" aria-hidden="true"><span className="sp__rule" /></li>
    </ul>
  )

  return (
    <section ref={root} className={`sp ${xl ? 'sp--xl' : ''}`} aria-label="Spesifikasi">
      {xl && <div className="sp__glow" aria-hidden="true" />}
      <div className="sp__wrap">
        <div className="sp__copy">
          <p className="sp__text">{SPEC_TEXT}</p>
          {!xl && <a href="#e-katalog" className="pe-link pe-link--y" data-cursor="link">Lihat spesifikasi produk <ArrowRight size={16} strokeWidth={2} /></a>}
        </div>
        {list}
        {xl && (
          <a href="#e-katalog" className="sp__btn" data-magnetic data-cursor="link">
            <span className="sp__btn-l">Lihat spesifikasi produk</span>
            <span className="sp__btn-r"><Plus size={16} strokeWidth={2} /></span>
          </a>
        )}
      </div>
    </section>
  )
}
