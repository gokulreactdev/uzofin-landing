import { useLayoutEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import clsx from '@/lib/clsx'
import styles from './Marquee.module.scss'

/**
 * Endless horizontal ticker.
 * items      – array of anything; renderItem(item) decides how each one looks
 * direction  – 'left' | 'right'
 * speed      – pixels per second at rest
 * Eases to a stop on hover/focus and speeds up briefly with scroll velocity.
 */
export default function Marquee({
  items,
  direction = 'left',
  speed = 40,
  renderItem = (item) => item,
  className,
  label,
}) {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const groupWidth = useRef(0)
  const motion = useRef({ factor: 1, boost: 0 })
  const [copies, setCopies] = useState(2)

  // Enough copies of the list to always cover the viewport plus one spare,
  // so shifting by exactly one group width loops without a visible seam.
  useLayoutEffect(() => {
    const root = rootRef.current
    const group = trackRef.current?.firstElementChild
    if (!root || !group) return

    const measure = () => {
      const width = group.offsetWidth
      if (!width) return
      groupWidth.current = width
      const needed = Math.max(2, Math.ceil(root.offsetWidth / width) + 1)
      setCopies((current) => (current === needed ? current : needed))
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(root)
    observer.observe(group)
    return () => observer.disconnect()
  }, [items])

  useGSAP(
    () => {
      if (prefersReducedMotion()) return

      const track = trackRef.current
      const setX = gsap.quickSetter(track, 'x', 'px')
      const sign = direction === 'right' ? -1 : 1
      let x = 0

      const trigger = ScrollTrigger.create({
        trigger: rootRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const kick = Math.min(Math.abs(self.getVelocity()) / 700, 4)
          motion.current.boost = Math.max(motion.current.boost, kick)
        },
      })

      const tick = (_time, deltaMs) => {
        const width = groupWidth.current
        if (!width || !trigger.isActive) return

        const state = motion.current
        state.boost *= Math.pow(0.93, deltaMs / 16.67)

        const velocity = speed * state.factor * (1 + state.boost)
        x = gsap.utils.wrap(-width, 0, x - sign * velocity * (deltaMs / 1000))
        setX(x)
      }

      gsap.ticker.add(tick)
      return () => gsap.ticker.remove(tick)
    },
    { scope: rootRef, dependencies: [direction, speed] },
  )

  const easeTo = (factor) => {
    gsap.to(motion.current, {
      factor,
      duration: factor ? 0.9 : 0.6,
      ease: 'power2.out',
      overwrite: true,
    })
  }

  return (
    <div
      ref={rootRef}
      className={clsx(styles.marquee, className)}
      role={label ? 'region' : undefined}
      aria-label={label}
      onPointerEnter={() => easeTo(0)}
      onPointerLeave={() => easeTo(1)}
      onFocus={() => easeTo(0)}
      onBlur={() => easeTo(1)}
    >
      <div ref={trackRef} className={styles.track}>
        {Array.from({ length: copies }, (_, copy) => (
          <ul
            key={copy}
            className={styles.group}
            aria-hidden={copy > 0 || undefined}
            inert={copy > 0 || undefined}
          >
            {items.map((item, i) => (
              <li key={item.id ?? i} className={styles.item}>
                {renderItem(item)}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
