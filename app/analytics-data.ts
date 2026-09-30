export type AnalyticsRange = "7d" | "30d" | "90d";

export type AnalyticsSnapshot = {
  activation: number;
  revenue: number;
  responseMinutes: number;
  satisfaction: number;
  activeGuests: number;
  trend: number[];
  funnel: { label: string; value: number }[];
  services: { label: string; value: number; share: number }[];
};

export const analyticsSnapshots: Record<AnalyticsRange, AnalyticsSnapshot> = {
  "7d": {
    activation: 74,
    revenue: 118000,
    responseMinutes: 13,
    satisfaction: 4.6,
    activeGuests: 42,
    trend: [31, 38, 35, 48, 52, 61, 58],
    funnel: [
      { label: "Service views", value: 126 },
      { label: "Requests", value: 41 },
      { label: "Approved", value: 34 },
      { label: "Completed", value: 28 },
    ],
    services: [
      { label: "Airport pickup", value: 61000, share: 52 },
      { label: "Late checkout", value: 32000, share: 27 },
      { label: "Housekeeping", value: 25000, share: 21 },
    ],
  },
  "30d": {
    activation: 78,
    revenue: 420000,
    responseMinutes: 11,
    satisfaction: 4.7,
    activeGuests: 186,
    trend: [32, 36, 43, 39, 51, 55, 49, 62, 59, 68, 72, 66, 78, 82],
    funnel: [
      { label: "Service views", value: 484 },
      { label: "Requests", value: 168 },
      { label: "Approved", value: 142 },
      { label: "Completed", value: 119 },
    ],
    services: [
      { label: "Airport pickup", value: 184000, share: 44 },
      { label: "Late checkout", value: 132000, share: 31 },
      { label: "Housekeeping", value: 104000, share: 25 },
    ],
  },
  "90d": {
    activation: 81,
    revenue: 1190000,
    responseMinutes: 10,
    satisfaction: 4.8,
    activeGuests: 548,
    trend: [29, 34, 38, 46, 42, 53, 57, 61, 58, 66, 71, 75, 73, 84],
    funnel: [
      { label: "Service views", value: 1438 },
      { label: "Requests", value: 512 },
      { label: "Approved", value: 438 },
      { label: "Completed", value: 376 },
    ],
    services: [
      { label: "Airport pickup", value: 512000, share: 43 },
      { label: "Late checkout", value: 369000, share: 31 },
      { label: "Housekeeping", value: 309000, share: 26 },
    ],
  },
};

export function buildTrendPath(values: number[], width = 620, height = 220) {
  if (values.length < 2) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  const spread = Math.max(1, max - min);
  return values.map((value, index) => {
    const x = (index / (values.length - 1)) * width;
    const y = height - ((value - min) / spread) * (height - 28) - 14;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
}

export function getConversion(snapshot: AnalyticsSnapshot) {
  const views = snapshot.funnel[0]?.value ?? 0;
  const completed = snapshot.funnel.at(-1)?.value ?? 0;
  return views ? Math.round((completed / views) * 100) : 0;
}
