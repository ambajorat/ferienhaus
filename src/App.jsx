import { useState, useMemo } from "react";
import { ferienhauser } from "./data/ferienhauser";
import FilterPanel from "./components/FilterPanel";
import HausCard from "./components/HausCard";
import CompareTable from "./components/CompareTable";
import "./App.css";

const DEFAULT_FILTER = { features: [], maxPreis: 400, minPersonen: 1, typ: "Alle" };

export default function App() {
  const [filter, setFilter] = useState(DEFAULT_FILTER);
  const [compareIds, setCompareIds] = useState([]);
  const [showCompare, setShowCompare] = useState(false);
  const [sortBy, setSortBy] = useState("bewertung");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let result = ferienhauser.filter((h) => {
      if (h.preisProNacht > filter.maxPreis) return false;
      if (h.personen < filter.minPersonen) return false;
      if (filter.typ !== "Alle" && h.typ !== filter.typ) return false;
      if (filter.features.length > 0 && !filter.features.every((f) => h.accessibility.includes(f))) return false;
      return true;
    });

    result.sort((a, b) => {
      if (sortBy === "preis-asc") return a.preisProNacht - b.preisProNacht;
      if (sortBy === "preis-desc") return b.preisProNacht - a.preisProNacht;
      if (sortBy === "bewertung") return b.bewertung - a.bewertung;
      if (sortBy === "merkmale") return b.accessibility.length - a.accessibility.length;
      return 0;
    });

    return result;
  }, [filter, sortBy]);

  const compareHauser = ferienhauser.filter((h) => compareIds.includes(h.id));

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : prev.length < 3 ? [...prev, id] : prev
    );
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">♿</span>
            <div>
              <h1>BarrierefRei Reisen</h1>
              <p>Barrierefreie Ferienhäuser vergleichen</p>
            </div>
          </div>
          <div className="header-actions">
            <button
              className="mobile-filter-btn"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Filter öffnen"
            >
              ⚙ Filter {filter.features.length > 0 && <span className="badge-count">{filter.features.length}</span>}
            </button>
            {compareIds.length > 0 && (
              <button className="compare-cta" onClick={() => setShowCompare(true)}>
                Vergleich anzeigen ({compareIds.length})
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="layout">
        <div className={`sidebar-overlay ${sidebarOpen ? "open" : ""}`} onClick={() => setSidebarOpen(false)} />
        <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <FilterPanel filter={filter} onFilterChange={setFilter} />
        </div>

        <main className="main-content">
          <div className="results-bar">
            <span className="results-count">
              {filtered.length} {filtered.length === 1 ? "Unterkunft" : "Unterkünfte"} gefunden
            </span>
            <div className="sort-row">
              <label htmlFor="sort">Sortieren:</label>
              <select id="sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="bewertung">Beste Bewertung</option>
                <option value="preis-asc">Preis: günstigste zuerst</option>
                <option value="preis-desc">Preis: teuerste zuerst</option>
                <option value="merkmale">Meiste Barrierefreiheit</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <span className="empty-icon">🔍</span>
              <h3>Keine Unterkünfte gefunden</h3>
              <p>Versuche, die Filterkriterien anzupassen.</p>
              <button onClick={() => setFilter(DEFAULT_FILTER)}>Filter zurücksetzen</button>
            </div>
          ) : (
            <div className="card-grid">
              {filtered.map((h) => (
                <HausCard
                  key={h.id}
                  haus={h}
                  isSelected={compareIds.includes(h.id)}
                  onToggleCompare={toggleCompare}
                  compareCount={compareIds.length}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {compareIds.length > 0 && (
        <div className="compare-bar">
          <div className="compare-bar-inner">
            <span>
              <strong>{compareIds.length}</strong> Unterkunft{compareIds.length !== 1 ? "en" : ""} ausgewählt
            </span>
            <div className="compare-bar-names">
              {compareHauser.map((h) => (
                <span key={h.id} className="compare-pill">
                  {h.bild} {h.name}
                  <button onClick={() => toggleCompare(h.id)} aria-label={`${h.name} entfernen`}>✕</button>
                </span>
              ))}
            </div>
            <button className="compare-cta" onClick={() => setShowCompare(true)}>
              Jetzt vergleichen →
            </button>
          </div>
        </div>
      )}

      {showCompare && (
        <CompareTable
          hauser={compareHauser}
          onRemove={(id) => {
            toggleCompare(id);
            if (compareIds.length === 1) setShowCompare(false);
          }}
          onClose={() => setShowCompare(false)}
        />
      )}
    </div>
  );
}
