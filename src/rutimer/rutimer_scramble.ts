import { randomScrambleForEvent } from 'cubing/scramble'

export type ScrambleEvent = '333'

export async function generateScramble(
  event: ScrambleEvent = '333'
): Promise<string> {
  const result = await randomScrambleForEvent(event)
  const scramble = result.toString().trim()

  if (!scramble) {
    throw new Error('Scramble generation returned an empty result')
  }

  return scramble
}
