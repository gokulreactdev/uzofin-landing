import clsx from '@/lib/clsx'
import { CheckCircle } from '@/components/ui/Icons/Icons'
import styles from './Industry.module.scss'

// The <li> is only positioned by the carousel; the inner panel carries the
// glass look and floats on the wave, so the two transforms never collide.
// Clones (hidden) only exist to fill wide screens, so they stay out of the
// accessibility tree and the tab order.
export default function IndustryCard({ card, label, active, hidden, onFocus, cardRef, panelRef }) {
  return (
    <li
      ref={cardRef}
      className={clsx(styles.card, active && styles.isActive)}
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      aria-hidden={hidden || undefined}
      onFocus={onFocus}
    >
      <div ref={panelRef} className={styles.panel}>
        <h3 className={clsx(styles.cardTitle, 'text-grad-pink')}>{card.title}</h3>
        <p className={styles.cardBody}>
          {card.body}{' '}
          <a href={card.href} className={styles.more} tabIndex={hidden ? -1 : undefined}>
            Know more<span className="sr-only"> about {card.title}</span>
          </a>
        </p>
        <CheckCircle className={styles.check} size={40} />
      </div>
    </li>
  )
}
