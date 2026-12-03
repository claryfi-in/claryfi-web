// Build-time prerendering runs the page components without a DOM. Animations
// that start hidden would otherwise ship as invisible copy (style="opacity:0")
// in the static HTML, so components skip their initial state while rendering
// on the server and animate normally once the client takes over.
export const isPrerender = typeof document === 'undefined'

export function initialState<T extends Record<string, unknown>>(value: T): T | false {
  return isPrerender ? false : value
}
