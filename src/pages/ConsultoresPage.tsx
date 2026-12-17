import { useCallback, useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Diagnostic from '../components/home/Diagnostic'
import { CLIENT_OPTION } from '../lib/diagnostic'
import logoCream from '../assets/isologotipo-cream.svg'
import { usePageTitle } from '../hooks/usePageTitle'
import { DEMO_LINK } from '../data/catalog'

const pains = [
  {
    title: 'Agendas imposibles',
    body: 'Coordinar entrevistas con cada persona del cliente lleva semanas, y siempre falta alguien.',
  },
  {
    title: 'Lo que nadie dice',
    body: 'La gente cuenta el proceso ideal, no cómo lo hace de verdad. Los huecos aparecen cuando el proyecto ya arrancó.',
  },
  {
    title: 'Horas que no se cobran',
    body: 'Para presupuestar necesitás entender al cliente, y para entenderlo tenés que trabajar gratis antes de cerrar.',
  },
]

const comparison = [
  { stage: 'Entender quién hace qué', today: 'Reunión con el dueño y organigrama a mano', proocess: 'Una entrevista de mapeo arma el equipo, las áreas y de qué se ocupa cada uno' },
  { stage: 'Relevar cada proceso', today: 'Una reunión por persona, en tu agenda', proocess: 'Cada persona habla con Proocess cuando puede, en español, inglés o portugués' },
  { stage: 'Encontrar lo que falta', today: 'Repreguntar por mail semanas después', proocess: 'Proocess repregunta en el momento lo que no cierra' },
  { stage: 'Pasar en limpio', today: 'Horas de notas, audios y Excel', proocess: 'Diagramas BPMN y manual de procesos generados al terminar' },
  { stage: 'Presupuestar', today: 'Con información parcial', proocess: 'Con los procesos escritos y revisados' },
]

const audiences = [
  { title: 'Diagnóstico y mejora de procesos', body: 'Diagnósticos y planes de mejora sin semanas de relevamiento.' },
  { title: 'Desarrollo de software a medida', body: 'Requerimientos que salen de cómo trabaja el cliente, no de una sola reunión.' },
  { title: 'Implementación de ERP', body: 'Llegás a la parametrización sabiendo quién hace qué.' },
  { title: 'Certificación ISO', body: 'Los procesos documentados que la norma pide, desde la primera visita.' },
]

// ── Mockups de cada paso ────────────────────────────────────────────────────

function MockFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-ink/10 bg-cream-light p-5 shadow-sm" aria-hidden="true">
      <div className="mb-4 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="h-2 w-2 rounded-full bg-ink/15" />
        <span className="ml-2 text-xs font-medium text-ink/60">{title}</span>
      </div>
      {children}
    </div>
  )
}

function ClientMock() {
  const team = [
    { initials: 'MR', role: 'Operaciones', tint: 'bg-sky-soft' },
    { initials: 'LP', role: 'Administración', tint: 'bg-lavender-soft' },
    { initials: 'JG', role: 'Gerencia', tint: 'bg-sky-soft' },
  ]
  return (
    <MockFrame title="Cliente · Distribuidora Norte">
      <p className="text-sm font-semibold">Equipo mapeado</p>
      <ul className="mt-3 grid gap-2">
        {team.map((p) => (
          <li key={p.initials} className="flex items-center gap-3 rounded-md border border-ink/10 bg-cream px-3 py-2">
            <span className={`grid h-8 w-8 place-items-center rounded-full text-xs font-semibold ${p.tint}`}>{p.initials}</span>
            <span className="text-sm">{p.role}</span>
          </li>
        ))}
      </ul>
    </MockFrame>
  )
}

