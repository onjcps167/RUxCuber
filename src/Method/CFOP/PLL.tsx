
import { useState } from 'react'
import { ArrowLeft, RotateCcw, Copy, Check } from 'lucide-react'

type PLLCase = {
  name: string
  algorithm: string
}

const pllCases: PLLCase[] = [
  {
    name: 'Aa Perm',
    algorithm: "x R' U R' D2 R U' R' D2 R2 x'",
  },
  {
    name: 'Ab Perm',
    algorithm: "x R2 D2 R U R' D2 R U' R x'",
  },
  {
    name: 'E Perm',
    algorithm: "x' R U' R' D R U R' D' R U R' D R U' R' D' x",
  },
  {
    name: 'F Perm',
    algorithm: "y R' U' F' R U R' U' R' F R2 U' R' U' R U R' U R",
  },
  {
    name: 'Ga Perm',
    algorithm: "R2 U R' U R' U' R U' R2 D U' R' U R D'",
  },
  {
    name: 'Gb Perm',
    algorithm: "D R' U' R U D' R2 U R' U R U' R U' R2",
  },
  {
    name: 'Gc Perm',
    algorithm: "R2 U' R U' R U R' U R2 D' U R U' R' D",
  },
  {
    name: 'Gd Perm',
    algorithm: "R U R' U' D R2 U' R U' R' U R' U R2 D'",
  },
  {
    name: 'H Perm',
    algorithm: "M2 U M2 U2 M2 U M2",
  },
  {
    name: 'Ja Perm',
    algorithm: "y2 x R2 F R F' R U2 r' U r U2 x'",
  },
  {
    name: 'Jb Perm',
    algorithm: "R U R' F' R U R' U' R' F R2 U' R'",
  },
  {
    name: 'Na Perm',
    algorithm: "R U R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R'",
  },
  {
    name: 'Nb Perm',
    algorithm: "R' U R U' R' F' U' F R U R' F R' F' R U' R",
  },
  {
    name: 'Ra Perm',
    algorithm: "y R U' R' U' R U R D R' U' R D' R' U2 R'",
  },
  {
    name: 'Rb Perm',
    algorithm: "R' U2 R U2 R' F R U R' U' R' F' R2",
  },
  {
    name: 'T Perm',
    algorithm: "R U R' U' R' F R2 U' R' U' R U R' F'",
  },
  {
    name: 'Ua Perm',
    algorithm: "y2 M2 U M U2 M' U M2",
  },
  {
    name: 'Ub Perm',
    algorithm: "y2 M2 U' M U2 M' U' M2",
  },
  {
    name: 'V Perm',
    algorithm: "R' U R' U' R D' R' D R' U D' R2 U' R2 D R2",
  },
  {
    name: 'Y Perm',
    algorithm: "F R U' R' U' R U R' F' R U R' U' R' F R F'",
  },
  {
    name: 'Z Perm',
    algorithm: "M' U' M2 U' M2 U' M' U2 M2",
  },
]

export default function PLL() {
  const [selected, setSelected] = useState<PLLCase | null>(null)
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
          {selected ? 'All PLL Cases' : 'Back'}
        </button>

        <h1>PLL</h1>
        <p>Permutation of the Last Layer</p>
        <small>21 PLL Algorithms</small>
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
            Practice this algorithm until you can perform it smoothly.
          </p>
        </section>
      ) : (
        <section className="pll-grid">
          {pllCases.map((item) => (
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

