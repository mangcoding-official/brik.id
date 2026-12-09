import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, HardHat, X } from 'lucide-react'
import { MAP_W, MAP_H, LAND_SVG, PINS, MAP_LABELS } from '../../data/map.js'
import { PIN_ADDRESS, PIN_TITLE } from './data.js'
import { useMedia } from './hooks.js'
import { gsap } from './anim.js'
import { motionOK } from '../../lib/env.js'

const cx = (...a) => a.filter(Boolean).join(' ')
const SEA = new Set(['LAUT JAWA', 'SAMUDRA HINDIA'])
const DEFAULT_PIN = 'Soekarno Hatta'

const titleOf = (p) => PIN_TITLE[p.name] || (p.active ? `${p.name}, ${p.region.split(',')[0]}` : p.name)
const textOf = (p) => PIN_ADDRESS[p.name] || (p.active ? p.region : 'Coming Soon · batching plant baru segera beroperasi.')

function PinCard({ p, compact, onClose }) {
  return (
    <div className={cx('pd-mcard', !p.active && 'is-soon', compact && 'is-compact')}>
      <div className="pd-mcard__ph">
        {p.active && p.photo ? <img src={p.photo} alt={`Batching plant ${p.name}`} loading="lazy" /> : (
          <>
            <HardHat aria-hidden="true" />
            <span className="pd-mcard__soon">COMING SOON</span>
          </>
        )}
      </div>
      <div className="pd-mcard__body">
        <strong className="pd-mcard__name">{titleOf(p)}</strong>
        <span className="pd-mcard__addr">{textOf(p)}</span>
        <a href="#plant" className="pd-mcard__link">{p.active ? 'Lihat Peta' : 'Info Lebih Lanjut'}<ArrowUpRight aria-hidden="true" /></a>
      </div>
      {compact && <button type="button" className="pd-mcard__x" aria-label="Tutup" onClick={onClose}><X aria-hidden="true" /></button>}
    </div>
  )
}

/**
 * One active pin at a time (default Soekarno Hatta). Hover / focus / tap switches it; leaving the
 * pins never closes it. Every card is mounted (hidden) so GSAP can cross-fade old -> new.
 * Touch / small screens: a tapped pin shows a readable card at the bottom of the map instead.
 */
export default function MapD() {
  const wrap = useRef(null)
  const scroller = useRef(null)
  const canvas = useRef(null)
  const sheet = useRef(null)
  const [s, setS] = useState(0.8)
  const [active, setActive] = useState(DEFAULT_PIN)
  const [tapped, setTapped] = useState(false) // touch: show the readable bottom sheet
  const desk = useMedia('(hover: hover) and (min-width: 1024px)')
  const mobile = useMedia('(max-width: 599px)')

  useLayoutEffect(() => {
    const el = wrap.current
    if (!el) return
    const measure = () => {
      const r = el.getBoundingClientRect()
      setS(mobile ? r.height / MAP_H : r.width / MAP_W)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [mobile])

  // mobile: canvas is wider than the frame, start panned like the design (x = -65 at 350px)
  useEffect(() => {
    if (mobile && scroller.current) scroller.current.scrollLeft = 65
  }, [mobile, s])

  // the card shown inside the map (on touch, a tapped pin uses the bottom sheet instead)
  const inMap = !desk && tapped ? null : active
  const sheetPin = !desk && tapped && active ? PINS.find((p) => p.name === active) : null

  // cross-fade: every card that is not the active one fades out, the active one fades in.
  // Explicit end values + killing stale tweens -> fast hovering never leaves two cards or a half fade.
  const first = useRef(true)
  useLayoutEffect(() => {
    if (first.current) { first.current = false; return }
    if (!motionOK() || !canvas.current) return
    canvas.current.querySelectorAll('.pd-pin').forEach((pin) => {
      const on = pin.dataset.name === inMap
      const card = pin.querySelector('.pd-pin__card')
      const halo = pin.querySelector('.pd-pin__halo')
      if (on) gsap.fromTo(card, { autoAlpha: 0, y: 8, scale: 0.97 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.25, delay: 0.08, ease: 'power2.out', overwrite: true })
      // also catches a card still waiting in its fade-in delay: kill it and send it to 0
      else {
        gsap.killTweensOf(card) // includes a fade-in still waiting in its delay
        if (+gsap.getProperty(card, 'opacity') > 0) gsap.to(card, { autoAlpha: 0, y: 6, scale: 0.97, duration: 0.15, ease: 'power2.in' })
        else gsap.set(card, { autoAlpha: 0 })
      }
      gsap.to(halo, { scale: on ? 1.4 : 1, duration: 0.3, ease: 'power2.out', overwrite: 'auto' })
    })
  }, [inMap])

  useLayoutEffect(() => {
    if (!sheetPin || !motionOK() || !sheet.current) return
    const tw = gsap.fromTo(sheet.current, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out', overwrite: 'auto' })
    return () => tw.kill()
  }, [sheetPin])

  const pick = (name, viaTap) => {
    setActive(name)
    setTapped(!!viaTap)
  }

  return (
    <div className="pd-map" ref={wrap}>
      <div className="pd-map__scroll" ref={scroller}>
        <div className="pd-map__sizer" style={{ width: MAP_W * s, height: MAP_H * s }}>
          <div className="pd-map__canvas" ref={canvas} style={{ transform: `scale(${s})` }}>
            <svg className="pd-map__land" viewBox={`0 0 ${MAP_W} ${MAP_H}`} width={MAP_W} height={MAP_H} aria-hidden="true" dangerouslySetInnerHTML={{ __html: LAND_SVG }} />
            {MAP_LABELS.map((l) => (
              <span key={l.text} className={cx('pd-map__lbl', SEA.has(l.text) && 'is-sea')} style={{ left: l.x, top: l.y, fontSize: l.size }} aria-hidden="true">{l.text}</span>
            ))}
            {PINS.map((p) => {
              const open = p.name === inMap
              return (
                <div
                  key={p.name}
                  data-name={p.name}
                  className={cx('pd-pin', p.active ? 'is-active' : 'is-soon', open && 'is-open', p.name === active && 'is-sel', p.side === 'left' && 'is-left')}
                  style={{ left: p.x - 14, top: p.y - 14 }}
                  onMouseEnter={() => desk && pick(p.name)}
                >
                  <button
                    type="button"
                    className="pd-pin__btn"
                    aria-label={`${titleOf(p)}${p.active ? '' : ' (segera hadir)'}`}
                    aria-pressed={p.name === active}
                    onFocus={() => desk && pick(p.name)}
                    onClick={() => pick(p.name, !desk)}
                  >
                    <span className="pd-pin__halo" /><span className="pd-pin__ring" /><span className="pd-pin__dot" />
                  </button>
                  <div className="pd-pin__card" aria-hidden={!open}><PinCard p={p} /></div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
      {sheetPin && (
        <div className="pd-map__sheet" ref={sheet} role="dialog" aria-label={titleOf(sheetPin)}>
          <PinCard p={sheetPin} compact onClose={() => { setTapped(false); setActive(null) }} />
        </div>
      )}
    </div>
  )
}
