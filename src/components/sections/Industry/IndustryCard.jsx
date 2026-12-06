import clsx from '@/lib/clsx'
import { CheckCircle } from '@/components/ui/Icons/Icons'
import styles from './Industry.module.scss'

// Clones (hidden) only exist to fill wide screens, so they stay out of the
// accessibility tree and the tab order.
export default function IndustryCard({ card, label, active, hidden, onFocus, cardRef }) {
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
      <h3 className={clsx(styles.cardTitle, 'text-grad-pink')}>{card.title}</h3>
      <p className={styles.cardBody}>
        {card.body}{' '}
        <a href={card.href} className={styles.more} tabIndex={hidden ? -1 : undefined}>
          Know more<span className="sr-only"> about {card.title}</span>
        </a>
      </p>
      <CheckCircle className={styles.check} size={40} />
    </li>
  )
}
