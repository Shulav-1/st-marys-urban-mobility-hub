// Integration with the TfL Unified API (api.tfl.gov.uk), a free public
// API that does not require a key for the endpoints used here at low
// request volumes. Used to satisfy the API-driven requirements:
// live service status (disruptions) and nearby stop points.
//
// St Mary's University, Twickenham campus coordinates are used as the
// default location for the "nearby stops" feature.

const BASE = "https://api.tfl.gov.uk";
export const CAMPUS_COORDS = { lat: 51.4469, lon: -0.3316 }; // St Mary's Twickenham

export async function fetchLineStatus(modes = "tube,bus,dlr,overground,tram") {
  const res = await fetch(`${BASE}/Line/Mode/${modes}/Status`);
  if (!res.ok) throw new Error(`TfL Status request failed (${res.status})`);
  const data = await res.json();

  // Normalise into the shape the UI needs, and only keep lines that
  // currently have a disruption worth showing.
  return data
    .map((line) => ({
      id: line.id,
      name: line.name,
      mode: line.modeName,
      statuses: (line.lineStatuses || []).map((s) => ({
        description: s.statusSeverityDescription,
        reason: s.reason || null,
        severity: s.statusSeverity,
      })),
    }))
    .filter((line) =>
      line.statuses.some((s) => s.description !== "Good Service")
    );
}

export async function fetchNearbyStops(
  lat = CAMPUS_COORDS.lat,
  lon = CAMPUS_COORDS.lon,
  radius = 800
) {
  const url = `${BASE}/StopPoint?lat=${lat}&lon=${lon}&stopTypes=NaptanPublicBusCoachTram,NaptanRailStation&radius=${radius}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`TfL StopPoint request failed (${res.status})`);
  const data = await res.json();

  return (data.stopPoints || [])
    .map((sp) => ({
      id: sp.id,
      name: sp.commonName,
      distanceMeters: Math.round(sp.distance),
      modes: sp.modes || [],
    }))
    .sort((a, b) => a.distanceMeters - b.distanceMeters)
    .slice(0, 10);
}

export async function fetchBikePoints(radiusFilterLat = CAMPUS_COORDS.lat, radiusFilterLon = CAMPUS_COORDS.lon) {
  // BikePoint endpoint returns all London docking stations; we filter
  // client-side to the nearest few using a simple haversine distance.
  const res = await fetch(`${BASE}/BikePoint`);
  if (!res.ok) throw new Error(`TfL BikePoint request failed (${res.status})`);
  const data = await res.json();

  const withDistance = data.map((bp) => ({
    id: bp.id,
    name: bp.commonName,
    lat: bp.lat,
    lon: bp.lon,
    distanceKm: haversineKm(radiusFilterLat, radiusFilterLon, bp.lat, bp.lon),
    bikes: getProp(bp, "NbBikes"),
    docks: getProp(bp, "NbEmptyDocks"),
  }));

  return withDistance.sort((a, b) => a.distanceKm - b.distanceKm).slice(0, 6);
}

function getProp(bikePoint, key) {
  const prop = (bikePoint.additionalProperties || []).find((p) => p.key === key);
  return prop ? Number(prop.value) : null;
}

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}
