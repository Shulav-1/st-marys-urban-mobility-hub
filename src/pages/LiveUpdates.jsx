import { useEffect, useState } from "react";
import RouteLine from "../components/RouteLine";
import {
  fetchLineStatus,
  fetchNearbyStops,
  fetchBikePoints,
} from "../utils/tflApi";
import "./TravelModes.css";
import "./LiveUpdates.css";

export default function LiveUpdates() {
  const [disruptions, setDisruptions] = useState({ status: "loading", data: [] });
  const [stops, setStops] = useState({ status: "loading", data: [] });
  const [bikes, setBikes] = useState({ status: "loading", data: [] });

  useEffect(() => {
    fetchLineStatus()
      .then((data) => setDisruptions({ status: "ready", data }))
      .catch(() => setDisruptions({ status: "error", data: [] }));

    fetchNearbyStops()
      .then((data) => setStops({ status: "ready", data }))
      .catch(() => setStops({ status: "error", data: [] }));

    fetchBikePoints()
      .then((data) => setBikes({ status: "ready", data }))
      .catch(() => setBikes({ status: "error", data: [] }));
  }, []);

  return (
    <div className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Live · TfL Open Data API</p>
        <h1>Live service updates</h1>
        <p>
          Real-time disruption status, nearby stops and cycle-hire
          availability around St Mary's, Twickenham — fetched live from
          Transport for London.
        </p>
      </header>

      <RouteLine />

      <section className="live-section">
        <h2>Service disruptions</h2>
        <StatusBlock state={disruptions}>
          {disruptions.data.length === 0 ? (
            <p className="live-empty">
              No disruptions reported on tube, bus, DLR, Overground or tram
              lines right now.
            </p>
          ) : (
            <ul className="disruption-list">
              {disruptions.data.map((line) => (
                <li key={line.id} className="card disruption-item">
                  <div className="disruption-item__head">
                    <strong>{line.name}</strong>
                    <span className="badge badge-alert">{line.mode}</span>
                  </div>
                  {line.statuses.map((s, i) => (
                    <p key={i} className="disruption-item__status">
                      {s.description}
                      {s.reason ? ` — ${s.reason}` : ""}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          )}
        </StatusBlock>
      </section>

      <section className="live-section">
        <h2>Nearby stops</h2>
        <StatusBlock state={stops}>
          <ul className="stop-list">
            {stops.data.map((s) => (
              <li key={s.id} className="card stop-item">
                <span>{s.name}</span>
                <span className="mono stop-item__distance">{s.distanceMeters} m</span>
              </li>
            ))}
          </ul>
        </StatusBlock>
      </section>

      <section className="live-section">
        <h2>Nearby cycle hire docks</h2>
        <StatusBlock state={bikes}>
          <ul className="stop-list">
            {bikes.data.map((b) => (
              <li key={b.id} className="card stop-item">
                <span>{b.name}</span>
                <span className="mono stop-item__distance">
                  {b.bikes ?? "–"} bikes · {b.docks ?? "–"} docks
                </span>
              </li>
            ))}
          </ul>
        </StatusBlock>
      </section>
    </div>
  );
}

function StatusBlock({ state, children }) {
  if (state.status === "loading") {
    return <p className="live-empty">Loading live data…</p>;
  }
  if (state.status === "error") {
    return (
      <p className="live-empty live-empty--error">
        Couldn't reach the TfL API right now. Please try again shortly.
      </p>
    );
  }
  return children;
}
