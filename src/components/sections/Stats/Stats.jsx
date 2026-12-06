import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { stats, statsTitle } from '@/data/stats'
import ribbon from '@/assets/images/ribbon-sphere.png'
import glow from '@/assets/images/stats-glow.jpg'
import CountUp from './CountUp'
import styles from './Stats.module.scss'

function StatItem({ end, decimals, suffix, unit, label, tone }) {
  const after = (
    <>
      {suffix}
      {unit && (
        <>
          {' '}
          <span className={styles.unit}>{unit}</span>
        </>
      )}
    </>
  )

  return (
    <li data-stat>
      <p className={styles.value}>
        <CountUp
          end={end}
          decimals={decimals}
          after={after}
          srText={`${end}${suffix}${unit ? ` ${unit}` : ''}`}
          valueClassName={styles[tone]}
        />
      </p>
      <p className={styles.label} data-stat-label>
        {label}
      </p>
    </li>
  )
}

export default function Stats() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const section = sectionRef.current
        const ribbonReveal = section.querySelector('[data-ribbon-reveal]')

        gsap.from('[data-stats-title]', {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          scrollTrigger: { trigger: section, start: 'top 80%', once: true },
        })

        gsap.from(ribbonReveal, {
          scale: 0.82,
          autoAlpha: 0,
          duration: 1.6,
          ease: 'expo.out',
          scrollTrigger: { trigger: ribbonReveal, start: 'top 85%', once: true },
        })

        gsap.from('[data-stats-glow]', {
          autoAlpha: 0,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: section, start: 'top 75%', once: true },
        })

        // gentle idle bob, independent of scroll
        gsap.to('[data-ribbon-float]', {
          y: -16,
          duration: 3.2,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
        })

        gsap.fromTo(
          '[data-ribbon]',
          { rotation: -20 },
          {
            rotation: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          },
        )

        const items = gsap.utils.toArray('[data-stat]', section)
        gsap.from(items, {
          y: 40,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.15,
          scrollTrigger: { trigger: items[0], start: 'top 85%', once: true },
        })
        gsap.from(gsap.utils.toArray('[data-stat-label]', section), {
          y: 14,
          autoAlpha: 0,
          duration: 0.8,
          delay: 0.35,
          stagger: 0.15,
          scrollTrigger: { trigger: items[0], start: 'top 85%', once: true },
        })
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="stats-title">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <h2 id="stats-title" className={styles.title} data-stats-title>
            {statsTitle.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </h2>

          <div className={styles.visual}>
            <img
              src={glow}
              alt=""
              className={styles.glow}
              width="1200"
              height="1022"
              loading="lazy"
              decoding="async"
              data-stats-glow
            />
            <div className={styles.ribbonReveal} data-ribbon-reveal>
              <div data-ribbon-float>
                <img
                  src={ribbon}
                  alt=""
                  className={styles.ribbon}
                  width="840"
                  height="883"
                  loading="lazy"
                  decoding="async"
                  data-ribbon
                />
              </div>
            </div>
          </div>
        </div>

        <ul className={styles.list}>
          {stats.map(({ id, ...stat }) => (
            <StatItem key={id} {...stat} />
          ))}
        </ul>
      </div>
    </section>
  )
}
