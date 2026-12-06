import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { suiteFeatures, suiteIntro } from '@/data/suite'
import FeatureCard from './FeatureCard'
import styles from './Suite.module.scss'

// Scrubbed drift for one column; opposite signs make the columns slide past each other
const drift = (targets, trigger, from, to) =>
  gsap.fromTo(
    targets,
    { y: from },
    {
      y: to,
      ease: 'none',
      scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: 1 },
    },
  )

export default function Suite() {
  const sectionRef = useRef(null)
  const listRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-suite-intro]', {
          y: 30,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.12,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
        })

        gsap.from('[data-suite-card]', {
          y: 60,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.14,
          scrollTrigger: { trigger: listRef.current, start: 'top 80%', once: true },
        })
      })

      // the staggered two-column layout only exists on desktop
      mm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
        drift('[data-col="1"]', listRef.current, 30, -30)
        drift('[data-col="2"]', listRef.current, -30, 40)
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="suite-title">
      <div className={styles.inner}>
        <header className={styles.intro}>
          <h2 id="suite-title" className={styles.title} data-suite-intro>
            {suiteIntro.title.map((line) => (
              <span key={line} className={styles.titleLine}>
                {line}
              </span>
            ))}
          </h2>
          <p className={styles.lead} data-suite-intro>
            {suiteIntro.text}
          </p>
        </header>

        <ul ref={listRef} className={styles.list}>
          {suiteFeatures.map(({ id, ...feature }, index) => (
            <li key={id} className={styles.item} data-col={index % 2 ? 2 : 1}>
              <FeatureCard {...feature} data-suite-card />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
