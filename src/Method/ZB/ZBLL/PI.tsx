
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check } from "lucide-react";

type Case = { name: string; alg: string };

const cases: Case[] = [
  { name: "Pi1", alg: "y' R U R' U R U2 R2 F' r U R U' r' F" },
  { name: "Pi2", alg: "y' r' F' r U' r' F2 r2 U R' U' r' F R F'" },
  { name: "Pi3", alg: "F R U' R' U R U R2 F' R U2 R U' R' U R U2 R' U'" },
  { name: "Pi4", alg: "y2 R U R D R' U' R D' R U' R U' R' U2 R" },
  { name: "Pi5", alg: "F R' F' R U2 R U2 R' U' r U R' U R U2 r'" },
  { name: "Pi6", alg: "F R U R' U' R' F' R U2 R' U' R2 U' R2 U2 R" },
  { name: "Pi7", alg: "R2 F R U R U' R' F' R U' R' U' R U R' U R" },
  { name: "Pi8", alg: "y F U R U' R' U R U2 R' U' R U R' F'" },
  { name: "Pi9", alg: "y' R U R' U R U' R' U' R' F' R U2 R U2 R' F" },
  { name: "Pi10", alg: "y' F U' R U' R' U R U R' U2 R U2 R' U F'" },
  { name: "Pi11", alg: "y' R F U R2 U2 R2 U R2 U R2 F' R'" },
  { name: "Pi12", alg: "R' U' F' R U R' U' R' F R2 U2 R' U2 R" },

  { name: "Pi13", alg: "y R2 D' R U2 R' D R2 U R2 D' R U R' D R2" },
  { name: "Pi14", alg: "y' R2 D R' U2 R D' R2 U' R2 D R' U' R D' R2" },
  { name: "Pi15", alg: "R' U' R U' R2 D' R U R' D R2 U' R' U2 R" },
  { name: "Pi16", alg: "R U R' U R2 D R' U' R D' R2 U R U2 R'" },
  { name: "Pi17", alg: "R' U' R U R2 F' R U R U' R' F U' R U R' U R" },
  { name: "Pi18", alg: "y R U2 R' U' R U2 R' U2 R U' R2 D' R U' R' D R" },
  { name: "Pi19", alg: "y' F U R U2 R' U R U R' F' R U2 R' U' R U' R'" },
  { name: "Pi20", alg: "y2 R U2 R' U' R U' R' U' F U R U2 R' U R U R' F'" },
  { name: "Pi21", alg: "y2 L' U R U' L U' R' U' R U' R'" },
  { name: "Pi22", alg: "r' U r U r' U' r U R2 F R F' R" },
  { name: "Pi23", alg: "r U' r' U' r U r' U' R2 B' R' B R' U" },
  { name: "Pi24", alg: "y' R U R' U F' R U2 R' U2 R' F R" },

  { name: "Pi25", alg: "R' U' R' D' R U' R' D R2 U R' U' R U R' U R" },
  { name: "Pi26", alg: "R U' R' U' R U' R' U R U R' U R' F' R U R U' R' F" },
  { name: "Pi27", alg: "y R U R' U R U' R' U R2 D R' U' R D' R' U' R'" },
  { name: "Pi28", alg: "y2 R' U2 R U R' U' R U R2 F R U R U' R' F' R" },
  { name: "Pi29", alg: "R U' L' U R' U' L U' R U' L' U R' U' L" },
  { name: "Pi30", alg: "y F U R U' R' U R U' R2 F' R U R U' R'" },
  { name: "Pi31", alg: "F U R U' R2 F' R2 U R' F' U' F U2 R U' R'" },
  { name: "Pi32", alg: "y' R U R' U R U' R2 F R F' R U' R' F' U F" },
  { name: "Pi33", alg: "y R' U' R U' B2 R' U2 R U2 l U2 l'" },
  { name: "Pi34", alg: "y' R' U' R U' R' U R U' R' U R' D' R U R' D R2" },
  { name: "Pi35", alg: "y2 R2 D R' U R D' R' U R' U' R U R' U' R U' R'" },
  { name: "Pi36", alg: "R' U' R U' R' U2 R U' L' U R U' L U R'" },

  { name: "Pi37", alg: "R' F R U R' U' R' F' R2 U' R' U R U' R' U2 R" },
  { name: "Pi38", alg: "R U R D R' U R D' R2 U' R U R' U' R U' R'" },
  { name: "Pi39", alg: "R U2 R2 U' R2 U' R' U2 R' F R U R' U' R' F' R2" },
  { name: "Pi40", alg: "y' R' U' R U' R' U R U' R2 D' R U R' D R U R" },
  { name: "Pi41", alg: "R U R' U' R' F R2 U R' U' R U R' U' F'" },
  { name: "Pi42", alg: "y2 R U2 R' U2 R' F R2 U' R' U2 R U2 R' U' F'" },
  { name: "Pi43", alg: "y R U2 R' U' R U R' U' R' D' R U' R' D R2 U' R' U R U' R'" },
  { name: "Pi44", alg: "r' F' r U r U2 r' F2 U' R U R' U' R U' R'" },
  { name: "Pi45", alg: "R U R' U R U2 R' U' R U' L' U R' U' L" },
  { name: "Pi46", alg: "y' R' U2 R U R' U R2 U' r' F R' F' r" },
  { name: "Pi47", alg: "y R U R' U R U' R' U R U' R D R' U' R D' R2" },
  { name: "Pi48", alg: "y' R U R' U F2 R U2 R' U2 R' F2 R" },

  { name: "Pi49", alg: "y R U2 R' U2 R' U' F U R2 U' R' U R U' R' F'" },
  { name: "Pi50", alg: "y' R U R' F' R U R' U R U2 R' F U R U2 R'" },
  { name: "Pi51", alg: "y2 R F U' R2 U2 R2 U R2 U R2 F' R'" },
  { name: "Pi52", alg: "y R U R' U' R U R2 D' R U' R' D R U' R U2 R'" },
  { name: "Pi53", alg: "F U R' U' R2 U' R2 U2 R U2 R U R' F'" },
  { name: "Pi54", alg: "y R' U' R' D' R U R' D R U2 R' D' R U2 R' D R2" },
  { name: "Pi55", alg: "R2 D R' U' R D' R' U' R' U R U' R' U' R U' R'" },
  { name: "Pi56", alg: "R2 D' R U R' D R U R U' R' U R U R' U R" },
  { name: "Pi57", alg: "y2 R U2 R' U R' D' R U R' D R2 U' R' U R U' R'" },
  { name: "Pi58", alg: "R2 D R' U2 R D' R2 U' R U R D R' U2 R D' R2" },
  { name: "Pi59", alg: "y' r U R' U R' F R F' R U' R' U R U2 r'" },
  { name: "Pi60", alg: "y R U2 R' U' F' R U2 R' U' R U' R' F R U' R'" },

  { name: "Pi61", alg: "R U2 R2 U' R2 U' R2 U2 R" },
  { name: "Pi62", alg: "y' R' U2 R U R' U R2 U R' U R U2 R'" },
  { name: "Pi63", alg: "y' R U2 R' U2 R U' R' U2 R U' R' U2 R U R'" },
  { name: "Pi64", alg: "y R' U2 R U2 R' U R U2 R' U R U2 R' U' R" },
  { name: "Pi65", alg: "y2 R' U R U' R2 U2 R U R' U R2 U' R' U R" },
  { name: "Pi66", alg: "y2 R U' R' U R2 U2 R' U' R U' R2 U R U' R'" },
  { name: "Pi67", alg: "y R U2 R' U' R U' R2 U' R U' R' U2 R" },
  { name: "Pi68", alg: "R' U2 R2 U R2 U R2 U2 R'" },
  { name: "Pi69", alg: "R U R' U R U2 R' U' R U R' U R U2 R'" },
  { name: "Pi70", alg: "R' U' R U' R' U2 R U R' U' R U' R' U2 R" },
  { name: "Pi71", alg: "y R U R' U R U2 R' U R U R' U R U2 R'" },
  { name: "Pi72", alg: "F R U R' U' R U R' U' F' R U R' U' M' U R U' r'" },
];

export default function Pi() {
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
        <h1>ZBLL — Pi Set</h1>
        <p>72 cases · 6 groups · One-look last layer</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <button
            className="method-back-button"
            onClick={() => setSelected(null)}
          >
            <ArrowLeft size={18} /> All Pi cases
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
            placeholder="Search Pi case or algorithm..."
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

