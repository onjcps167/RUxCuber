export type SolveResult = {
  id: string
  timeMs: number
  penalty: 'none' | '+2' | 'DNF'
}

export function getOfficialTime(solve: SolveResult): number | null {
  if (solve.penalty === 'DNF') return null

  return solve.timeMs + (solve.penalty === '+2' ? 2000 : 0)
}

export function getBest(solves: SolveResult[]): number | null {
  const valid = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  return valid.length ? Math.min(...valid) : null
}

export function getAverage(solves: SolveResult[]): number | null {
  const valid = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  if (!valid.length) return null

  return valid.reduce((sum, time) => sum + time, 0) / valid.length
}
