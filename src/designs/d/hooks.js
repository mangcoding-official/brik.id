import { useEffect, useState } from 'react'
import { motionOK } from '../../lib/env.js'

/** true while motion is allowed (not ?static, no reduced-motion preference) */
export function useMotion() {
  const [ok, setOk] = useState(motionOK)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setOk(motionOK())
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return ok
}

/** matchMedia as state */
export function useMedia(query) {
  const [m, setM] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setM(mq.matches)
    on()
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return m
}
