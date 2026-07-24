import { Link } from "react-router-dom";
import RouteLine from "../components/RouteLine";
import ModeIcon from "../components/ModeIcon";
import { TRAVEL_MODES } from "../data/travelModes";
import "./Home.css";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <p className="hero__eyebrow">St Mary's University, Twickenham</p>
          <h1>Every way across town, on one line.</h1>
          <p className="hero__lead">
            Compare bus, rail, cycling and walking — estimate fares, check
            live disruptions, and plan the journey that suits you.
          </p>
          <div className="hero__actions">
            <Link to="/fare-estimator" className="btn btn-primary">
              Estimate a fare
            </Link>
            <Link to="/compare" className="btn btn-ghost">
              Compare two modes
            </Link>
          </div>
        </div>
      </section>

      <section className="container">
        <RouteLine />
        <div className="section-head">
          <h2>Four ways to get there</h2>
        </div>

        <div className="grid grid-4 modes-preview">
          {TRAVEL_MODES.map((m) => (
            <Link to="/modes" key={m.id} className="mode-card card">
              <ModeIcon mode={m.id} size={26} className="mode-card__icon" />
              <h3>{m.label}</h3>
            </Link>
          ))}
        </div>
      </section>

      <section className="container">
        <RouteLine />
        <div className="section-head">
          <h2>What's on the Hub</h2>
        </div>
        <div className="grid grid-2 feature-grid">
          <FeatureCard
            to="/fare-estimator"
            title="Fare Estimator"
            body="Enter a distance and mode to get an estimated cost range."
          />
          <FeatureCard
            to="/compare"
            title="Journey Comparison"
            body="Weigh up two modes on cost, time and convenience."
          />
          <FeatureCard
            to="/live"
            title="Live Service Updates"
            body="Real-time line status and nearby stops, via TfL's API."
          />
          <FeatureCard
            to="/sustainability"
            title="Sustainability"
            body="Compare carbon cost by mode and track a cycling goal."
          />
        </div>
      </section>
    </>
  );
}

function FeatureCard({ to, title, body }) {
  return (
    <Link to={to} className="card feature-card">
      <h3>{title}</h3>
      <p>{body}</p>
      <span className="feature-card__cta">Open →</span>
    </Link>
  );
}
