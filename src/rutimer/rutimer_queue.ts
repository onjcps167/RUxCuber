export type ScrambleGenerator = () => Promise<string>

export class ScrambleQueue {
  private nextScramble: string | null = null
  private generating = false

  async prepare(generator: ScrambleGenerator): Promise<void> {
    if (this.nextScramble || this.generating) return

    this.generating = true

    try {
      const scramble = await generator()

      if (scramble.trim()) {
        this.nextScramble = scramble
      }
    } catch (error) {
      console.error('RU scramble preparation failed:', error)
    } finally {
      this.generating = false
    }
  }

  take(): string | null {
    const scramble = this.nextScramble
    this.nextScramble = null
    return scramble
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
