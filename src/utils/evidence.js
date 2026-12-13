const EXTERNAL_URL = /^https?:\/\//i;

/**
 * Resolves an evidence item to a safe href, or null when no real link exists.
 * Only absolute http(s) URLs and files in public/evidence/ are accepted, so a
 * placeholder can never render as a broken link.
 */
export function resolveEvidenceHref(item) {
  const url = item?.url?.trim();
  if (url && EXTERNAL_URL.test(url)) return url;

  const file = item?.file?.trim();
  if (file) return `${import.meta.env.BASE_URL}evidence/${encodeURIComponent(file)}`;

  return null;
}

/** Normalises one evidence entry and attaches its resolved href. */
export function normalizeEvidenceItem(item, index, owner) {
  const href = resolveEvidenceHref(item);
  return {
    id: item.id ?? `${owner?.id ?? 'general'}-evidence-${index + 1}`,
    type: item.type ?? 'document',
    label: item.label || '[Evidence description]',
    href,
    isExternal: Boolean(href && EXTERNAL_URL.test(href)),
    isAvailable: Boolean(href),
    project: owner ?? null,
  };
}
