import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, HardHat, MousePointerClick } from 'lucide-react'
import { LAND_SVG, MAP_H, MAP_LABELS, MAP_W, PINS } from '../../../data/map.js'
import { ADDRESS } from '../data.js'
import { gsap, SplitText, useGsap, finePointer } from '../lib.js'
import { motionOK } from '../../../lib/env.js'

const TITLE = 'Jaringan batching plant BRIK, dari Jabodetabek hingga Bali.'
const DEFAULT_PIN = 'Soekarno Hatta'

function PinCard({ pin, on }) {
  const city = pin.region.split(',')[0]
  const style = pin.side === 'left' ? { right: MAP_W - pin.x + 28, top: pin.y - 140 } : { left: pin.x + 28, top: pin.y - 140 }
  return (
    <div className={`mp__card ${pin.active ? '' : 'mp__card--soon'} ${on ? 'is-on' : ''}`} data-pin={pin.name} style={style} role="dialog" aria-label={pin.name} aria-hidden={!on}>
      {pin.active ? (
        <img className="mp__card-img" src={pin.photo} alt={`Batching plant ${pin.name}`} loading="lazy" />
      ) : (
        <div className="mp__card-soon"><HardHat size={22} strokeWidth={2} /><span>COMING SOON</span></div>
      )}
      <div className="mp__card-body">
        <h3>{pin.active ? `${pin.name}, ${city}` : pin.name}</h3>
        <p>{pin.active ? (ADDRESS[pin.name] || `Batching plant BRIK, ${pin.region}`) : 'Coming Soon · batching plant baru segera beroperasi.'}</p>
        <a href="#e-jaringan" onClick={(e) => e.stopPropagation()}>{pin.active ? 'Lihat Peta' : 'Info Lebih Lanjut'} <ArrowUpRight size={13} strokeWidth={2.4} /></a>
      </div>
    </div>
  )
}

export default function MapSection({ bp }) {
  const root = useRef(null)
  const box = useRef(null)
  const [activePin, setActivePin] = useState(DEFAULT_PIN)
  const shown = useRef(DEFAULT_PIN)
  // GSAP crossfade: exactly one card visible, safe under fast hovering
  useLayoutEffect(() => {
    const prev = shown.current
    shown.current = activePin
    if (prev === activePin || !motionOK() || !root.current) return
    const cards = [...root.current.querySelectorAll('.mp__card')]
    cards.forEach((c) => {
      gsap.killTweensOf(c)
      if (c.dataset.pin === activePin) gsap.fromTo(c, { autoAlpha: 0, y: 10, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' })
      else gsap.to(c, { autoAlpha: 0, y: 0, scale: 1, duration: 0.18, ease: 'power2.in', overwrite: 'auto' })
    })
    const pins = [...root.current.querySelectorAll('.mp__pin')]
    pins.forEach((p) => gsap.to(p.querySelector('i'), { scale: p.dataset.pin === activePin ? 1.3 : 1, duration: 0.3, ease: 'back.out(2)', overwrite: 'auto' }))
  }, [activePin])
  const [scale, setScale] = useState(0.8)
  const desk = bp === 'xl' || bp === 'lg'
  const sm = bp === 'sm'

  useLayoutEffect(() => {
    const el = box.current
    const fit = () => setScale(sm ? el.clientHeight / MAP_H : el.clientWidth / MAP_W)
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    if (sm) el.scrollLeft = 65
    return () => ro.disconnect()
  }, [sm])

  const hover = finePointer()
  const onPin = (name, kind) => {
    if (kind === 'enter' && !hover) return
    setActivePin(name)
  }

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.mp__h'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })
    const tl = gsap.timeline({ scrollTrigger: { trigger: box.current, start: 'top 75%' } })
    tl.from(el.querySelectorAll('.mp__land path'), { opacity: 0, scale: 0.96, transformOrigin: '50% 50%', duration: 1.2, ease: 'pe.out', stagger: 0.1 })
      .from(el.querySelectorAll('.mp__label'), { opacity: 0, letterSpacing: '0.1em', duration: 1, ease: 'pe.out', stagger: 0.05 }, 0.2)
      .from(el.querySelectorAll('.mp__pin'), { y: -70, opacity: 0, duration: 1.1, ease: 'elastic.out(1, 0.45)', stagger: { each: 0.06, from: 'start' } }, 0.45)
      .from(el.querySelectorAll('.mp__card.is-on'), { autoAlpha: 0, y: 16, scale: 0.94, duration: 0.7, ease: 'back.out(1.6)' }, 1.2)
    gsap.fromTo(el.querySelectorAll('.mp__pulse'), { scale: 1, opacity: 0.9 }, { scale: 2.4, opacity: 0, duration: 2.2, ease: 'power2.out', stagger: { each: 0.35, repeat: -1 }, delay: 2 })
    return () => split.revert()
  }, [bp], root)

  const chips = (
    <div className="mp__chips">
      <span className="mp__chip"><i className="mp__dot" />10 Plant Aktif</span>
      <span className="mp__chip"><i className="mp__dot mp__dot--soon" />5 Coming Soon</span>
    </div>
  )
  const hint = desk ? 'Arahkan kursor ke pin untuk melihat foto & alamat plant' : 'Ketuk pin untuk melihat foto & alamat plant'

  return (
    <section ref={root} className="mp" aria-labelledby="mp-h">
      <div className="mp__head">
        <h2 id="mp-h" className="mp__h">{TITLE}</h2>
        {bp === 'xl' ? (
          <div className="mp__side">{chips}<p className="mp__hint mp__hint--xl"><MousePointerClick size={16} strokeWidth={2} />{hint}</p></div>
        ) : chips}
      </div>
      <div className="mp__mapwrap">
        <div ref={box} className="mp__map">
          {sm && <div className="mp__sizer" style={{ width: MAP_W * scale }} />}
          <div className="mp__canvas" style={{ transform: `scale(${scale})` }}>
            <svg className="mp__land" viewBox={`0 0 ${MAP_W} ${MAP_H}`} width={MAP_W} height={MAP_H} aria-hidden="true" dangerouslySetInnerHTML={{ __html: LAND_SVG }} />
            {MAP_LABELS.map((l) => (
              <span key={l.text} className={`mp__label ${l.size >= 13 ? 'mp__label--sea' : ''}`} style={{ left: l.x, top: l.y }}>{l.text}</span>
            ))}
            {PINS.map((p) => (
              <button
                key={p.name} type="button"
                className={`mp__pin ${p.active ? '' : 'mp__pin--soon'} ${activePin === p.name ? 'is-open' : ''}`}
                data-pin={p.name}
                style={{ left: p.x, top: p.y }}
                aria-label={`${p.name}, ${p.region}${p.active ? '' : ' (segera hadir)'}`}
                aria-expanded={activePin === p.name}
                onMouseEnter={() => onPin(p.name, 'enter')}
                onFocus={() => setActivePin(p.name)}
                onClick={() => onPin(p.name, 'click')}
              >{p.active && <b className="mp__pulse" />}<i /></button>
            ))}
            {PINS.map((p) => <PinCard key={p.name} pin={p} on={activePin === p.name} />)}
          </div>
        </div>
        {bp !== 'xl' && <p className="mp__hint">{hint}</p>}
      </div>
    </section>
  )
}
