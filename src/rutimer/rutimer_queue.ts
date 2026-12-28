import type { ScrambleGenerator } from './rutimer_queue'

export class ScrambleQueue {
  private nextScramble: string | null = null
  private generating = false

  async prepare(generator: ScrambleGenerator): Promise<void> {
    if (this.nextScramble || this.generating) return

    this.generating = true

    try {
      const result = await generator()

      if (result.trim()) {
        this.nextScramble = result
      }
    } catch (error) {
      console.error('RU Timer queue error:', error)
    } finally {
      this.generating = false
    }
  }

  take(): string | null {
    const result = this.nextScramble
    this.nextScramble = null
    return result
  }

  isReady(): boolean {
    return this.nextScramble !== null
  }

  isGenerating(): boolean {
    return this.generating
  }

  clear(): void {
    this.nextScramble = null
  }
}

export type ScrambleGenerator = () => Promise<string>
