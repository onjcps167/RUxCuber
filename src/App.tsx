import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Crown, Timer, Trophy, Settings, BookOpen, Swords, Home, Share2,
  Menu, X, Sparkles, Users, ShieldCheck, ChevronRight, Zap,
  RefreshCw, Clock3, User, Medal, Camera, Mic, Sun, Battery,
  RotateCcw, Plus, AlertTriangle
} from 'lucide-react'
import { randomScrambleForEvent } from 'cubing/scramble'

import { createTimerSession, getElapsedMs } from './rutimer/rutimer_engine'
import { ScrambleQueue } from './rutimer/rutimer_queue'
import { generateScramble } from './rutimer/rutimer_scramble'
import { saveSolves, loadSolves } from './rutimer/rutimer_storage'
import { getBest, getAverage } from './rutimer/rutimer_stats'

type Page = 'Home' | 'Timer' | 'VS' | 'Tournament' | 'Method' | 'Setting'

type Solve = {
  id: number
  time: number | null
  penalty: '+2' | 'DNF' | null
  scramble: string
}

const pages: { name: Page; icon: typeof Home }[] = [
  { name: 'Home', icon: Home },
  { name: 'Timer', icon: Timer },
  { name: 'VS', icon: Swords },
  { name: 'Tournament', icon: Trophy },
  { name: 'Method', icon: BookOpen },
  { name: 'Setting', icon: Settings },
]

const teams = ['Vortex', 'Ember', 'Frost', 'Volt', 'Titan', 'Nova', 'Apex']
const methodTabs = ['Cross', 'F2L', 'OLL', 'PLL', 'CMLL', 'LSE', 'ZBLL']

