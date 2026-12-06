import { useSound } from '@/context/SoundContext'
import clsx from '@/lib/clsx'
import CountUp from '@/components/sections/Stats/CountUp'
import { formatNumber } from '@/components/sections/Stats/useCountUp'
import styles from './FeatureCard.module.scss'

export default function FeatureCard({ title, tone, lines, stat, className, ...rest }) {
  const { play } = useSound()
  const { value, suffix = '', plus = false, label } = stat

  return (
    <article
      className={clsx(styles.card, styles[tone], className)}
      onMouseEnter={() => play('hover')}
      {...rest}
    >
      <h3 className={styles.title}>{title}</h3>

      <p className={styles.text}>
        {lines.map((line) => (
          <span key={line} className={styles.line}>
            {line}{' '}
          </span>
        ))}
      </p>

      <div className={styles.stat}>
        <p className={styles.value}>
          <CountUp
            end={value}
            after={suffix}
            before={plus && <span className={styles.plus}>+</span>}
            srText={`${plus ? '+' : ''}${formatNumber(value)}${suffix}`}
            duration={2.6}
          />
        </p>
        <p className={styles.label}>{label}</p>
      </div>
    </article>
  )
}
