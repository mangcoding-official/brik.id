import { useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PLANTS, SOON } from '../../../data/content.js'
import { ORDER_XL } from '../data.js'
import { gsap, SplitText, useGsap, finePointer, isDesk } from '../lib.js'

const TITLE = '10 batching plant aktif. 5 lokasi baru segera hadir.'
const SUB = 'Dari Banten hingga Bali, plant terdekat memastikan beton tiba dengan workability terjaga.'

export default function Network({ bp }) {
  const root = useRef(null)
  const xl = bp === 'xl'
  const sm = bp === 'sm'
  const active = xl ? ORDER_XL.map((n) => PLANTS.find((p) => p.name === n)) : PLANTS
  const rows = [
    ...active.map((p) => ({ name: p.name, region: `${p.area}, ${p.region}`, img: p.img, on: true })),
    ...SOON.map((s) => ({ name: s.name, region: s.region, on: false })),
  ]

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.nw__h'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })
    gsap.from(el.querySelector('.nw__sub'), { opacity: 0, y: 16, duration: 0.9, ease: 'pe.out', delay: 0.2, scrollTrigger: { trigger: el, start: 'top 75%' } })
    el.querySelectorAll('.nw__row').forEach((r) => {
      gsap.from(r.querySelectorAll('.nw__c'), { opacity: 0, y: 22, duration: 0.8, ease: 'pe.out', stagger: 0.05, scrollTrigger: { trigger: r, start: 'top 92%' } })
      gsap.from(r.querySelector('.nw__rule'), { scaleX: 0, transformOrigin: 'left center', duration: 1.1, ease: 'pe.inOut', scrollTrigger: { trigger: r, start: 'top 92%' } })
    })

    if (!isDesk(bp) || !finePointer()) return () => split.revert()
    // floating plant photo that follows the cursor with lerp
    const float = el.querySelector('.nw__float')
    const fimg = float.querySelector('img')
    const pos = { x: 0, y: 0, tx: 0, ty: 0, vx: 0 }
    gsap.set(float, { xPercent: -50, yPercent: -50, scale: 0.6, opacity: 0 })
    const tick = () => {
      const dx = pos.tx - pos.x
      pos.x += dx * 0.14
      pos.y += (pos.ty - pos.y) * 0.14
      pos.vx = dx
      gsap.set(float, { x: pos.x, y: pos.y, rotate: gsap.utils.clamp(-10, 10, dx * 0.08) })
    }
    gsap.ticker.add(tick)
    const move = (e) => { pos.tx = e.clientX; pos.ty = e.clientY }
    window.addEventListener('mousemove', move)
    const offs = []
    el.querySelectorAll('.nw__row[data-img]').forEach((r) => {
      const enter = (e) => {
        if (fimg.getAttribute('src') !== r.dataset.img) fimg.setAttribute('src', r.dataset.img)
        if (pos.x === 0) { pos.x = e.clientX; pos.y = e.clientY }
        gsap.to(float, { opacity: 1, scale: 1, duration: 0.45, ease: 'power3.out', overwrite: 'auto' })
      }
      const leave = () => gsap.to(float, { opacity: 0, scale: 0.6, duration: 0.35, ease: 'power3.in', overwrite: 'auto' })
      r.addEventListener('mouseenter', enter)
      r.addEventListener('mouseleave', leave)
      offs.push(() => { r.removeEventListener('mouseenter', enter); r.removeEventListener('mouseleave', leave) })
    })
    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('mousemove', move)
      offs.forEach((f) => f())
      split.revert()
    }
  }, [bp], root)

  return (
    <section ref={root} id="e-jaringan" className="nw" aria-labelledby="nw-h">
      <div className="nw__head">
        <h2 id="nw-h" className="nw__h">{TITLE}</h2>
        <p className="nw__sub">{SUB}</p>
      </div>
      <div className="nw__table" role="table" aria-label="Daftar batching plant BRIK">
        {!sm && (
          <div className="nw__row nw__row--head" role="row">
            {['NO', 'LOKASI', 'WILAYAH', 'STATUS'].map((h) => <span key={h} className="nw__c" role="columnheader">{h}</span>)}
            {xl && <span className="nw__c nw__c--go" aria-hidden="true" />}
          </div>
        )}
        {rows.map((r, i) => (
          <div key={r.name} className={`nw__row ${r.on ? '' : 'nw__row--soon'}`} role="row" data-img={r.on ? r.img : undefined} data-cursor={r.on ? 'view' : undefined}>
            <span className="nw__rule" aria-hidden="true" />
            <span className="nw__c nw__no" role="cell">{String(i + 1).padStart(2, '0')}</span>
            {sm ? (
              <span className="nw__c nw__loc" role="cell"><span className="nw__name">{r.name}</span><span className="nw__reg">{r.region}</span></span>
            ) : (
              <>
                <span className="nw__c nw__name" role="cell">{r.name}</span>
                <span className="nw__c nw__reg" role="cell">{r.region}</span>
              </>
            )}
            <span className="nw__c nw__st" role="cell">
              {r.on
                ? <span className="nw__on">{xl && <i />}AKTIF</span>
                : <span className="nw__soon">COMING SOON</span>}
            </span>
            {xl && <span className="nw__c nw__c--go" aria-hidden="true"><ArrowUpRight size={18} strokeWidth={2} /></span>}
          </div>
        ))}
        <span className="nw__rule nw__rule--end" aria-hidden="true" />
      </div>
      {isDesk(bp) && <div className="nw__float" aria-hidden="true"><img src={PLANTS[0].img} alt="" /></div>}
    </section>
  )
}
