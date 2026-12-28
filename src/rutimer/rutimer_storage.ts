import type { Solve } from './rutimer_stats'

const STORAGE_KEY = 'ruxcuber_timer_solves_v1'

export function saveSolves(solves: Solve[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(solves))
    return true
  } catch (error) {
    console.error('RU Timer storage save error:', error)
    return false
  }
}

export function loadSolves(): Solve[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)

    if (!raw) return []

    const data: unknown = JSON.parse(raw)

    if (!Array.isArray(data)) return []

    return data.filter((item): item is Solve =>
      typeof item.id === 'number' &&
      (typeof item.time === 'number' || item.time === null) &&
      (item.penalty === null || item.penalty === '+2' || item.penalty === 'DNF') &&
      typeof item.scramble === 'string'
    )
  } catch (error) {
    console.error('RU Timer storage load error:', error)
    return []
  }
}

export function clearSolves(): boolean {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('RU Timer storage clear error:', error)
    return false
  }
}
