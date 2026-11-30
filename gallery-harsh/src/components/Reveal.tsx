import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

/** Reveals its children once they scroll into view. */
export function Reveal({
  children,
  className = '',
  delay,
  style,
}: {
  children: ReactNode
  className?: string
  delay?: 1 | 2 | 3
  style?: CSSProperties
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal${delay ? ` reveal--delay-${delay}` : ''}${visible ? ' is-visible' : ''} ${
        className
      }`.trim()}
    >
      {children}
    </div>
  )
}

/** Sets the document title for the current page. */
export function usePageTitle(title?: string) {
  useEffect(() => {
    if (!title) return
    document.title = `${title} — گالری هارش`
  }, [title])
}
