import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { PRODUCTS } from '../../../data/content.js'
import { CATALOG_TITLE } from '../data.js'
import { gsap, Flip, SplitText, useGsap } from '../lib.js'
import { motionOK } from '../../../lib/env.js'

function Card({ p, xl }) {
  return (
    <article className="kt__card" data-flip-id={p.idx} data-cursor="view">
      <div className="kt__media"><img src={p.img} alt={p.title} loading="lazy" /></div>
      <div className="kt__shade" aria-hidden="true" />
      <span className="kt__idx">{p.idx}</span>
      <div className="kt__info">
        <span className="kt__tag">{p.tag}</span>
        <div className="kt__row">
          <div className="kt__txt">
            <h3 className="kt__title">{p.title}</h3>
            <p className="kt__desc">{p.desc}</p>
          </div>
          <a href="#e-katalog" className="kt__go" aria-label={`Detail ${p.title}`}><ArrowUpRight size={xl ? 20 : 18} strokeWidth={2} /></a>
        </div>
      </div>
    </article>
  )
}

export default function Catalog({ bp }) {
  const root = useRef(null)
  const track = useRef(null)
  const flipState = useRef(null)
  const [order, setOrder] = useState([0, 1, 2, 3])
  const [dot, setDot] = useState(0)
  const xl = bp === 'xl'
  const sm = bp === 'sm'

  const shift = (d) => {
    if (motionOK()) flipState.current = Flip.getState(track.current.querySelectorAll('.kt__card'))
    setOrder((o) => (d > 0 ? [...o.slice(1), o[0]] : [o[3], ...o.slice(0, 3)]))
  }
  useLayoutEffect(() => {
    if (!flipState.current) return
    Flip.from(flipState.current, { duration: 0.9, ease: 'pe.inOut', stagger: 0.04, absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.6 }) })
    flipState.current = null
  }, [order])

  const prevDot = useRef(0)
  useLayoutEffect(() => {
    const prev = prevDot.current
    prevDot.current = dot
    if (prev === dot || !motionOK()) return
    const spans = root.current?.querySelectorAll('.kt__dots span')
    if (!spans) return
    gsap.fromTo(spans[dot], { width: 8, backgroundColor: '#A9B4C4' }, { width: 24, backgroundColor: '#FFCD03', duration: 0.45, ease: 'power3.out', clearProps: 'all' })
    gsap.fromTo(spans[prev], { width: 24, backgroundColor: '#FFCD03' }, { width: 8, backgroundColor: '#A9B4C4', duration: 0.45, ease: 'power3.out', clearProps: 'all' })
  }, [dot])

  const onScroll = (e) => {
    const t = e.currentTarget
    const card = t.firstElementChild
    if (!card) return
    setDot(Math.min(3, Math.round(t.scrollLeft / (card.offsetWidth + 16))))
  }

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.kt__h'), { type: 'lines', mask: 'lines' })
    gsap.from(split.lines, { yPercent: 105, duration: 1.1, ease: 'pe.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 75%' } })
    const cards = el.querySelectorAll('.kt__card')
    const imgs = el.querySelectorAll('.kt__media img')
    const tl = gsap.timeline({ scrollTrigger: { trigger: track.current, start: 'top 85%' } })
    tl.fromTo(cards, { clipPath: 'inset(100% 0% 0% 0% round var(--r))' }, { clipPath: 'inset(0% 0% 0% 0% round var(--r))', duration: 1.3, ease: 'pe.inOut', stagger: 0.1, clearProps: 'clipPath' })
      .from(imgs, { scale: 1.35, duration: 1.6, ease: 'pe.out', stagger: 0.1 }, 0)
      .from(el.querySelectorAll('.kt__info, .kt__idx'), { opacity: 0, y: 24, duration: 0.8, ease: 'pe.out', stagger: 0.06 }, 0.6)
    return () => split.revert()
  }, [bp], root)

  return (
    <section ref={root} id="e-katalog" className="kt" aria-labelledby="kt-h">
      <div className="kt__head">
        <h2 id="kt-h" className="kt__h">{CATALOG_TITLE}</h2>
        <div className="kt__actions">
          <a href="#e-katalog" className={`pe-link ${xl ? 'pe-link--u' : ''}`} data-cursor="link">Lihat Katalog Lengkap <ArrowRight size={16} strokeWidth={2} /></a>
          {xl && (
            <div className="kt__nav">
              <button type="button" className="kt__arrow" onClick={() => shift(-1)} aria-label="Produk sebelumnya" data-magnetic><ArrowLeft size={20} strokeWidth={2} /></button>
              <button type="button" className="kt__arrow kt__arrow--y" onClick={() => shift(1)} aria-label="Produk berikutnya" data-magnetic><ArrowRight size={20} strokeWidth={2} /></button>
            </div>
          )}
        </div>
      </div>
      <div ref={track} className="kt__track" onScroll={sm ? onScroll : undefined}>
        {order.map((i) => <Card key={PRODUCTS[i].idx} p={PRODUCTS[i]} xl={xl} />)}
      </div>
      {sm && (
        <div className="kt__dots" aria-hidden="true">
          {PRODUCTS.map((p, i) => <span key={p.idx} className={i === dot ? 'is-on' : ''} />)}
        </div>
      )}
    </section>
  )
}
