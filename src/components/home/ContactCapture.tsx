import { useState, type FormEvent } from 'react'
import { sendLead } from '../../lib/leads'

type Props = {
  // Avisa cuando la persona apunta o escribe en el campo: el hero enciende el logo.
  onEngage?: (engaged: boolean) => void
  onSent?: () => void
}

// Campo de mail del hero oscuro: deja el contacto y listo, sin cuestionario.
export default function ContactCapture({ onEngage, onSent }: Props) {
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await sendLead({ source: 'Inicio', email, website })
      setStatus('sent')
      onSent?.()
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <p role="status" className="mt-8 inline-block rounded-md border border-cream/15 bg-cream/5 px-4 py-2.5 text-[0.9375rem] text-cream">
        <span className="text-coral">✓</span> Gracias. Te vamos a escribir a <b>{email}</b>.
      </p>
    )
  }

  return (
    <>
      <form
        onSubmit={onSubmit}
        onMouseEnter={() => onEngage?.(true)}
        onMouseLeave={(e) => { if (!e.currentTarget.contains(document.activeElement)) onEngage?.(false) }}
        onFocus={() => onEngage?.(true)}
        onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) onEngage?.(false) }}
        className="mt-8 flex max-w-[520px] flex-col gap-2 rounded-md border border-cream/15 bg-cream/5 p-1.5 transition-colors focus-within:border-cream/30 sm:flex-row"
      >
        <label htmlFor="hero-email" className="sr-only">Tu mail</label>
        <input
          id="hero-email"
          type="email"
          required
          autoComplete="email"
          placeholder="tu@empresa.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-cream outline-none placeholder:text-cream/45 sm:py-0"
        />
        {/* Campo trampa para bots: no se ve ni se puede enfocar. */}
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="absolute -left-[9999px] h-px w-px opacity-0"
        />
        <button type="submit" disabled={status === 'sending'} className="btn btn-primary disabled:opacity-70">
          {status === 'sending' ? 'Enviando…' : 'Quiero que me contacten'}
        </button>
      </form>
      <p className="mt-3 text-[0.8125rem] text-cream/60">
        {status === 'error' ? 'No pudimos enviarlo. Probá de nuevo en un momento.' : 'Dejanos tu mail y te escribimos.'}
      </p>
    </>
  )
}
