import clsx from '@/lib/clsx'
import { useSound } from '@/context/SoundContext'
import { ArrowRight } from '../Icons/Icons'
import styles from './Button.module.scss'

/**
 * Pill button used everywhere on the page.
 * variant: 'primary' (purple gradient) | 'outline'
 * Renders an <a> when `href` is passed, otherwise a <button>.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  arrow = true,
  className,
  onClick,
  onMouseEnter,
  ...rest
}) {
  const { play } = useSound()
  const Tag = href ? 'a' : 'button'

  const handleClick = (e) => {
    play('click')
    onClick?.(e)
  }

  const handleEnter = (e) => {
    play('hover')
    onMouseEnter?.(e)
  }

  return (
    <Tag
      href={href}
      type={href ? undefined : 'button'}
      className={clsx(styles.btn, styles[variant], className)}
      onClick={handleClick}
      onMouseEnter={handleEnter}
      {...rest}
    >
      <span className={styles.label}>{children}</span>
      {arrow && (
        <span className={styles.arrow}>
          <ArrowRight size={12} />
        </span>
      )}
    </Tag>
  )
}
