
import { useState } from 'react'
import { ArrowLeft, Copy, Check } from 'lucide-react'

type LSEStep = {
  title: string
  description: string
  algorithms: {
    name: string
    moves: string
    note: string
  }[]
}

const steps: LSEStep[] = [
  {
    title: '1. Edge Orientation (EO)',
    description:
      'Orient all six remaining edges. White or yellow stickers must face U or D. Keep white or yellow center on U.',
    algorithms: [
      {
        name: 'Arrow Case',
        moves: "M' U M",
        note: 'One arrow-case orientation. Set up the arrow correctly before applying.',
      },
      {
        name: 'Reverse Arrow Case',
        moves: "M U' M'",
        note: 'Reverse-direction version for the corresponding setup.',
      },
    ],
  },
  {
    title: '2. Left and Right Edges',
    description:
      'Place the two remaining left and right edges into their correct positions. Use M and U moves while preserving edge orientation.',
    algorithms: [
      {
        name: 'Front Edge Swap',
        moves: "M' U2 M",
        note: 'Swaps the front U and D middle-slice edges.',
      },
      {
        name: 'Back Edge Swap',
        moves: "M U2 M'",
        note: 'Swaps the back U and D middle-slice edges.',
      },
      {
        name: 'Setup to Back Swap',
        moves: "U M U2 M'",
        note: 'Example setup followed by a back swap.',
      },
    ],
  },
  {
    title: '3. Finish Four Edges (4c)',
    description:
      'Finish the remaining middle-slice edges and centers. Align the edges with their matching centers before the final M-slice moves.',
    algorithms: [
      {
        name: 'Four-Edge Example',
        moves: "M2 U2 M2 U2",
        note: 'A special case that can solve both remaining white edges together when the setup matches.',
      },
      {
        name: 'M-Slice Finish',
        moves: 'M2',
        note: 'Use when the remaining edges and centers are already aligned for this move.',
      },
    ],
  },
]

export default function LSE() {
  const [activeStep, setActiveStep] = useState(0)
  const [copied, setCopied] = useState('')

  async function copyAlgorithm(moves: string, name: string) {
    try {
      await navigator.clipboard.writeText(moves)
      setCopied(name)
      window.setTimeout(() => setCopied(''), 1500)
    } catch {
      setCopied('')
    }
  }

  return (
    <main className="method-page">
      <header className="method-header">
        <h1>LSE</h1>
        <p>Last Six Edges</p>
        <small>Roux Method · M and U Moves</small>
      </header>

      <div className="lse-tabs">
        {steps.map((step, index) => (
          <button
            key={step.title}
            className={activeStep === index ? 'active' : ''}
            onClick={() => {
              setActiveStep(index)
              setCopied('')
            }}
          >
            {index + 1}
          </button>
        ))}
      </div>

      <section className="method-detail">
        <h2>{steps[activeStep].title}</h2>
        <p>{steps[activeStep].description}</p>

        <div className="lse-algorithm-list">
          {steps[activeStep].algorithms.map((item) => (
            <article className="lse-algorithm-card" key={item.name}>
              <h3>{item.name}</h3>

              <div className="method-algorithm-box">
                {item.moves}
              </div>

              <p>{item.note}</p>

              <button
                className="method-back-button"
                onClick={() => copyAlgorithm(item.moves, item.name)}
              >
                {copied === item.name ? (
                  <Check size={18} />
                ) : (
                  <Copy size={18} />
                )}
                {copied === item.name ? 'Copied!' : 'Copy Algorithm'}
              </button>
            </article>
          ))}
        </div>
      </section>

      <div className="lse-navigation">
        <button
          className="method-back-button"
          disabled={activeStep === 0}
          onClick={() => {
            setActiveStep(value => value - 1)
            setCopied('')
          }}
        >
          <ArrowLeft size={18} />
          Previous
        </button>

        <button
          className="method-back-button"
          disabled={activeStep === 2}
          onClick={() => {
            setActiveStep(value => value + 1)
            setCopied('')
          }}
        >
          Next Step →
        </button>
      </div>
    </main>
  )
}

