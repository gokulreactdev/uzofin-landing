import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import Button from '@/components/ui/Button/Button'
import clsx from '@/lib/clsx'
import discsImage from '@/assets/images/cta-discs.jpg'
import styles from './Cta.module.scss'

// Both discs are crops of the same render, so each can float on its own.
// `depth` scales the mouse parallax (further discs move less).
const DISCS = [
  { id: 'top', className: styles.discTop, depth: 26, float: { y: -14, rotation: 6, duration: 3.4 } },
  { id: 'bottom', className: styles.discBottom, depth: 40, float: { y: 16, rotation: -7, duration: 4.1 } },
]

export default function Cta() {
  const sectionRef = useRef(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(
        {
          motion: '(prefers-reduced-motion: no-preference)',
          pointer: '(hover: hover) and (pointer: fine) and (min-width: 1025px)',
        },
        ({ conditions }) => {
          if (!conditions.motion) return undefined

          const tl = gsap.timeline({
            scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', once: true },
          })
          tl.from(`.${styles.lineInner}`, { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out' })
            .from(
              `.${styles.discFloat}`,
              { scale: 0.4, autoAlpha: 0, duration: 1.3, stagger: 0.15, ease: 'expo.out' },
              0.25,
            )
            .from(`.${styles.actions} > *`, { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.8 }, 0.6)

          DISCS.forEach(({ id, float }) => {
            gsap.to(`[data-disc="${id}"] .${styles.discFloat}`, {
              y: float.y,
              rotation: float.rotation,
              duration: float.duration,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            })
          })

          if (!conditions.pointer) return undefined

          const movers = DISCS.map(({ id, depth }) => {
            const el = sectionRef.current.querySelector(`[data-disc="${id}"]`)
            return {
              depth,
              x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
              y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
            }
          })

          // -1..1 from the section centre, discs drift towards the cursor
          const onMove = (e) => {
            const rect = sectionRef.current.getBoundingClientRect()
            const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
            const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
            movers.forEach((m) => {
              m.x(nx * m.depth)
              m.y(ny * m.depth)
            })
          }
          const onLeave = () => movers.forEach((m) => (m.x(0), m.y(0)))

          const section = sectionRef.current
          section.addEventListener('pointermove', onMove)
          section.addEventListener('pointerleave', onLeave)
          return () => {
            section.removeEventListener('pointermove', onMove)
            section.removeEventListener('pointerleave', onLeave)
          }
        },
      )
    },
    { scope: sectionRef },
  )

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="cta-title">
      <div className={styles.inner}>
        <div className={styles.stage}>
          {DISCS.map((disc) => (
            <div key={disc.id} data-disc={disc.id} className={clsx(styles.disc, disc.className)} aria-hidden="true">
              <div className={styles.discFloat} style={{ backgroundImage: `url(${discsImage})` }} />
            </div>
          ))}

          <h2 id="cta-title" className={styles.title}>
            <span className={styles.line}>
              <span className={styles.lineInner}>The future of your</span>
            </span>
            <span className={styles.line}>
              <span className={styles.lineInner}>
                industry <strong className={styles.accent}>starts here</strong>
              </span>
            </span>
          </h2>
        </div>

        <div className={styles.actions}>
          <Button>Book a demo</Button>
          <Button variant="outline">Build AI</Button>
        </div>
      </div>
    </section>
  )
}
