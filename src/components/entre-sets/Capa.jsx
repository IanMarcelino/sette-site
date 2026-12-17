import { CAPAS } from '../../data/capas'

/** A aquarela do artigo. Só assenta em `bg-paper`, o papel em que foi pintada. */
export default function Capa({ nome, sizes, className, prioridade = false, decorativa = false }) {
  const capa = CAPAS[nome]
  return (
    <picture className="contents">
      <source srcSet={capa.avif} sizes={sizes} type="image/avif" />
      <source srcSet={capa.webp} sizes={sizes} type="image/webp" />
      <img
        src={capa.src}
        srcSet={capa.webp}
        sizes={sizes}
        alt={decorativa ? '' : capa.alt}
        width={capa.w}
        height={capa.h}
        loading={prioridade ? 'eager' : 'lazy'}
        fetchpriority={prioridade ? 'high' : undefined}
        decoding="async"
        className={className}
      />
    </picture>
  )
}
