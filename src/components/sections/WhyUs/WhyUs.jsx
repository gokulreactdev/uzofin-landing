import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { useSound } from '@/context/SoundContext'
import { ArrowUpRight } from '@/components/ui/Icons/Icons'
import { whyUsIntro, whyUsRows } from '@/data/whyUs'
import Marquee from './Marquee'
import styles from './WhyUs.module.scss'

function FeatureItem({ title, text }) {
  const { play } = useSound()

  return (
    <div className={styles.feature} onMouseEnter={() => play('hover')}>
      <h3 className={styles.featureTitle}>{title}</h3>
      <ArrowUpRight size={14} className={styles.featureArrow} />
      <p className={styles.featureText}>{text}</p>
    </div>
  )
}

export default function WhyUs() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const tl = gsap.timeline({
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })

      tl.from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.12, ease: 'power4.out' })
        .from(`.${styles.intro}`, { y: 24, autoAlpha: 0, duration: 0.9 }, '-=0.6')
        .from(
          `.${styles.row}`,
          { y: 30, autoAlpha: 0, duration: 1, stagger: 0.12 },
          '-=0.5',
        )
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="why-title">
      <div className="container">
        <h2 id="why-title" className={styles.title}>
          <span className={styles.mask}>
            <span data-word className={styles.word}>Why</span>
          </span>{' '}
          <span className={styles.mask}>
            <span data-word className={`${styles.word} ${styles.brand} text-grad-pink`}>
              UzOFin?
            </span>
          </span>
        </h2>
        <p className={styles.intro}>{whyUsIntro}</p>
      </div>

      <div className={styles.rows}>
        {whyUsRows.map((row) => (
          <Marquee
            key={row.id}
            className={styles.row}
            items={row.items}
            direction={row.direction}
            speed={row.speed}
            renderItem={(item) => <FeatureItem title={item.title} text={item.text} />}
          />
        ))}
      </div>
    </section>
  )
}
