import clsx from '@/lib/clsx'
import useCountUp, { formatNumber } from './useCountUp'
import styles from './CountUp.module.scss'

/**
 * Animated number that never changes the layout while counting: an invisible
 * copy of the final value reserves the width, the live value sits on top.
 * `before` / `after` can be plain text or nodes (units, superscripts…).
 * Put typography on `className`, paint (e.g. gradient text) on `valueClassName`
 * so a gradient spans the full final width instead of the shrinking live text.
 */
export default function CountUp({
  end,
  decimals = 0,
  before = null,
  after = null,
  srText,
  className,
  valueClassName,
  ...countOptions
}) {
  const numberRef = useCountUp(end, { decimals, ...countOptions })
  const finalValue = formatNumber(end, decimals)

  return (
    <span className={clsx(styles.root, className)}>
      <span className={styles.sizer} aria-hidden="true">
        {before}
        {finalValue}
        {after}
      </span>
      <span className={clsx(styles.live, valueClassName)} aria-hidden="true">
        {before}
        <span ref={numberRef}>{finalValue}</span>
        {after}
      </span>
      <span className="sr-only">{srText ?? finalValue}</span>
    </span>
  )
}
