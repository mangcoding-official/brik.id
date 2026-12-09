// All motion for design D, done with GSAP. Only called when motionOK() is true;
// in ?static / reduced-motion mode the CSS already renders the final state.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(ScrollTrigger, Flip)
export { gsap, ScrollTrigger, Flip }

const EASE = 'power3.out'

// hover micro-animations (event delegation, so cards created later by filters/map also work)
// [element selector, child selector or null (= element itself), vars on enter]
const HOVERS = [
  ['.pd-btn', null, { y: -2 }],
  ['.pd-btn', '.pd-arrow', { x: 4 }],
  ['.pd-link', 'svg', { x: 4 }],
  ['.pd-panel__link', 'svg', { x: 4 }],
  ['.pd-nav__a:not(.is-active)', '.pd-nav__bar', { scaleX: 1 }],
  ['.pd-pcard__a', '.pd-pcard__img img', { scale: 1.04 }],
  ['.pd-pcard__a', null, { y: -4 }],
  ['.pd-proj', '.pd-proj__img img', { scale: 1.04 }],
  ['.pd-proj', '.pd-proj__go svg', { x: 2, y: -2 }],
  ['.pd-panel__slim', '.pd-panel__plus', { rotate: 90 }],
  ['.pd-kom__vis', '.pd-kom__photo img', { scale: 1.04 }],
  ['.pd-plant', null, { y: -4 }],
  ['.pd-plant', '.pd-plant__img img', { scale: 1.04 }],
  ['.pd-trust__cell', null, { y: -3 }],
  ['.pd-feat', null, { y: -4 }],
  ['.pd-feat', '.pd-feat__ic', { rotate: -6, scale: 1.05 }],
  ['.pd-feat', '.pd-feat__link svg', { x: 4 }],
  ['.pd-kon__it', '.pd-kon__ic', { scale: 1.08 }],
  ['.pd-ft__chip', null, { y: -2 }],
  ['.pd-ft__kl', '.pd-ft__kc', { scale: 1.08 }],
  ['.pd-soc a', null, { y: -2 }],
  ['.pd-mcard__link', 'svg', { x: 2, y: -2 }],
  ['.pd-batcta', '.pd-batcta__go svg', { x: 4 }],
  ['.pd-pin', '.pd-pin__dot', { scale: 1.2 }],
]
const RESET = { x: 0, y: 0, scale: 1, rotate: 0, scaleX: 0 }

function hovers(root) {
  if (!window.matchMedia('(hover: hover)').matches) return () => {}
  const run = (e, enter) => {
    for (const [sel, child, vars] of HOVERS) {
      const el = e.target.closest?.(sel)
      if (!el || !root.contains(el) || el.contains(e.relatedTarget)) continue
      const targets = child ? el.querySelectorAll(child) : [el]
      if (!targets.length) continue
      const to = enter ? vars : Object.fromEntries(Object.keys(vars).map((k) => [k, RESET[k]]))
      gsap.to(targets, { ...to, duration: enter ? 0.35 : 0.45, ease: 'power2.out', overwrite: 'auto' })
    }
  }
  const over = (e) => run(e, true)
  const out = (e) => run(e, false)
  root.addEventListener('pointerover', over)
  root.addEventListener('pointerout', out)
  return () => {
    root.removeEventListener('pointerover', over)
    root.removeEventListener('pointerout', out)
  }
}

