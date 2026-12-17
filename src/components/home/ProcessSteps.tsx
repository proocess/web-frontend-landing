import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { StatusBadge } from '../ui'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    tag: '01 · Mapear',
    title: 'Primero, el mapa completo.',
    body: 'Arrancamos por tu equipo: quién está, de qué se ocupa cada persona y qué procesos sostienen la empresa.',
    points: ['Personas, roles y áreas', 'Mapa de procesos de la empresa', 'Responsable de cada proceso'],
  },
  {
    tag: '02 · Documentar',
    title: 'Cada responsable cuenta lo suyo.',
    body: 'Una IA entrevista a cada persona a su ritmo, pregunta lo que falta y deja el manual escrito.',
    points: ['Manual de cada proceso, editable', 'Diagramas con los roles como carriles', 'Sin saber de BPMN'],
  },
  {
    tag: '03 · Mejorar',
    title: 'Después, que se cumpla y mejore.',
    body: 'Que cada persona sepa qué hacer en el día a día y que puedas ver cómo se trabaja de verdad.',
    status: 'En desarrollo',
  },
]

// ── Diagrama BPMN de ejemplo ────────────────────────────────────────────────
// Carriles = roles (Mapear), tareas y flujo (Documentar), tiempos (Mejorar).

const W = 600
const H = 440
const LANE_X = 20
const FLOW_X = 124
const lanes = [
  { role: 'Operaciones', person: 'MR', tint: '#C7E7F2' },
  { role: 'Administración', person: 'LP', tint: '#E9E1FF' },
  { role: 'Gerencia', person: 'JG', tint: '#C7E7F2' },
]
const LANE_H = (H - 40) / lanes.length
const laneY = (i: number) => 20 + i * LANE_H
const mid = (i: number) => laneY(i) + LANE_H / 2

const TW = 108
const TH = 44
const tasks = [
  { id: 'a', label: 'Pedir compra', cx: 238, cy: mid(0), time: '15 min' },
  { id: 'b', label: 'Revisar pedido', cx: 238, cy: mid(1), time: '1 h' },
  { id: 'c', label: 'Aprobar compra', cx: 440, cy: mid(2), time: '3 días', slow: true },
  { id: 'd', label: 'Emitir orden', cx: 440, cy: mid(1), time: '30 min' },
]
const t = Object.fromEntries(tasks.map((k) => [k.id, k]))
const gateway = { cx: 340, cy: mid(1), r: 19 }
const start = { cx: 150, cy: mid(0), r: 11 }
const end = { cx: 542, cy: mid(1), r: 11 }

type Pt = [number, number]
const flows: { pts: Pt[]; label?: { text: string; x: number; y: number } }[] = [
  { pts: [[start.cx + start.r, start.cy], [t.a.cx - TW / 2, t.a.cy]] },
  { pts: [[t.a.cx, t.a.cy + TH / 2], [t.b.cx, t.b.cy - TH / 2]] },
  { pts: [[t.b.cx + TW / 2, t.b.cy], [gateway.cx - gateway.r, gateway.cy]] },
  { pts: [[gateway.cx, gateway.cy + gateway.r], [gateway.cx, t.c.cy], [t.c.cx - TW / 2, t.c.cy]], label: { text: 'Supera el monto', x: gateway.cx + 7, y: gateway.cy + 46 } },
  { pts: [[gateway.cx + gateway.r, gateway.cy], [t.d.cx - TW / 2, t.d.cy]], label: { text: 'No', x: gateway.cx + 26, y: gateway.cy - 7 } },
  { pts: [[t.c.cx, t.c.cy - TH / 2], [t.d.cx, t.d.cy + TH / 2]] },
  { pts: [[t.d.cx + TW / 2, t.d.cy], [end.cx - end.r, end.cy]] },
]

function head([x1, y1]: Pt, [x2, y2]: Pt) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const s = 7
  const p = (da: number): string => `${x2 - s * Math.cos(a + da)},${y2 - s * Math.sin(a + da)}`
  return `M${x2},${y2} L${p(0.45)} L${p(-0.45)} Z`
}

