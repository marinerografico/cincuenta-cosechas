import { useCallback, useRef, type CSSProperties } from 'react'
import type { GalleryItem } from '../data/content'

type Props = {
  item: GalleryItem
}

/** Hover/acercamiento: escala + ligero seguimiento del puntero en dispositivos con hover fino. */
export function GalleryTile({ item }: Props) {
  const rootRef = useRef<HTMLDivElement>(null)

  const reset = useCallback(() => {
    const el = rootRef.current
    if (!el) return
    el.style.setProperty('--mx', '0px')
    el.style.setProperty('--my', '0px')
  }, [])

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const el = rootRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    const cap = 14
    el.style.setProperty('--mx', `${-px * cap}px`)
    el.style.setProperty('--my', `${-py * cap}px`)
  }, [])

  const style = {
    '--mx': '0px',
    '--my': '0px',
  } as CSSProperties

  return (
    <figure
      ref={rootRef}
      className={`gallery-tile ${item.layoutClass ?? ''}`}
      style={style}
      tabIndex={0}
      onMouseMove={onMove}
      onMouseLeave={reset}
    >
      <div className="gallery-tile__frame">
        <img
          src={item.src}
          alt={item.alt}
          className="gallery-tile__img"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="gallery-tile__cap">
        <span className="gallery-tile__caption">{item.caption}</span>
        {item.meta ? <span className="gallery-tile__meta">{item.meta}</span> : null}
      </figcaption>
    </figure>
  )
}
