import { CAPAS } from '../../data/capas'

/**
 * As capas empilhadas no mesmo lugar; só a ativa aparece.
 *
 * Todas ficam no DOM para que a troca responda na hora: quem passa o cursor por
 * uma lista não espera uma imagem baixar. São ilustração de apoio, e o título ao
 * lado já diz o assunto, então nenhuma é lida por leitor de tela.
 */
export default function Figuras({ nomes, ativa, sizes, className = '' }) {
  return (
    <div aria-hidden="true" className={`relative ${className}`}>
      {[...new Set(nomes)].map((nome) => {
        const c = CAPAS[nome]
        return (
          <picture
            key={nome}
            className={`absolute inset-0 flex items-center justify-center transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none ${
              nome === ativa ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-6'
            }`}
          >
            <source srcSet={c.avif} sizes={sizes} type="image/avif" />
            <source srcSet={c.webp} sizes={sizes} type="image/webp" />
            <img
              src={c.src}
              srcSet={c.webp}
              sizes={sizes}
              alt=""
              width={c.w}
              height={c.h}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain"
            />
          </picture>
        )
      })}
    </div>
  )
}
