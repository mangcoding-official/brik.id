import { useLayoutEffect, useRef, useState } from 'react'
import { STEPS, STEP_DEFAULT } from '../data.js'
import { gsap, Flip, ScrollTrigger, scrollToY, useGsap, isDesk } from '../lib.js'
import { motionOK } from '../../../lib/env.js'

export default function Process({ bp }) {
  const root = useRef(null)
  const stRef = useRef(null)
  const flipState = useRef(null)
  const [step, setStep] = useState(STEP_DEFAULT)
  const xl = bp === 'xl'

  const go = (i, fromScroll = false) => {
    if (i === step) return
    if (motionOK() && root.current) flipState.current = Flip.getState(root.current.querySelectorAll('[data-flip-id="pr-pill"]'))
    setStep(i)
    const st = stRef.current
    if (!fromScroll && st) scrollToY(st.start + ((i + 0.5) / STEPS.length) * (st.end - st.start))
  }
  const goRef = useRef(go)
  goRef.current = go

  const prevStep = useRef(step)
  useLayoutEffect(() => {
    const prev = prevStep.current
    prevStep.current = step
    const el = root.current
    if (prev !== step && motionOK() && el) {
      const titles = el.querySelectorAll('.pr__title')
      gsap.fromTo(titles[prev], { opacity: 1, y: 0 }, { opacity: 0, y: -10, duration: 0.35, ease: 'power2.in', overwrite: true })
      gsap.fromTo(titles[step], { opacity: 0, y: 16, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.7, delay: 0.15, ease: 'pe.out', overwrite: true, clearProps: 'filter' })
      el.querySelectorAll('.pr__slot').forEach((slot, k) => {
        const imgs = slot.querySelectorAll('.pr__img')
        const caps = slot.querySelectorAll('.pr__cap')
        gsap.set(imgs[step], { zIndex: 2 })
        gsap.set(imgs[prev], { zIndex: 1 })
        gsap.fromTo(imgs[step], { opacity: 0, scale: 1.12, clipPath: 'inset(100% 0% 0% 0%)' }, { opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, delay: k * 0.07, ease: 'pe.inOut', overwrite: true })
        gsap.to(imgs[prev], { opacity: 0, scale: 1.04, duration: 0.5, delay: 0.45 + k * 0.07, overwrite: true })
        gsap.fromTo(caps[prev], { opacity: 1 }, { opacity: 0, duration: 0.25, overwrite: true })
        gsap.fromTo(caps[step], { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.45, delay: 0.25 + k * 0.07, overwrite: true })
      })
    }
    if (!flipState.current) return
    Flip.from(flipState.current, { duration: 0.6, ease: 'pe.inOut', targets: root.current.querySelectorAll('[data-flip-id="pr-pill"]') })
    flipState.current = null
  }, [step])

  useGsap(() => {
    const el = root.current
    gsap.from(el.querySelectorAll('.pr__tab, .pr__side li'), { opacity: 0, y: 14, duration: 0.7, ease: 'pe.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 75%' } })
    gsap.from(el.querySelectorAll('.pr__slot'), { opacity: 0, y: 60, duration: 1.2, ease: 'pe.out', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 70%' } })
    if (!isDesk(bp)) return undefined
    // desktop: pin and let the scroll walk through steps 01 -> 05
    setStep(0)
    const tall = el.offsetHeight > window.innerHeight
    stRef.current = ScrollTrigger.create({
      trigger: el, start: tall ? 'top top' : 'center center', end: `+=${STEPS.length * 420}`, pin: true, anticipatePin: 1,
      onUpdate: (self) => {
        const i = Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))
        goRef.current(i, true)
      },
    })
    return () => { stRef.current = null; setStep(STEP_DEFAULT) }
  }, [bp], root)

  const tabs = xl ? (
    <ul className="pr__side" role="tablist" aria-label="Tahapan proses">
      {STEPS.map((s, i) => (
        <li key={s.tab}>
          <button type="button" role="tab" aria-selected={i === step} className={`pr__sbtn ${i === step ? 'is-on' : ''}`} onClick={() => go(i)} data-cursor="link">
            {i === step && <span className="pr__mark" data-flip-id="pr-pill" />}
            {s.tab}
          </button>
        </li>
      ))}
    </ul>
  ) : (
    <div className="pr__tabs" role="tablist" aria-label="Tahapan proses">
      {STEPS.map((s, i) => (
        <button key={s.tab} type="button" role="tab" aria-selected={i === step} className={`pr__tab ${i === step ? 'is-on' : ''}`} onClick={() => go(i)} data-cursor="link">
          {i === step && <span className="pr__pill" data-flip-id="pr-pill" />}
          <span className="pr__tl">{s.tab}</span>
        </button>
      ))}
    </div>
  )

  const titles = (
    <div className="pr__titles" aria-live="polite">
      {STEPS.map((s, i) => <h3 key={s.tab} className={`pr__title ${i === step ? 'is-on' : ''}`} aria-hidden={i !== step}>{s.title}</h3>)}
    </div>
  )

  const imgs = (
    <div className="pr__imgs">
      {[0, 1, 2].map((k) => (
        <figure className="pr__slot" key={k} data-cursor="view">
          <div className="pr__frame">
            {STEPS.map((s, i) => <img key={s.tab} className={`pr__img ${i === step ? 'is-on' : ''}`} src={s.imgs[k][0]} alt={i === step ? s.imgs[k][1] : ''} loading="lazy" />)}
          </div>
          <figcaption className="pr__caps">
            {STEPS.map((s, i) => <span key={s.tab} className={`pr__cap ${i === step ? 'is-on' : ''}`}>{s.imgs[k][1]}</span>)}
          </figcaption>
        </figure>
      ))}
    </div>
  )

  return (
    <section ref={root} className={`pr ${xl ? 'pr--xl' : ''}`} aria-label="Proses pemesanan">
      {xl ? (
        <>
          {tabs}
          <div className="pr__main">{titles}{imgs}</div>
        </>
      ) : (
        <>
          <div className="pr__left">{tabs}{titles}</div>
          {imgs}
        </>
      )}
    </section>
  )
}
