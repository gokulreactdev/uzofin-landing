import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { partners, partnersHeading } from '@/data/partners'
import styles from './Partners.module.scss'

function LogoList({ clone = false }) {
  return (
    <ul className={clone ? `${styles.list} ${styles.clone}` : styles.list} aria-hidden={clone || undefined}>
      {partners.map(({ name, src, width, ratio }) => (
        <li key={name} className={styles.item} data-logo>
          <img
            className={styles.logo}
            src={src}
            alt={clone ? '' : name}
            width={width}
            height={Math.round(width / ratio)}
            style={{ '--w': width }}
            decoding="async"
          />
        </li>
      ))}
    </ul>
  )
}

export default function Partners() {
  const root = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: 'top 80%', once: true } })
          .from('[data-partners-heading]', { autoAlpha: 0, y: 20, duration: 0.8 })
          // cleared afterwards so the CSS hover opacity takes over again
          .from(
            '[data-logo]',
            { autoAlpha: 0, y: 24, duration: 0.7, stagger: 0.06, clearProps: 'opacity,visibility,transform' },
            0.15,
          )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.partners} aria-labelledby="partners-title">
      <div className={styles.head}>
        <h2 id="partners-title" className={styles.heading} data-partners-heading>
          {partnersHeading}
        </h2>
      </div>

      {/* desktop: one evenly spaced row; tablet & mobile: endless marquee */}
      <div className={styles.row}>
        <div className={styles.track}>
          <LogoList />
          <LogoList clone />
        </div>
      </div>
    </section>
  )
}
