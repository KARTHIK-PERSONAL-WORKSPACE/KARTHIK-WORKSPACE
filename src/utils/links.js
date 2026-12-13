/** Shareable URL for one project (opens its detail panel). */
export const projectUrl = (id) => `${window.location.origin}${window.location.pathname}#${id}`;

/** Copies text to the clipboard. Resolves true on success, false otherwise. */
export async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
