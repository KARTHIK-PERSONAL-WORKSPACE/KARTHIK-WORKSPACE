const ISO_DATE = /^\d{4}-\d{2}(-\d{2})?$/;

/** Parses 'YYYY-MM' or 'YYYY-MM-DD'; returns null for anything else. */
export function parseIsoDate(value) {
  if (typeof value !== 'string' || !ISO_DATE.test(value.trim())) return null;
  const [year, month, day = 1] = value.trim().split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return Number.isNaN(date.getTime()) ? null : date;
}

/** 'March 2023' for ISO input; returns non-ISO input unchanged (placeholders). */
export function formatMonthYear(value) {
  const date = parseIsoDate(value);
  if (!date) return value;
  return date.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
}

/**
 * Whole years and months between an ISO start date and now.
 * Returns null when the start date is not a valid ISO date.
 */
export function experienceDuration(start, now = new Date()) {
  const from = parseIsoDate(start);
  if (!from || from > now) return null;
  const totalMonths =
    (now.getFullYear() - from.getFullYear()) * 12 + (now.getMonth() - from.getMonth());
  return { years: Math.floor(totalMonths / 12), months: totalMonths % 12 };
}

/** Compact label: '2 yrs 4 mos', '8 mos'. */
export function formatDuration(duration) {
  if (!duration) return null;
  const { years, months } = duration;
  const parts = [];
  if (years) parts.push(`${years} yr${years === 1 ? '' : 's'}`);
  if (months || !years) parts.push(`${months} mo${months === 1 ? '' : 's'}`);
  return parts.join(' ');
}