function BpmnDiagram() {
  const ink = '#1A1E23'
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label="Diagrama de ejemplo del proceso Aprobación de compras, con tres roles: Operaciones, Administración y Gerencia.">
      {/* Carriles */}
      {lanes.map((l, i) => (
        <g key={l.role} data-bpmn="lane">
          <rect x={LANE_X} y={laneY(i)} width={W - 40} height={LANE_H} fill="#FFFCFA" stroke={ink} strokeOpacity={0.12} />
          <rect x={LANE_X} y={laneY(i)} width={FLOW_X - LANE_X - 14} height={LANE_H} fill="#F7F5F2" stroke={ink} strokeOpacity={0.12} />
          <circle cx={LANE_X + 45} cy={mid(i) - 12} r={15} fill={l.tint} />
          <text x={LANE_X + 45} y={mid(i) - 8} textAnchor="middle" fontSize="11" fontWeight="600" fill={ink}>{l.person}</text>
          <text x={LANE_X + 45} y={mid(i) + 20} textAnchor="middle" fontSize="10.5" fontWeight="500" fill={ink} fillOpacity={0.7}>{l.role}</text>
        </g>
      ))}

      {/* Flujo */}
      {flows.map((f, i) => (
        <g key={i} data-bpmn="flow">
          <path data-bpmn="line" d={`M${f.pts.map((p) => p.join(',')).join(' L')}`} fill="none" stroke={ink} strokeOpacity={0.55} strokeWidth={1.4} />
          <path data-bpmn="head" d={head(f.pts[f.pts.length - 2], f.pts[f.pts.length - 1])} fill={ink} fillOpacity={0.55} />
          {f.label && <text data-bpmn="head" x={f.label.x} y={f.label.y} fontSize="10" fill={ink} fillOpacity={0.6}>{f.label.text}</text>}
        </g>
      ))}

      <circle data-bpmn="node" cx={start.cx} cy={start.cy} r={start.r} fill="#FFFCFA" stroke={ink} strokeWidth={1.5} />
      <circle data-bpmn="node" cx={end.cx} cy={end.cy} r={end.r} fill="#FFFCFA" stroke={ink} strokeWidth={3.5} />
      <g data-bpmn="node">
        <path d={`M${gateway.cx},${gateway.cy - gateway.r} L${gateway.cx + gateway.r},${gateway.cy} L${gateway.cx},${gateway.cy + gateway.r} L${gateway.cx - gateway.r},${gateway.cy} Z`} fill="#FFFCFA" stroke={ink} strokeWidth={1.5} />
        <path d={`M${gateway.cx - 6},${gateway.cy - 6} L${gateway.cx + 6},${gateway.cy + 6} M${gateway.cx + 6},${gateway.cy - 6} L${gateway.cx - 6},${gateway.cy + 6}`} stroke={ink} strokeWidth={1.8} />
      </g>
      {tasks.map((k) => (
        <g key={k.id} data-bpmn="node">
          <rect data-bpmn={k.slow ? 'slow-box' : undefined} x={k.cx - TW / 2} y={k.cy - TH / 2} width={TW} height={TH} rx={8} fill="#FFFCFA" stroke={k.slow ? '#F95068' : ink} strokeOpacity={k.slow ? 1 : 0.4} strokeWidth={k.slow ? 2 : 1.4} />
          <text x={k.cx} y={k.cy + 4} textAnchor="middle" fontSize="11.5" fontWeight="500" fill={ink}>{k.label}</text>
        </g>
      ))}

      {/* Tiempos */}
      {tasks.map((k) => {
        const w = k.slow ? 58 : 50
        return (
          <g key={k.id} data-bpmn="metric">
            <rect x={k.cx + TW / 2 - w + 6} y={k.cy - TH / 2 - 11} width={w} height={20} rx={10} fill={k.slow ? '#F95068' : '#E9E1FF'} />
            <text x={k.cx + TW / 2 - w / 2 + 6} y={k.cy - TH / 2 + 3} textAnchor="middle" fontSize="10.5" fontWeight="600" fill={k.slow ? '#FFFCFA' : ink}>{k.time}</text>
          </g>
        )
      })}
      <text data-bpmn="metric" x={t.c.cx} y={t.c.cy + TH / 2 + 20} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#E63B54">Acá se frena el proceso</text>
    </svg>
  )
}

const captions = ['Roles y responsables', 'Proceso documentado', 'Tiempos y mejoras']

