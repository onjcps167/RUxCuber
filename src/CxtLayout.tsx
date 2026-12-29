
import { useRef } from 'react'
import './cxt-layout.css'

type CxtMode = 'solo' | 'duel' | 'tournament'

type CxtLayoutProps = {
  mode: CxtMode
  scramble?: string
  timerText?: string
  timerHolding?: boolean
  timerReady?: boolean
  roomCode?: string
  leftPlayer?: {
    name: string
    rank: string
    image?: string
  }
  rightPlayer?: {
    name: string
    rank: string
    image?: string
  }
  onNavigate?: (page: string) => void
  onTouchStart?: () => void
  onTouchEnd?: () => void
  onTouchCancel?: () => void
}

const cubeColors = [
  '#ffffff', '#facc15', '#ef4444', '#ffffff', '#22c55e',
  '#f97316', '#ffffff', '#facc15', '#3b82f6', '#ef4444',
  '#22c55e', '#f97316', '#ffffff', '#facc15', '#3b82f6',
  '#ef4444', '#22c55e', '#f97316', '#ffffff', '#facc15',
  '#3b82f6', '#ef4444', '#22c55e', '#f97316', '#ffffff',
]

function PlayerCard({
  name,
  rank,
  image,
}: {
  name: string
  rank: string
  image?: string
}) {
  return (
    <div className="cxt-player-card">
      <div className="cxt-player-avatar">
        {image ? <img src={image} alt="" /> : 'IMAGE'}
      </div>

      <div className="cxt-player-info">
        <strong>{name}</strong>
        <span>Rank : <b>{rank}</b></span>
      </div>
    </div>
  )
}

export default function CxtLayout({
  mode,
  scramble = 'Preparing scramble...',
  timerText = '0.00',
  timerHolding = false,
  timerReady = false,
  roomCode,
  leftPlayer = { name: 'Player 1', rank: 'Unrated' },
  rightPlayer = { name: 'Player 2', rank: 'Unrated' },
  onNavigate,
  onTouchStart,
  onTouchEnd,
  onTouchCancel,
}: CxtLayoutProps) {
  const showPlayers = mode === 'tournament' || mode === 'duel'
  const showRoom = mode === 'tournament'

  const activePointer = useRef<number | null>(null)

  const isBlockedArea = (target: EventTarget | null) => {
    if (!(target instanceof Element)) return true

    return !!target.closest(
      '.cxt-top-row, .cxt-side-nav, .cxt-deviation-box, .cxt-versus-row, .cxt-room-plate, .cxt-controls, button'
    )
  }

  const timerStateClass = timerReady
    ? ' timer-ready'
    : timerHolding
      ? ' timer-holding'
      : ''

  return (
    <main
      className="cxt-screen"
      onPointerDown={e => {
        if (isBlockedArea(e.target)) return
        if (e.button !== 0) return

        e.preventDefault()

        activePointer.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)

        onTouchStart?.()
      }}
      onPointerUp={e => {
        if (activePointer.current !== e.pointerId) return

        activePointer.current = null
        onTouchEnd?.()
      }}
      onPointerCancel={e => {
        if (activePointer.current !== e.pointerId) return

        activePointer.current = null
        onTouchCancel?.()
      }}
      onContextMenu={e => e.preventDefault()}
      style={{ touchAction: 'none' }}
    >
      <div className="cxt-top-row">
        <div className="cxt-cube-preview">
          <div className="cxt-mini-cube">
            {cubeColors.map((color, index) => (
              <span key={index} style={{ background: color }} />
            ))}
          </div>
        </div>

        <div className="cxt-scramble">
          {scramble}
        </div>

        <div className="cxt-stats-box cxt-average-box">
          <span>Mo3: --</span>
          <span>Ao5: --</span>
          <span>Ao12: --</span>
          <span>Ao50: --</span>
          <span>Ao100: --</span>
          <span>Ao1000: --</span>
        </div>
      </div>

      <div className="cxt-side-nav">
        <button onClick={() => onNavigate?.('Home')} aria-label="Home">
          ⌂
        </button>
        <button onClick={() => onNavigate?.('Cube')} aria-label="Cube">
          ▣
        </button>
        <button onClick={() => onNavigate?.('Setting')} aria-label="Setting">
          ⚙
        </button>
      </div>

      <div className="cxt-deviation-box">
        <span>Deviation: --</span>
        <span>Mean: --</span>
        <span>Best: --</span>
        <span>Count: 0</span>
      </div>

      <section className="cxt-timer-panel">
        <div className={`cxt-timer-value${timerStateClass}`}>
          {timerText}
        </div>
      </section>

      {showPlayers && (
        <section className="cxt-versus-row">
          <PlayerCard {...leftPlayer} />
          <div className="cxt-versus-text">VS</div>
          <PlayerCard {...rightPlayer} />
        </section>
      )}

      {showRoom && (
        <div className="cxt-room-plate">
          <span>ROOM :</span>
          <strong>{roomCode || '----'}</strong>
        </div>
      )}
    </main>
  )
}
