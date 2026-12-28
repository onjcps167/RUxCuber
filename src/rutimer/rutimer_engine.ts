export type TimerSession = {
  startedAt: number
}

export function createTimerSession(now: number): TimerSession {
  return { startedAt: now }
}

export function getElapsedMs(
  session: TimerSession,
  now: number
): number {
  return Math.max(0, now - session.startedAt)
}

export function finishTimerSession(
  session: TimerSession,
  now: number
): number {
  return getElapsedMs(session, now)
}

export function formatTimerTime(ms: number): string {
  const safeMs = Math.max(0, ms)
  const minutes = Math.floor(safeMs / 60000)
  const seconds = Math.floor(safeMs / 1000) % 60
  const centiseconds = Math.floor((safeMs % 1000) / 10)

  return `${minutes ? `${minutes}:` : ''}${String(seconds).padStart(minutes ? 2 : 1, '0')}.${String(centiseconds).padStart(2, '0')}`
}
