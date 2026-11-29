/** Reads a colour from tokens.css so 3D effects share the UI palette. */
export function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}