/** Builds every scroll/loop animation of the page. Returns the context (revert on unmount). */
export function setupPage(root, { onSolid }) {
  let offHover = () => {}
  const mm = gsap.matchMedia()
  const offs = []

  const ctx = gsap.context(() => {
    const q = gsap.utils.selector(root)

    // ---- hero entrance
    gsap.timeline({ defaults: { ease: EASE } })
      .from(q('.pd-hero__bg img'), { scale: 1.06, duration: 1.8, ease: 'power2.out' }, 0)
      .from(q('.pd-header'), { autoAlpha: 0, duration: 0.8, ease: 'none' }, 0.1)
      .from(q('.pd-hero .pd-in'), { autoAlpha: 0, y: 28, duration: 0.9, stagger: 0.15 }, 0.15)

    // ---- sticky nav: solid navy after the hero
    ScrollTrigger.create({
      trigger: q('.pd-hero')[0],
      start: 'bottom 120px',
      end: 'max',
      onEnter: () => onSolid(true),
      onLeaveBack: () => onSolid(false),
    })

    // ---- section reveals (fade-up, light stagger within a batch)
    const reveal = q('[data-r]')
    gsap.set(reveal, { autoAlpha: 0, y: 28 })
    // explicit end values, so a reveal can never stop at a partial opacity
    const show = (batch) => gsap.fromTo(batch, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.85, ease: EASE, stagger: Math.min(0.09, 0.45 / batch.length), overwrite: true, force3D: true })
    // end: 'max' keeps every trigger "active" from its start to the bottom of the page, so a jump
    // (anchor link, End key) that skips past an element still fires onEnter; onLeave is a fallback.
    ScrollTrigger.batch(reveal, { start: 'top 92%', end: 'max', once: true, onEnter: show, onLeave: show })

    // ---- marquee: infinite loop, slows to a stop on hover
    const mqEl = q('.pd-mq')[0]
    const mq = gsap.to(q('.pd-mq__track'), { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
    const slow = () => gsap.to(mq, { timeScale: 0, duration: 0.6, overwrite: true })
    const fast = () => gsap.to(mq, { timeScale: 1, duration: 0.6, overwrite: true })
    mqEl.addEventListener('mouseenter', slow)
    mqEl.addEventListener('mouseleave', fast)
    offs.push(() => { mqEl.removeEventListener('mouseenter', slow); mqEl.removeEventListener('mouseleave', fast) })

    // ---- 1920 logo rows (only visible >= 1600)
    mm.add('(min-width: 1600px)', () => {
      const rows = q('.pd-lrow__track')
      const tweens = rows.map((t, i) => (i === 1
        ? gsap.fromTo(t, { xPercent: -50 }, { xPercent: 0, duration: 90, ease: 'none', repeat: -1 })
        : gsap.to(t, { xPercent: -50, duration: i === 0 ? 80 : 75, ease: 'none', repeat: -1 })))
      const box = q('.pd-trust__rows')[0]
      const s = () => tweens.forEach((t) => gsap.to(t, { timeScale: 0, duration: 0.6, overwrite: true }))
      const f = () => tweens.forEach((t) => gsap.to(t, { timeScale: 1, duration: 0.6, overwrite: true }))
      box.addEventListener('mouseenter', s)
      box.addEventListener('mouseleave', f)
      return () => { box.removeEventListener('mouseenter', s); box.removeEventListener('mouseleave', f) }
    })

    // ---- map: pulse on the active pins
    q('.pd-pin.is-active .pd-pin__ring').forEach((ring, i) => {
      gsap.fromTo(ring, { scale: 0.6, opacity: 0.9 }, { scale: 2.1, opacity: 0, duration: 2.4, ease: 'power1.out', repeat: -1, delay: (i % 3) * 0.8 })
    })

    offHover = hovers(root)
  }, root)

  // refresh trigger positions once images have their final size
  let t = 0
  const refresh = () => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 120) }
  root.querySelectorAll('img').forEach((img) => {
    if (!img.complete) { img.addEventListener('load', refresh, { once: true }); offs.push(() => img.removeEventListener('load', refresh)) }
  })
  window.addEventListener('load', refresh)
  if (document.fonts?.ready) document.fonts.ready.then(refresh)

  return () => {
    clearTimeout(t)
    window.removeEventListener('load', refresh)
    offs.forEach((f) => f())
    offHover()
    mm.revert()
    ctx.revert()
  }
}
