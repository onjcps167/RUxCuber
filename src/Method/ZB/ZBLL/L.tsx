
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check } from "lucide-react";

type Case = { name: string; alg: string };

const cases: Case[] = [
  { name: "L1", alg: "y' R' U' R U' R' U2 R' D' R U2 R' D R U2 R" },
  { name: "L2", alg: "R' U' R U' R' U2 R U' R U' r' F R' F' r" },
  { name: "L3", alg: "y' R' U2 R U R2 D' R U R' D R2" },
  { name: "L4", alg: "R' U2 R' D' r U2 r' D R2" },
  { name: "L5", alg: "R' U2 R U2 R' U' R2 D R' U2 R D' R2 U2 R" },
  { name: "L6", alg: "R' U2 R' D' R U2 R' D R2" },
  { name: "L7", alg: "y' R' U' R U' R' U' R U2 R D r' U2 r D' R'" },
  { name: "L8", alg: "y' F R U' R' U R U R2 D' R U R' D R2 U' R' F'" },
  { name: "L9", alg: "y' R' U' R2 D r' U2 r D' R2 U R U R' U2 R" },
  { name: "L10", alg: "R' U R U' R' U F' R U2 R' U2 R' F R2" },
  { name: "L11", alg: "R' U R2 D R' U R D' R' U2 R' U R U R' U' R" },
  { name: "L12", alg: "y' F R U' R' U' R2 D R' U R D' R' U R' U' F'" },

  { name: "L13", alg: "R2 D' R U2 R' D R2 U R2 F' R U R U' R' F R" },
  { name: "L14", alg: "y R U' R' U R U' R' U' R U R2 D' R U' R' D R" },
  { name: "L15", alg: "L U' R U R' L' U2 R U' R' U' R U' R'" },
  { name: "L16", alg: "R' U2 R2 U R' U' R' U2 F R U R U' R' F'" },
  { name: "L17", alg: "R' U2 R U R' U' F' R U R' U' R' F R2 U R' U R" },
  { name: "L18", alg: "y F R' F' r U R U' r'" },
  { name: "L19", alg: "y' R' U2 R U2 D' R U' R U R U' R2 D" },
  { name: "L20", alg: "L R U' R' U L' R U R' U R U' R'" },
  { name: "L21", alg: "y R U R D R' U2 R D' R' U' R' U R U R'" },
  { name: "L22", alg: "R U R' U R U' R' U' L' U R U' R' L" },
  { name: "L23", alg: "y F R U R' U' R' F' R U2 R U2 R'" },
  { name: "L24", alg: "y' R' F' R U R' U' R' F R U' R U R' U R" },

  { name: "L25", alg: "y' R2 D' r U2 r' R U R' D R U R" },
  { name: "L26", alg: "y' R' U R U2 R' L' U R U L U r' F r" },
  { name: "L27", alg: "R' D R' U R D' R' U R2 U' R2 U' R2" },
  { name: "L28", alg: "y2 F' R U2 R' U2 R' F U2 R U R U' R2 U2 R" },
  { name: "L29", alg: "y2 F' r U R' U' r' F R" },
  { name: "L30", alg: "y R U R' U R U' R' U R U' R' U R2 D R' U2 R D' R2" },
  { name: "L31", alg: "y' R' F R U R U' R' F' U R U R' U R U' R'" },
  { name: "L32", alg: "y R' U' R U2 R' F' R U R' U' R' F R2 U R' U2 R" },
  { name: "L33", alg: "y2 F' R U2 R' U2 R' F R U R U' R'" },
  { name: "L34", alg: "y R U R' U R' D' R U2 R' D R2 U' R' U R U' R'" },
  { name: "L35", alg: "R' U' R' D' R U2 R' D R U R U' R' U' R" },
  { name: "L36", alg: "y' F R U' R' U' R U2 R' U' F'" },

  { name: "L37", alg: "y2 R U R' U R U2 R D R' U2 R D' R' U2 R'" },
  { name: "L38", alg: "y2 R U2 R' U' R2 D R' U' R D' R2" },
  { name: "L39", alg: "y2 L' U R U' L U R2 U2 R U R' U R" },
  { name: "L40", alg: "R' F' R U R' U' R' F R2 U' R' U2 R" },
  { name: "L41", alg: "y R U2 R D R' U2 R D' R2" },
  { name: "L42", alg: "y R U2 R' U2 R U R2 D' R U2 R' D R2 U2 R'" },
  { name: "L43", alg: "y2 F R U R' U' R' F' U' R U R U' R' U' R' U R" },
  { name: "L44", alg: "y2 R U R' U R U R' U2 R' D' r U2 r' D R" },
  { name: "L45", alg: "y R U' R2 D' R U' R' D R U2 R U' R' U' R U R'" },
  { name: "L46", alg: "y2 R' F' R U2 R U2 R' F U' R U R' U' R U' R'" },
  { name: "L47", alg: "y R' U R U2 R' U' R U2 R' U' R U' R2 D' R U R' D R2" },
  { name: "L48", alg: "y' R' F' R U R' U' R' F D' R U' R' D R2 U R' U R" },

  { name: "L49", alg: "y r U2 r2 F R F' r2 R' U2 r'" },
  { name: "L50", alg: "y R U' R' U R U' R' U' R U R' U2 R' D' R U R' D R" },
  { name: "L51", alg: "R' U R U' R' U R U R' U' R U2 R D R' U' R D' R'" },
  { name: "L52", alg: "r U2 R r2 F R' F' r2 U2 r'" },
  { name: "L53", alg: "y2 F' r U R' U R' D R U' R' D' R U' r' F R" },
  { name: "L54", alg: "y F R U R' U' F' r U r' U R U' R' r U' r'" },
  { name: "L55", alg: "y' F R U R' U' R' F R2 U' R' U' R U R' F2" },
  { name: "L56", alg: "R U' R' U R U R' U R U' R2 D' R U R' D R" },
  { name: "L57", alg: "y' R' U' R U R' F' R U R' U' R' F R2" },
  { name: "L58", alg: "y F R U R2 F R F' R U' R' F'" },
  { name: "L59", alg: "y' L' U2 R U' R' U2 L R U' R'" },
  { name: "L60", alg: "y2 R U R' U F' R U2 R' U' R' U' R' F R U R" },

  { name: "L61", alg: "y' R2 U R' U R' U' R U' R' U' R U R U' R2" },
  { name: "L62", alg: "y R U2 R' U' R U' R' U R' U2 R U R' U R" },
  { name: "L63", alg: "y R U R' U R U2 R' U R' U' R U' R' U2 R" },
  { name: "L64", alg: "y R2 U' R U R U' R' U' R U' R' U R' U R2" },
  { name: "L65", alg: "R' U2 R U R' U R U' R U2 R' U' R U' R'" },
  { name: "L66", alg: "y2 R2 U' R U' R U R' U R U R' U' R' U R2" },
  { name: "L67", alg: "R' U' R U' R' U2 R U' R U R' U R U2 R'" },
  { name: "L68", alg: "R2 U R' U' R' U R U R' U R U' R U' R2" },
  { name: "L69", alg: "y R U2 R' U' R U' R' U2 R U R' U R U2 R'" },
  { name: "L70", alg: "y R U R' U R U2 R' U2 R U2 R' U' R U' R'" },
  { name: "L71", alg: "y' R U R' U R U' R' U R U' R' U R U2 R'" },
  { name: "L72", alg: "R U R' U R U' R' U R U2 R' U' R U2 R' U' R U' R'" },
];

export default function L() {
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
        <h1>ZBLL — L Set</h1>
        <p>72 cases · 6 groups · One-look last layer</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <button
            className="method-back-button"
            onClick={() => setSelected(null)}
          >
            <ArrowLeft size={18} /> All L cases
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
            placeholder="Search L case or algorithm..."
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

