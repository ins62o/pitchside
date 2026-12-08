import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'

export function FadeIn({ children, className = '', delay = 0, x = 0, y = 30 }: { children: ReactNode; className?: string; delay?: number; x?: number; y?: number }) {
  const element = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    if (!element.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setVisible(true)
      observer.disconnect()
    }, { rootMargin: '50px' })
    observer.observe(element.current)
    return () => observer.disconnect()
  }, [])
  return <div ref={element} className={`mag-fade ${className}`} data-visible={visible} style={{ '--fade-delay': `${delay}s`, '--fade-x': `${x}px`, '--fade-y': `${y}px` } as CSSProperties}>{children}</div>
}
