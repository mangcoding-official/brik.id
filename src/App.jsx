import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { isStatic } from './lib/env.js'

const DesignD = lazy(() => import('./designs/d/DesignD.jsx'))
const DesignE = lazy(() => import('./designs/e/DesignE.jsx'))

const DESIGNS = [
  { id: 'd', label: 'Desain 1', title: 'BRIK Mix — Beton Ready-Mix (Desain 1)' },
  { id: 'e', label: 'Desain 2', title: 'BRIK Mix — Beton Ready-Mix (Desain 2)' },
]

const readHash = () => (window.location.hash.replace('#', '').toLowerCase() === 'e' ? 'e' : 'd')

function DesignToggle({ active, onChange }) {
  const btns = useRef({})
  const [pill, setPill] = useState({ x: 0, w: 0 })
  useLayoutEffect(() => {
    const el = btns.current[active]
    if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth })
  }, [active])
  return (
    <div className="ds-toggle" role="group" aria-label="Ganti desain">
      <span className="ds-toggle__label">Tipe desain</span>
      <div className="ds-toggle__btns">
        <span className="ds-toggle__pill" style={{ width: pill.w, transform: `translateX(${pill.x}px)` }} />
        {DESIGNS.map((d) => (
          <button key={d.id} ref={(el) => (btns.current[d.id] = el)} className="ds-toggle__btn" aria-pressed={active === d.id} onClick={() => onChange(d.id)}>
            {d.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function App() {
  const [design, setDesign] = useState(readHash)
  const curtain = useRef(null)
  const busy = useRef(false)

  useEffect(() => {
    const onHash = () => setDesign(readHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = DESIGNS.find((d) => d.id === design).title
  }, [design])

  const change = async (id) => {
    if (id === design || busy.current) return
    busy.current = true
    const el = curtain.current
    const reduce = isStatic || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (el && !reduce) {
      el.classList.add('is-on')
      await el.animate([{ transform: 'translateY(100%)' }, { transform: 'translateY(0%)' }], { duration: 520, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished
    }
    window.history.replaceState(null, '', `#${id}`)
    window.scrollTo(0, 0)
    setDesign(id)
    if (el && !reduce) {
      await new Promise((r) => setTimeout(r, 120))
      await el.animate([{ transform: 'translateY(0%)' }, { transform: 'translateY(-100%)' }], { duration: 620, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' }).finished
      el.animate([{ transform: 'translateY(100%)' }], { duration: 0, fill: 'forwards' })
      el.classList.remove('is-on')
    }
    busy.current = false
  }

  return (
    <>
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#161C2D' }} />}>
        {design === 'd' ? <DesignD key="d" /> : <DesignE key="e" />}
      </Suspense>
      <div ref={curtain} className="ds-curtain" aria-hidden="true" />
      <DesignToggle active={design} onChange={change} />
    </>
  )
}
