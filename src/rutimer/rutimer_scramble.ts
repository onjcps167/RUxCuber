import { randomScrambleForEvent } from 'cubing/scramble'

export type ScrambleEvent = '333'

export async function generateScramble(
  event: ScrambleEvent = '333',
): Promise<string> {
  try {
    const scramble = await randomScrambleForEvent(event)
    const result = scramble.toString().trim()

    if (!result) {
      throw new Error('Generated scramble is empty')
    }

    return result
  } catch (error) {
    console.error('RU Timer scramble error:', error)
    throw error
  }
}

export async function generateNextScramble(): Promise<string> {
  return generateScramble('333')
}