function InviteMock() {
  const people = [
    { name: 'Marina R.', status: 'Respondió', done: true },
    { name: 'Lucas P.', status: 'En curso', done: false },
    { name: 'Julia G.', status: 'Invitada', done: false },
  ]
  return (
    <MockFrame title="Entrevistas">
      <ul className="grid gap-2">
        {people.map((p) => (
          <li key={p.name} className="flex items-center justify-between rounded-md border border-ink/10 bg-cream px-3 py-2.5 text-sm">
            <span>{p.name}</span>
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.done ? 'bg-sky-soft' : 'bg-lavender-soft'}`}>{p.status}</span>
          </li>
        ))}
      </ul>
    </MockFrame>
  )
}

function InterviewMock() {
  return (
    <MockFrame title="Entrevista · Lucas P.">
      <div className="grid gap-2.5 text-sm">
        <p className="max-w-[85%] rounded-md rounded-tl-none bg-sky-soft px-3 py-2">¿Qué pasa cuando un pedido llega fuera de horario?</p>
        <p className="ml-auto max-w-[85%] rounded-md rounded-tr-none bg-lavender-soft px-3 py-2">Queda en cola y lo toma el primero que entra al turno.</p>
        <p className="max-w-[85%] rounded-md rounded-tl-none bg-sky-soft px-3 py-2">¿Y si es urgente, quién decide?</p>
      </div>
    </MockFrame>
  )
}

function DeliveryMock() {
  const items = ['Mapa de procesos', 'Diagramas BPMN por rol', 'Manual de cada proceso']
  return (
    <MockFrame title="Relevamiento · Distribuidora Norte">
      <ul className="grid gap-2 text-sm">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-2.5 rounded-md border border-ink/10 bg-cream px-3 py-2.5">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-sky-soft text-[0.6875rem] font-bold">✓</span>
            {i}
          </li>
        ))}
      </ul>
    </MockFrame>
  )
}

const steps = [
  {
    title: 'Cargás lo esencial. Proocess se encarga del resto.',
    body: 'Cargás la información básica de tu cliente y Proocess arranca con una entrevista de mapeo al dueño o al responsable: quiénes son, de qué se ocupa cada uno y qué queda afuera.',
    visual: <ClientMock />,
  },
  {
    title: 'Su equipo cuenta cómo trabaja.',
    body: 'Cada persona hace su entrevista con Proocess a su ritmo, desde la compu. Vos no coordinás agendas ni tenés que estar en cada charla.',
    visual: <InviteMock />,
  },
  {
    title: 'Proocess repregunta y arma los procesos.',
    body: 'Mientras responden, Proocess pide lo que falta y genera el diagrama BPMN y el manual de cada proceso, con tareas y responsables.',
    visual: <InterviewMock />,
  },
  {
    title: 'Lo usás en tu entrega.',
    body: 'Revisás, ajustás y lo usás para presupuestar, diseñar el sistema o armar el plan de mejora. También lo podés entregar al cliente como parte del servicio.',
    visual: <DeliveryMock />,
  },
]

// ── Página ──────────────────────────────────────────────────────────────────

export default function ConsultoresPage() {
  usePageTitle('Para consultores')
  const [diagnosticOpen, setDiagnosticOpen] = useState(false)
  const openDiagnostic = () => setDiagnosticOpen(true)
  const closeDiagnostic = useCallback(() => setDiagnosticOpen(false), [])

  const ctas = (dark = false) => (
    <div className="flex flex-wrap gap-3">
      <button type="button" className="btn btn-primary" onClick={openDiagnostic}>Probalo ahora</button>
      <Link to={DEMO_LINK} className={`btn ${dark ? 'btn-ghost' : 'btn-outline'}`}>Agendá una demo</Link>
    </div>
  )

  return (
    <div className="bg-cream text-ink">
      {/* 1 · Hero */}
      <section className="pb-16 pt-32 md:pb-20 md:pt-40">
        <div className="container">
          <span className="label">Para consultores e implementadores</span>
          <h1 className="heading-page mt-3 max-w-[20ch]">
            Llegá a la primera reunión <em>con los procesos ya escritos.</em>
          </h1>
          <p className="lead mt-5">
            Proocess entrevista a cada persona del equipo de tu cliente, a su ritmo y sin que tengas que estar. Vos recibís el mapa del equipo, los diagramas BPMN y el manual de cada proceso, listos para presupuestar y diseñar.
          </p>
          <p className="mt-8 font-display text-xl font-medium">Probalo con tu próximo cliente.</p>
          <div className="mt-4">{ctas()}</div>
        </div>
      </section>

      {/* 2 · El problema */}
      <section className="border-t border-ink/10 bg-cream-light py-20 md:py-24">
        <div className="container">
          <span className="label">El problema</span>
          <h2 className="heading-section mt-3 max-w-[24ch]">El relevamiento se come <em>el margen del proyecto.</em></h2>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {pains.map((p) => (
              <div key={p.title} className="rounded-lg border border-ink/10 bg-cream p-6">
                <h3 className="mb-2 font-display text-xl font-medium leading-tight">{p.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink/70">{p.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-[60ch] text-[1.0625rem] text-ink/70">
            Y después todo eso queda en tu cuaderno, en audios y en un Excel que nadie más puede leer.
          </p>
        </div>
      </section>

      {/* 3 · Antes y después */}
      <section className="bg-ink py-20 text-cream md:py-24">
        <div className="container">
          <span className="label !text-cream/60">Cómo acorta el discovery</span>
          <h2 className="heading-section mt-3 max-w-[24ch]">Vos hacés el análisis. <em>Proocess hace las entrevistas.</em></h2>
          <div className="mt-9 overflow-hidden rounded-lg border border-cream/10">
            <div className="hidden grid-cols-[1fr_1.2fr_1.4fr] items-center gap-6 bg-ink-soft px-6 py-3.5 text-[0.8125rem] font-semibold uppercase tracking-[0.06em] text-cream/60 md:grid">
              <span>Etapa</span>
              <span>Hoy</span>
              <span className="flex items-center"><img src={logoCream} alt="Con Proocess" className="h-9 w-auto" /></span>
            </div>
            {comparison.map((row) => (
              <div key={row.stage} className="grid gap-2 border-t border-cream/10 px-6 py-5 first:border-t-0 md:grid-cols-[1fr_1.2fr_1.4fr] md:gap-6 md:first:border-t">
                <span className="font-display text-lg font-medium leading-tight">{row.stage}</span>
                <span className="text-[0.9375rem] text-cream/60">
                  <span className="mr-1.5 font-semibold text-cream/50 md:hidden">Hoy:</span>{row.today}
                </span>
                <span className="text-[0.9375rem] text-cream">
                  <span className="mr-1.5 font-semibold text-coral md:hidden">Con Proocess:</span>{row.proocess}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4 · Cómo funciona */}
      <section className="py-20 md:py-24">
        <div className="container">
          <span className="label">Cómo funciona</span>
          <h2 className="heading-section mt-3">De la primera llamada <em>al relevamiento listo.</em></h2>
          <ol className="mt-12 grid gap-14 md:gap-16">
            {steps.map((s, i) => (
              <li key={s.title} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <span className="mb-2.5 block text-[0.8125rem] font-semibold text-ink/60">0{i + 1}</span>
                  <h3 className="font-display text-2xl font-medium leading-tight tracking-[-0.01em]">{s.title}</h3>
                  <p className="mt-3 max-w-[48ch] text-[1.0625rem] leading-relaxed text-ink/70">{s.body}</p>
                </div>
                <div className={i % 2 === 1 ? 'md:order-1' : ''}>{s.visual}</div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5 · Para quién */}
      <section className="border-t border-ink/10 bg-cream-light py-20 md:py-24">
        <div className="container">
          <span className="label">Para quién</span>
          <h2 className="heading-section mt-3 max-w-[26ch]">Cualquier proyecto que empieza por entender <em>cómo trabaja el cliente.</em></h2>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audiences.map((a) => (
              <div key={a.title} className="rounded-lg border border-ink/10 bg-cream p-6">
                <h3 className="mb-2 font-display text-xl font-medium leading-tight">{a.title}</h3>
                <p className="text-[0.9375rem] leading-relaxed text-ink/70">{a.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 · Banda final */}
      <section className="bg-ink py-16 text-cream md:py-20">
        <div className="container flex flex-wrap items-center justify-between gap-6">
          <h2 className="heading-section max-w-[22ch]">Tu próximo discovery empieza con los procesos <em>ya escritos.</em></h2>
          {ctas(true)}
        </div>
      </section>

      {diagnosticOpen && (
        <Diagnostic initialEmail="" initialAnswers={{ para: CLIENT_OPTION }} onClose={closeDiagnostic} />
      )}
    </div>
  )
}
