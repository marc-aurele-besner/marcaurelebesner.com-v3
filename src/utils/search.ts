/** Lower case, without accents, so "aurele" finds "Aurèle". */
const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

/** True when every word of the query appears somewhere in the text. */
export function matchesQuery(query: string, text: string): boolean {
  const haystack = normalize(text);
  return normalize(query)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

/** Matching entries; those that match on the title come first, in their original order. */
export function searchEntries<T extends { kind: string; title: string; text: string }>(entries: readonly T[], query: string): T[] {
  const hits = entries.filter((e) => matchesQuery(query, `${e.kind} ${e.title} ${e.text}`));
  if (!query.trim()) return hits;
  const byTitle = hits.filter((e) => matchesQuery(query, e.title));
  return [...byTitle, ...hits.filter((e) => !byTitle.includes(e))];
}