export default function ProcessSteps() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const lines = q('[data-bpmn="line"]') as unknown as SVGPathElement[]
    lines.forEach((l) => {
      const len = l.getTotalLength()
      l.style.strokeDasharray = `${len}`
      l.dataset.len = `${len}`
    })

    // El diagrama se arma por partes. Sin JS o con movimiento reducido se ve completo.
    const build = () => {
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
      tl.addLabel('mapear')
        .from(q('[data-bpmn="lane"]'), { opacity: 0, x: -16, stagger: 0.15, duration: 0.5 })
        .addLabel('documentar', '+=0.35')
        .from(q('[data-bpmn="node"]'), { opacity: 0, scale: 0.85, transformOrigin: '50% 50%', stagger: 0.08, duration: 0.35 }, 'documentar')
        .fromTo(lines, { strokeDashoffset: (_: number, el: SVGPathElement) => Number(el.dataset.len) }, { strokeDashoffset: 0, stagger: 0.08, duration: 0.4, ease: 'none' }, 'documentar+=0.15')
        .from(q('[data-bpmn="head"]'), { opacity: 0, stagger: 0.08, duration: 0.2 }, 'documentar+=0.45')
        .addLabel('mejorar', '+=0.35')
        .from(q('[data-bpmn="metric"]'), { opacity: 0, y: 6, stagger: 0.1, duration: 0.35 }, 'mejorar')
        .from(q('[data-bpmn="slow-box"]'), { stroke: '#1A1E23', strokeOpacity: 0.4, strokeWidth: 1.4, duration: 0.3 }, 'mejorar+=0.3')
        .to({}, { duration: 0.3 })
      return tl
    }

    const caption = q('[data-caption]')[0] as HTMLElement | undefined
    const setStep = (i: number) => {
      q('[data-step]').forEach((el, k) => el.classList.toggle('is-active', k === i))
      if (caption) caption.textContent = captions[i]
    }

    const mm = gsap.matchMedia()

    // Escritorio: el diagrama queda fijo y se arma con el scroll de los pasos.
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      root.current?.classList.add('steps-animated')
      const tl = build()
      ScrollTrigger.create({
        animation: tl,
        trigger: q('[data-steps]')[0],
        start: 'top 65%',
        end: 'bottom 75%',
        scrub: 0.6,
      })
      q('[data-step]').forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 60%',
          onToggle: (self) => { if (self.isActive) setStep(i) },
        })
      })
      setStep(0)
      return () => {
        root.current?.classList.remove('steps-animated')
        lines.forEach((l) => { l.style.strokeDashoffset = '0' })
      }
    })

    // Móvil: el diagrama arriba, se arma una vez al aparecer.
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = build()
      tl.pause()
      ScrollTrigger.create({ trigger: q('[data-diagram]')[0], start: 'top 75%', once: true, onEnter: () => tl.timeScale(1.4).play() })
      if (caption) caption.textContent = 'Aprobación de compras'
    })
  }, { scope: root })

  return (
    <div ref={root} className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div className="lg:order-2">
        <figure data-diagram className="m-0 rounded-xl border border-ink/10 bg-cream-light p-4 shadow-lg sm:p-6 lg:sticky lg:top-[max(6rem,calc(50vh-16rem))]">
          <figcaption className="mb-3 flex justify-between gap-4 text-[0.8125rem] text-ink/60">
            <span data-caption className="font-semibold text-ink">Aprobación de compras</span>
            <span>Ejemplo ilustrativo</span>
          </figcaption>
          <BpmnDiagram />
        </figure>
      </div>

      <div data-steps className="lg:order-1">
        {steps.map((s) => (
          <div key={s.tag} data-step className="process-step border-t border-ink/10 py-10 lg:flex lg:min-h-[62vh] lg:flex-col lg:justify-center lg:py-16">
            <span className="text-xs font-bold uppercase tracking-[0.08em] text-coral">{s.tag}</span>
            <h3 className="mb-3.5 mt-2.5 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-medium leading-[1.12] tracking-[-0.02em]">{s.title}</h3>
            <p className="max-w-[46ch] text-ink/70">{s.body}</p>
            {s.points && (
              <ul className="mt-4 grid gap-2">
                {s.points.map((p) => <li key={p}>✓ {p}</li>)}
              </ul>
            )}
            {s.status && <div className="mt-4"><StatusBadge available={false}>{s.status}</StatusBadge></div>}
          </div>
        ))}
      </div>
    </div>
  )
}
