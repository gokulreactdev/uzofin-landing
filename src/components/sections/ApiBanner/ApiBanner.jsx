import { Fragment, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import Button from '@/components/ui/Button/Button'
import styles from './ApiBanner.module.scss'

// The gradient phrase stays one unit: transforming children inside a
// background-clip:text parent breaks the clip in Chromium.
const headingParts = [
  ...'Build Faster with Our'.split(' ').map((text) => ({ text })),
  { text: 'Powerful API’s', accent: true },
]

export default function ApiBanner() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const section = sectionRef.current

      gsap.fromTo(
        `.${styles.lines}`,
        { scale: 0.9, autoAlpha: 0 },
        {
          scale: 1,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'center 55%', scrub: 0.6 },
        },
      )

      gsap
        .timeline({ scrollTrigger: { trigger: section, start: 'top 75%', once: true } })
        .from('[data-word]', { yPercent: 110, duration: 1, stagger: 0.08, ease: 'power4.out' })
        .from(
          [`.${styles.subtitle}`, `.${styles.action}`],
          { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.12 },
          '-=0.6',
        )

      // Two soft beams run in from the edges along the lines and meet in the middle.
      // The layer is masked by the lines image, so only the strokes light up.
      const pulse = gsap
        .timeline({ repeat: -1, repeatDelay: 1.4, paused: true })
        .fromTo(
          `.${styles.beamLeft}`,
          { xPercent: -100 },
          { xPercent: 200, duration: 2.6, ease: 'power1.inOut' },
        )
        .fromTo(
          `.${styles.beamRight}`,
          { xPercent: 100 },
          { xPercent: -200, duration: 2.6, ease: 'power1.inOut' },
          '<',
        )
        .fromTo(
          `.${styles.beam}`,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.6, ease: 'sine.out', yoyo: true, repeat: 1, repeatDelay: 1.4 },
          '<',
        )

      ScrollTrigger.create({
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => (self.isActive ? pulse.play() : pulse.pause()),
      })
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="api-title">
      <div className={styles.art} aria-hidden="true">
        <div className={styles.lines}>
          <div className={styles.pulse}>
            <span className={`${styles.beam} ${styles.beamLeft}`} />
            <span className={`${styles.beam} ${styles.beamRight}`} />
          </div>
        </div>
      </div>

      <div className={`container ${styles.content}`}>
        <h2 id="api-title" className={styles.title}>
          {headingParts.map(({ text, accent }, i) => (
            <Fragment key={text}>
              {i > 0 && ' '}
              <span className={styles.mask}>
                <span data-word className={accent ? `${styles.word} text-grad-pink` : styles.word}>
                  {text}
                </span>
              </span>
            </Fragment>
          ))}
        </h2>
        <p className={styles.subtitle}>
          Plug into secure, developer-friendly financial API’s and launch in days, not months
        </p>
        <div className={styles.action}>
          <Button>START BUILDING</Button>
        </div>
      </div>
    </section>
  )
}
