import { useEffect, useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { useSound } from '@/context/SoundContext'
import Button from '@/components/ui/Button/Button'
import { navLinks } from '@/data/navigation'
import styles from './MobileMenu.module.scss'

// Full-screen menu for tablet / mobile. Visibility is driven by a GSAP timeline.
export default function MobileMenu({ id, open, onClose }) {
  const root = useRef(null)
  const tl = useRef(null)
  const { play } = useSound()

  useGSAP(
    () => {
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .fromTo(
          root.current,
          { autoAlpha: 0, clipPath: 'inset(0% 0% 100% 0%)' },
          { autoAlpha: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 0.6, ease: 'power3.inOut' },
        )
        .from('[data-menu-item]', { y: 40, autoAlpha: 0, duration: 0.6, stagger: 0.06 }, '-=0.2')
        .from('[data-menu-cta]', { y: 20, autoAlpha: 0, duration: 0.5 }, '-=0.35')
    },
    { scope: root },
  )

  useEffect(() => {
    const timeline = tl.current
    if (!timeline) return

    if (open) {
      timeline.timeScale(prefersReducedMotion() ? 20 : 1).play()
      play('whoosh')
    } else {
      // closing should feel quicker than opening
      timeline.timeScale(prefersReducedMotion() ? 20 : 1.6).reverse()
    }
  }, [open, play])

  // Lock page scroll while open
  useEffect(() => {
    if (!open) return
    const { body } = document
    const prevOverflow = body.style.overflow
    body.style.overflow = 'hidden'
    window.__lenis?.stop()
    root.current?.querySelector('a, button')?.focus({ preventScroll: true })

    return () => {
      body.style.overflow = prevOverflow
      window.__lenis?.start()
    }
  }, [open])

  return (
    <div
      ref={root}
      id={id}
      className={styles.menu}
      aria-hidden={!open}
      inert={!open}
    >
      <nav className={styles.inner} aria-label="Mobile">
        <ul className={styles.list}>
          {navLinks.map((link) => (
            <li key={link.label} className={styles.item} data-menu-item>
              {link.items ? (
                <>
                  <span className={styles.groupLabel}>{link.label}</span>
                  <ul className={styles.subList}>
                    {link.items.map((item) => (
                      <li key={item.label}>
                        <a href={item.href} className={styles.subLink} onClick={onClose}>
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <a
                  href={link.href}
                  className={styles.link}
                  aria-current={link.active ? 'page' : undefined}
                  onClick={onClose}
                >
                  {link.label}
                </a>
              )}
            </li>
          ))}
        </ul>

        <div className={styles.cta} data-menu-cta>
          <Button onClick={onClose}>START BUILDING</Button>
        </div>
      </nav>
    </div>
  )
}
