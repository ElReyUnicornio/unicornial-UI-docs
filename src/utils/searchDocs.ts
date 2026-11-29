import type { SearchEntry } from "../types/search";

// "date picker", "date-picker" and "DatePicker" are the same search
const normalize = (text: string) => text.toLowerCase().replace(/[\s.\-_()]/g, "");

/** Matches ordered by where the query appears: name first, then other names, then the text. */
export function searchDocs(entries: SearchEntry[], query: string) {
  const needle = normalize(query);
  if (!needle) return entries;
  const rank = ({ label, keywords, description, section }: SearchEntry) => {
    if (normalize(label).startsWith(needle)) return 0;
    if (normalize(label).includes(needle)) return 1;
    if (keywords.split(" ").some((word) => normalize(word).includes(needle))) return 2;
    if (normalize(`${description} ${section}`).includes(needle)) return 3;
    return -1;
  };
  return entries
    .map((entry) => ({ entry, score: rank(entry) }))
    .filter(({ score }) => score >= 0)
    .sort((a, b) => a.score - b.score)
    .map(({ entry }) => entry);
}
