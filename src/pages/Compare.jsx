import { useState } from "react";
import RouteLine from "../components/RouteLine";
import ModeIcon from "../components/ModeIcon";
import { TRAVEL_MODES, getModeById } from "../data/travelModes";
import { compareModes } from "../utils/calculations";
import { storage } from "../utils/storage";
import "./TravelModes.css";
import "./Compare.css";

export default function Compare() {
  const last = storage.getLastComparison();
  const [distance, setDistance] = useState(last?.distanceKm ?? 5);
  const [modeA, setModeA] = useState(last?.modeA ?? "bus");
  const [modeB, setModeB] = useState(last?.modeB ?? "cycle");
  const [result, setResult] = useState(
    last ? compareModes(last.modeA, last.modeB, last.distanceKm) : null
  );

  function handleSubmit(e) {
    e.preventDefault();
    const km = parseFloat(distance);
    if (!km || km <= 0 || modeA === modeB) return;
    const r = compareModes(modeA, modeB, km);
    setResult(r);
    storage.setLastComparison({ modeA, modeB, distanceKm: km });
  }

  function saveJourney() {
    if (!result) return;
    storage.addSavedJourney({
      modeA,
      modeB,
      distanceKm: parseFloat(distance),
      recommended: result.recommended,
      savedAt: new Date().toISOString(),
    });
  }

  return (
    <div className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Tool</p>
        <h1>Compare two journeys</h1>
        <p>
          Weigh up two modes for the same distance across cost, time and
          everyday convenience.
        </p>
      </header>

      <RouteLine />

      <form className="card compare-form" onSubmit={handleSubmit}>
        <div className="compare-form__row">
          <div className="field">
            <label htmlFor="modeA">Mode A</label>
            <select id="modeA" value={modeA} onChange={(e) => setModeA(e.target.value)}>
              {TRAVEL_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
          <span className="compare-form__vs">vs</span>
          <div className="field">
            <label htmlFor="modeB">Mode B</label>
            <select id="modeB" value={modeB} onChange={(e) => setModeB(e.target.value)}>
              {TRAVEL_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="cdistance">Distance (km)</label>
            <input
              id="cdistance"
              type="number"
              min="0.1"
              step="0.1"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              required
            />
          </div>
        </div>
        {modeA === modeB && (
          <p className="compare-form__warning">Pick two different modes to compare.</p>
        )}
        <button type="submit" className="btn btn-primary" disabled={modeA === modeB}>
          Compare
        </button>
      </form>

      {result && (
        <div className="compare-result">
          <div className="grid grid-2">
            <ComparisonCard side={result.a} modeId={modeA} recommended={result.recommended === modeA} />
            <ComparisonCard side={result.b} modeId={modeB} recommended={result.recommended === modeB} />
          </div>
          <div className="compare-result__footer">
            <p>
              <strong>{getModeById(result.recommended).label}</strong> comes out
              ahead for this distance, weighing cost, time and convenience.
            </p>
            <button className="btn btn-ghost" onClick={saveJourney}>
              Save this journey
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function ComparisonCard({ side, modeId, recommended }) {
  const mode = getModeById(modeId);
  return (
    <div className={`card comparison-card ${recommended ? "comparison-card--rec" : ""}`}>
      {recommended && <span className="badge">Recommended</span>}
      <ModeIcon mode={modeId} size={28} className="mode-detail__icon" />
      <h3>{mode.label}</h3>
      <dl>
        <div>
          <dt>Cost</dt>
          <dd className="mono">£{side.low.toFixed(2)} – £{side.high.toFixed(2)}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd className="mono">{side.timeMinutes} min</dd>
        </div>
        <div>
          <dt>Convenience</dt>
          <dd className="mono">{side.convenience}/10</dd>
        </div>
      </dl>
    </div>
  );
}
