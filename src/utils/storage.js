// Thin wrapper around localStorage so components never touch
// JSON.parse/stringify or key names directly, and so storage failures
// (private browsing, quota) never crash a page.

const KEYS = {
  LAST_ESTIMATE: "umh:lastEstimate",
  LAST_COMPARISON: "umh:lastComparison",
  SAVED_JOURNEYS: "umh:savedJourneys",
  ALERTS: "umh:alerts",
  CYCLE_GOAL: "umh:cycleGoal",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export const storage = {
  KEYS,

  getLastEstimate: () => read(KEYS.LAST_ESTIMATE, null),
  setLastEstimate: (v) => write(KEYS.LAST_ESTIMATE, v),

  getLastComparison: () => read(KEYS.LAST_COMPARISON, null),
  setLastComparison: (v) => write(KEYS.LAST_COMPARISON, v),

  getSavedJourneys: () => read(KEYS.SAVED_JOURNEYS, []),
  addSavedJourney: (journey) => {
    const list = read(KEYS.SAVED_JOURNEYS, []);
    const next = [{ ...journey, id: Date.now() }, ...list].slice(0, 20);
    write(KEYS.SAVED_JOURNEYS, next);
    return next;
  },
  removeSavedJourney: (id) => {
    const list = read(KEYS.SAVED_JOURNEYS, []).filter((j) => j.id !== id);
    write(KEYS.SAVED_JOURNEYS, list);
    return list;
  },

  getAlerts: () => read(KEYS.ALERTS, []),
  addAlert: (alert) => {
    const list = read(KEYS.ALERTS, []);
    const next = [{ ...alert, id: Date.now() }, ...list].slice(0, 10);
    write(KEYS.ALERTS, next);
    return next;
  },
  removeAlert: (id) => {
    const list = read(KEYS.ALERTS, []).filter((a) => a.id !== id);
    write(KEYS.ALERTS, list);
    return list;
  },

  getCycleGoal: () => read(KEYS.CYCLE_GOAL, { targetKm: 20, loggedKm: 0 }),
  setCycleGoal: (v) => write(KEYS.CYCLE_GOAL, v),
};
