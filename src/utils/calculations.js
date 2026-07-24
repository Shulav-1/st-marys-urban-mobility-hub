import { getModeById } from "../data/travelModes";

/**
 * Estimate a cost range for a given mode and distance.
 * A basic +/-15% band is applied around the base rate to reflect
 * real-world fare variation (peak/off-peak, zones, etc.) since this
 * is a static estimator, not a live pricing feed.
 */
export function estimateFare(modeId, distanceKm) {
  const mode = getModeById(modeId);
  if (!mode || !distanceKm || distanceKm <= 0) return null;

  const base = mode.ratePerKm * distanceKm;
  const low = Math.max(0, base * 0.85);
  const high = base * 1.15;
  const timeHours = distanceKm / mode.avgSpeedKmh;

  return {
    mode,
    distanceKm,
    low: round2(low),
    high: round2(high),
    timeMinutes: Math.round(timeHours * 60),
  };
}

/**
 * Compare two modes across cost, time and a simple convenience score.
 * Convenience is a static weighting per mode (0-10) reflecting typical
 * door-to-door friction (waiting, interchange, weather exposure) rather
 * than something an API could report.
 */
const CONVENIENCE_SCORE = { bus: 6, rail: 7, cycle: 8, walk: 9 };

export function compareModes(modeAId, modeBId, distanceKm) {
  const a = estimateFare(modeAId, distanceKm);
  const b = estimateFare(modeBId, distanceKm);
  if (!a || !b) return null;

  const score = (est, modeId) => {
    // Lower cost/time is better, higher convenience is better.
    // Normalise into a 0-100 "recommendation" score.
    const costScore = 100 - Math.min(100, est.high * 4);
    const timeScore = 100 - Math.min(100, est.timeMinutes);
    const convScore = CONVENIENCE_SCORE[modeId] * 10;
    return costScore * 0.4 + timeScore * 0.4 + convScore * 0.2;
  };

  const scoreA = score(a, modeAId);
  const scoreB = score(b, modeBId);

  return {
    a: { ...a, score: round2(scoreA), convenience: CONVENIENCE_SCORE[modeAId] },
    b: { ...b, score: round2(scoreB), convenience: CONVENIENCE_SCORE[modeBId] },
    recommended: scoreA >= scoreB ? modeAId : modeBId,
  };
}

export function estimateCarbon(modeId, distanceKm) {
  const mode = getModeById(modeId);
  if (!mode || !distanceKm) return 0;
  return round2(mode.co2PerKm * distanceKm);
}

function round2(n) {
  return Math.round(n * 100) / 100;
}
