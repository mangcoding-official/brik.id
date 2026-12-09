import { useEffect, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { CustomEase } from 'gsap/CustomEase'
import { Flip } from 'gsap/Flip'
import { motionOK } from '../../lib/env.js'

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, CustomEase, Flip)

// house eases
CustomEase.create('pe.out', 'M0,0 C0.16,1 0.3,1 1,1')
CustomEase.create('pe.inOut', 'M0,0 C0.76,0 0.24,1 1,1')

export { gsap, ScrollTrigger, SplitText, Flip }

/** breakpoint ids: xl >= 1600 (1920 design), lg 1024-1599 (1440), md 600-1023 (768), sm < 600 (390) */
const QUERIES = [
  ['xl', '(min-width: 1600px)'],
  ['lg', '(min-width: 1024px)'],
  ['md', '(min-width: 600px)'],
]
const readBp = () => {
  if (typeof window === 'undefined') return 'lg'
  for (const [id, q] of QUERIES) if (window.matchMedia(q).matches) return id
  return 'sm'
}

export function useBp() {
  const [bp, setBp] = useState(readBp)
  useEffect(() => {
    const mqs = QUERIES.map(([, q]) => window.matchMedia(q))
    const on = () => setBp(readBp())
    mqs.forEach((m) => m.addEventListener('change', on))
    return () => mqs.forEach((m) => m.removeEventListener('change', on))
  }, [])
  return bp
}

export const isDesk = (bp) => bp === 'xl' || bp === 'lg'

/** fine pointer (mouse) */
export const finePointer = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * Runs `fn` inside a gsap.context scoped to `scope` only when motion is allowed.
 * Everything created inside (tweens, ScrollTriggers, SplitTexts) is reverted on cleanup,
 * so the DOM returns to its designed (static) state.
 */
export function useGsap(fn, deps, scope) {
  useLayoutEffect(() => {
    if (!motionOK()) return undefined
    let extra
    const ctx = gsap.context((self) => {
      extra = fn(self)
    }, scope?.current || undefined)
    return () => {
      if (typeof extra === 'function') extra()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** the page's Lenis instance (null when motion is off) */
export const lenisRef = { current: null }

/** smooth-scroll to a y position or element */
export function scrollToY(target, opts = {}) {
  if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.2, ...opts })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: 'auto' })
  else target?.scrollIntoView?.()
}
