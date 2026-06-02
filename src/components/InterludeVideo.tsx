type Props = {
  src: string
  /** Describe el plano para lectores de pantalla */
  ariaLabel: string
}

/**
 * Vídeo a ancho completo entre bloques narrativos (muted + loop para autoplay).
 * Sustituye `src` por archivos en `/public/videos/`.
 */
export function InterludeVideo({ src, ariaLabel }: Props) {
  return (
    <section className="interlude-video" aria-label={ariaLabel} role="region">
      <video
        className="interlude-video__media"
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
    </section>
  )
}
