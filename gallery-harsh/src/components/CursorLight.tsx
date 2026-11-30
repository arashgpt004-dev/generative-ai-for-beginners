import { useEffect, useRef } from 'react'

/** A soft, warm light that follows the pointer — very subtle on the paper ground. */
export function CursorLight() {
  const ref = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (window.matchMedia('(hover: none)').matches) return

    const node = ref.current
    if (!node) return

    let frame = 0
    let x = window.innerWidth / 2
    let y = window.innerHeight / 2

    const paint = () => {
      frame = 0
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const onMove = (event: MouseEvent) => {
      x = event.clientX
      y = event.clientY
      node.classList.add('is-active')
      if (!frame) frame = window.requestAnimationFrame(paint)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} className="cursor-light" aria-hidden="true" />
}
