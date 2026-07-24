import { useState } from "react";
import RouteLine from "../components/RouteLine";
import { TRAVEL_MODES } from "../data/travelModes";
import { estimateCarbon } from "../utils/calculations";
import { storage } from "../utils/storage";
import "./TravelModes.css";
import "./Sustainability.css";

export default function Sustainability() {
  const [distance, setDistance] = useState(8);
  const goalInit = storage.getCycleGoal();
  const [goal, setGoal] = useState(goalInit);
  const [logKm, setLogKm] = useState("");

  const km = parseFloat(distance) || 0;
  const carbonByMode = TRAVEL_MODES.map((m) => ({
    ...m,
    grams: estimateCarbon(m.id, km),
  }));
  const maxGrams = Math.max(...carbonByMode.map((m) => m.grams), 1);

  function logCycling(e) {
    e.preventDefault();
    const add = parseFloat(logKm);
    if (!add || add <= 0) return;
    const next = { ...goal, loggedKm: round1(goal.loggedKm + add) };
    storage.setCycleGoal(next);
    setGoal(next);
    setLogKm("");
  }

  function updateTarget(target) {
    const next = { ...goal, targetKm: target };
    storage.setCycleGoal(next);
    setGoal(next);
  }

  function resetGoal() {
    const next = { targetKm: goal.targetKm, loggedKm: 0 };
    storage.setCycleGoal(next);
    setGoal(next);
  }

  const pct = Math.min(100, Math.round((goal.loggedKm / goal.targetKm) * 100));

  return (
    <div className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Impact</p>
        <h1>Sustainability</h1>
        <p>
          See how travel mode changes your carbon footprint, and track
          progress toward a weekly cycling goal.
        </p>
      </header>

      <RouteLine />

      <section className="sus-section">
        <h2>Carbon footprint by mode</h2>
        <div className="field sus-distance">
          <label htmlFor="susDistance">Distance (km)</label>
          <input
            id="susDistance"
            type="number"
            min="0.1"
            step="0.1"
            value={distance}
            onChange={(e) => setDistance(e.target.value)}
          />
        </div>

        <div className="card carbon-chart">
          {carbonByMode.map((m) => (
            <div key={m.id} className="carbon-bar-row">
              <span className="carbon-bar-row__label">{m.label}</span>
              <div className="carbon-bar-track">
                <div
                  className={`carbon-bar-fill carbon-bar-fill--${m.id}`}
                  style={{ width: `${(m.grams / maxGrams) * 100}%` }}
                />
              </div>
              <span className="mono carbon-bar-row__value">
                {m.grams === 0 ? "0 g" : `${m.grams} g`}
              </span>
            </div>
          ))}
          <p className="carbon-chart__note">
            Estimated grams of CO₂ for a {km || 0} km journey, based on UK
            average per-passenger-km emission factors.
          </p>
        </div>
      </section>

      <section className="sus-section">
        <h2>Weekly cycling goal</h2>
        <div className="card goal-card">
          <div className="goal-card__row">
            <label htmlFor="target">Target (km/week)</label>
            <input
              id="target"
              type="number"
              min="1"
              value={goal.targetKm}
              onChange={(e) => updateTarget(parseFloat(e.target.value) || 1)}
              className="goal-card__target-input"
            />
          </div>

          <div className="goal-bar-track">
            <div className="goal-bar-fill" style={{ width: `${pct}%` }} />
          </div>
          <p className="goal-card__status mono">
            {goal.loggedKm} / {goal.targetKm} km logged this week ({pct}%)
          </p>

          <form className="goal-card__log" onSubmit={logCycling}>
            <input
              type="number"
              min="0.1"
              step="0.1"
              placeholder="Log km cycled"
              value={logKm}
              onChange={(e) => setLogKm(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">
              Log
            </button>
            <button type="button" className="btn btn-ghost" onClick={resetGoal}>
              Reset week
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

function round1(n) {
  return Math.round(n * 10) / 10;
}
