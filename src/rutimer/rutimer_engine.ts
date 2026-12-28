export type TimerSession = {
  startedAt: number
}

export function createTimerSession(now: number): TimerSession {
  return {
    startedAt: now,
  }
}

export function getElapsedMs(
  session: TimerSession,
  now: number,
): number {
  return Math.max(0, now - session.startedAt)
}

export function finishTimerSession(
  session: TimerSession,
  now: number,
): number {
  return getElapsedMs(session, now)
}
