import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { useReady } from '@/context/ReadyContext'
import Button from '@/components/ui/Button/Button'
import ring from '@/assets/images/hero-ring.jpg'
import styles from './Hero.module.scss'

const MOTION_OK = '(prefers-reduced-motion: no-preference)'

// One decorative ring. Three layers so intro, scroll drift and mouse
// parallax each own their transform without fighting each other.
function Ring({ side }) {
  return (
    <div className={`${styles.ring} ${styles[side]}`} data-ring={side}>
      <div className={styles.ringParallax} data-ring-parallax>
        <img className={styles.ringImg} src={ring} alt="" width="1200" height="626" decoding="async" data-ring-img />
      </div>
    </div>
  )
}

// Each authored line is masked so its text can slide up from below
function MaskLine({ children }) {
  return (
    <span className={styles.mask}>
      <span className={styles.line} data-hero-line>
        {children}
      </span>
    </span>
  )
}

export default function Hero() {
  const root = useRef(null)
  const ready = useReady()

  // Intro: hidden until the preloader leaves, then plays once
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const rings = gsap.utils.toArray('[data-ring-img]')
        const lines = gsap.utils.toArray('[data-hero-line]')
        // Starting state is set synchronously (layout effect), so nothing flashes
        gsap.set(rings, { autoAlpha: 0, scale: 1.15, rotation: (i) => (i ? 8 : -8) })
        gsap.set(lines, { yPercent: 110 })
        gsap.set('[data-hero-fade]', { autoAlpha: 0, y: 24 })
        gsap.set('[data-hero-btn]', { autoAlpha: 0, y: 16, scale: 0.92 })

        if (!ready) return

        gsap
          .timeline({ defaults: { ease: 'power3.out' } })
          .to(rings, { autoAlpha: 1, scale: 1, rotation: 0, duration: 2, ease: 'expo.out', stagger: 0.12 })
          .to(lines, { yPercent: 0, duration: 1.1, stagger: 0.12 }, 0.25)
          .to('[data-hero-fade]', { autoAlpha: 1, y: 0, duration: 0.9 }, 0.7)
          // clearProps hands the buttons' transform back to their CSS hover state
          .to(
            '[data-hero-btn]',
            { autoAlpha: 1, y: 0, scale: 1, duration: 0.7, ease: 'back.out(1.8)', stagger: 0.1, clearProps: 'transform' },
            0.9,
          )
      })
    },
    { dependencies: [ready], scope: root, revertOnUpdate: true },
  )

  // Scroll drift + pointer parallax on the rings
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const scroll = {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        }
        gsap.to('[data-ring="left"]', { x: -90, y: -70, ease: 'none', scrollTrigger: scroll })
        gsap.to('[data-ring="right"]', { x: 90, y: -50, ease: 'none', scrollTrigger: scroll })
      })

      mm.add(`${MOTION_OK} and (min-width: 1025px) and (pointer: fine)`, () => {
        const [left, right] = gsap.utils.toArray('[data-ring-parallax]')
        const opts = { duration: 1.2, ease: 'power3.out' }
        const move = {
          lx: gsap.quickTo(left, 'x', opts),
          ly: gsap.quickTo(left, 'y', opts),
          rx: gsap.quickTo(right, 'x', opts),
          ry: gsap.quickTo(right, 'y', opts),
        }

        const onMove = (e) => {
          const nx = e.clientX / window.innerWidth - 0.5
          const ny = e.clientY / window.innerHeight - 0.5
          // rings drift opposite ways for a bit of depth
          move.lx(nx * 36)
          move.ly(ny * 24)
          move.rx(nx * -28)
          move.ry(ny * -20)
        }

        const onLeave = () => Object.values(move).forEach((to) => to(0))

        const el = root.current
        el.addEventListener('mousemove', onMove)
        el.addEventListener('mouseleave', onLeave)
        return () => {
          el.removeEventListener('mousemove', onMove)
          el.removeEventListener('mouseleave', onLeave)
        }
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.decor} aria-hidden="true">
        <Ring side="left" />
        <Ring side="right" />
      </div>

      <div className={styles.content}>
        <h1 id="hero-title" className={styles.title}>
          <MaskLine>
            AI-powered <span className="text-grad-sky">Banking &amp; Payment Solutions</span>
          </MaskLine>
          <MaskLine>built for Modern Businesses</MaskLine>
        </h1>

        <p className={styles.lead} data-hero-fade>
          UzOfin brings intelligent automation, real-time payments, and seamless financial operations
          together so you can scale without friction.
        </p>

        <div className={styles.actions}>
          <Button data-hero-btn>START BUILDING</Button>
          <Button variant="outline" data-hero-btn>
            READ DOCS
          </Button>
        </div>
      </div>
    </section>
  )
}
