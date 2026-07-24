import { useEffect, useState } from "react";
import RouteLine from "../components/RouteLine";
import ModeIcon from "../components/ModeIcon";
import { TRAVEL_MODES } from "../data/travelModes";
import { estimateFare } from "../utils/calculations";
import { storage } from "../utils/storage";
import "./TravelModes.css";
import "./FareEstimator.css";

export default function FareEstimator() {
  const last = storage.getLastEstimate();
  const [distance, setDistance] = useState(last?.distanceKm ?? "");
  const [mode, setMode] = useState(last?.mode?.id ?? "bus");
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (last) setResult(estimateFare(last.mode.id, last.distanceKm));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const km = parseFloat(distance);
    if (!km || km <= 0) return;
    const est = estimateFare(mode, km);
    setResult(est);
    storage.setLastEstimate({ mode: est.mode, distanceKm: km });
  }

  return (
    <div className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Tool</p>
        <h1>Fare estimator</h1>
        <p>
          Enter a distance and a mode to get an estimated cost range. Your
          last search is remembered on this device.
        </p>
      </header>

      <RouteLine />

      <div className="estimator-layout">
        <form className="card estimator-form" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="distance">Distance (km)</label>
            <input
              id="distance"
              type="number"
              min="0.1"
              step="0.1"
              placeholder="e.g. 6.5"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="mode">Travel mode</label>
            <select
              id="mode"
              value={mode}
              onChange={(e) => setMode(e.target.value)}
            >
              {TRAVEL_MODES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
            Estimate fare
          </button>
        </form>

        <div className="card estimator-result">
          {result ? (
            <>
              <ModeIcon mode={result.mode.id} size={30} className="mode-detail__icon" />
              <p className="estimator-result__mode">{result.mode.label}</p>
              <p className="estimator-result__price mono">
                {result.low === 0 && result.high === 0
                  ? "Free"
                  : `£${result.low.toFixed(2)} – £${result.high.toFixed(2)}`}
              </p>
              <p className="estimator-result__meta">
                for {result.distanceKm} km · approx. {result.timeMinutes} min
                journey time
              </p>
            </>
          ) : (
            <p className="estimator-result__empty">
              Fill in the form to see an estimated cost range.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
