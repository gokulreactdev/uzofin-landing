import { gsap, ScrollTrigger } from '@/lib/gsap'

const BASE_SPEED = 9 // deg per second when idle
const HOVER_SPEED = 28 // deg per second while hovered
const MAX_TILT = 14 // deg, mouse-driven 3D tilt

/**
 * Layered motion for the 3D ribbon sphere. Each layer owns one kind of
 * transform so they never fight each other:
 *   float -> slow figure-8 drift + breathing scale
 *   tilt  -> rotateX/rotateY following the pointer (desktop only)
 *   spin  -> continuous rotation, sped up by hover and scroll velocity
 * Call it inside a gsap.matchMedia / useGSAP context so it is cleaned up.
 */
export default function setupRibbonMotion(root) {
  const float = root.querySelector('[data-ribbon-float]')
  const tilt = root.querySelector('[data-ribbon-tilt]')
  const spin = root.querySelector('[data-ribbon]')
  const halo = root.querySelector('[data-ribbon-halo]')
  if (!float || !tilt || !spin) return () => {}

  // figure-8 drift: x and y on different periods never line up, so it feels organic
  gsap.to(float, { x: 10, duration: 4.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  gsap.to(float, { y: -18, duration: 3.1, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  gsap.to(float, { scale: 1.035, duration: 5.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })

  if (halo) {
    gsap.to(halo, { opacity: 0.9, scale: 1.12, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 })
  }

  // continuous spin driven by the ticker so speed can change smoothly
  const setRotation = gsap.quickSetter(spin, 'rotation', 'deg')
  const speed = { target: BASE_SPEED, current: BASE_SPEED, boost: 0 }
  let angle = 0
  let active = false

  const tick = (_time, deltaMs) => {
    const dt = Math.min(deltaMs, 50) / 1000
    // ease toward the target speed, and let the scroll boost decay
    speed.current += (speed.target - speed.current) * Math.min(1, dt * 3)
    speed.boost *= Math.pow(0.04, dt)
    angle = (angle + (speed.current + speed.boost) * dt) % 360
    setRotation(angle)
  }

  const start = () => {
    if (active) return
    active = true
    gsap.ticker.add(tick)
  }
  const stop = () => {
    active = false
    gsap.ticker.remove(tick)
  }

  // only animate while the section is on screen; scroll speed spins it faster
  const trigger = ScrollTrigger.create({
    trigger: root,
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (self) => (self.isActive ? start() : stop()),
    onUpdate: (self) => {
      const v = self.getVelocity() / 12 // px/s -> deg/s, signed so it follows scroll direction
      speed.boost = gsap.utils.clamp(-220, 220, speed.boost + v * 0.08)
    },
  })

  // pointer tilt + hover speed-up, only on devices with a real pointer
  let cleanupPointer = () => {}
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const rotX = gsap.quickTo(tilt, 'rotationX', { duration: 0.9, ease: 'power3.out' })
    const rotY = gsap.quickTo(tilt, 'rotationY', { duration: 0.9, ease: 'power3.out' })

    const onMove = (e) => {
      const rect = tilt.getBoundingClientRect()
      const nx = (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2)
      const ny = (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)
      rotY(gsap.utils.clamp(-1, 1, nx) * MAX_TILT)
      rotX(gsap.utils.clamp(-1, 1, ny) * -MAX_TILT)
    }
    const onEnter = () => (speed.target = HOVER_SPEED)
    const onLeave = () => (speed.target = BASE_SPEED)

    window.addEventListener('pointermove', onMove, { passive: true })
    tilt.addEventListener('pointerenter', onEnter)
    tilt.addEventListener('pointerleave', onLeave)

    cleanupPointer = () => {
      window.removeEventListener('pointermove', onMove)
      tilt.removeEventListener('pointerenter', onEnter)
      tilt.removeEventListener('pointerleave', onLeave)
    }
  }

  return () => {
    stop()
    trigger.kill()
    cleanupPointer()
  }
}
