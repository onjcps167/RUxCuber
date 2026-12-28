export type ScrambleGenerator = () => Promise<string>

export class ScrambleQueue {
  private nextScramble: string | null = null
  private preparing: Promise<void> | null = null

  async prepare(generator: ScrambleGenerator): Promise<void> {
    if (this.nextScramble) return

    if (this.preparing) {
      return this.preparing
    }

    this.preparing = (async () => {
      try {
        const result = await generator()

        if (result.trim()) {
          this.nextScramble = result.trim()
        }
      } catch (error) {
        console.error('RU Timer queue error:', error)
      } finally {
        this.preparing = null
      }
    })()

    return this.preparing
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
    return this.preparing !== null
  }

  clear(): void {
    this.nextScramble = null
  }
}
