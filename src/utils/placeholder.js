const PLACEHOLDER_SEGMENT = /(\[[^\]]+\])/;

/** True when the value is empty or entirely a bracketed placeholder. */
export function isPlaceholder(value) {
  if (value == null) return true;
  const text = String(value).trim();
  return text === '' || /^\[[^\]]*\]$/.test(text);
}

/** True when the value carries real content (not empty, not a placeholder). */
export const hasContent = (value) => !isPlaceholder(value);

/**
 * Splits text into ordered segments so bracketed parts can be styled
 * separately: "[DATE] — Present" → [{text:'[DATE]',placeholder:true}, …].
 */
export function splitPlaceholders(value) {
  return String(value ?? '')
    .split(PLACEHOLDER_SEGMENT)
    .filter(Boolean)
    .map((text) => ({ text, placeholder: PLACEHOLDER_SEGMENT.test(text) }));
}
