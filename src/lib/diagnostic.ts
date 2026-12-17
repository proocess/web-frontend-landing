// El diagnóstico vive en el inicio. Desde el nav se abre con un evento si ya estás ahí,
// o yendo al inicio con este estado de navegación si estás en otra página.
export const OPEN_DIAGNOSTIC = 'proocess:open-diagnostic'
// Opción del diagnóstico para consultores, implementadores y software factories.
export const CLIENT_OPTION = 'La empresa de un cliente'

export type DiagnosticState = { openDiagnostic?: boolean }

export function requestDiagnostic() {
  window.dispatchEvent(new Event(OPEN_DIAGNOSTIC))
}
