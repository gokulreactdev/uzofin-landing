import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { useSound } from '@/context/SoundContext'
import { ArrowRight } from '@/components/ui/Icons/Icons'
import { industryCards } from '@/data/industry'
import IndustryCard from './IndustryCard'
import styles from './Industry.module.scss'

const AUTOPLAY_MS = 3000
const DRAG_THRESHOLD = 6
const SWIPE_MIN = 50

// Wave: every card bobs on one travelling sine wave. Phase comes from each
// card's live x, so the flow stays continuous while the carousel slides.
const WAVE_PERIOD = 4.2 // seconds for one full rise and fall
const WAVE_SPREAD = 0.85 // radians of phase between neighbouring cards
const WAVE_TILT = 1.4 // degrees of sway at the steepest part of the wave

// The track is repeated until it is long enough to fill ultra-wide screens,
// so cards that wrap from one end to the other always do it off-screen.
const MIN_SLIDES = 12
const COUNT = industryCards.length
const SLIDES = Array.from({ length: COUNT * Math.ceil(MIN_SLIDES / COUNT) }, (_, i) => ({
  key: `${industryCards[i % COUNT].id}-${i}`,
  card: industryCards[i % COUNT],
  isClone: i >= COUNT,
}))
const TOTAL = SLIDES.length

// Position of slide `i` relative to the active one, wrapped into [-TOTAL/2, TOTAL/2)
const slotOf = (i, active) => {
  let slot = (((i - active) % TOTAL) + TOTAL) % TOTAL
  if (slot >= TOTAL / 2) slot -= TOTAL
  return slot
}

