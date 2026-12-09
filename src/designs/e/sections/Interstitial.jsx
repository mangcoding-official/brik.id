import { useRef } from 'react'
import { IMG } from '../../../data/content.js'
import { gsap, SplitText, useGsap } from '../lib.js'

const LINE = 'Selamat pagi, Jakarta. Truk pertama sudah berangkat.'

export default function Interstitial({ bp }) {
  const root = useRef(null)
  useGsap(() => {
    const el = root.current
    const clip = el.querySelector('.is__clip')
    const img = el.querySelector('.is__img')
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 15%', scrub: 0.6 } })
      .fromTo(clip, { clipPath: 'inset(14% 12% 14% 12% round 28px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none' }, 0)
      .fromTo(img, { scale: 1.35 }, { scale: 1, ease: 'none' }, 0)
    gsap.to(img, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true } })
    const split = SplitText.create(el.querySelector('.is__line'), { type: 'chars,words' })
    gsap.set(split.chars, { opacity: 0 })
    gsap.to(split.chars, { opacity: 1, duration: 0.01, stagger: 0.035, ease: 'none', scrollTrigger: { trigger: el, start: 'top 35%' } })
    return () => split.revert()
  }, [bp], root)

  return (
    <section ref={root} className={`is ${bp === 'xl' ? 'is--xl' : ''}`} aria-label="Armada BRIK">
      <div className="is__clip">
        <img className="is__img" src={IMG.fleet} alt="Truk mixer BRIK di lokasi pengecoran" loading="lazy" />
        <div className="is__shade" aria-hidden="true" />
      </div>
      <p className="is__line">{LINE}</p>
    </section>
  )
}
