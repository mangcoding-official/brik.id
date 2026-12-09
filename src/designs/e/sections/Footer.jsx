import { useRef } from 'react'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { EMAIL, PHONE } from '../../../data/content.js'
import { gsap, SplitText, useGsap } from '../lib.js'

const TITLE = 'Siap mengunci jadwal cor proyek Anda?'

export default function Footer({ bp }) {
  const root = useRef(null)
  const xl = bp === 'xl'
  const lbl = (t) => (xl ? t.toUpperCase() : t)

  useGsap(() => {
    const el = root.current
    const split = SplitText.create(el.querySelector('.ft__h'), { type: 'lines,words', mask: 'lines' })
    gsap.from(split.words, { yPercent: 110, duration: 1.2, ease: 'pe.out', stagger: 0.05, scrollTrigger: { trigger: el, start: 'top 70%' } })
    gsap.from(el.querySelectorAll('.ft__btns > *'), { opacity: 0, y: 24, duration: 0.9, ease: 'pe.out', stagger: 0.1, delay: 0.4, scrollTrigger: { trigger: el, start: 'top 70%' } })
    if (el.querySelector('.ft__glow')) gsap.fromTo('.ft__glow', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 20%', scrub: true } })
    // curtain: the footer slides up from underneath the CTA
    const foot = el.querySelector('.ft__foot')
    gsap.fromTo(foot.querySelector('.ft__inner'), { yPercent: -35, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: 'none', scrollTrigger: { trigger: foot, start: 'top bottom', end: 'bottom bottom', scrub: true } })
    gsap.fromTo(foot, { clipPath: 'inset(18% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: foot, start: 'top bottom', end: 'bottom bottom', scrub: true } })
    return () => split.revert()
  }, [bp], root)

  return (
    <footer ref={root} id="e-cta" className={`ft ${xl ? 'ft--xl' : ''}`}>
      <div className="ft__cta">
        {xl && <div className="ft__grid" aria-hidden="true" />}
        {xl && <div className="ft__glow" aria-hidden="true" />}
        <div className="ft__ctain">
          <h2 className="ft__h">{TITLE}</h2>
          <div className="ft__btns">
            <a href="#e-cta" className="ft__btn ft__btn--y" data-magnetic data-cursor="link">Pesan Beton <ArrowRight size={16} strokeWidth={2} /></a>
            <a href={`https://wa.me/${PHONE.replace(/\D/g, '')}`} className="ft__btn ft__btn--o" data-magnetic data-cursor="link">
              {xl && <MessageCircle size={16} strokeWidth={2} />}{PHONE}{!xl && <MessageCircle size={16} strokeWidth={2} />}
            </a>
          </div>
        </div>
      </div>
      <div className="ft__foot">
        <div className="ft__inner">
          <span className="ft__rule" />
          <div className="ft__cols">
            <div className="ft__col ft__brand">
              <span className="pe-logo pe-logo--ft">BRIK</span>
              <p>Semua bahan bangunan, dari beton ready-mix hingga cat tembok, dengan harga terjangkau.</p>
            </div>
            <div className="ft__col ft__lok">
              <h3>{lbl('Lokasi Produksi')}</h3>
              <p>Jabodetabek · 9 plant</p><p>Bandung · 1 plant</p><p className="ft__dim">Bandung Barat, Semarang, Bali · segera</p>
            </div>
            <div className="ft__col ft__kon">
              <h3>{lbl('Kontak')}</h3>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a><a href={`tel:${PHONE.replace(/[^\d+]/g, '')}`}>{PHONE}</a>
            </div>
            <div className="ft__col ft__ter"><h3>{lbl('Terdaftar')}</h3><p>KOMDIGI</p></div>
            <div className="ft__col ft__cat"><h3>{lbl('Butuh Cat?')}</h3><p>PaintPro</p><p>Toko Cat 1</p></div>
          </div>
          {!xl && <span className="ft__rule" />}
          <div className="ft__bottom">
            <span>© 2026 BRIK — [RE]CONSTRUCTING CONSTRUCTION</span>
            <span>INSTAGRAM · LINKEDIN · KEBIJAKAN PRIVASI</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
