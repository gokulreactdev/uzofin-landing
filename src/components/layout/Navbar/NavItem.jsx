import { useId, useRef, useState } from 'react'
import clsx from '@/lib/clsx'
import { useSound } from '@/context/SoundContext'
import { ChevronDown } from '@/components/ui/Icons/Icons'
import styles from './Navbar.module.scss'

// Desktop nav entry: a plain link, or a trigger with a small dropdown panel
export default function NavItem({ link }) {
  const { play } = useSound()
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const panelId = useId()

  if (!link.items) {
    return (
      <a
        href={link.href}
        className={clsx(styles.link, link.active && styles.active)}
        aria-current={link.active ? 'page' : undefined}
        onMouseEnter={() => play('hover')}
      >
        {link.label}
      </a>
    )
  }

  const openPanel = () => {
    if (!open) play('hover')
    setOpen(true)
  }

  // Close only when focus really leaves the item (not when moving into the panel)
  const handleBlur = (e) => {
    if (!wrapRef.current?.contains(e.relatedTarget)) setOpen(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && open) {
      e.stopPropagation()
      setOpen(false)
      wrapRef.current?.querySelector('button')?.focus()
    }
  }

  return (
    <div
      ref={wrapRef}
      className={clsx(styles.dropdown, open && styles.dropdownOpen)}
      onMouseEnter={openPanel}
      onMouseLeave={() => setOpen(false)}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
    >
      <button
        type="button"
        className={styles.link}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {link.label}
        <ChevronDown size={14} className={styles.chevron} />
      </button>

      <div id={panelId} className={styles.panel}>
        <ul className={styles.panelList}>
          {link.items.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={styles.panelLink}
                tabIndex={open ? undefined : -1}
                onMouseEnter={() => play('hover')}
                onClick={() => {
                  play('click')
                  setOpen(false)
                }}
              >
                <span className={styles.panelLabel}>{item.label}</span>
                <span className={styles.panelDesc}>{item.desc}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
