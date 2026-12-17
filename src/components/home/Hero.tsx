import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import ContactCapture from './ContactCapture'
import LogoAnimation from './LogoAnimation'

export default function Hero() {
  const root = useRef<HTMLElement>(null)
  const [engaged, setEngaged] = useState(false)
  const [sent, setSent] = useState(false)

  useGSAP(() => {
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-hero-in]', { y: 24, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, delay: 0.1 })
      gsap.from('[data-hero-art]', { opacity: 0, scale: 0.97, duration: 1.2, ease: 'power2.out', delay: 0.25 })
    })
  }, { scope: root })

  return (
    <section ref={root} className="relative overflow-hidden bg-ink pb-16 pt-28 text-cream md:pb-24 md:pt-36">
      {/* Halo coral muy tenue detrás de la animación. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-10%] top-[5%] h-[80%] w-[60%]"
        style={{ background: 'radial-gradient(ellipse at 60% 40%, rgba(var(--color-primary-rgb), 0.10) 0%, transparent 62%)' }}
      />
      <div className="container relative grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <span data-hero-in className="label !text-cream/60">Gestión de procesos para empresas que crecen</span>
          <h1 data-hero-in className="heading-page mt-5 max-w-[15ch] text-cream">
            Cuando los procesos están claros, <em>el trabajo fluye.</em>
          </h1>
          <p data-hero-in className="lead mt-6 max-w-[46ch] !text-cream/70">
            Proocess ayuda a ordenar cómo trabaja tu empresa: quién hace qué, cómo y con qué criterio.
          </p>
          <div data-hero-in>
            <ContactCapture onEngage={setEngaged} onSent={() => setSent(true)} />
          </div>
        </div>

        <div data-hero-art className="mx-auto aspect-[4/3] w-full max-w-[520px] rounded-xl border border-cream/10 lg:aspect-[4/5] lg:max-w-none">
          <LogoAnimation pressed={engaged} locked={sent} />
        </div>
      </div>
    </section>
  )
}
