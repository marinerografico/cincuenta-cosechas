import { useEffect, useRef, useState } from 'react'
import type { JourneyBlock } from '../data/content'

type Props = {
  blocks: JourneyBlock[]
}

/** Carrusel horizontal con tarjeta activa en el centro. */
export function JourneyCarousel({ blocks }: Props) {
  const railRef = useRef<HTMLDivElement>(null)
  const [activeId, setActiveId] = useState<string>(blocks[0]?.id ?? '')

  useEffect(() => {
    const root = railRef.current
    if (!root) return

    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-card-id]'))
    if (!cards.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        let best: { id: string; ratio: number } | null = null
        for (const e of entries) {
          const id = (e.target as HTMLElement).dataset.cardId
          if (!id || !e.isIntersecting) continue
          if (!best || e.intersectionRatio > best.ratio) {
            best = { id, ratio: e.intersectionRatio }
          }
        }
        if (best) setActiveId(best.id)
      },
      {
        root,
        threshold: [0.35, 0.5, 0.65, 0.8, 0.95],
        rootMargin: '0px -30%',
      },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [blocks])

  return (
    <div ref={railRef} className="journey__rail" aria-label="Carrusel de proceso">
      {blocks.map((block) => {
        const isActive = block.id === activeId
        return (
          <article
            key={block.id}
            data-card-id={block.id}
            className={`journey-card journey-card--media ${isActive ? 'is-active' : ''}`}
          >
            <div className="journey-card__image-wrap">
              <img
                src={block.image}
                alt={block.imageAlt}
                className="journey-card__image"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="journey-card__content">
              <p className="journey-card__phase">
                {block.phase} · {block.title}
              </p>
              <p className="journey-card__brief">{block.brief}</p>
            </div>
          </article>
        )
      })}
    </div>
  )
}
