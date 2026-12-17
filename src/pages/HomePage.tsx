import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import CountUp from '../components/home/CountUp'
import Diagnostic from '../components/home/Diagnostic'
import Hero from '../components/home/Hero'
import LogoBand from '../components/home/LogoBand'
import ProcessSteps from '../components/home/ProcessSteps'
import { SolutionList } from '../components/ui'
import { usePageTitle } from '../hooks/usePageTitle'
import { profilePath, profiles } from '../data/catalog'
import { OPEN_DIAGNOSTIC, type DiagnosticState } from '../lib/diagnostic'

export default function HomePage() {
  usePageTitle()
  const [finalEmail, setFinalEmail] = useState('')
  const location = useLocation()
  const navigate = useNavigate()
  // Si se llegó desde el nav de otra página, el diagnóstico arranca abierto.
  const [diagnostic, setDiagnostic] = useState(() => ({
    open: Boolean((location.state as DiagnosticState | null)?.openDiagnostic),
    email: '',
  }))
  const openDiagnostic = (email = '') => setDiagnostic({ open: true, email })
  const closeDiagnostic = useCallback(() => setDiagnostic((d) => ({ ...d, open: false })), [])

  // Botón «Diagnóstico gratis» del nav.
  useEffect(() => {
    const open = () => setDiagnostic({ open: true, email: '' })
    window.addEventListener(OPEN_DIAGNOSTIC, open)
    return () => window.removeEventListener(OPEN_DIAGNOSTIC, open)
  }, [])
  useEffect(() => {
    // Limpia el estado para que recargar o volver no lo reabra.
    if ((location.state as DiagnosticState | null)?.openDiagnostic) navigate(location.pathname, { replace: true, state: null })
  }, [location, navigate])

  const onFinalSubmit = (e: FormEvent) => {
    e.preventDefault()
    openDiagnostic(finalEmail)
  }

  return (
    <div className="bg-cream text-ink">
      {/* 1 · Hero */}
      <Hero />

      {/* 2 · Incubadoras */}
      <LogoBand />

      {/* 3 · Datos: uno arriba a la izquierda, el otro abajo a la derecha */}
      <section className="bg-ink py-20 text-cream md:py-28">
        <div className="container flex flex-col gap-16 md:gap-8">
          <div className="grid items-end gap-6 md:w-[62%] md:grid-cols-[auto_1fr] md:gap-10">
            <p className="font-display font-medium leading-[0.85] tracking-[-0.04em] text-coral">
              <span className="mb-3 block text-base font-normal tracking-normal text-cream/70">Solo el</span>
              <CountUp to={9} suffix=" %" className="text-[clamp(4.5rem,10vw,8rem)]" />
            </p>
            <div>
              <p className="max-w-[24ch] font-display text-[clamp(1.375rem,2.6vw,2rem)] leading-[1.15] tracking-[-0.02em]">
                de las empresas se siente muy preparada para conservar lo que sabe su gente.
              </p>
              <p className="mt-4 text-xs text-cream/60">Fuente: Deloitte, Global Human Capital Trends, 2020.</p>
            </div>
          </div>
          <div className="grid items-end gap-6 md:ml-auto md:w-[62%] md:grid-cols-[auto_1fr] md:gap-10">
            <p className="font-display font-medium leading-[0.85] tracking-[-0.04em] text-coral">
              <span className="mb-3 block text-base font-normal tracking-normal text-cream/70">Solo el</span>
              <CountUp to={47} suffix=" %" className="text-[clamp(4.5rem,10vw,8rem)]" />
            </p>
            <div>
              <p className="max-w-[24ch] font-display text-[clamp(1.375rem,2.6vw,2rem)] leading-[1.15] tracking-[-0.02em]">
                de los empleados sabe con claridad qué se espera de su trabajo.
              </p>
              <p className="mt-4 text-xs text-cream/60">Fuente: Gallup, encuesta a 17.660 empleados en EE. UU., 2025.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4 · Qué hacemos */}
      <section className="py-20 md:py-24">
        <div className="container">
          <span className="label">Gestión de procesos</span>
          <h2 className="heading-section mt-3 max-w-[22ch]">Ordenamos cómo trabaja tu empresa, <em>proceso por proceso.</em></h2>
          <ProcessSteps />
          <div className="mt-10 flex flex-wrap items-center gap-4 rounded-xl border border-ink/10 bg-cream-light p-6">
            <span className="font-display text-xl font-medium">¿Por dónde empezaría tu empresa?</span>
            <button type="button" className="btn btn-primary" onClick={() => openDiagnostic()}>Diagnóstico gratis</button>
          </div>
        </div>
      </section>

      {/* 5 · Soluciones */}
      <section id="soluciones" className="scroll-mt-24 border-t border-ink/10 bg-cream-light py-20 md:py-24">
        <div className="container">
          <span className="label">Soluciones</span>
          <h2 className="heading-section mb-9 mt-3">Empezá por <em>lo que necesitás hoy.</em></h2>
          <SolutionList />
        </div>
      </section>

      {/* 6 · Para quién */}
      <section className="border-t border-ink/10 py-20 md:py-24">
        <div className="container">
          <span className="label">Para quién</span>
          <h2 className="heading-section mt-3">Para quien lo vive <em>y para quien lo resuelve.</em></h2>
          <div className="mt-9 grid gap-4 md:grid-cols-2">
            {profiles.map((p) => (
              <Link
                key={p.id}
                to={profilePath(p)}
                className="rounded-lg border border-ink/10 bg-cream-light p-6 text-ink no-underline transition-shadow hover:shadow-md"
              >
                <h3 className="mb-2 font-display text-xl font-medium">{p.name}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink/70">{p.summary}</p>
                <span className="mt-4 block text-[0.9375rem] font-semibold">Ver cómo →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Diagnóstico gratis */}
      <section id="diagnostico" className="scroll-mt-16 bg-ink py-20 text-cream md:py-24">
        <div className="container grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div>
            <span className="label !text-cream/60">Diagnóstico gratis</span>
            <h2 className="heading-section mt-3">Empezá por saber <em>dónde estás.</em></h2>
            <p className="lead mt-4 !text-cream/70">
              Contanos de tu empresa en unas pocas preguntas y te contactamos para una charla de diagnóstico, sin costo.
            </p>
            <ul className="mt-6 grid gap-2.5 text-cream/90">
              {['Cómo trabaja hoy tu empresa y qué depende de pocas personas', 'Qué procesos conviene ordenar primero', 'Cómo seguir, con Proocess o por tu cuenta'].map((t) => (
                <li key={t}><span className="text-coral">→</span> {t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-xl border border-cream/10 bg-ink-soft p-6 sm:p-8">
            <h3 className="font-display text-2xl font-medium">Hacé el diagnóstico</h3>
            <p className="mb-5 mt-2 text-[0.9375rem] text-cream/70">6 preguntas. Después te escribimos para coordinar la charla.</p>
            <form onSubmit={onFinalSubmit} className="flex flex-col gap-2 rounded-md border border-cream/15 bg-cream/5 p-1.5 sm:flex-row">
              <label htmlFor="diagnostic-email" className="sr-only">Tu mail</label>
              <input
                id="diagnostic-email"
                type="email"
                autoComplete="email"
                placeholder="tu@empresa.com"
                value={finalEmail}
                onChange={(e) => setFinalEmail(e.target.value)}
                className="min-w-0 flex-1 bg-transparent px-3 py-3 text-base text-cream outline-none placeholder:text-cream/45 sm:py-0"
              />
              <button type="submit" className="btn btn-primary">Empezar</button>
            </form>
            <p className="mt-3.5 flex flex-wrap gap-4 text-[0.8125rem] text-cream/60">
              <span>Gratis</span><span>Sin compromiso</span>
            </p>
          </div>
        </div>
      </section>

      {diagnostic.open && <Diagnostic initialEmail={diagnostic.email} onClose={closeDiagnostic} />}
    </div>
  )
}
