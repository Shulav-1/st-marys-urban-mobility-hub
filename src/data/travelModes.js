// Static reference data for the four supported travel modes.
// Kept separate from components so it can be reused by the Fare
// Estimator, Comparison tool, Sustainability page and Travel Modes page
// without duplicating figures.

export const TRAVEL_MODES = [
  {
    id: "bus",
    label: "Bus",
    icon: "bus",
    ratePerKm: 0.5, // GBP
    avgSpeedKmh: 18,
    co2PerKm: 82, // grams CO2 per passenger-km (UK avg, local bus)
    description:
      "Frequent, low-cost coverage across most of the borough, including routes that run past St Mary's campus into Twickenham and Richmond.",
    benefits: [
      "Cheapest motorised option for most journeys",
      "Dense stop network, minimal walking to a stop",
      "No parking or booking needed",
    ],
    limitations: [
      "Slower than rail over longer distances",
      "Subject to road traffic and congestion",
      "Less frequent in the evenings",
    ],
  },
  {
    id: "rail",
    label: "Rail",
    icon: "rail",
    ratePerKm: 0.9,
    avgSpeedKmh: 55,
    co2PerKm: 41,
    description:
      "The fastest option for longer cross-London journeys, with Twickenham and St Margarets stations both a short walk from campus.",
    benefits: [
      "Fastest mode for distances over 5km",
      "Reliable timetabling, less affected by road traffic",
      "Good for peak-time commuting",
    ],
    limitations: [
      "Most expensive per kilometre",
      "Stations are less densely spaced than bus stops",
      "Delays and disruption still occur on the network",
    ],
  },
  {
    id: "cycle",
    label: "Cycling",
    icon: "cycle",
    ratePerKm: 0.1, // upkeep/wear estimate, not a fare
    avgSpeedKmh: 15,
    co2PerKm: 5,
    description:
      "Flat, well-connected riverside paths along the Thames make cycling a practical option for journeys under 8km.",
    benefits: [
      "Lowest cost and lowest carbon footprint",
      "Predictable journey time, unaffected by traffic delays",
      "Built-in exercise",
    ],
    limitations: [
      "Weather-dependent",
      "Requires access to a bike and secure parking",
      "Not practical for longer distances or heavy luggage",
    ],
  },
  {
    id: "walk",
    label: "Walking",
    icon: "walk",
    ratePerKm: 0,
    avgSpeedKmh: 5,
    co2PerKm: 0,
    description:
      "Free and zero-emission for short local journeys, particularly around campus and central Twickenham.",
    benefits: [
      "No cost, no emissions",
      "No dependency on timetables or availability",
      "Fits naturally into short local trips",
    ],
    limitations: [
      "Only practical for short distances",
      "Slowest mode over anything beyond ~2km",
      "Exposure to weather with no shelter",
    ],
  },
];

export const getModeById = (id) => TRAVEL_MODES.find((m) => m.id === id);
