const WORK_TYPE_LABELS = {
  remote: "Remote",
  onsite: "On-site",
  hybrid: "Hybrid",
} as const;

export type WorkType = keyof typeof WORK_TYPE_LABELS;

/** Display label for a work type; unknown values pass through unchanged. */
export function workTypeLabel(type: string): string {
  return WORK_TYPE_LABELS[type as WorkType] ?? type;
}

/** True when the location string already says the same thing as the work type ("Remote" + remote). */
export function locationRepeatsType(location: string, type: string): boolean {
  return location.trim().toLowerCase() === type.trim().toLowerCase();
}

/** "Montreal, Quebec, Canada · Remote", or just "Remote" when both say the same. */
export function formatLocation(location: string, type: string): string {
  const label = workTypeLabel(type);
  return locationRepeatsType(location, type) ? label : `${location} · ${label}`;
}
