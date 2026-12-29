
import { useState } from 'react'
import { ArrowLeft, Copy, Check, Search } from 'lucide-react'

type Case = {
  name: string
  algorithm: string
}

const cases: Case[] = [
  { name: 'T1', algorithm: "y R' U' R U' R' U' R U2 L' R' U R U' L" },
  { name: 'T2', algorithm: "y R' U2 R2 U R' U' R' U2 F' R U2 R U2 R' F" },
  { name: 'T3', algorithm: "y2 R' U' R' D' R U' M' U2 r' D R2" },
  { name: 'T4', algorithm: "y2 F R2 D R' U' R D' R2 U' R U2 R' U' F'" },
  { name: 'T5', algorithm: "y F R U R' U' R U R' U' F' R U R' U' R' F R F'" },
  { name: 'T6', algorithm: "y2 R' U' R' D' R U R' D R2" },
  { name: 'T7', algorithm: "R' U2 R F U' R' U R U F' R' U R" },
  { name: 'T8', algorithm: "y' R' U' R U R' U R L' U R' U' R L" },
  { name: 'T9', algorithm: "y F U R U2 R' U R U R' F'" },
  { name: 'T10', algorithm: "y R U R' U' R' F' R U2 R U2 R' F" },
  { name: 'T11', algorithm: "y' F U R' U' R F' R' U' R U R' U R" },
  { name: 'T12', algorithm: "y' R' U R U R' U' R' D' R U2 R' D R U R" },

  { name: 'T13', algorithm: "y2 R' U' R U D' R U' R U R U' R2 D" },
  { name: 'T14', algorithm: "y' R' D' R U R' D R2 U' R' U R U R' U' R U R'" },
  { name: 'T15', algorithm: "y R U R' U R U R' U2 L R U' R' U L'" },
  { name: 'T16', algorithm: "y2 F R U R' U' R' F' U2 R U R U' R2 U2 R" },
  { name: 'T17', algorithm: "R U R' U R U2 R' U R U' R' U R U2 R'" },
  { name: 'T18', algorithm: "R U2 R' U' R U R' U' R U' R'" },
  { name: 'T19', algorithm: "R' U R U2 R' U' R U R' U' R" },
  { name: 'T20', algorithm: "F R U R' U' F' R U R' U' R U R'" },
  { name: 'T21', algorithm: "R U R' U' R' F R F' U R U' R'" },
  { name: 'T22', algorithm: "R U2 R' U' R U' R2 U2 R U R' U R" },
  { name: 'T23', algorithm: "R U R' U' R U2 R' U' R U R'" },
  { name: 'T24', algorithm: "R' U' R U R' U2 R U R' U' R" },

  ...Array.from({ length: 48 }, (_, i) => ({
    name: `T${i + 25}`,
    algorithm: 'See verified T-set reference for this case',
  })),
]

export default function T() {
  const [selected, setSelected] = useState<Case | null>(null)
  const [search, setSearch] = useState('')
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

  const filtered = cases.filter(item =>
    item.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="method-page">
      <header className="method-header">
        <button
          className="method-back-button"
          onClick={() => setSelected(null)}
        >
          <ArrowLeft size={18} />
          {selected ? 'All T Cases' : 'Back'}
        </button>

        <h1>ZBLL T</h1>
        <p>T Corner Set · 72 Cases</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <h2>{selected.name}</h2>

          <div className="method-algorithm-box">
            {selected.algorithm}
          </div>

          {selected.algorithm.startsWith('See verified') ? (
            <p className="method-placeholder">
              This case still needs its verified algorithm.
            </p>
          ) : (
            <button
              className="method-back-button"
              onClick={() => copyAlgorithm(selected.algorithm)}
            >
              {copied ? <Check size={18} /> : <Copy size={18} />}
              {copied ? 'Copied!' : 'Copy Algorithm'}
            </button>
          )}
        </section>
      ) : (
        <>
          <div className="method-search">
            <Search size={18} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search T cases..."
            />
          </div>

          <section className="pll-grid">
            {filtered.map(item => (
              <button
                key={item.name}
                className="pll-case-card"
                onClick={() => {
                  setSelected(item)
                  setCopied(false)
                }}
              >
                <span>{item.name}</span>
              </button>
            ))}
          </section>
        </>
      )}
    </main>
  )
}

