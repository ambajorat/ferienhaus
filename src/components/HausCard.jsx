import { ACCESSIBILITY_FEATURES } from "../data/ferienhauser";

function Stars({ rating }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  return (
    <span className="stars" aria-label={`${rating} von 5 Sternen`}>
      {"★".repeat(full)}
      {half ? "½" : ""}
      {"☆".repeat(5 - full - (half ? 1 : 0))}
    </span>
  );
}

export default function HausCard({ haus, isSelected, onToggleCompare, compareCount }) {
  const canAdd = !isSelected && compareCount >= 3;

  return (
    <article className={`haus-card ${isSelected ? "selected" : ""}`} aria-label={haus.name}>
      <div className="card-header">
        <div className="card-emoji">{haus.bild}</div>
        <div className="card-title-area">
          <h3>{haus.name}</h3>
          <p className="region">📍 {haus.region}</p>
        </div>
      </div>

      <p className="beschreibung">{haus.beschreibung}</p>

      <div className="card-meta">
        <span>🏠 {haus.typ}</span>
        <span>👥 bis {haus.personen} Pers.</span>
        <span>🛏️ {haus.schlafzimmer} Schlafzimmer</span>
      </div>

      <div className="accessibility-badges">
        {haus.accessibility.map((key) => {
          const feat = ACCESSIBILITY_FEATURES[key];
          return feat ? (
            <span key={key} className="badge" title={feat.label}>
              {feat.icon} <span className="badge-label">{feat.label}</span>
            </span>
          ) : null;
        })}
      </div>

      <div className="card-footer">
        <div className="price-rating">
          <span className="price">
            <strong>{haus.preisProNacht} €</strong> / Nacht
          </span>
          <span className="rating">
            <Stars rating={haus.bewertung} /> {haus.bewertung} ({haus.anzahlBewertungen})
          </span>
        </div>
        <button
          className={`compare-btn ${isSelected ? "remove" : "add"}`}
          onClick={() => onToggleCompare(haus.id)}
          disabled={canAdd}
          title={canAdd ? "Maximal 3 Häuser vergleichen" : isSelected ? "Aus Vergleich entfernen" : "Zum Vergleich hinzufügen"}
        >
          {isSelected ? "✓ Im Vergleich" : canAdd ? "Vergleich voll" : "+ Vergleichen"}
        </button>
      </div>
    </article>
  );
}
