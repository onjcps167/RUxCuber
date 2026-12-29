
import { useState } from 'react'
import { ArrowLeft, RotateCcw, Copy, Check } from 'lucide-react'

type OLLCase = {
  name: string
  algorithm: string
}

const ollCases: OLLCase[] = [
  { name: 'OLL 1 - Runway', algorithm: "R U2 R2 F R F' U2 R' F R F'" },
  { name: 'OLL 2 - Zamboni', algorithm: "F R U R' U' F' f R U R' U' f'" },
  { name: 'OLL 3', algorithm: "f R U R' U' f' U' F R U R' U' F'" },
  { name: 'OLL 4', algorithm: "f R U R' U' f' U F R U R' U' F'" },
  { name: 'OLL 5', algorithm: "r' U2 R U R' U r" },
  { name: 'OLL 6', algorithm: "r U2 R' U' R U' r'" },
  { name: 'OLL 7', algorithm: "r U R' U R U2 r'" },
  { name: 'OLL 8', algorithm: "r' U' R U' R' U2 r" },
  { name: 'OLL 9', algorithm: "R U R' U' R' F R2 U R' U' F'" },
  { name: 'OLL 10', algorithm: "R U R' U R' F R F' R U2 R'" },
  { name: 'OLL 11', algorithm: "r' R2 U R' U R U2 R' U M'" },
  { name: 'OLL 12', algorithm: "M' R' U' R U' R' U2 R U' M" },
  { name: 'OLL 13', algorithm: "F U R U' R2 F' R U R U' R'" },
  { name: 'OLL 14', algorithm: "R' F R U R' F' R F U' F'" },
  { name: 'OLL 15', algorithm: "r' U' r R' U' R U r' U r" },
  { name: 'OLL 16', algorithm: "r U r' R U R' U' r U' r'" },
  { name: 'OLL 17', algorithm: "R U R' U R' F R F' U2 R' F R F'" },
  { name: 'OLL 18', algorithm: "r U R' U R U2 r2 U' R U' R' U2 r" },
  { name: 'OLL 19', algorithm: "M U R U R' U' M' R' F R F'" },
  { name: 'OLL 20 - X', algorithm: "M U R U R' U' M2 U R U' r'" },
  { name: 'OLL 21 - H', algorithm: "R U2 R' U' R U R' U' R U' R'" },
  { name: 'OLL 22 - Pi', algorithm: "R U2 R2 U' R2 U' R2 U2 R" },
  { name: 'OLL 23 - Headlights', algorithm: "R2 D R' U2 R D' R' U2 R'" },
  { name: 'OLL 24 - T', algorithm: "r U R' U' r' F R F'" },
  { name: 'OLL 25 - Bowtie', algorithm: "F' r U R' U' r' F R" },
  { name: 'OLL 26 - Antisune', algorithm: "R U2 R' U' R U' R'" },
  { name: 'OLL 27 - Sune', algorithm: "R U R' U R U2 R'" },
  { name: 'OLL 28 - Stealth', algorithm: "r U R' U' M U R U' R'" },
  { name: 'OLL 29', algorithm: "M U R U R' U' R' F R F' M'" },
  { name: 'OLL 30', algorithm: "U y' F U R U2 R' U' R U2 R' U' F'" },
  { name: 'OLL 31', algorithm: "R' U' F U R U' R' F' R" },
  { name: 'OLL 32', algorithm: "R U B' U' R' U R B R'" },
  { name: 'OLL 33 - T', algorithm: "R U R' U' R' F R F'" },
  { name: 'OLL 34', algorithm: "R U R2 U' R' F R U R U' F'" },
  { name: 'OLL 35', algorithm: "R U2 R2 F R F' R U2 R'" },
  { name: 'OLL 36', algorithm: "R' U' R U' R' U R U l U' R' U x" },
  { name: 'OLL 37', algorithm: "F R U' R' U' R U R' F'" },
  { name: 'OLL 38', algorithm: "R U R' U R U' R' U' R' F R F'" },
  { name: 'OLL 39', algorithm: "L F' L' U' L U F U' L'" },
  { name: 'OLL 40', algorithm: "R' F R U R' U' F' U R" },
  { name: 'OLL 41', algorithm: "R U R' U R U2 R' F R U R' U' F'" },
  { name: 'OLL 42', algorithm: "R' U' R U' R' U2 R F R U R' U' F'" },
  { name: 'OLL 43', algorithm: "f' L' U' L U f" },
  { name: 'OLL 44', algorithm: "f R U R' U' f'" },
  { name: 'OLL 45 - T', algorithm: "F R U R' U' F'" },
  { name: 'OLL 46', algorithm: "R' U' R' F R F' U R" },
  { name: 'OLL 47', algorithm: "F' L' U' L U L' U' L U F" },
  { name: 'OLL 48', algorithm: "F R U R' U' R U R' U' F'" },
  { name: 'OLL 49', algorithm: "r U' r2 U r2 U r2 U' r" },
  { name: 'OLL 50', algorithm: "r' U r2 U' r2 U' r2 U r'" },
  { name: 'OLL 51', algorithm: "f R U R' U' R U R' U' f'" },
  { name: 'OLL 52', algorithm: "U R' U' R U' R' U y' R' U R B" },
  { name: 'OLL 53', algorithm: "r' U' R U' R' U R U' R' U2 r" },
  { name: 'OLL 54', algorithm: "r U R' U R U' R' U R U2 r'" },
  { name: 'OLL 55', algorithm: "U y R' F R U R U' R2 F' R2 U' R' U R U R'" },
  { name: 'OLL 56', algorithm: "r' U' r U' R' U R U' R' U R r' U r" },
  { name: 'OLL 57 - H', algorithm: "R U R' U' M' U R U' r'" },
]

export default function OLL() {
  const [selected, setSelected] = useState<OLLCase | null>(null)
  const [copied, setCopied] = useState(false)

  async function copyAlgorithm(algorithm: string) {
    try {
      await navigator.clipboard.writeText(algorithm)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="method-page">
      <header className="method-header">
        <button
          className="method-back-button"
          onClick={() => setSelected(null)}
        >
          <ArrowLeft size={20} />
          {selected ? 'All OLL Cases' : 'Back'}
        </button>

        <h1>OLL</h1>
        <p>Orientation of the Last Layer</p>
        <small>57 OLL Algorithms</small>
      </header>

      {selected ? (
        <section className="method-detail">
          <h2>{selected.name}</h2>

          <div className="method-algorithm-box">
            {selected.algorithm}
          </div>

          <button
            className="method-back-button"
            onClick={() => copyAlgorithm(selected.algorithm)}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? 'Copied!' : 'Copy Algorithm'}
          </button>

          <p className="method-placeholder">
            Practice this OLL case until you can perform it smoothly.
          </p>
        </section>
      ) : (
        <section className="pll-grid">
          {ollCases.map((item) => (
            <button
              key={item.name}
              className="pll-case-card"
              onClick={() => {
                setSelected(item)
                setCopied(false)
              }}
            >
              <span>{item.name}</span>
              <RotateCcw size={18} />
            </button>
          ))}
        </section>
      )}
    </main>
  )
}

