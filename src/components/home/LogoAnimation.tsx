import { useEffect, useRef } from 'react'
import gsap from 'gsap'

// Animación del logo de la landing anterior: una mano toca la sinapsis y se enciende en coral.
// Los cuadros salen del video original, recortados y en WebP (≈0,7 MB en total).
const FRAME_COUNT = 43
const frameSrc = (i: number) => `/frames/logo-${String(i).padStart(2, '0')}.webp`

type Props = {
  // Se enciende mientras la persona pasa el mouse o escribe en el campo de mail.
  pressed: boolean
  // Después de enviar el mail queda encendida.
  locked: boolean
}

export default function LogoAnimation({ pressed, locked }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const framesRef = useRef<HTMLImageElement[]>([])
  const proxy = useRef({ frame: 0 })
  const tween = useRef<gsap.core.Tween | null>(null)

  function draw() {
    const canvas = canvasRef.current
    const img = framesRef.current[Math.round(proxy.current.frame)]
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !img?.complete || !img.naturalWidth) return
    const { width: cw, height: ch } = canvas
    // object-fit: cover, anclado arriba para que la tecla nunca se corte.
    const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight)
    const w = img.naturalWidth * scale
    const h = img.naturalHeight * scale
    ctx.clearRect(0, 0, cw, ch)
    ctx.drawImage(img, (cw - w) / 2, 0, w, h)
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    framesRef.current = Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => { if (Math.round(proxy.current.frame) === i) draw() }
      img.src = frameSrc(i)
      return img
    })

    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(canvas.clientWidth * dpr)
      canvas.height = Math.round(canvas.clientHeight * dpr)
      draw()
    })
    ro.observe(canvas)

    tween.current = gsap.to(proxy.current, {
      frame: FRAME_COUNT - 1,
      duration: 1.4,
      ease: 'none',
      paused: true,
      snap: { frame: 1 },
      onUpdate: draw,
    })

    return () => {
      ro.disconnect()
      tween.current?.kill()
    }
  }, [])

  // Escritorio: sigue al mouse o al foco. En pantallas táctiles se enciende sola al verse.
  useEffect(() => {
    const t = tween.current
    const canvas = canvasRef.current
    if (!t || !canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches

    if (reduced) {
      t.progress(fine && !(pressed || locked) ? 0 : 1).pause()
      return
    }
    if (fine) {
      if (pressed || locked) t.play()
      else t.reverse()
      return
    }

    let timer: ReturnType<typeof setTimeout>
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      timer = setTimeout(() => t.play(), 400)
      io.disconnect()
    }, { threshold: 0.4 })
    io.observe(canvas)
    return () => { io.disconnect(); clearTimeout(timer) }
  }, [pressed, locked])

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#010102]" aria-hidden="true">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {/* Funde los bordes del video con el fondo del hero. */}
      <div className="pointer-events-none absolute inset-0 rounded-xl shadow-[inset_0_0_60px_30px_#010102]" />
    </div>
  )
}
