// Los contactos van a svc-users-python (POST /api/v1/leads), que le avisa al equipo por SMTP2GO.
// Usa la misma variable que ya apunta a ese servicio en Coolify, fijada en el build.
// Ejemplo: VITE_AUTH_BASE_URL=https://users.proocess.com/api/v1
const AUTH_BASE_URL = (import.meta.env.VITE_AUTH_BASE_URL ?? '').replace(/\/+$/, '')

export type Lead = {
  source: 'Inicio' | 'Diagnóstico'
  email: string
  name?: string
  company?: string
  teamSize?: string
  // Resumen legible de todas las respuestas del diagnóstico.
  message?: string
  // Campo trampa: el formulario lo oculta, así que solo lo completan los bots.
  website?: string
}

// Avisa a Proocess de un contacto nuevo. A quien completa no le llega ningún mail.
export async function sendLead(lead: Lead) {
  if (!AUTH_BASE_URL) throw new Error('Falta VITE_AUTH_BASE_URL')

  const response = await fetch(`${AUTH_BASE_URL}/leads`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      source: lead.source,
      email: lead.email,
      name: lead.name || undefined,
      company: lead.company || undefined,
      team_size: lead.teamSize || undefined,
      message: lead.message || undefined,
      website: lead.website || undefined,
    }),
  })
  if (!response.ok) throw new Error(`No se pudo enviar el contacto (${response.status})`)
}
