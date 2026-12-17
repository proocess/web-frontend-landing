import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

// Número que cuenta desde 0 cuando aparece en pantalla.
// Hasta ese momento muestra el valor final, así quien lee rápido (o un buscador)
// nunca ve «0». Sin JS o con movimiento reducido se ve tal cual.
export default function CountUp({ to, suffix = '', className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useGSAP(() => {
    const el = ref.current
    if (!el) return
    gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
      const n = { v: 0 }
      const st = ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          el.textContent = `0${suffix}`
          gsap.to(n, {
            v: to,
            duration: 1.6,
            ease: 'power2.out',
            onUpdate: () => { el.textContent = `${Math.round(n.v)}${suffix}` },
          })
        },
      })
      return () => {
        st.kill()
        gsap.killTweensOf(n)
        el.textContent = `${to}${suffix}`
      }
    })
  }, { scope: ref })

  return () => { el.textContent = `${to}${suffix}` }
    })
  }, { scope: ref })

  return (
    <span ref={ref} className={className} aria-label={`${to}${suffix}`}>
      {to}{suffix}
    </span>
  )
}
