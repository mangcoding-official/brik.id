// ?static in the URL renders every animation in its final state (used for screenshots / QA).
export const isStatic = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('static')

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** true when animations should run */
export const motionOK = () => !isStatic && !prefersReducedMotion()

if (isStatic && typeof document !== 'undefined') document.documentElement.classList.add('is-static')
