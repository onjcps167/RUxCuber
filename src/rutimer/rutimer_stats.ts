export type Solve = {
  id: number
  time: number | null
  penalty: '+2' | 'DNF' | null
  scramble: string
}

export function getOfficialTime(solve: Solve): number | null {
  if (solve.penalty === 'DNF' || solve.time === null) {
    return null
  }

  return solve.time + (solve.penalty === '+2' ? 2000 : 0)
}

export function getBest(solves: Solve[]): number | null {
  const validTimes = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  return validTimes.length > 0 ? Math.min(...validTimes) : null
}

export function getAverage(solves: Solve[]): number | null {
  const validTimes = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  if (validTimes.length === 0) return null

  return validTimes.reduce((total, time) => total + time, 0) / validTimes.length
}

export function getSolveCount(solves: Solve[]): number {
  return solves.length
}

export function getDNFCount(solves: Solve[]): number {
  return solves.filter(solve => solve.penalty === 'DNF').length
}
