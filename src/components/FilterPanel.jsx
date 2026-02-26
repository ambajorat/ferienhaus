import { ACCESSIBILITY_FEATURES } from "../data/ferienhauser";

const CATEGORIES = {
  mobility: "Mobilität",
  bathroom: "Bad & WC",
  kitchen: "Küche",
  outdoor: "Außenbereich",
  sensory: "Sinnesbehinderung",
  general: "Allgemein",
};

export default function FilterPanel({ filter, onFilterChange }) {
  const grouped = Object.entries(ACCESSIBILITY_FEATURES).reduce((acc, [key, val]) => {
    if (!acc[val.category]) acc[val.category] = [];
    acc[val.category].push({ key, ...val });
    return acc;
  }, {});

  const toggleFeature = (key) => {
    const updated = filter.features.includes(key)
      ? filter.features.filter((f) => f !== key)
      : [...filter.features, key];
    onFilterChange({ ...filter, features: updated });
  };

  return (
    <aside className="filter-panel">
      <h2>Filter</h2>

      <div className="filter-group">
        <label>Max. Preis pro Nacht</label>
        <div className="range-row">
          <input
            type="range"
            min={50}
            max={400}
            step={10}
            value={filter.maxPreis}
            onChange={(e) => onFilterChange({ ...filter, maxPreis: Number(e.target.value) })}
          />
          <span className="range-value">{filter.maxPreis} €</span>
        </div>
      </div>

      <div className="filter-group">
        <label>Min. Personen</label>
        <div className="radio-group">
          {[1, 2, 4, 6, 8].map((n) => (
            <button
              key={n}
              className={`chip ${filter.minPersonen === n ? "active" : ""}`}
              onClick={() => onFilterChange({ ...filter, minPersonen: filter.minPersonen === n ? 1 : n })}
            >
              {n}+
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Unterkunftstyp</label>
        <div className="radio-group">
          {["Alle", "Haus", "Bungalow", "Apartment", "Villa", "Chalet", "Cottage"].map((t) => (
            <button
              key={t}
              className={`chip ${filter.typ === t ? "active" : ""}`}
              onClick={() => onFilterChange({ ...filter, typ: t })}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <label>Barrierefreiheit</label>
        {Object.entries(grouped).map(([cat, features]) => (
          <div key={cat} className="feature-category">
            <span className="category-label">{CATEGORIES[cat]}</span>
            {features.map(({ key, label, icon }) => (
              <label key={key} className="feature-checkbox">
                <input
                  type="checkbox"
                  checked={filter.features.includes(key)}
                  onChange={() => toggleFeature(key)}
                />
                <span className="feature-icon">{icon}</span>
                {label}
              </label>
            ))}
          </div>
        ))}
      </div>

      {(filter.features.length > 0 || filter.maxPreis < 400 || filter.minPersonen > 1 || filter.typ !== "Alle") && (
        <button
          className="reset-btn"
          onClick={() => onFilterChange({ features: [], maxPreis: 400, minPersonen: 1, typ: "Alle" })}
        >
          Filter zurücksetzen
        </button>
      )}
    </aside>
  );
}
