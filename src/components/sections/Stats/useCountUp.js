import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'

export const formatNumber = (value, decimals = 0) =>
  value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

/**
 * Counts a number up from 0 the first time its element scrolls into view.
 * Writes straight to textContent so React doesn't re-render every frame.
 * The element should already render the final value, which is what
 * no-JS and reduced-motion visitors keep seeing.
 */
export default function useCountUp(
  end,
  { decimals = 0, duration = 2.2, delay = 0, start = 'top 85%' } = {},
) {
  const ref = useRef(null)

  useGSAP(
    () => {
      const el = ref.current
      if (!el || prefersReducedMotion()) return

      const counter = { value: 0 }
      const render = () => {
        el.textContent = formatNumber(counter.value, decimals)
      }

      render()
      gsap.to(counter, {
        value: end,
        duration,
        delay,
        ease: 'power3.out',
        onUpdate: render,
        // make sure we land exactly on the target, not on an eased float
        onComplete: () => {
          el.textContent = formatNumber(end, decimals)
        },
        scrollTrigger: { trigger: el, start, once: true },
      })
    },
    { dependencies: [end, decimals, duration, delay, start] },
  )

  return ref
}
