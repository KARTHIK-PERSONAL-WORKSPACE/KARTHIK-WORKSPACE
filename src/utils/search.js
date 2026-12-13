/** Lower-cases and strips diacritics so "flödet" matches "flodet". */
export function normalizeText(value) {
  return String(value ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

/** Every whitespace-separated term in the query must occur in the haystack. */
export function matchesQuery(haystack, query) {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  return terms.every((term) => haystack.includes(term));
}
