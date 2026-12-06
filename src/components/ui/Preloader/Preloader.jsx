import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import styles from './Preloader.module.scss'

const MIN_DURATION = 1600 // ms - long enough to read, short enough not to annoy

// Wait for fonts + every eager <img> in the document.
// Lazy images below the fold may never load, so they're skipped.
function waitForAssets(onProgress) {
  const imgs = Array.from(document.images).filter((img) => img.loading !== 'lazy')
  const tasks = [document.fonts?.ready ?? Promise.resolve(), ...imgs.map((img) =>
    img.complete
      ? Promise.resolve()
      : new Promise((res) => {
          img.addEventListener('load', res, { once: true })
          img.addEventListener('error', res, { once: true })
        }),
  )]
  let done = 0
  tasks.forEach((t) => t.then(() => onProgress(++done / tasks.length)))
  return Promise.all(tasks)
}

export default function Preloader({ onDone }) {
  const root = useRef(null)
  const counter = useRef({ value: 0 })
  const [display, setDisplay] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    document.body.classList.add('is-loading')
    let real = 0
    const start = performance.now()

    // counter eases toward the real progress, but never faster than MIN_DURATION
    const tween = gsap.to(counter.current, {
      value: 100,
      duration: MIN_DURATION / 1000,
      ease: 'power2.inOut',
      onUpdate: () => {
        const capped = Math.min(counter.current.value, real * 100)
        setDisplay(Math.round(capped))
      },
      paused: false,
    })

    waitForAssets((p) => (real = p)).then(() => {
      real = 1
      const wait = Math.max(0, MIN_DURATION - (performance.now() - start))
      setTimeout(() => {
        setDisplay(100)
        setFinished(true)
      }, wait + 150)
    })

    return () => tween.kill()
  }, [])

  useGSAP(
    () => {
      if (!finished) return
      const tl = gsap.timeline({
        onComplete: () => {
          document.body.classList.remove('is-loading')
          onDone?.()
        },
      })
      tl.to(`.${styles.inner}`, { y: -30, autoAlpha: 0, duration: 0.5, ease: 'power2.in' })
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
        .set(root.current, { display: 'none' })
    },
    { dependencies: [finished], scope: root },
  )

  return (
    <div ref={root} className={styles.preloader} role="status" aria-live="polite">
      <div className={styles.inner}>
        <div className={styles.ring}>
          <span className={styles.orbit} />
        </div>
        <p className={styles.brand}>
          UzOFin <span>Connect. Control. Comply</span>
        </p>
        <div className={styles.bar}>
          <span style={{ transform: `scaleX(${display / 100})` }} />
        </div>
        <span className={styles.count}>{String(display).padStart(3, '0')}</span>
      </div>
    </div>
  )
}
