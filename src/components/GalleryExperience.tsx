import { useEffect, useMemo, useRef, useState } from 'react'
import type { GalleryItem } from '../data/content'

type Props = {
  items: GalleryItem[]
}

function wrapIndex(index: number, len: number) {
  if (len === 0) return 0
  return ((index % len) + len) % len
}

export function GalleryExperience({ items }: Props) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const [time, setTime] = useState(0)
  const [active, setActive] = useState<number | null>(null)
  const prefersReduced = useMemo(
    () => (typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false),
    [],
  )

  const layout = useMemo(
    () => [
      { x: -38, y: -28, depth: 2, size: 1.15, ratio: '4 / 5' },
      { x: -12, y: -34, depth: 1, size: 1.05, ratio: '16 / 10' },
      { x: 24, y: -26, depth: 3, size: 1.2, ratio: '4 / 5' },
      { x: 36, y: -4, depth: 2, size: 1.1, ratio: '3 / 2' },
      { x: -30, y: 12, depth: 3, size: 1.25, ratio: '4 / 5' },
      { x: -6, y: 20, depth: 1, size: 0.95, ratio: '16 / 10' },
      { x: 22, y: 18, depth: 2, size: 1.08, ratio: '5 / 4' },
      { x: 40, y: 28, depth: 1, size: 1, ratio: '3 / 2' },
    ],
    [],
  )

  useEffect(() => {
    if (prefersReduced) return
    let raf = 0
    const t0 = performance.now()
    const tick = (now: number) => {
      setTime((now - t0) / 1000)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [prefersReduced])

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
      if (e.key === 'ArrowRight') setActive((prev) => wrapIndex((prev ?? 0) + 1, items.length))
      if (e.key === 'ArrowLeft') setActive((prev) => wrapIndex((prev ?? 0) - 1, items.length))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, items.length])

  const openByItem = (itemId: string) => {
    const idx = items.findIndex((it) => it.id === itemId)
    if (idx >= 0) setActive(idx)
  }

  const current = active !== null ? items[wrapIndex(active, items.length)] : null

  return (
    <>
      <div ref={sceneRef} className="gallery-infinity" aria-label="Galería inmersiva infinita">
        <div className="gallery-infinity__stage">
          {items.map((item, i) => {
              const p = layout[i % layout.length]
              const cycleBase = prefersReduced ? i / Math.max(items.length, 1) : (time * 0.07 + i / items.length) % 1
              const approach = cycleBase < 0.7 ? cycleBase / 0.7 : 1 + (cycleBase - 0.7) * 1.8
              const x = p.x * approach
              const y = p.y * approach
              const z = -900 + cycleBase * 1600
              const scale = (0.08 + cycleBase * (0.95 + p.depth * 0.05)) * p.size
              const bell = Math.sin(Math.PI * cycleBase)
              const opacity = prefersReduced ? 1 : Math.max(0, bell ** 1.5)
              return (
                <button
                  key={item.id}
                  type="button"
                  className="gallery-infinity__card"
                  onClick={() => openByItem(item.id)}
                  aria-label={`Abrir imagen: ${item.caption}`}
                  style={{
                    transform: `translate3d(${x}vw, ${y}vh, ${z}px) scale(${scale})`,
                    opacity,
                    zIndex: 10 + p.depth,
                    ['--tile-ratio' as string]: p.ratio,
                  }}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="gallery-infinity__img"
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="gallery-infinity__label">{item.caption}</span>
                </button>
              )
          })}
        </div>
      </div>

      {current ? (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label={current.caption}>
          <button type="button" className="gallery-lightbox__close" onClick={() => setActive(null)} aria-label="Cerrar">
            Cerrar
          </button>
          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--prev"
            onClick={() => setActive((prev) => wrapIndex((prev ?? 0) - 1, items.length))}
            aria-label="Imagen anterior"
          >
            ‹
          </button>
          <figure className="gallery-lightbox__figure">
            <img src={current.src} alt={current.alt} className="gallery-lightbox__img" />
            <figcaption className="gallery-lightbox__caption">
              <span>{current.caption}</span>
              {current.meta ? <span>{current.meta}</span> : null}
            </figcaption>
          </figure>
          <button
            type="button"
            className="gallery-lightbox__nav gallery-lightbox__nav--next"
            onClick={() => setActive((prev) => wrapIndex((prev ?? 0) + 1, items.length))}
            aria-label="Siguiente imagen"
          >
            ›
          </button>
          <button type="button" className="gallery-lightbox__backdrop" onClick={() => setActive(null)} aria-hidden="true" />
        </div>
      ) : null}
    </>
  )
}
