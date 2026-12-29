
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check } from "lucide-react";

type Case = { name: string; alg: string };

const cases: Case[] = [
  { name: "H1", alg: "y F' r U R' U' r' F R2 U2 R' U' R U' R'" },
  { name: "H2", alg: "y' F R' F' r U R U' r2 F2 r U L' U L" },
  { name: "H3", alg: "y' R U2 R' U' R U R' U2 R' F R2 U' R' U' R U R' F'" },
  { name: "H4", alg: "y F' R U2 R' U2 R' F U' R U R U' R' U' R' U R" },
  { name: "H5", alg: "y2 R' U2 R2 U R2 U R U2 R' F R U R U' R' F'" },
  { name: "H6", alg: "y' R U2 R' U' R U R' U' F' R U R' U' R' F R2 U' R'" },
  { name: "H7", alg: "R U R' U R U' R2 F' R U2 R U2 R' F R U' R'" },
  { name: "H8", alg: "y2 F R U' R' U R U2 R' U' R U R' U' F'" },
  { name: "H9", alg: "R F R2 U' R2 U' R2 U2 R2 U' F' R'" },
  { name: "H10", alg: "y' R' U2 R U2 R2 F' R U R U' R' F U R" },
  { name: "H11", alg: "y F' R U2 R' U2 R' F R U R U R' U' R U' R'" },
  { name: "H12", alg: "F U' R U2 R' U2 R U' R' U' R U R' U F'" },

  { name: "H13", alg: "y' R' U2 R U R' U' F' R U R' U' R' F R U2 R" },
  { name: "H14", alg: "y' R U2 R' U' R2 D R' U R D' R2 U' R U' R'" },
  { name: "H15", alg: "y2 R2 D' R U' R' D R2 U' R2 D' R U2 R' D R2" },
  { name: "H16", alg: "y R' U2 R U R2 D' R U' R' D R2 U R' U R" },
  { name: "H17", alg: "F R' F' R U2 R U2 R' U' R' F2 r U r' F R" },
  { name: "H18", alg: "y2 R' U' R U' R' U F' R U R' U' R' F R2 U' R' U R" },
  { name: "H19", alg: "y' F R U' R' U' R U2 R' U' F' U R U R' U R U2 R'" },
  { name: "H20", alg: "y R U R' U R U2 R' F R U' R' U' R U2 R' U' F'" },
  { name: "H21", alg: "R' F' R U2 R U2 R' F U' R U' R'" },
  { name: "H22", alg: "R U R' U R U r' F R' F' r" },
  { name: "H23", alg: "y R' F R' F' R2 U' r' U r U' r' U' r" },
  { name: "H24", alg: "y' R U R2 F R F' r U' r' U r U r'" },

  { name: "H25", alg: "F U' R2 U R U2 R' U R2 U2 R' U' R F'" },
  { name: "H26", alg: "y R U' R2 U' F2 U' R2 U R2 U F2 R2 U R'" },
  { name: "H27", alg: "y F R U R' U' R U R' U' R U R' U' F'" },
  { name: "H28", alg: "x' U' R U' R' U R' F2 R U' R U R' U x" },
  { name: "H29", alg: "R' U2 R U R' U R U R' U' R U R' F' R U R' U' R' F R2" },
  { name: "H30", alg: "R' U' R U' R' U2 R2 U2 L' U R' U' L U' R U' R'" },
  { name: "H31", alg: "R' U' F' U F R U' F U R U' R' U R U' R' F'" },
  { name: "H32", alg: "y' R U R' U y' R' U R U' R2 F R F' R" },

  { name: "H33", alg: "R U R' U R U' R' U R U2 R'" },
  { name: "H34", alg: "R' U' R U' R' U R U' R' U2 R" },
  { name: "H35", alg: "y' R' U2 R U R' U' R U R' U R" },
  { name: "H36", alg: "y' R U2 R' U' R U R' U' R U' R'" },
  { name: "H37", alg: "y' R' U2 R U R' U R U R U R' U R U2 R'" },
  { name: "H38", alg: "y R U2 R' U' R U' R' U' R' U' R U' R' U2 R" },
  { name: "H39", alg: "R U R' U R U2 R' U' R' U2 R U R' U R" },
  { name: "H40", alg: "R U R' U R U' R' U R U' R' U R' U' R2 U' R' U R' U R" },
];

export default function H() {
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
        <button
          className="method-back-button"
          onClick={() => setSelected(null)}
        >
          <ArrowLeft size={18} /> Back
        </button>
        <h1>ZBLL — H Set</h1>
        <p>40 cases · 4 groups · One-look last layer</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <button
            className="method-back-button"
            onClick={() => setSelected(null)}
          >
            <ArrowLeft size={18} /> All H cases
          </button>
          <h2>{selected.name}</h2>
          <div className="method-algorithm-box">
            <code>{selected.alg}</code>
          </div>
          <button
            className="other-button"
            onClick={() => copyAlgorithm(selected.alg)}
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
            {copied ? "Copied!" : "Copy Algorithm"}
          </button>
        </section>
      ) : (
        <>
          <input
            className="method-search"
            placeholder="Search H case or algorithm..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <p className="method-case-count">
            Showing {filtered.length} of 40 cases
          </p>

          <div className="pll-grid">
            {filtered.map((item) => (
              <button
                className="pll-case-card"
                key={item.name}
                onClick={() => setSelected(item)}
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

