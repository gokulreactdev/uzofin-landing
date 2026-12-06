import clsx from '@/lib/clsx'
import { useSound } from '@/context/SoundContext'
import { SpeakerOff, SpeakerOn } from '../Icons/Icons'
import styles from './SoundToggle.module.scss'

export default function SoundToggle() {
  const { enabled, toggle } = useSound()

  return (
    <button
      type="button"
      className={clsx(styles.toggle, enabled && styles.on)}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={enabled ? 'Mute interface sounds' : 'Turn on interface sounds'}
      title={enabled ? 'Sound on' : 'Sound off'}
    >
      {enabled ? <SpeakerOn /> : <SpeakerOff />}
      <span className={styles.bars} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    </button>
  )
}
