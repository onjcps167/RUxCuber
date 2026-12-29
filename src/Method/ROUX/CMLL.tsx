
import { useState } from 'react'
import { ArrowLeft, RotateCcw, Copy, Check } from 'lucide-react'

type CMLLCase = {
  name: string
  group: string
  algorithm: string
}

const cmllCases: CMLLCase[] = [
  // O - 2 cases
  { group: 'O', name: 'O Adjacent', algorithm: "R U R' F' R U R' U' R' F R2 U' R'" },
  { group: 'O', name: 'O Diagonal', algorithm: "F R U' R' U' R U R' F' R U R' U' R' F R F'" },

  // H - 4 cases
  { group: 'H', name: 'H Columns', algorithm: "U R U R' U R U' R' U R U2 R'" },
  { group: 'H', name: 'H Rows', algorithm: "F R U R' U' R U R' U' R U R' U' F'" },
  { group: 'H', name: 'H Column', algorithm: "R' F2 D R2 U R2 D' F2 R" },
  { group: 'H', name: 'H Row', algorithm: "U2 r U' r2 D' r U' r' D r2 U r'" },

  // Pi - 6 cases
  { group: 'Pi', name: 'Pi Right Bar', algorithm: "F R U R' U' R U R' U' F'" },
  { group: 'Pi', name: 'Pi Down Slash', algorithm: "U F R' F' R U2 R U' R' U R U2 R'" },
  { group: 'Pi', name: 'Pi X', algorithm: "R' F2 D R2 U' R2 D' F2 R" },
  { group: 'Pi', name: 'Pi Up Slash', algorithm: "R U2 R' U' R U R' U2 R' F R F'" },
  { group: 'Pi', name: 'Pi Columns', algorithm: "U' r U' r2 D' r U r' D r2 U r'" },
  { group: 'Pi', name: 'Pi Left Bar', algorithm: "U' R' U' R' F R F' R U' R' U2 R" },

  // U - 6 cases
  { group: 'U', name: 'U Up Slash', algorithm: "U2 R2 D R' U2 R D' R' U2 R'" },
  { group: 'U', name: 'U Down Slash', algorithm: "R2 D' R U2 R' D R U2 R" },
  { group: 'U', name: 'U Bottom Row', algorithm: "R' U' R U' R' U2 R2 U R' U R U2 R'" },
  { group: 'U', name: 'U Rows', algorithm: "U' F R2 D R' U R D' R2 U' F'" },
  { group: 'U', name: 'U X', algorithm: "U2 r U' r' U r' D' r U' r' D r" },
  { group: 'U', name: 'U Upper Row', algorithm: "U' F R U R' U' F'" },

  // T - 6 cases
  { group: 'T', name: 'T Left Bar', algorithm: "U' R U R' U' R' F R F'" },
  { group: 'T', name: 'T Right Bar', algorithm: "U L' U' L U L F' L' F" },
  { group: 'T', name: 'T Rows', algorithm: "R U2 R' U' R U' R2 U2 R U R' U R" },
  { group: 'T', name: 'T Bottom Row', algorithm: "r' U r U2 R2 F R F' R" },
  { group: 'T', name: 'T Top Row', algorithm: "r' D' r U r' D r U' r U r'" },
  { group: 'T', name: 'T Columns', algorithm: "U2 r U' r2 D' r U2 r' D r2 U r'" },

  // L - 6 cases
  { group: 'L', name: 'L Best', algorithm: "U' F' r U r' U' r' F r" },
  { group: 'L', name: 'L Good', algorithm: "U2 F R' F' R U R U' R'" },
  { group: 'L', name: 'L Pure', algorithm: "R U R' U R U' R' U R U' R' U R U2 R'" },
  { group: 'L', name: 'L Front Commutator', algorithm: "U2 R U2 R D R' U2 R D' R2" },
  { group: 'L', name: 'L Diagonal', algorithm: "U2 R U2 R2 F R F' R U2 R'" },
  { group: 'L', name: 'L Back Commutator', algorithm: "U R' U2 R' D' R U2 R' D R2" },

  // Sune - 6 cases
  { group: 'Sune', name: 'Sune Left Bar', algorithm: "U R U R' U R U2 R'" },
  { group: 'Sune', name: 'Sune X', algorithm: "U L' U2 L U2 r U' r' F" },
  { group: 'Sune', name: 'Sune Up Slash', algorithm: "U F R' F' R U2 R U2 R'" },
  { group: 'Sune', name: 'Sune Columns', algorithm: "U R U R' U' R' F R F' R U R' U R U2 R'" },
  { group: 'Sune', name: 'Sune Right Bar', algorithm: "U' R U R' U R' F R F' R U2 R'" },
  { group: 'Sune', name: 'Sune Down Slash', algorithm: "U r U' r' F R' F' R" },

  // Anti-Sune - 6 cases
  { group: 'Anti-Sune', name: 'Anti-Sune Right Bar', algorithm: "U R' U' R U' R' U2 R" },
  { group: 'Anti-Sune', name: 'Anti-Sune Columns', algorithm: "U2 R U R2 F' r F R U' r2 F r" },
  { group: 'Anti-Sune', name: 'Anti-Sune Down Slash', algorithm: "U' F' L F L' U2 L' U2 L" },
  { group: 'Anti-Sune', name: 'Anti-Sune X', algorithm: "U' R U2 R' U2 R' F R F'" },
  { group: 'Anti-Sune', name: 'Anti-Sune Up Slash', algorithm: "U' R' F R F' r U r'" },
  { group: 'Anti-Sune', name: 'Anti-Sune Left Bar', algorithm: "U R U2 R' F R' F' R U' R U' R'" },
]

const groups = ['O', 'H', 'Pi', 'U', 'T', 'L', 'Sune', 'Anti-Sune']

export default function CMLL() {
  const [selected, setSelected] = useState<CMLLCase | null>(null)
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
          {selected ? 'All CMLL Cases' : 'Back'}
        </button>

        <h1>CMLL</h1>
        <p>Corners of the Last Layer</p>
        <small>42 CMLL Algorithms</small>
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
            Practice this case. Both Roux blocks should remain solved.
          </p>
        </section>
      ) : (
        <section className="cmll-list">
          {groups.map((group) => {
            const cases = cmllCases.filter(item => item.group === group)

            return (
              <div className="cmll-group" key={group}>
                <h2>{group} Cases ({cases.length})</h2>

                <div className="pll-grid">
                  {cases.map(item => (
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
                </div>
              </div>
            )
          })}
        </section>
      )}
    </main>
  )
}

