/** The 3D tour needs WebGL2. Add ?2d to the address to preview the fallback. */
export function canRender3D() {
  if (new URLSearchParams(window.location.search).has('2d')) return false;
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    context?.getExtension('WEBGL_lose_context')?.loseContext();
    return Boolean(context);
  } catch {
    return false;
  }
}
