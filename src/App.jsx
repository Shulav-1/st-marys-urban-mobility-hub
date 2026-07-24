import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import TravelModes from "./pages/TravelModes";
import FareEstimator from "./pages/FareEstimator";
import Compare from "./pages/Compare";
import LiveUpdates from "./pages/LiveUpdates";
import Dashboard from "./pages/Dashboard";
import Sustainability from "./pages/Sustainability";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main" style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/modes" element={<TravelModes />} />
          <Route path="/fare-estimator" element={<FareEstimator />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/live" element={<LiveUpdates />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
