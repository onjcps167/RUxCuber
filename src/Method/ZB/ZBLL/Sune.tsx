
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check } from "lucide-react";

type Case = { name: string; alg: string };

const cases: Case[] = [
  // S1
  { name: "S1", alg: "R' U2 R U F R' U R U' F'" },
  { name: "S2", alg: "R U R' U R U' R2 F' R U R U' R' F R U' R'" },
  { name: "S3", alg: "R' U R U2 R' U R2 D R' U R D' R'" },
  { name: "S4", alg: "S' U2 L' U2 L U2 L F' L' f" },
  { name: "S5", alg: "R' F R U R' U' R' F' D' R U R' D R2" },
  { name: "S6", alg: "F' R U R' U R U2 R' F U R U' R' U2 R U' R'" },
  { name: "S7", alg: "R' U' R U R2 U' R' U' R U D' R U R' D R'" },
  { name: "S8", alg: "R U R' U R2 D r' U2 r D' R2" },
  { name: "S9", alg: "R U R' U' R U R2 D' R U R' D R U R U2 R'" },
  { name: "S10", alg: "R U R' U R2 D R' U2 R D' R2" },
  { name: "S11", alg: "R' D' R U2 R' D R U' R U R' U2 R U R'" },
  { name: "S12", alg: "R U2 R D R' U2 R D' R' U R' U R U2 R'" },

  // S2
  { name: "S13", alg: "R U R' U' R2 U' L' U R2 U' L U' R U2 R'" },
  { name: "S14", alg: "R U R' U R' F R F' R U' R' F' U F R U' R'" },
  { name: "S15", alg: "R' U' F2 U' R2 U R2 U F2 R2 U2 R'" },
  { name: "S16", alg: "R U2 R' U' R U R' U' R U R D R' U2 R D' R2" },
  { name: "S17", alg: "F R' U R U F' R' U F U F' R" },
  { name: "S18", alg: "R' D R2 D' R2 U R2 D R2 D' R2 U' R'" },
  { name: "S19", alg: "R U R' U R U' R D R' U R r' U2 r D' R2" },
  { name: "S20", alg: "R U' R' U' R U R D R' U2 R D' R2 U R U2 R'" },
  { name: "S21", alg: "R' U2 R' D' R U R' D R U' R U R' U R" },
  { name: "S22", alg: "R U R' U R U' R D R' U R D' R' U2 R'" },
  { name: "S23", alg: "R U R' U R U' R D R' U' R D' R2" },
  { name: "S24", alg: "R2 D' R U' R' D R U' R U R' U R" },

  // S3
  { name: "S25", alg: "R2 D R' U2 R D' R' U' R' U R U2 R'" },
  { name: "S26", alg: "R' U2 F' R U R' U' R' F R U2 R" },
  { name: "S27", alg: "R' U2 R U R' U' R' D' R U2 R' D R2" },
  { name: "S28", alg: "R U R' U R U' R2 D' R U R' D R2 U2 R'" },
  { name: "S29", alg: "R U' L' U R' U' L" },
  { name: "S30", alg: "R' U2 R2 U R D' R U R' D R2 U' R U' R'" },
  { name: "S31", alg: "R U R' U R U2 R2 U R U2 L' R' U R U' L" },
  { name: "S32", alg: "R U R' F' R U R' U R U' R' U' R' F R2 U' R'" },
  { name: "S33", alg: "R' U' R' U R2 D' U2 R U R' U' D R'" },
  { name: "S34", alg: "L U' R' U L' R' U' R' U' R' U R U R2" },
  { name: "S35", alg: "R2 D r' U2 r D' R' U' R' U R U2 R'" },
  { name: "S36", alg: "R' U' D R' U R D' U2 R2 U R' U' R'" },

  // S4
  { name: "S37", alg: "L' R U R' U' L U2 R U2 R'" },
  { name: "S38", alg: "R' D' R U R' D R2 U R' U2 R U R'" },
  { name: "S39", alg: "R' U2 R U R2 D' R U' R' D R U2 R" },
  { name: "S40", alg: "f R' F' R U2 R U2 R' U2 S'" },
  { name: "S41", alg: "R U' L' U R' U2 L U R U' L' U R' L" },
  { name: "S42", alg: "R' F' R U R U R' U' R U' R' F R U R' U R U' R'" },
  { name: "S43", alg: "R2 D' r U2 r' D R2 U R' U R" },
  { name: "S44", alg: "F U R U' R' S R' F' R U R U' R' S'" },
  { name: "S45", alg: "F R U R' U' R' F' R U2 R U' R' U R U2 R'" },
  { name: "S46", alg: "R' U2 R U R' U R' D' R U2 R' D R U2 R" },
  { name: "S47", alg: "R2 F R U R U' R' F' R U' R' U R" },
  { name: "S48", alg: "R2 D' R U2 R' D R2 U R' U R" },

  // S5
  { name: "S49", alg: "R2 U R2 F' R U2 R' U' R U' R' F R2 U' R2" },
  { name: "S50", alg: "F U R' F R F' R U' R' U R U' R' F'" },
  { name: "S51", alg: "R U' R2 U2 D' R U R' U D R2 U R'" },
  { name: "S52", alg: "F' R U R' D R U R' U' D' R U' R' F" },
  { name: "S53", alg: "R' U2 R2 U R' F' R U R' U' R' F R2 U' R2 U R" },
  { name: "S54", alg: "F R U R' U R U2 R U2 R2 U' R2 U' R2 F'" },
  { name: "S55", alg: "R' U2 R U R' U' R F U' R' U' R U F'" },
  { name: "S56", alg: "L' U2 R U' R' U2 L U R U' R' U R U2 R'" },
  { name: "S57", alg: "R U R' U L' U R U' L U2 R'" },
  { name: "S58", alg: "F U' R' U R U F' R U R2 U R2 U2 R'" },
  { name: "S59", alg: "R' U2 L U' R U L' U R' U R" },
  { name: "S60", alg: "F R U' R2 U2 R U R' U R2 U R' F'" },

  // S6
  { name: "S61", alg: "R U R' U' R' U2 R U R' U R U' R U' R'" },
  { name: "S62", alg: "R U R' U R U' R' U R' U' R2 U' R' U R' U R" },
  { name: "S63", alg: "R U R2 U' R2 U' R2 U2 R2 U2 R'" },
  { name: "S64", alg: "R' U2 R U R' U R" },
  { name: "S65", alg: "R U R' U R U R U R U R U' R' U' R2" },
  { name: "S66", alg: "R U R2 F' R U2 R U' R' U' R' F R2 U' R'" },
  { name: "S67", alg: "R U R' U R U2 R'" },
  { name: "S68", alg: "R' U2 R2 U2 R2 U' R2 U' R2 U R" },
  { name: "S69", alg: "R U R' U' R' U2 R U R U' R' U R' U R" },
  { name: "S70", alg: "R' U' R U R U R' U' R' U R U R U' R'" },
  { name: "S71", alg: "R' U2 R2 U R2 U R U' R U' R'" },
  { name: "S72", alg: "R U R' U' R U R' U R U R U2 R' U' R U' R' U R'" },
];

