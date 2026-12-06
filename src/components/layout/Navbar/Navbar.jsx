import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { useReady } from '@/context/ReadyContext'
import useMediaQuery from '@/hooks/useMediaQuery'
import clsx from '@/lib/clsx'
import Logo from '@/components/ui/Logo/Logo'
import Button from '@/components/ui/Button/Button'
import { navLinks } from '@/data/navigation'
import NavItem from './NavItem'
import MobileMenu from './MobileMenu'
import styles from './Navbar.module.scss'

const MENU_ID = 'mobile-menu'

export default function Navbar() {
  const root = useRef(null)
  const burgerRef = useRef(null)
  const ready = useReady()
  const isCompact = useMediaQuery('(max-width: 1024px)')

  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuOpenRef = useRef(false)

  // Intro once the preloader is gone
  useGSAP(
    () => {
      if (!ready || prefersReducedMotion()) return
      gsap.from('[data-nav-intro]', {
        y: -24,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.08,
        delay: 0.1,
        clearProps: 'transform,opacity,visibility',
      })
    },
    { dependencies: [ready], scope: root },
  )

  // Hide on scroll down, reveal on scroll up
  useGSAP(
    () => {
      const show = gsap.quickTo(root.current, 'yPercent', { duration: 0.45, ease: 'power3.out' })

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onRefresh: (self) => setScrolled(self.scroll() > 40),
        onUpdate: (self) => {
          const y = self.scroll()
          setScrolled(y > 40)
          if (menuOpenRef.current) return
          show(self.direction === 1 && y > 160 ? -100 : 0)
        },
      })
    },
    { scope: root },
  )

  // Leaving the compact layout with the menu open would leave the page locked,
  // so close it right away (state adjusted during render, no extra effect pass)
  if (!isCompact && menuOpen) setMenuOpen(false)

  useEffect(() => {
    menuOpenRef.current = menuOpen
    if (!menuOpen) return
    gsap.to(root.current, { yPercent: 0, duration: 0.3 })

    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        burgerRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // The menu lives outside <header>: the header gets transformed and blurred,
  // which would turn it into the containing block for the fixed overlay.
  return (
    <>
      <header ref={root} className={clsx(styles.header, scrolled && styles.scrolled, menuOpen && styles.open)}>
        <div className={styles.bar}>
          <Logo className={styles.logo} data-nav-intro />

          <nav className={styles.nav} aria-label="Primary">
            <ul className={styles.links}>
              {navLinks.map((link) => (
                <li key={link.label} data-nav-intro>
                  <NavItem link={link} />
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.actions} data-nav-intro>
            <Button className={styles.cta}>
              START BUILDING
            </Button>

            <button
              ref={burgerRef}
              type="button"
              className={styles.burger}
              aria-expanded={menuOpen}
              aria-controls={MENU_ID}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span className={styles.burgerLine} />
              <span className={styles.burgerLine} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu id={MENU_ID} open={menuOpen} onClose={closeMenu} />
    </>
  )
}
