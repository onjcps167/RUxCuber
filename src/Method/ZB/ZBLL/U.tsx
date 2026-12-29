
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check } from "lucide-react";

type Case = { name: string; alg: string };

const cases: Case[] = [
  // U1
  { name: "U1", alg: "R U' R' U' R U2 R' U' R' D' R U2 R' D R" },
  { name: "U2", alg: "y' R U2 R D R' U2 R D' R' U2 R' U' R U' R'" },
  { name: "U3", alg: "y2 R2 D r' U2 r D' R' U2 R'" },
  { name: "U4", alg: "y R U R2 D' R U R' D R2 U2 R'" },
  { name: "U5", alg: "y' R U2 R2 D' R U2 R' D R2 U' R' U2 R U2 R'" },
  { name: "U6", alg: "y2 R2 D R' U2 R D' R' U2 R'" },
  { name: "U7", alg: "y2 R' D' r U2 r' D R U2 R U' R' U' R U' R'" },
  { name: "U8", alg: "R' U' R U R U R' U' R' U F R U R U' R' F'" },
  { name: "U9", alg: "y' R U R' U R U' R' U F' R U2 R' U2 R' F R" },
  { name: "U10", alg: "y' R2 D' R U' R' D R2 U R' U R U2 R' U R U2 R' U' R" },
  { name: "U11", alg: "y R U R' U R U' R' U R U' R' U' L' U R U' R' L" },
  { name: "U12", alg: "y' R U' R' U R U R' U2 R' D' R U R' D R2 U R'" },

  // U2
  { name: "U13", alg: "R2 D' r U2 r' D R U2 R" },
  { name: "U14", alg: "y R2 D' R U' R' D R2 U' R' U2 R" },
  { name: "U15", alg: "y2 R' U R U R' U2 R U R D R' U2 R D' R'" },
  { name: "U16", alg: "y' R' U2 R' D' R U2 R' D R U2 R U R' U R" },
  { name: "U17", alg: "R2 D' R U2 R' D R U2 R" },
  { name: "U18", alg: "y' R' U2 R2 D R' U2 R D' R2 U R U2 R' U2 R" },
  { name: "U19", alg: "y' R' U R U R' U2 R y U2 R U' R' U2 R U' R'" },
  { name: "U20", alg: "y2 F R U R' U' R2 D R' U' R D' R2 U' R U R' F'" },
  { name: "U21", alg: "R2 D' R U2 R' U' D R' U' R2 U R U R2" },
  { name: "U22", alg: "y' R2 F' R U2 R U2 R' F U' R U R' U' R" },
  { name: "U23", alg: "y' R' U R U' R' U' R U2 R D R' U' R D' R2 U' R" },
  { name: "U24", alg: "F U R U' R D R' U' R D' R2 U R U R' F'" },

  // U3
  { name: "U25", alg: "R' F R U' R' U' R U R' F' R U R' U' R' F R F' R" },
  { name: "U26", alg: "r2 F2 r U2 r U' L' U R' U R U' L" },
  { name: "U27", alg: "y' F2 R U' R' U' R U R' F' R U R' U' R' F R F2" },
  { name: "U28", alg: "R2 B2 R' B2 R' U R U' L U' L' U R'" },
  { name: "U29", alg: "y' F U R2 D' R U' R' D R2 F' R' U R" },
  { name: "U30", alg: "y' R' U' R F R2 D' R U R' D R2 U' F'" },
  { name: "U31", alg: "y R' U R U R' F' R U R' U' R' F R2 U' R' U2 R U' R' U2 R" },
  { name: "U32", alg: "y' R2 F' R U R' U' R' F R2 U' R' U2 R2 U R' U R" },
  { name: "U33", alg: "y F U R U2 R' U R U R2 F' r U R U' r'" },
  { name: "U34", alg: "y R U R' U R U2 R' U R U2 R D R' U2 R D' R2" },
  { name: "U35", alg: "y' r U R' U' r' F R2 U' R' U' R U2 R' U' F'" },
  { name: "U36", alg: "R2 F R U R U' R' F' R U' R2 D' R U R' D R2" },

  // U4
  { name: "U37", alg: "y2 R U R' U R U R' U2 R U' R2 D' R U' R' D R" },
  { name: "U38", alg: "R U R' U R U' R' U2 R' D' R U2 R' D R2 U' R'" },
  { name: "U39", alg: "R' U' R U2 R' F' R U R' U' R' F R2 U2 R' U R" },
  { name: "U40", alg: "y R2 D' R U2 R' D R U2 R U R' U' R U' R' U2 R" },
  { name: "U41", alg: "x' R2 D2 R' U2 R D2 R' U2 R' x" },
  { name: "U42", alg: "y2 x R2 D2 R U2 R' D2 R U2 R x'" },
  { name: "U43", alg: "F R U' R' U R U R' U R U' R' F'" },
  { name: "U44", alg: "y2 R U' R2 F R U R U' R2 F' R U' F' U F" },
  { name: "U45", alg: "R U R' U R' D' R U2 R' D R2 U' R' U2 R U2 R'" },
  { name: "U46", alg: "y' R U' R' U' R U' R' U R' D' R U R' D R2 U R'" },
  { name: "U47", alg: "R' U2 R U R' U R' D' R U' R' D R U R" },
  { name: "U48", alg: "y2 R U2 R' U' R U' R D R' U R D' R' U' R'" },

  // U5
  { name: "U49", alg: "R U' R' U' R U R D R' U R D' R2" },
  { name: "U50", alg: "y' F R U R' U' R U R' U' F' U' R' F' U' F U R" },
  { name: "U51", alg: "R U R' L' U2 R U' R' U' R U' R' L" },
  { name: "U52", alg: "R2 D' R U R' D R U R U' R' U' R" },
  { name: "U53", alg: "F U R U2 R' U R U R' U R U2 R' U R U R' F'" },
  { name: "U54", alg: "y' r U R' U' M U R U' R' F R U R' U' F'" },
  { name: "U55", alg: "y' r U2 R2 F R F' U2 r' R U R U' R'" },
  { name: "U56", alg: "y R' D R2 U' R' U R U2 R' U' R U R2 D' R" },
  { name: "U57", alg: "y' R' D' R U' R' D R2 U2 R' U R U R'" },
  { name: "U58", alg: "M' U R' U' F' U F R2 U R' U R U2 r'" },
  { name: "U59", alg: "y2 R' U R U R' U' R' D' R U' R' D R2" },
  { name: "U60", alg: "y2 L' R U R' U R U R' U2 R L U' R'" },

  // U6
  { name: "U61", alg: "y' R' U' R U R' U R U2 R' U R U2 R' U' R" },
  { name: "U62", alg: "y' R U R' U' R U' R' U2 R U' R' U2 R U R'" },
  { name: "U63", alg: "y R U2 R' U' R U' R' U' R U R' U R U2 R'" },
  { name: "U64", alg: "y R' U2 R2 U R2 U R U' R U R' U' R U' R'" },
  { name: "U65", alg: "y R' U2 R U R' U R U R' U' R U' R' U2 R" },
  { name: "U66", alg: "y R U2 R2 U' R2 U' R' U R' U' R U R' U R" },
  { name: "U67", alg: "y2 R U R' U R' U2 R2 U R2 U R2 U' R'" },
  { name: "U68", alg: "R' U' R U' R U2 R2 U' R2 U' R2 U R" },
  { name: "U69", alg: "R' U' R U' R' U2 R2 U R' U R U2 R'" },
  { name: "U70", alg: "y2 R U R' U R U2 R2 U' R U' R' U2 R" },
  { name: "U71", alg: "R U R' U' R U' R U2 R2 U' R U R' U' R2 U' R2" },
  { name: "U72", alg: "y R U2 R' U' R U' R' L' U2 L U L' U L" },
];

export default function U() {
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
        <h1>ZBLL — U Set</h1>
        <p>72 cases · 6 groups · One-look last layer</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <button className="method-back-button" onClick={() => setSelected(null)}>
            <ArrowLeft size={18} /> All U cases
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
            placeholder="Search U case or algorithm..."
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