export default function Sune() {
  const [selected, setSelected] = useState<Case | null>(null);
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(
    () =>
      cases.filter((item) =>
        `${item.name} ${item.alg}`.toLowerCase().includes(search.toLowerCase())
      ),
    [search]
  );

  const copyAlgorithm = async (alg: string) => {
    try {
      await navigator.clipboard.writeText(alg);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="method-page">
      <header className="method-header">
        <button className="method-back-button" onClick={() => setSelected(null)}>
          <ArrowLeft size={18} /> Back
        </button>
        <h1>ZBLL — Sune Set</h1>
        <p>72 cases · 6 groups · One-look last layer</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <button className="method-back-button" onClick={() => setSelected(null)}>
            <ArrowLeft size={18} /> All Sune cases
          </button>
          <h2>{selected.name}</h2>
          <div className="method-algorithm-box">
            <code>{selected.alg}</code>
          </div>
          <button className="other-button" onClick={() => copyAlgorithm(selected.alg)}>
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? "Copied!" : "Copy Algorithm"}
          </button>
        </section>
      ) : (
        <>
          <input
            className="method-search"
            placeholder="Search Sune case or algorithm..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <p className="method-case-count">
            Showing {filtered.length} of 72 cases
          </p>
          <div className="pll-grid">
            {filtered.map((item) => (
              <button
                className="pll-case-card"
                key={item.name}
                onClick={() => {
                  setSelected(item);
                  setCopied(false);
                }}
              >
                <strong>{item.name}</strong>
                <span>{item.alg}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </main>
  );
}

