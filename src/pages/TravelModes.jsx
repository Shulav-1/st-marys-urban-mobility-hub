import RouteLine from "../components/RouteLine";
import ModeIcon from "../components/ModeIcon";
import { TRAVEL_MODES } from "../data/travelModes";
import "./TravelModes.css";

export default function TravelModes() {
  return (
    <div className="container page">
      <header className="page__head">
        <p className="page__eyebrow">Reference</p>
        <h1>Travel modes</h1>
        <p>
          A quick comparison of the four modes covered by the Hub, so you
          know the trade-offs before you plan a journey.
        </p>
      </header>

      <RouteLine />

      <div className="modes-list">
        {TRAVEL_MODES.map((m) => (
          <article key={m.id} className="mode-detail card">
            <div className="mode-detail__head">
              <ModeIcon mode={m.id} size={30} className="mode-detail__icon" />
              <div>
                <h2>{m.label}</h2>
                <p className="mode-detail__stats mono">
                  £{m.ratePerKm.toFixed(2)}/km · ~{m.avgSpeedKmh} km/h ·{" "}
                  {m.co2PerKm}g CO₂/km
                </p>
              </div>
            </div>
            <p>{m.description}</p>
            <div className="mode-detail__cols">
              <div>
                <h3>Benefits</h3>
                <ul>
                  {m.benefits.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Limitations</h3>
                <ul>
                  {m.limitations.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
