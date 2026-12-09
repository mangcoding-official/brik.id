import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { IMG } from '../../../data/content.js'
import { EDITORIAL } from '../data.js'
import { gsap, SplitText, useGsap } from '../lib.js'

export default function Editorial({ bp }) {
  const root = useRef(null)
  useGsap(() => {
    const el = root.current
    gsap.fromTo(el.querySelector('.ed__img'), { yPercent: -10, scale: 1.12 }, { yPercent: 10, scale: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } })
    const split = SplitText.create(el.querySelector('.ed__title'), { type: 'lines,chars', mask: 'lines' })
    gsap.fromTo(split.chars, { yPercent: 110, rotate: 6 }, {
      yPercent: 0, rotate: 0, ease: 'power2.out', stagger: 0.02,
      scrollTrigger: { trigger: el, start: 'top 75%', end: 'center 55%', scrub: 0.8 },
    })
    gsap.from(el.querySelectorAll('.ed__body, .ed__btn'), {
      opacity: 0, y: 24, duration: 1, ease: 'pe.out', stagger: 0.1,
      scrollTrigger: { trigger: el.querySelector('.ed__body'), start: 'top 92%' },
    })
    gsap.from(el.querySelector('.ed__yrule'), { scaleX: 0, transformOrigin: 'left center', duration: 1.2, ease: 'pe.inOut', scrollTrigger: { trigger: el.querySelector('.ed__foot'), start: 'top 95%' } })
    gsap.from(el.querySelector('.ed__coord'), { opacity: 0, duration: 0.8, delay: 0.4, scrollTrigger: { trigger: el.querySelector('.ed__foot'), start: 'top 95%' } })
    return () => split.revert()
  }, [bp], root)

  return (
    <section ref={root} className="ed" aria-labelledby="ed-h">
      <div className="ed__bg" aria-hidden="true">
        <img className="ed__img" src={IMG.p4} alt="" loading="lazy" />
        <div className="ed__tint" />
      </div>
      <div className="ed__content">
        <h2 id="ed-h" className="ed__title">{EDITORIAL.title}</h2>
        <p className="ed__body">{EDITORIAL.body}</p>
        <a href="#e-cta" className="ed__btn" data-magnetic data-cursor="link">
          PESAN BETON<ArrowRight size={16} strokeWidth={2} />
        </a>
      </div>
      <div className="ed__foot" aria-hidden="true"><span className="ed__yrule" /><span className="ed__coord">06°10′S · 106°49′E</span></div>
    </section>
  )
}
