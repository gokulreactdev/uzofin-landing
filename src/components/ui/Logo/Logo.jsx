import clsx from '@/lib/clsx'
import styles from './Logo.module.scss'

/**
 * UzOFin wordmark. Everything is sized in em, so set font-size on the
 * wrapper (via className) to scale the whole logo.
 */
export default function Logo({ className, tagline = true, href = '#top', ...rest }) {
  return (
    <a href={href} className={clsx(styles.logo, className)} aria-label="UzOFin home" {...rest}>
      <span className={styles.word} aria-hidden="true">
        Uz
        <svg className={styles.o} viewBox="0 0 40 40" fill="none">
          <defs>
            <linearGradient id="logo-o" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="#7fb2ff" />
              <stop offset="0.55" stopColor="#3d6bff" />
              <stop offset="1" stopColor="#6a3dff" />
            </linearGradient>
          </defs>
          <circle cx="20" cy="21" r="13.5" stroke="url(#logo-o)" strokeWidth="6.5" />
          <circle cx="27" cy="9" r="4.2" fill="#ffffff" />
        </svg>
        Fi<span className={styles.n}>N</span>
      </span>
      {tagline && <span className={styles.tag}>Connect. Control. Comply</span>}
    </a>
  )
}
