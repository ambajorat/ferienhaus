import { ACCESSIBILITY_FEATURES } from "../data/ferienhauser";

function Stars({ rating }) {
  return (
    <span className="stars">
      {"★".repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 ? "½" : ""}
    </span>
  );
}

const ALL_FEATURES = Object.keys(ACCESSIBILITY_FEATURES);

export default function CompareTable({ hauser, onRemove, onClose }) {
  if (hauser.length === 0) return null;

  return (
    <div className="compare-overlay" role="dialog" aria-modal="true" aria-label="Vergleichstabelle">
      <div className="compare-modal">
        <div className="compare-header">
          <h2>Vergleich ({hauser.length} Unterkünfte)</h2>
          <button className="close-btn" onClick={onClose} aria-label="Vergleich schließen">✕</button>
        </div>

        <div className="compare-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col" className="row-label">Merkmal</th>
                {hauser.map((h) => (
                  <th key={h.id} scope="col">
                    <div className="col-header">
                      <span className="col-emoji">{h.bild}</span>
                      <span>{h.name}</span>
                      <button
                        className="remove-col"
                        onClick={() => onRemove(h.id)}
                        aria-label={`${h.name} aus Vergleich entfernen`}
                      >
                        ✕
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="row-label">Region</td>
                {hauser.map((h) => <td key={h.id}>📍 {h.region}</td>)}
              </tr>
              <tr>
                <td className="row-label">Typ</td>
                {hauser.map((h) => <td key={h.id}>{h.typ}</td>)}
              </tr>
              <tr>
                <td className="row-label">Personen</td>
                {hauser.map((h) => <td key={h.id}>bis {h.personen}</td>)}
              </tr>
              <tr>
                <td className="row-label">Schlafzimmer</td>
                {hauser.map((h) => <td key={h.id}>{h.schlafzimmer}</td>)}
              </tr>
              <tr className="highlight-row">
                <td className="row-label">Preis / Nacht</td>
                {hauser.map((h) => (
                  <td key={h.id} className="price-cell">
                    <strong>{h.preisProNacht} €</strong>
                  </td>
                ))}
              </tr>
              <tr>
                <td className="row-label">Bewertung</td>
                {hauser.map((h) => (
                  <td key={h.id}>
                    <Stars rating={h.bewertung} /> {h.bewertung}/5
                    <br />
                    <small>({h.anzahlBewertungen} Bewertungen)</small>
                  </td>
                ))}
              </tr>
              <tr className="section-header-row">
                <td colSpan={hauser.length + 1} className="section-header">
                  ♿ Barrierefreiheit
                </td>
              </tr>
              {ALL_FEATURES.map((key) => {
                const feat = ACCESSIBILITY_FEATURES[key];
                const anyHas = hauser.some((h) => h.accessibility.includes(key));
                if (!anyHas) return null;
                return (
                  <tr key={key}>
                    <td className="row-label feature-label">
                      {feat.icon} {feat.label}
                    </td>
                    {hauser.map((h) => {
                      const has = h.accessibility.includes(key);
                      return (
                        <td key={h.id} className={has ? "check yes" : "check no"}>
                          {has ? "✓" : "✗"}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
              <tr className="highlight-row">
                <td className="row-label">Merkmale gesamt</td>
                {hauser.map((h) => (
                  <td key={h.id}>
                    <strong>{h.accessibility.length}</strong> von {ALL_FEATURES.length}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
