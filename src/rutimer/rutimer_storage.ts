import type { SolveResult } from './rutimer_stats'

const STORAGE_KEY = 'ruxcuber_timer_solves_v1'

export type StoredSolve = SolveResult & {
  scramble: string
  date: number
}

export function saveSolves(solves: StoredSolve[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(solves))
    return true
  } catch (error) {
    console.error('RU Timer save error:', error)
    return false
  }
}

export function loadSolves(): StoredSolve[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY)

    if (!data) return []

    const parsed: unknown = JSON.parse(data)

    if (!Array.isArray(parsed)) return []

    return parsed.filter((solve): solve is StoredSolve =>
      typeof solve.id === 'string' &&
      typeof solve.timeMs === 'number' &&
      ['none', '+2', 'DNF'].includes(solve.penalty) &&
      typeof solve.scramble === 'string' &&
      typeof solve.date === 'number'
    )
  } catch (error) {
    console.error('RU Timer load error:', error)
    return []
  }
}

export function clearSolves(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('RU Timer clear error:', error)
    return false
  }
}
