import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import Logo from '@/components/ui/Logo/Logo'
import { ArrowRight } from '@/components/ui/Icons/Icons'
import { useSound } from '@/context/SoundContext'
import { copyright, footerBlurb, footerColumns, locale, socialHandle, socialLinks } from '@/data/footer'
import styles from './Footer.module.scss'

function LinkColumn({ title, children }) {
  const headingId = `footer-${title.toLowerCase()}`
  return (
    <nav className={styles.col} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.colTitle}>
        {title}
      </h2>
      <ul className={styles.list}>{children}</ul>
    </nav>
  )
}

function BackToTop() {
  const { play } = useSound()

  const scrollTop = () => {
    play('click')
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { duration: 1.6 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <button
      type="button"
      className={styles.toTop}
      onClick={scrollTop}
      onMouseEnter={() => play('hover')}
      aria-label="Back to top"
    >
      <ArrowRight size={20} className={styles.toTopIcon} />
    </button>
  )
}

export default function Footer() {
  const footerRef = useRef(null)

  useGSAP(
    () => {
      gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(`.${styles.brand}, .${styles.col}, .${styles.toTopWrap}`, {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          stagger: 0.1,
          scrollTrigger: { trigger: footerRef.current, start: 'top 90%', once: true },
        })
      })
    },
    { scope: footerRef },
  )

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Logo className={styles.logo} />
            <p className={styles.blurb}>{footerBlurb}</p>
          </div>

          {footerColumns.map((column) => (
            <LinkColumn key={column.title} title={column.title}>
              {column.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={styles.link}>
                    {link.label}
                  </a>
                </li>
              ))}
            </LinkColumn>
          ))}

          <LinkColumn title="Social">
            {socialLinks.map(({ network, Icon, href }) => (
              <li key={network}>
                <a
                  href={href}
                  className={styles.social}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`UzOFin on ${network}`}
                >
                  <span className={styles.chip}>
                    <Icon size={14} />
                  </span>
                  <span aria-hidden="true">{socialHandle}</span>
                </a>
              </li>
            ))}
          </LinkColumn>

          <div className={styles.toTopWrap}>
            <BackToTop />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>{copyright}</p>
          <p>{locale}</p>
        </div>
      </div>
    </footer>
  )
}