export default function Industry() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const trackRef = useRef(null)
  const cardRefs = useRef([])
  const panelRefs = useRef([])
  const metrics = useRef({ pitch: 0, offset: 0, wave: 0 })
  const activeRef = useRef(0)
  const prevActive = useRef(0)
  const drag = useRef(null)
  const suppressClick = useRef(false)

  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [inView, setInView] = useState(false)
  const [reduced] = useState(prefersReducedMotion)

  const { play } = useSound()
  const trackId = useId()

  const autoplaying = !hovered && !focused && inView && !reduced
  const current = industryCards[active % COUNT]

  const target = (slot) => ({
    x: slot * metrics.current.pitch,
    // zig-zag: the centred card and every second one from it sit lower
    // (shifted down by the wave height so a rising card never leaves the track)
    y: (Math.abs(slot) % 2 === 0 ? metrics.current.offset : 0) + metrics.current.wave,
  })

  const measure = () => {
    const track = trackRef.current
    const cards = cardRefs.current
    if (!track || !cards[0]) return
    const css = getComputedStyle(track)
    const gap = parseFloat(css.getPropertyValue('--gap')) || 0
    const offset = parseFloat(css.getPropertyValue('--offset')) || 0
    const wave = parseFloat(css.getPropertyValue('--wave')) || 0
    metrics.current = { pitch: cards[0].offsetWidth + gap, offset, wave }
    const tallest = Math.max(...cards.map((card) => card.offsetHeight))
    track.style.height = `${tallest + offset + wave * 2}px`
  }

  const placeAll = () => {
    cardRefs.current.forEach((card, i) => {
      gsap.set(card, { xPercent: -50, ...target(slotOf(i, activeRef.current)) })
    })
  }

  // Initial layout + keep it in sync with the viewport
  useGSAP(
    () => {
      measure()
      placeAll()

      const onResize = () => {
        measure()
        placeAll()
      }
      const ro = new ResizeObserver(onResize)
      ro.observe(stageRef.current)
      // card heights settle once the web font has loaded
      ro.observe(cardRefs.current[0])

      if (prefersReducedMotion()) return () => ro.disconnect()

      gsap.from([`.${styles.eyebrow}`, `.${styles.title}`], {
        y: 30,
        autoAlpha: 0,
        stagger: 0.12,
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', once: true },
      })
      gsap.from(stageRef.current, {
        y: 60,
        autoAlpha: 0,
        duration: 1.1,
        scrollTrigger: { trigger: stageRef.current, start: 'top 85%', once: true },
      })

      return () => ro.disconnect()
    },
    { scope: sectionRef },
  )

  // Slide every card to its new slot whenever the active index changes
  useGSAP(
    () => {
      const from = prevActive.current
      prevActive.current = active
      if (from === active) return

      const duration = prefersReducedMotion() ? 0 : 0.8
      cardRefs.current.forEach((card, i) => {
        const before = slotOf(i, from)
        const after = slotOf(i, active)
        gsap.killTweensOf(card)
        // cards wrapping around the loop jump instead of flying across
        if (Math.abs(after - before) > TOTAL / 2) {
          gsap.set(card, target(after))
        } else {
          gsap.to(card, { ...target(after), duration, ease: 'power3.inOut' })
        }
      })
    },
    { scope: sectionRef, dependencies: [active] },
  )

  // Continuous up/down flow, only while the carousel is visible
  useEffect(() => {
    if (!inView || reduced) return undefined
    const panels = panelRefs.current
    const cards = cardRefs.current
    const setY = panels.map((panel) => gsap.quickSetter(panel, 'y', 'px'))
    const setRot = panels.map((panel) => gsap.quickSetter(panel, 'rotation', 'deg'))
    const omega = (Math.PI * 2) / WAVE_PERIOD

    const tick = (time) => {
      const { pitch, wave } = metrics.current
      if (!pitch) return
      cards.forEach((card, i) => {
        const phase = omega * time - (gsap.getProperty(card, 'x') / pitch) * WAVE_SPREAD
        setY[i](Math.sin(phase) * wave)
        // lean into the motion a little, like something floating on water
        setRot[i](Math.cos(phase) * WAVE_TILT)
      })
    }

    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [inView, reduced])

  const goTo = useCallback((index) => {
    const next = ((index % TOTAL) + TOTAL) % TOTAL
    activeRef.current = next
    setActive(next)
  }, [])

  const step = (dir) => {
    play('whoosh')
    goTo(activeRef.current + dir)
  }

  // Autoplay restarts after every move so a manual step never gets doubled
  useEffect(() => {
    if (!autoplaying) return undefined
    const id = setTimeout(() => goTo(activeRef.current + 1), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [active, autoplaying, goTo])

  // Only run the autoplay while the carousel is on screen
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    })
    io.observe(stageRef.current)
    return () => io.disconnect()
  }, [])

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault()
      step(-1)
    } else if (e.key === 'ArrowRight') {
      e.preventDefault()
      step(1)
    }
  }

  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false)
  }

  // Tabbing into a card brings it to the centre (mouse focus is left alone)
  const onCardFocus = (e, i) => {
    if (i !== activeRef.current && e.target.matches(':focus-visible')) goTo(i)
  }

  const onPointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    drag.current = { id: e.pointerId, startX: e.clientX, dx: 0, moving: false }
  }

  const onPointerMove = (e) => {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    d.dx = e.clientX - d.startX
    if (!d.moving) {
      if (Math.abs(d.dx) < DRAG_THRESHOLD) return
      d.moving = true
      trackRef.current.setPointerCapture(e.pointerId)
      gsap.killTweensOf(cardRefs.current)
    }
    cardRefs.current.forEach((card, i) => {
      const { x } = target(slotOf(i, activeRef.current))
      gsap.set(card, { x: x + d.dx })
    })
  }

  const onPointerUp = (e) => {
    const d = drag.current
    drag.current = null
    if (!d || d.id !== e.pointerId || !d.moving) return

    suppressClick.current = true
    const { pitch } = metrics.current
    let steps = Math.round(-d.dx / pitch)
    if (steps === 0 && Math.abs(d.dx) > SWIPE_MIN) steps = d.dx < 0 ? 1 : -1

    if (steps !== 0) {
      step(steps)
    } else {
      cardRefs.current.forEach((card, i) => {
        gsap.to(card, { ...target(slotOf(i, activeRef.current)), duration: 0.5, ease: 'power3.out' })
      })
    }
  }

  // A drag that ends over a link shouldn't follow it
  const onClickCapture = (e) => {
    if (!suppressClick.current) return
    suppressClick.current = false
    e.preventDefault()
    e.stopPropagation()
  }

  return (
    <section ref={sectionRef} className={styles.section} aria-labelledby="industry-title">
      <div className={styles.glow} aria-hidden="true" />

      <header className={styles.head}>
        <p className={styles.eyebrow}>24/7 support</p>
        <h2 id="industry-title" className={styles.title}>
          Industry <span className="text-grad-pink">Standard</span>
        </h2>
      </header>

      <div
        ref={stageRef}
        className={styles.stage}
        role="region"
        aria-roledescription="carousel"
        aria-label="Why teams choose UzOFin"
        onKeyDown={onKeyDown}
        onFocus={() => setFocused(true)}
        onBlur={onBlur}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <ul
          ref={trackRef}
          id={trackId}
          className={styles.track}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}
        >
          {SLIDES.map((slide, i) => (
            <IndustryCard
              key={slide.key}
              cardRef={(el) => (cardRefs.current[i] = el)}
              panelRef={(el) => (panelRefs.current[i] = el)}
              card={slide.card}
              label={`${(i % COUNT) + 1} of ${COUNT}`}
              active={i === active}
              hidden={slide.isClone}
              onFocus={(e) => onCardFocus(e, i)}
            />
          ))}
        </ul>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.navBtn}
            aria-controls={trackId}
            aria-label="Previous slide"
            onClick={() => step(-1)}
          >
            <ArrowRight size={16} className={styles.prevIcon} />
          </button>
          <button
            type="button"
            className={styles.navBtn}
            aria-controls={trackId}
            aria-label="Next slide"
            onClick={() => step(1)}
          >
            <ArrowRight size={16} />
          </button>
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {!autoplaying && `Slide ${(active % COUNT) + 1} of ${COUNT}: ${current.title}`}
        </p>
      </div>
    </section>
  )
}