export default function App() {
  const [page, setPage] = useState<Page>('Home')
  const [drawer, setDrawer] = useState(false)
  const [lite, setLite] = useState(false)
  const [notice, setNotice] = useState('')
  const [installPrompt, setInstallPrompt] = useState<any>(null)

  useEffect(() => {
    document.documentElement.dataset.lite = String(lite)
    const handler = (e: Event) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [lite])

  const select = (p: Page) => {
    setPage(p)
    setDrawer(false)
  }

  const share = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'RUxCuber',
          text: 'Join me on RUxCuber — an independent speedcubing community.',
          url: location.href,
        })
      } else {
        await navigator.clipboard.writeText(location.href)
        setNotice('Website link copied.')
      }
    } catch {
      setNotice('Sharing was cancelled.')
    }
  }

  const install = async () => {
    if (!installPrompt) {
      setNotice('Open your browser menu and choose Install app or Add to Home Screen.')
      return
    }
    await installPrompt.prompt()
    setInstallPrompt(null)
  }

  return (
    <div className="app-shell">
      <style>{`
        .ru-page{display:flex;flex-direction:column;gap:18px}
        .ru-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
        .ru-heading h1{font-family:'Barlow Condensed',sans-serif;font-size:clamp(32px,5vw,52px);margin:4px 0;color:#f5d061;text-transform:uppercase}
        .ru-panel{border:1px solid rgba(212,175,55,.25);border-radius:15px;background:linear-gradient(145deg,#191916,#101114);padding:18px;box-shadow:0 12px 35px #0005}
        .ru-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:1px solid #b99032;border-radius:9px;padding:11px 15px;background:linear-gradient(120deg,#f5d778,#b88a22);color:#17130a;font-weight:900;font-size:11px;letter-spacing:.7px}
        .ru-btn.secondary{background:#ffffff08;color:#e7d49b;border-color:#ffffff2b}
        .ru-btn:disabled{opacity:.45}
        .ru-muted{color:#99958a;font-size:12px;line-height:1.6}
        .ru-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
        .ru-card{border:1px solid #d4af3730;border-radius:12px;background:#ffffff06;padding:15px;display:flex;flex-direction:column;gap:8px}
        .ru-card strong{color:#f3d16d}
        .ru-scramble{font-size:17px;line-height:1.8;letter-spacing:1px;color:#eee5ce;overflow-wrap:anywhere;text-align:center;padding:14px;background:#0005;border-radius:10px}
        .ru-timer{font-family:'Barlow Condensed',sans-serif;font-size:clamp(65px,15vw,115px);font-weight:800;line-height:1.1;text-align:center;color:#f5d061;font-variant-numeric:tabular-nums;text-shadow:0 0 24px #d4af3730}
        .ru-timer.ready{color:#80d99a}
        .ru-hold{width:min(100%,430px);min-height:105px;margin:12px auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px;border:2px solid #d4af37;border-radius:16px;background:linear-gradient(145deg,#2a220e,#14110a);color:#f5d061;font-weight:900;touch-action:none;user-select:none}
        .ru-hold:active{background:#3a2d0d}
        .ru-actions{display:flex;justify-content:center;gap:9px;flex-wrap:wrap}
        .ru-table{width:100%;border-collapse:collapse;font-size:12px}
        .ru-table th,.ru-table td{padding:11px 8px;border-bottom:1px solid #ffffff16;text-align:left}
        .ru-table th{color:#c9ae61}
        .ru-slot{min-height:70px;border:1px dashed #b99a4a55;border-radius:10px;padding:12px;display:flex;align-items:center;gap:10px;color:#8e897e;background:#ffffff04}
        .ru-slot b{color:#c8ad62}
        .ru-bracket{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}
        .ru-bracket section{border:1px solid #d4af3733;border-radius:10px;padding:12px;background:#ffffff05}
        .ru-bracket h3{font-size:12px;color:#f5d061}
        .ru-team{border:1px solid #d4af3740;border-radius:8px;background:#d4af370c;color:#e7d49b;padding:8px;font-size:10px}
        .ru-tabs{display:flex;gap:7px;flex-wrap:wrap}
        .ru-tab{border:1px solid #d4af3744;border-radius:20px;background:#ffffff08;color:#d6c99e;padding:8px 12px;font-size:11px}
        .ru-tab.active{background:#d4af37;color:#15120a;font-weight:900}
        .ru-setting{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 0;border-bottom:1px solid #ffffff14}
        .ru-switch{accent-color:#d4af37;width:18px;height:18px}
        .ru-back{background:none;border:0;color:#cbb36e;display:flex;align-items:center;gap:7px;font-size:11px;font-weight:800}
        .ru-warning{border:1px solid #d4af3740;border-radius:10px;padding:12px;color:#b9ad8d;font-size:11px;line-height:1.6}
        @media(max-width:650px){.ru-grid{grid-template-columns:1fr}.ru-bracket{grid-template-columns:1fr}.ru-panel{padding:14px}}
      `}</style>

      <div className="ambient fog fog-a" />
      <div className="ambient fog fog-b" />
      <div className="energy energy-left" />
      <div className="energy energy-right" />

      <header className="topbar">
        <button className="brand" onClick={() => select('Home')} aria-label="RUxCuber home">
          <span className="brand-crown"><Crown size={15} /></span>
          <span className="brand-ru">RU</span><span className="brand-x">x</span><span className="brand-cuber">Cuber</span>
        </button>
        <div className="top-actions">
          <span className="follow-label">FOLLOW US</span>
          <a href="https://tiktok.me/group/ZSp3www8P/" target="_blank" rel="noreferrer">TikTok</a>
          <a href="https://discord.gg/FYWwjYD3pV" target="_blank" rel="noreferrer">Discord</a>
          <button className="icon-button" onClick={share} aria-label="Share"><Share2 size={17} /></button>
          <button className="menu-button" onClick={() => setDrawer(!drawer)} aria-label="Navigation">
            {drawer ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {drawer && <>
        <div className="scrim" onClick={() => setDrawer(false)} />
        <aside className="drawer">
          <div className="drawer-head">NAVIGATION <button onClick={() => setDrawer(false)}><X size={18} /></button></div>
          {pages.map(p => <button key={p.name} className={page === p.name ? 'nav-item active' : 'nav-item'} onClick={() => select(p.name)}>
            <p.icon size={18} />{p.name}<ChevronRight size={15} />
          </button>)}
        </aside>
      </>}

      <main className="main-content">
        {page === 'Home' && <HomePage onSelect={select} onInstall={install} />}
        {page === 'Timer' && <TimerPage />}
        {page === 'VS' && <VSPage />}
        {page === 'Tournament' && <TournamentPage />}
        {page === 'Method' && <MethodPage />}
        {page === 'Setting' && <SettingPage lite={lite} setLite={setLite} />}
      </main>

      <footer>
        <span>RUxCuber (RU) is an independent speedcubing platform by Oniru Petniehnic. Real people. Real solves.</span>
        <div>
          <button onClick={() => setLite(!lite)} className="lite-toggle">
            <span className={lite ? 'switch on' : 'switch'} />
            {lite ? 'Lite animation ON' : 'Lite animation OFF'}
          </button>
          <span>© {new Date().getFullYear()} RUxCuber</span>
        </div>
      </footer>
      {notice && <div className="toast" role="status">{notice}<button onClick={() => setNotice('')}>Dismiss</button></div>}
    </div>
  )
}


