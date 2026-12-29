
import { useMemo, useState } from "react";
import { ArrowLeft, Copy, Check } from "lucide-react";

type Case = {
  name: string;
  alg: string;
};

const cases: Case[] = [
  { name: "FBBF-AsA", alg: "y R2 D R' U R D' R2 U' r' F R F' M'" },
  { name: "FBBF-AsC", alg: "y2 R U2 R' U2 r' F R F' r R'" },
  { name: "FBBF-AsO", alg: "R' U2 R' D' R U2 R' D R U' R U' R' U2 R" },
  { name: "FBBF-CsA", alg: "y2 R' U' R U' R2 D' R U2 R' D R2" },
  { name: "FBBF-CsC", alg: "y2 S R U R' U' R' F R S' R U R' U' F'" },
  { name: "FBBF-CsO", alg: "y2 R U2 R' U' R U R' U2 R' F R U R U' R' F'" },
  { name: "FBBF-CxO", alg: "R U' R' U2 R U' R2 D' R U' R' D R" },
  { name: "FBBF-OsA", alg: "y R U2 R' U' F' R U R' U' R' F R2 U' R'" },
  { name: "FBBF-OsC", alg: "y' R' U2 R' D' R U R' D R2 U' R' U2 R" },
  { name: "FBBF-OsO", alg: "y2 R' U' R U' R2 D' r U2 r' D R2" },
  { name: "FBBF-OxC", alg: "R' U' R U R' F R U R' U' R' F' R2" },
  { name: "FBBF-OxO", alg: "y R U R' U' R U' R' F' R U R' U R U' R' U' R' F R" },

  { name: "FBFB-AsA", alg: "y' R' D' R U2 R' D R2 U' R' U2 R U R' U R U R'" },
  { name: "FBFB-AsC", alg: "y2 R' U' R U' R' U R' D' R U' R' D R U2 R" },
  { name: "FBFB-AsO", alg: "y2 R' U2 F' R U R' U' R' F R2 U R' U R" },
  { name: "FBFB-CsA", alg: "y2 R2 D R' U R D' R' U R' U' R U' R'" },
  { name: "FBFB-CsC", alg: "y R U R2 F' U' F U R F R' F' R2 U2 R'" },
  { name: "FBFB-CsO", alg: "y2 R' F U' F' U' R F U' R' U' R F'" },
  { name: "FBFB-CxO", alg: "y' R2 U R2 U R U2 R' U2 R' U' D R' U R D'" },
  { name: "FBFB-OsA", alg: "R' U' R U' R D' R U2 R' D R U2 R U2 R" },
  { name: "FBFB-OsC", alg: "y2 R' F U2 F' R F R' U2 R F'" },
  { name: "FBFB-OsO", alg: "y R' U' R U' R' U R' D' R U R' D R2" },
  { name: "FBFB-OxC", alg: "y R' U' R U' R' U R' D' R U' R' r U2 r' D R2" },
  { name: "FBFB-OxO", alg: "y R U2 R D R' U' R D' R' U R' U' R U' R'" },

  { name: "FRFL-AsA", alg: "y' F R U R' U' R U R' F R' F' R U' F'" },
  { name: "FRFL-AsC", alg: "y' R U2 R2 U' R2 F' R U R' U' R' F U' R'" },
  { name: "FRFL-AsO", alg: "y' R2 U R2 F' R U R' U R U2 R' F R2 U' R2" },
  { name: "FRFL-CsA", alg: "R U R' F' R U2 R' U' R U' R' F R U' R'" },
  { name: "FRFL-CsC", alg: "y' R U' R2 D' U' R U' R' U2 D R2 U R'" },
  { name: "FRFL-CsO", alg: "y2 F R' F' R U R U' R2 F R U R' U' F' U R" },
  { name: "FRFL-CxO", alg: "y' F U' R' U R U F' R' U R U' R' U2 R" },
  { name: "FRFL-OsA", alg: "y2 R' U F' R U R' U' R' F R U2 R U2 R' U' R" },
  { name: "FRFL-OsC", alg: "F' U2 R' D R U' R' D' R f R' F R f'" },
  { name: "FRFL-OsO", alg: "y R U' R' F' R U R' U' R' F R2 U' R' U2 R U' R'" },
  { name: "FRFL-OxC", alg: "y R' F' U' F U R F R U R' U' R U R' U' F'" },
  { name: "FRFL-OxO", alg: "y2 R' F R f' U2 R U' R' U' f R' F' R" },

  { name: "FRLF-AsA", alg: "y' R D R' U' R D' R2 U' R U2 R' U' R" },
  { name: "FRLF-AsC", alg: "R U2 R' U' R U' R D R' U2 R D' R' U2 R'" },
  { name: "FRLF-AsO", alg: "y2 f' L F L' U2 L' U2 L U2 S" },
  { name: "FRLF-CsA", alg: "y2 R2 D R' U2 R D' R2 U' R U' R'" },
  { name: "FRLF-CsC", alg: "R U R' F' R U R' U' R' F R2 U R' U' R U' R'" },
  { name: "FRLF-CsO", alg: "R2 D' R U' R' D F R U R U' R' F' R" },
  { name: "FRLF-CxO", alg: "y R U R' U R U' R2 F R F' r U' r' U r U r'" },
  { name: "FRLF-OsA", alg: "y2 L' R U' L U R' U2 L' U2 L" },
  { name: "FRLF-OsC", alg: "y2 R2 D R' U2 R D' R U' R2 U' R' U R' U R" },
  { name: "FRLF-OsO", alg: "y F R U R2 U2 R2 U R2 U R F'" },
  { name: "FRLF-OxC", alg: "y2 R2 D r' U2 r D' R2 U' R U' R'" },
  { name: "FRLF-OxO", alg: "y' R' U' R U' R' F' R U R' U' R' F R U R U' R' U2 R" },

  { name: "LFRF-AsA", alg: "y' R2 D' R U2 R' D R U R' F R U R U' R' F' R" },
  { name: "LFRF-AsC", alg: "R' U' R2 U R2 U R2 U2 R2 U2 R" },
  { name: "LFRF-AsO", alg: "R' U' R U' R' U2 R" },
  { name: "LFRF-CsA", alg: "y R' U' R U R U2 R' U' R U' R' U R' U R" },
  { name: "LFRF-CsC", alg: "y R U R' U' R' U' R U R U' R' U' R' U R" },
  { name: "LFRF-CsO", alg: "y R U2 R' U' R U' R'" },
  { name: "LFRF-CxO", alg: "R U2 R2 U2 R2 U R2 U R2 U' R'" },
  { name: "LFRF-OsA", alg: "y' R' U' R U' R U R2 U R U' R U R' U' R U' R'" },
  { name: "LFRF-OsC", alg: "y R2 U R2 U R' U2 R' U R U R' U' R2" },
  { name: "LFRF-OsO", alg: "y R' U' R U R U2 R' U' R' U R U' R U' R'" },
  { name: "LFRF-OxC", alg: "y2 R U R' U R' U' R U' R' U2 R U R U' R'" },
  { name: "LFRF-OxO", alg: "y2 R U R' U R' U' R2 U' R2 U2 R" },

  { name: "RFFL-AsA", alg: "y' R' U2 R U R2 D' R U' R' D R2 U R' U' R U R' U R" },
  { name: "RFFL-AsC", alg: "y R D' U R U' R' U2 D R2 U' R U R" },
  { name: "RFFL-AsO", alg: "R2 D' R U2 R' D R U R U' R' U2 R" },
  { name: "RFFL-CsA", alg: "y2 R' U2 R' F' R U R U' R' F U2 R" },
  { name: "RFFL-CsC", alg: "y2 D R' U' R D' R U' R' U R2 U R' U' R2" },
  { name: "RFFL-CsO", alg: "y2 F U R U' R' U R U' R2 F' R U2 R U2 R'" },
  { name: "RFFL-CxO", alg: "y2 F R U' R' U R U R2 F' R U R U R' U' R U' R'" },
  { name: "RFFL-OsA", alg: "y2 R' U2 R' D' R U R' D R U' R U R' U' R U R' U R" },
  { name: "RFFL-OsC", alg: "y' R U R U' R2 D U2 R' U' R U D' R" },
  { name: "RFFL-OsO", alg: "y2 R' U R U R' U' R' D' R U R' D R U R U' R' U2 R" },
  { name: "RFFL-OxC", alg: "y' R U2 R' U' R U R D R' U2 R D' R2" },
  { name: "RFFL-OxO", alg: "y2 r' F R F' r U R'" },
];

export default function AntiSune() {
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
    await navigator.clipboard.writeText(alg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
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
        <h1>ZBLL — Anti-Sune</h1>
        <p>72 cases · 6 groups · One-look last layer</p>
      </header>

      {selected ? (
        <section className="method-detail">
          <button
            className="method-back-button"
            onClick={() => setSelected(null)}
          >
            <ArrowLeft size={18} /> All Anti-Sune cases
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
            placeholder="Search case or algorithm..."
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

