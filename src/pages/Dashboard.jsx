import { useState } from "react";
import RouteLine from "../components/RouteLine";
import ModeIcon from "../components/ModeIcon";
import { getModeById, TRAVEL_MODES } from "../data/travelModes";
import { storage } from "../utils/storage";
import "./TravelModes.css";
import "./Dashboard.css";

export default function Dashboard() {
  const [journeys, setJourneys] = useState(storage.getSavedJourneys());
  const [alerts, setAlerts] = useState(storage.getAlerts());
  const [alertRoute, setAlertRoute] = useState("");
  const [alertMode, setAlertMode] = useState("bus");

  function removeJourney(id) {
    setJourneys(storage.removeSavedJourney(id));
  }

  function addAlert(e) {
    e.preventDefault();
    if (!alertRoute.trim()) return;
    setAlerts(storage.addAlert({ route: alertRoute.trim(), mode: alertMode }));
    setAlertRoute("");
  }

  function removeAlert(id) {
    setAlerts(storage.removeAlert(id));
  }

  return (
    <div className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Personal</p>
        <h1>Your dashboard</h1>
        <p>
          Journeys you've saved from the comparison tool, and custom alerts
          for routes you care about. Everything here lives only in this
          browser's local storage.
        </p>
      </header>

      <RouteLine />

      <section className="dash-section">
        <h2>Saved journeys</h2>
        {journeys.length === 0 ? (
          <p className="live-empty">
            Nothing saved yet — save a comparison from the{" "}
            <a href="/compare">Compare page</a> to see it here.
          </p>
        ) : (
          <ul className="journey-list">
            {journeys.map((j) => (
              <li key={j.id} className="card journey-item">
                <div className="journey-item__modes">
                  <ModeIcon mode={j.modeA} size={22} />
                  <span className="mono">vs</span>
                  <ModeIcon mode={j.modeB} size={22} />
                  <span className="journey-item__label">
                    {getModeById(j.modeA).label} vs {getModeById(j.modeB).label} ·{" "}
                    {j.distanceKm} km
                  </span>
                </div>
                <div className="journey-item__meta">
                  <span className="badge">
                    {getModeById(j.recommended).label} recommended
                  </span>
                  <button
                    className="journey-item__remove"
                    onClick={() => removeJourney(j.id)}
                    aria-label="Remove saved journey"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="dash-section">
        <h2>Travel alerts</h2>
        <p className="dash-section__lead">
          Track a route or line by name. This is a local watch-list — it
          doesn't send notifications, but keeps your routes of interest
          front and centre alongside the live updates page.
        </p>
        <form className="card alert-form" onSubmit={addAlert}>
          <div className="alert-form__row">
            <div className="field">
              <label htmlFor="alertRoute">Route or line name</label>
              <input
                id="alertRoute"
                placeholder="e.g. Twickenham to Waterloo"
                value={alertRoute}
                onChange={(e) => setAlertRoute(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="alertMode">Mode</label>
              <select
                id="alertMode"
                value={alertMode}
                onChange={(e) => setAlertMode(e.target.value)}
              >
                {TRAVEL_MODES.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-primary">
            Add alert
          </button>
        </form>

        {alerts.length > 0 && (
          <ul className="alert-list">
            {alerts.map((a) => (
              <li key={a.id} className="card alert-item">
                <ModeIcon mode={a.mode} size={20} />
                <span>{a.route}</span>
                <button
                  className="journey-item__remove"
                  onClick={() => removeAlert(a.id)}
                  aria-label="Remove alert"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
