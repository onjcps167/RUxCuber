
export type Solve = {
  id: number
  time: number | null
  penalty: '+2' | 'DNF' | null
  scramble: string
}

// Official solve time in milliseconds.
// DNF is represented by null.
export function getOfficialTime(solve: Solve): number | null {
  if (solve.penalty === 'DNF' || solve.time === null) {
    return null
  }

  return solve.time + (solve.penalty === '+2' ? 2000 : 0)
}

// Convert DNF to Infinity for average calculations.
function getTimes(solves: Solve[]): number[] {
  return solves.map(solve => getOfficialTime(solve) ?? Infinity)
}

export function getBest(solves: Solve[]): number | null {
  const times = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  return times.length ? Math.min(...times) : null
}

// Mean of all valid recorded times.
export function getAverage(solves: Solve[]): number | null {
  const times = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  if (!times.length) return null

  return times.reduce((sum, time) => sum + time, 0) / times.length
}

// Alias for the overall mean.
export function getMean(solves: Solve[]): number | null {
  return getAverage(solves)
}

// Mean of the most recent 3 solves. No trimming.
export function getMo3(solves: Solve[]): number | null {
  if (solves.length < 3) return null

  const times = getTimes(solves.slice(-3))

  if (times.some(time => !Number.isFinite(time))) return null

  return times.reduce((sum, time) => sum + time, 0) / 3
}

// WCA-style trimmed average.
// Ao5/Ao12 remove 1 fastest and 1 slowest.
// Larger averages remove 5% from each end.
export function getAoN(solves: Solve[], n: number): number | null {
  if (solves.length < n || n < 3) return null

  const trimCount = n <= 12 ? 1 : Math.floor(n * 0.05)

  const times = getTimes(solves.slice(-n))
    .sort((a, b) => a - b)

  const remaining = times.slice(trimCount, n - trimCount)

  if (!remaining.length || remaining.some(time => !Number.isFinite(time))) {
    return null
  }

  return remaining.reduce((sum, time) => sum + time, 0) / remaining.length
}

export function getAo5(solves: Solve[]): number | null {
  return getAoN(solves, 5)
}

export function getAo12(solves: Solve[]): number | null {
  return getAoN(solves, 12)
}

export function getAo50(solves: Solve[]): number | null {
  return getAoN(solves, 50)
}

export function getAo100(solves: Solve[]): number | null {
  return getAoN(solves, 100)
}

export function getAo1000(solves: Solve[]): number | null {
  return getAoN(solves, 1000)
}

// Population standard deviation of valid recorded times.
export function getDeviation(solves: Solve[]): number | null {
  const times = solves
    .map(getOfficialTime)
    .filter((time): time is number => time !== null)

  if (times.length < 2) return null

  const mean = times.reduce((sum, time) => sum + time, 0) / times.length

  const variance = times.reduce(
    (sum, time) => sum + Math.pow(time - mean, 2),
    0,
  ) / times.length

  return Math.sqrt(variance)
}

export function getSolveCount(solves: Solve[]): number {
  return solves.length
}

export function getDNFCount(solves: Solve[]): number {
  return solves.filter(
    solve => solve.penalty === 'DNF' || solve.time === null,
  ).length
}