function ActionCard({ icon: Icon, title, sub, tag, onClick }: {
  icon: typeof Timer; title: string; sub: string; tag: string; onClick: () => void
}) {
  return <button className="action-card" onClick={onClick}>
    <div className="card-top"><span className="action-icon"><Icon size={21} /></span><span className="card-tag">{tag}</span></div>
    <strong>{title}</strong><span className="card-sub">{sub}</span><span className="card-arrow"><ChevronRight size={18} /></span>
  </button>
}

function HomePage({ onSelect, onInstall }: {
  onSelect: (page: Page) => void
  onInstall: () => void
}) {
  return (
    <div className="home">
      <section className="hero">
        <div>
          <div className="eyebrow">
            <Crown size={14} /> THE RU COMMUNITY
          </div>

          <h1>
            SPEEDCUBING,
            <br />
            <em>TOGETHER.</em>
          </h1>

          <p className="hero-sub">
            Welcome to RUxCuber. Practice your solves,
            improve your skills, and connect with real cubers.
          </p>

          <div className="hero-cta">
            <button
              className="primary-button"
              onClick={() => onSelect('Timer')}
            >
              <Timer size={16} /> START SOLVING
            </button>

            <button
              className="secondary-button"
              onClick={onInstall}
            >
              <Zap size={16} /> INSTALL RU
            </button>
          </div>

          <div className="trust-line">
            <ShieldCheck size={14} />
            REAL PEOPLE. REAL SOLVES.
          </div>
        </div>

        <div className="cube-stage">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="gold-cube">
            <div className="cube-face front">
              {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
            </div>
            <div className="cube-face side">
              {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
            </div>
            <div className="cube-face top">
              {Array.from({ length: 9 }, (_, i) => <i key={i} />)}
            </div>
          </div>

          <div className="cube-caption">
            <span>RU</span> SPEEDCUBING
          </div>
        </div>
      </section>

function TimerPage() {
  const [scramble, setScramble] = useState('Preparing scramble…')
  const [scrambleReady, setScrambleReady] = useState(false)
  const [running, setRunning] = useState(false)
  const [armed, setArmed] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [solves, setSolves] = useState<Solve[]>(() => loadSolves())

  const queueRef = useRef(new ScrambleQueue())
  const sessionRef = useRef<ReturnType<typeof createTimerSession> | null>(null)
  const holdRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const armedRef = useRef(false)
  const runningRef = useRef(false)
  const scrambleRef = useRef('')

  const nextScramble = useCallback(async () => {
    setScrambleReady(false)
    setScramble('Preparing scramble…')

    try {
      await queueRef.current.prepare(generateScramble)

      const next = queueRef.current.take()

      if (!next) {
        scrambleRef.current = ''
        setScramble('Scramble unavailable — timer still works')
        return
      }

      scrambleRef.current = next
      setScramble(next)
      setScrambleReady(true)

      // Prepare the following scramble in advance.
      void queueRef.current.prepare(generateScramble)
    } catch (error) {
      console.error('SCRAMBLE ERROR:', error)
      scrambleRef.current = ''
      setScramble(
        `Scramble error: ${error instanceof Error ? error.message : String(error)}`
      )
    }
  }, [])

  useEffect(() => {
    void nextScramble()
  }, [nextScramble])

  useEffect(() => {
    saveSolves(solves)
  }, [solves])

  useEffect(() => {
    if (!running || !sessionRef.current) return

    const tick = window.setInterval(() => {
      if (sessionRef.current) {
        setElapsed(getElapsedMs(sessionRef.current, performance.now()))
      }
    }, 10)

    return () => window.clearInterval(tick)
  }, [running])

  const start = () => {
    if (runningRef.current) return

    sessionRef.current = createTimerSession(performance.now())
    setElapsed(0)
    runningRef.current = true
    setRunning(true)
    armedRef.current = false
    setArmed(false)

    // Make sure another scramble is being prepared during the solve.
    void queueRef.current.prepare(generateScramble)
  }

  const stop = () => {
    if (!runningRef.current || !sessionRef.current) return

    const finalTime = getElapsedMs(
      sessionRef.current,
      performance.now()
    )

    const completedScramble = scrambleRef.current

    setElapsed(finalTime)
    runningRef.current = false
    setRunning(false)
    sessionRef.current = null

    setSolves(old => [
      {
        id: Date.now(),
        time: finalTime,
        penalty: null,
        scramble: completedScramble
      },
      ...old
    ])

    // Take the already-prepared scramble immediately when available.
    void nextScramble()
  }

  const holdStart = () => {
    if (runningRef.current || holdRef.current) return

    holdRef.current = setTimeout(() => {
      armedRef.current = true
      setArmed(true)
    }, 500)
  }

  const holdEnd = () => {
    if (holdRef.current) {
      clearTimeout(holdRef.current)
      holdRef.current = null
    }

    if (runningRef.current) {
      stop()
    } else if (armedRef.current) {
      start()
    }
  }

  const cancelHold = () => {
    if (holdRef.current) {
      clearTimeout(holdRef.current)
      holdRef.current = null
    }

    armedRef.current = false
    setArmed(false)
  }

  const retrySolve = (solve: Solve) => {
    if (runningRef.current) return

    cancelHold()
    scrambleRef.current = solve.scramble
    setScramble(solve.scramble)
    setScrambleReady(true)
    setElapsed(0)
  }

  const deleteSolve = (id: number) => {
    if (runningRef.current) return

    const confirmed = window.confirm(
      'Delete this solve record? This cannot be undone.'
    )

    if (!confirmed) return

    setSolves(old => old.filter(s => s.id !== id))
  }

  useEffect(() => {
    const keyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      e.preventDefault()

      if (runningRef.current) {
        stop()
      } else {
        holdStart()
      }
    }

    const keyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      e.preventDefault()

      if (!runningRef.current) holdEnd()
    }

    window.addEventListener('keydown', keyDown)
    window.addEventListener('keyup', keyUp)

    return () => {
      window.removeEventListener('keydown', keyDown)
      window.removeEventListener('keyup', keyUp)
    }
  })

  useEffect(() => {
    return () => {
      if (holdRef.current) clearTimeout(holdRef.current)
    }
  }, [])

  const addPenalty = (p: '+2' | 'DNF') => {
    setSolves(old =>
      old.map((s, i) => i === 0 ? { ...s, penalty: p } : s)
    )
  }

  const formatTime = (ms: number) => {
    const total = Math.max(0, ms)
    const seconds = Math.floor(total / 1000)
    const centiseconds = Math.floor((total % 1000) / 10)
    const minutes = Math.floor(seconds / 60)

    return `${minutes ? `${minutes}:` : ''}${String(seconds % 60).padStart(minutes ? 2 : 1, '0')}.${String(centiseconds).padStart(2, '0')}`
  }

  if (running) {
    return (
      <div
        onPointerUp={e => {
          e.preventDefault()
          stop()
        }}
        onContextMenu={e => e.preventDefault()}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          width: '100%',
          height: '100%',
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          touchAction: 'none',
          userSelect: 'none'
        }}
      >
        <img
          src="/solving.png"
          alt=""
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            pointerEvents: 'none'
          }}
        />
      </div>
    )
  }

  return (
    <div className="ru-page">
      <div className="ru-heading">
        <div>
          <div className="eyebrow"><Timer size={14} /> RU / CXT</div>
          <h1>Solo Timer</h1>
          <p className="ru-muted">Hold to arm · Release to start · Tap to stop</p>
        </div>
        <span className="rank-pill">PRACTICE MODE</span>
      </div>

      <section className="ru-panel">
        <div className="ru-muted" style={{ textAlign: 'center' }}>
          3×3 RANDOM-STATE SCRAMBLE
        </div>

        <div className="ru-scramble">{scramble}</div>

        <div className="ru-actions">
          <button
            className="ru-btn secondary"
            onClick={() => void nextScramble()}
            disabled={running}
          >
            <RefreshCw size={15} /> NEW SCRAMBLE
          </button>
        </div>
      </section>

      <section className="ru-panel" style={{ textAlign: 'center' }}>
        <div className="ru-muted">SOLVE TIME</div>

        <div className={armed ? 'ru-timer ready' : 'ru-timer'}>
          {formatTime(elapsed)}
        </div>

        <button
          className="ru-hold"
          onPointerDown={e => {
            e.preventDefault()
            e.currentTarget.setPointerCapture(e.pointerId)
            holdStart()
          }}
          onPointerUp={e => {
            e.preventDefault()
            holdEnd()
          }}
          onPointerLeave={() => {
            if (!runningRef.current) cancelHold()
          }}
          onPointerCancel={() => {
            if (!runningRef.current) cancelHold()
          }}
          onContextMenu={e => e.preventDefault()}
          style={{ touchAction: 'none' }}
        >
          <Clock3 size={23} />
          {armed ? 'RELEASE TO START' : 'HOLD TO ARM'}
        </button>

        <div className="ru-actions">
          <button
            className="ru-btn secondary"
            onClick={() => addPenalty('+2')}
            disabled={!solves.length}
          >
            +2 PENALTY
          </button>

          <button
            className="ru-btn secondary"
            onClick={() => addPenalty('DNF')}
            disabled={!solves.length}
          >
            DNF
          </button>

          <button
            className="ru-btn secondary"
            onClick={() => setElapsed(0)}
          >
            <RotateCcw size={14} /> RESET DISPLAY
          </button>
        </div>
      </section>

      <section className="ru-panel">
        <div className="ru-heading">
          <strong><Clock3 size={16} /> Solve History</strong>
          <span className="ru-muted">{getSolveCount(solves)} solves</span>
        </div>

        <div className="ru-actions">
          <span className="ru-muted">
            Best: {getBest(solves) === null ? '—' : formatTime(getBest(solves)!)}
          </span>
          <span className="ru-muted">
            Average: {getAverage(solves) === null ? '—' : formatTime(getAverage(solves)!)}
          </span>
          <span className="ru-muted">
            DNF: {getDNFCount(solves)}
          </span>
        </div>

        {solves.length === 0 ? (
          <p className="ru-muted">
            No solves yet. Complete your first practice solve.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="ru-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Time</th>
                  <th>Penalty</th>
                  <th>Scramble</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {solves.map((s, i) => (
                  <tr key={s.id}>
                    <td>{solves.length - i}</td>
                    <td>
                      {s.penalty === 'DNF'
                        ? 'DNF'
                        : `${formatTime(s.time || 0)}${s.penalty === '+2' ? ' +2' : ''}`}
                    </td>
                    <td>{s.penalty || '—'}</td>
                    <td style={{
                      maxWidth: 190,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {s.scramble}
                    </td>
                    <td>
                      <div className="ru-actions">
                        <button
                          className="ru-btn secondary"
                          onClick={() => retrySolve(s)}
                          disabled={running}
                        >
                          RETRY
                        </button>

                        <button
                          className="ru-btn secondary"
                          onClick={() => deleteSolve(s.id)}
                          disabled={running}
                        >
                          DELETE
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="ru-warning">
          Practice-only local history. Solves are not uploaded, ranked, or used
          in matches. Bluetooth smart-cube support is not enabled in this version.
        </p>
      </section>
    </div>
  )
}
function TimerPage() {
  const [scramble, setScramble] = useState('Generating scramble…')
  const [scrambleReady, setScrambleReady] = useState(false)
  const [running, setRunning] = useState(false)
  const [armed, setArmed] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [solves, setSolves] = useState<Solve[]>([])

  const startRef = useRef(0)
  const holdRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const armedRef = useRef(false)
  const runningRef = useRef(false)
  const scrambleReadyRef = useRef(false)
  const scrambleRef = useRef('')

  const nextScramble = useCallback(async () => {
    scrambleReadyRef.current = false
    setScrambleReady(false)
    setScramble('Generating scramble…')

    try {
      const result = await randomScrambleForEvent('333')
      const next = result.toString()

      scrambleRef.current = next
      setScramble(next)
      scrambleReadyRef.current = true
      setScrambleReady(true)
    } catch (error) {
  console.error('SCRAMBLE ERROR:', error)
      scrambleRef.current = ''
      setScramble('Scramble error: ${error instanceof Error ? error.message : String(error)}`)
    }
  }, [])

  useEffect(() => {
    void nextScramble()
  }, [nextScramble])

  useEffect(() => {
    if (!running) return

    const tick = window.setInterval(() => {
      setElapsed(performance.now() - startRef.current)
    }, 10)

    return () => window.clearInterval(tick)
  }, [running])

  const start = () => {
  if (runningRef.current) return

  startRef.current = performance.now()
  setElapsed(0)
  runningRef.current = true
  setRunning(true)
  armedRef.current = false
  setArmed(false)
  }

  const stop = () => {
    if (!runningRef.current) return

    const finalTime = performance.now() - startRef.current

    setElapsed(finalTime)
    runningRef.current = false
    setRunning(false)

    setSolves(old => [
      {
        id: Date.now(),
        time: finalTime,
        penalty: null,
        scramble: scrambleRef.current
      },
      ...old
    ])

    void nextScramble()
  }

  const holdStart = () => {
    if (runningRef.current || holdRef.current) return

    holdRef.current = setTimeout(() => {
      armedRef.current = true
      setArmed(true)
    }, 500)
  }

  const holdEnd = () => {
    if (holdRef.current) {
      clearTimeout(holdRef.current)
      holdRef.current = null
    }

    if (runningRef.current) {
      stop()
    } else if (armedRef.current) {
      start()
    }
  }

  const cancelHold = () => {
    if (holdRef.current) {
      clearTimeout(holdRef.current)
      holdRef.current = null
    }

    armedRef.current = false
    setArmed(false)
  }

  const retrySolve = (solve: Solve) => {
    if (runningRef.current) return

    cancelHold()
    scrambleRef.current = solve.scramble
    setScramble(solve.scramble)
    scrambleReadyRef.current = true
    setScrambleReady(true)
    setElapsed(0)
  }

  const deleteSolve = (id: number) => {
    if (runningRef.current) return

    const confirmed = window.confirm(
      'Delete this solve record? This cannot be undone.'
    )

    if (!confirmed) return

    setSolves(old => old.filter(s => s.id !== id))
  }

  useEffect(() => {
    const keyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return
      e.preventDefault()

      if (runningRef.current) {
        stop()
      } else {
        holdStart()
      }
    }

    const keyUp = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return
      e.preventDefault()

      if (!runningRef.current) holdEnd()
    }

    window.addEventListener('keydown', keyDown)
    window.addEventListener('keyup', keyUp)

    return () => {
      window.removeEventListener('keydown', keyDown)
      window.removeEventListener('keyup', keyUp)
    }
  })

  useEffect(() => {
    return () => {
      if (holdRef.current) clearTimeout(holdRef.current)
    }
  }, [])

  const addPenalty = (p: '+2' | 'DNF') => {
    setSolves(old =>
      old.map((s, i) => i === 0 ? { ...s, penalty: p } : s)
    )
  }

  const formatTime = (ms: number) => {
    const total = Math.max(0, ms)
    const seconds = Math.floor(total / 1000)
    const centiseconds = Math.floor((total % 1000) / 10)
    const minutes = Math.floor(seconds / 60)

    return `${minutes ? `${minutes}:` : ''}${String(seconds % 60).padStart(minutes ? 2 : 1, '0')}.${String(centiseconds).padStart(2, '0')}`
  }

  if (running) {
    return (
      <div
        onPointerUp={e => {
          e.preventDefault()
          stop()
        }}
        onContextMenu={e => e.preventDefault()}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          width: '100%',
          height: '100%',
          background: '#000',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          touchAction: 'none',
          userSelect: 'none'
        }}
      >
        <img
          src="/solving.png"
          alt=""
          draggable={false}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            pointerEvents: 'none'
          }}
        />
      </div>
    )
  }

  return (
    <div className="ru-page">
      <div className="ru-heading">
        <div>
          <div className="eyebrow"><Timer size={14} /> RU / CXT</div>
          <h1>Solo Timer</h1>
          <p className="ru-muted">Hold to arm · Release to start · Tap to stop</p>
        </div>
        <span className="rank-pill">PRACTICE MODE</span>
      </div>

      <section className="ru-panel">
        <div className="ru-muted" style={{ textAlign: 'center' }}>
          3×3 RANDOM-STATE SCRAMBLE
        </div>

        <div className="ru-scramble">{scramble}</div>

        <div className="ru-actions">
          <button
            className="ru-btn secondary"
            onClick={() => void nextScramble()}
            disabled={!scrambleReady || running}
          >
            <RefreshCw size={15} /> NEW SCRAMBLE
          </button>
        </div>
      </section>

      <section className="ru-panel" style={{ textAlign: 'center' }}>
        <div className="ru-muted">SOLVE TIME</div>

        <div className={armed ? 'ru-timer ready' : 'ru-timer'}>
          {formatTime(elapsed)}
        </div>

        <button
          className="ru-hold"
          disabled={!scrambleReady}
          onPointerDown={e => {
            e.preventDefault()
            e.currentTarget.setPointerCapture(e.pointerId)
            holdStart()
          }}
          onPointerUp={e => {
            e.preventDefault()
            holdEnd()
          }}
          onPointerLeave={() => {
            if (!runningRef.current) cancelHold()
          }}
          onPointerCancel={() => {
            if (!runningRef.current) cancelHold()
          }}
          onContextMenu={e => e.preventDefault()}
          style={{ touchAction: 'none' }}
        >
          <Clock3 size={23} />
          {!scrambleReady
            ? 'WAIT FOR SCRAMBLE'
            : armed
              ? 'RELEASE TO START'
              : 'HOLD TO ARM'}
        </button>

        <div className="ru-actions">
          <button
            className="ru-btn secondary"
            onClick={() => addPenalty('+2')}
            disabled={!solves.length}
          >
            +2 PENALTY
          </button>

          <button
            className="ru-btn secondary"
            onClick={() => addPenalty('DNF')}
            disabled={!solves.length}
          >
            DNF
          </button>

          <button
            className="ru-btn secondary"
            onClick={() => setElapsed(0)}
          >
            <RotateCcw size={14} /> RESET DISPLAY
          </button>
        </div>
      </section>

      <section className="ru-panel">
        <div className="ru-heading">
          <strong><Clock3 size={16} /> Solve History</strong>
          <span className="ru-muted">{solves.length} solves</span>
        </div>

        {solves.length === 0 ? (
          <p className="ru-muted">
            No solves yet. Complete your first practice solve.
          </p>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="ru-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Time</th>
                  <th>Penalty</th>
                  <th>Scramble</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {solves.map((s, i) => (
                  <tr key={s.id}>
                    <td>{solves.length - i}</td>

                    <td>
                      {s.penalty === 'DNF'
                        ? 'DNF'
                        : `${formatTime(s.time || 0)}${s.penalty === '+2' ? ' +2' : ''}`}
                    </td>

                    <td>{s.penalty || '—'}</td>

                    <td style={{
                      maxWidth: 190,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}>
                      {s.scramble}
                    </td>

                    <td>
                      <div className="ru-actions">
                        <button
                          className="ru-btn secondary"
                          onClick={() => retrySolve(s)}
                          disabled={running}
                        >
                          RETRY
                        </button>

                        <button
                          className="ru-btn secondary"
                          onClick={() => deleteSolve(s.id)}
                          disabled={running}
                        >
                          DELETE
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="ru-warning">
          Practice-only local history. Solves are not uploaded, ranked, or used
          in matches. Bluetooth smart-cube support is not enabled in this version.
        </p>
      </section>
    </div>
  )
}


function VSPage() {
  return <div className="ru-page">
    <div className="ru-heading"><div><div className="eyebrow"><Swords size={14} /> RU / COMPETITIVE</div><h1>1v1 VS</h1><p className="ru-muted">Challenge another real cuber.</p></div><span className="rank-pill">COMING LATER</span></div>
    <section className="ru-panel">
      <div className="ru-grid">
        <div className="ru-card"><User size={25} /><strong>PLAYER 1</strong><b>Waiting for your account</b><span className="ru-muted">Profile and rank will appear after sign-in is implemented.</span></div>
        <div className="ru-card"><User size={25} /><strong>PLAYER 2</strong><b>Waiting for a real opponent</b><span className="ru-muted">No bots or generated players.</span></div>
      </div>
      <div style={{ textAlign: 'center', padding: 18, color: '#f5d061', fontWeight: 900, fontSize: 24 }}>VS</div>
      <div className="ru-warning">Matchmaking, server-authoritative turns, camera, microphone, disconnect rules, and match scoring require Phase 5 backend work. This page is a visual preview only.</div>
    </section>
    <section className="ru-grid">
      <div className="ru-card"><Clock3 /><strong>90-SECOND TURN</strong><span className="ru-muted">Planned match rule.</span></div>
      <div className="ru-card"><Trophy /><strong>FIRST TO 5</strong><span className="ru-muted">Planned match rule with 4-point lead.</span></div>
    </section>
  </div>
}

function TournamentPage() {
  return <div className="ru-page">
    <div className="ru-heading">
      <div>
        <div className="eyebrow"><Trophy size={14} /> RU / COMMUNITY</div>
        <h1>Tournament</h1>
        <p className="ru-muted">Ten real cubers · Double elimination</p>
      </div>
      <span className="rank-pill">PREVIEW ONLY</span>
    </div>

    <section className="ru-panel">
      <div className="ru-heading">
        <strong>TOURNAMENT VENUE</strong>
        <span className="ru-muted">0 / 10 players</span>
      </div>
      <p className="ru-muted">Waiting for real players. No fake participants.</p>
      <div className="ru-grid">
        {Array.from({ length: 10 }, (_, i) => (
          <div className="ru-slot" key={i}>
            <Users size={18} />
            <div><b>PLAYER SLOT {i + 1}</b><div className="ru-muted">Waiting to join</div></div>
          </div>
        ))}
      </div>
      <div className="ru-actions" style={{ marginTop: 16 }}>
        <button className="ru-btn" disabled><Plus size={15} /> CREATE ROOM</button>
        <button className="ru-btn secondary" disabled>ENTER ROOM</button>
      </div>
      <p className="ru-warning">Room creation and joining will be enabled after the tournament backend is implemented.</p>
    </section>

    <section className="ru-panel">
      <strong>DOUBLE-ELIMINATION BRACKET</strong>
      <div className="ru-bracket" style={{ marginTop: 14 }}>
        <section><h3>WINNERS BRACKET</h3><p className="ru-muted">Matches appear when the room is full.</p></section>
        <section><h3>LOSERS BRACKET</h3><p className="ru-muted">Waiting for tournament participants.</p></section>
        <section><h3>GRAND FINAL</h3><p className="ru-muted">Champion match not yet available.</p></section>
      </div>
    </section>
  </div>
}

function MethodPage() {
  const [active, setActive] = useState('Cross')

  return <div className="ru-page">
    <div className="ru-heading">
      <div>
        <div className="eyebrow"><BookOpen size={14} /> RU / LEARNING</div>
        <h1>Method</h1>
        <p className="ru-muted">Explore speedcubing methods and cases.</p>
      </div>
      <span className="rank-pill">LEARNING PREVIEW</span>
    </div>

    <section className="ru-panel">
      <div className="ru-tabs">
        {methodTabs.map(tab => (
          <button
            key={tab}
            className={active === tab ? 'ru-tab active' : 'ru-tab'}
            onClick={() => setActive(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div style={{ padding: '22px 4px' }}>
        <h2 style={{ color: '#f5d061' }}>{active}</h2>
        <p className="ru-muted">
          {active === 'Cross' && 'Learn to build the cross efficiently on the bottom layer.'}
          {active === 'F2L' && 'Learn to pair corner and edge pieces and insert them into their slots.'}
          {active === 'OLL' && 'Orientation of the last layer: 57 cases planned.'}
          {active === 'PLL' && 'Permutation of the last layer: 21 cases planned.'}
          {active === 'CMLL' && 'Corners of the last layer: 42 cases planned.'}
          {active === 'LSE' && 'Learn the last six edges steps and sequences.'}
          {active === 'ZBLL' && 'Explore the planned ZBLL case groups and algorithms.'}
        </p>
        <div className="ru-warning">
          Algorithm library, interactive cube views, and algorithm verification are not implemented yet. This is a navigation preview, not a complete algorithm trainer.
        </div>
      </div>
    </section>
  </div>
}

function SettingPage({ lite, setLite }: {
  lite: boolean
  setLite: (value: boolean) => void
}) {
  return <div className="ru-page">
    <div className="ru-heading">
      <div>
        <div className="eyebrow"><Settings size={14} /> RU / PREFERENCES</div>
        <h1>Settings</h1>
        <p className="ru-muted">Personalize your RUxCuber experience.</p>
      </div>
    </div>

    <section className="ru-panel">
      <div className="ru-setting">
        <div><strong>Profile</strong><div className="ru-muted">Account settings will be available in Phase 2.</div></div>
        <User size={19} />
      </div>
      <div className="ru-setting">
        <div><strong>Lite Animation</strong><div className="ru-muted">Reduce visual effects and animation.</div></div>
        <input
          className="ru-switch"
          type="checkbox"
          checked={lite}
          onChange={e => setLite(e.target.checked)}
        />
      </div>
      <div className="ru-setting">
        <div><strong>Timer & Cube</strong><div className="ru-muted">Additional timer and smart-cube options are planned.</div></div>
        <Timer size={19} />
      </div>
      <div className="ru-setting">
        <div><strong>Appearance</strong><div className="ru-muted">Temporary Royal Gold theme.</div></div>
        <Sun size={19} />
      </div>
      <div className="ru-setting">
        <div><strong>Battery Saver</strong><div className="ru-muted">Use Lite Animation to reduce visual effects.</div></div>
        <Battery size={19} />
      </div>
      <div className="ru-setting">
        <div><strong>About RUxCuber</strong><div className="ru-muted">An independent speedcubing platform by Oniru Petniehnic.</div></div>
        <Crown size={19} />
      </div>
      <div className="ru-warning" style={{ marginTop: 16 }}>
        Sign-in, account management, privacy controls, and help reporting are not connected yet.
      </div>
    </section>
  </div>
}
