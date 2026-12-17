import { Link } from 'react-router-dom'
import { espacos } from '../../data/espacos'
import { prancha } from '../../data/pranchas'

const TAMANHOS = '(min-width: 1024px) 56vw, 100vw'

// Foto de detalhe de cada ambiente, com o bloco de cor que fica atrás dela.
const DETALHE = {
  tenis: { cor: '#b5532c', alt: 'Tênis de um jogador levantando saibro sobre a linha da quadra' },
  padel: { cor: '#c7cf4a', alt: 'Bola de padel na grama sintética, ao lado da rede' },
  'casa-sette-cafe': { cor: '#c96a3c', alt: 'Prato servido e um café gelado numa mesa do Casa Sette Café' },
  giardino: { cor: '#6f8a3f', alt: 'Folhagens tropicais do jardim do clube' },
}
const arquivo = { tenis: 'detalhe-tenis', padel: 'detalhe-padel', 'casa-sette-cafe': 'detalhe-cafe', giardino: 'detalhe-giardino' }

/** Como se entra em quadra, e para onde ir depois. Só tênis e padel têm. */
function Acesso({ espaco }) {
  if (!espaco.acesso) return null
  return (
    <div className="mt-5 max-w-md font-body font-light text-base sm:text-lg text-paper-ink leading-relaxed">
      <p>{espaco.acesso}</p>
      <ul className="mt-2 flex flex-col items-start text-sm sm:text-base">
        {espaco.links.map((l) => (
          <li key={l.to}>
            <Link
              to={l.to}
              className="inline-block py-3 text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300"
            >
              {l.rotulo}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Os quatro ambientes do clube, cada um como uma prancha.
 *
 * A composição vem das pranchas do material de arquitetura: a aquarela grande,
 * solta no papel, uma foto de detalhe sobre um bloco de cor e o nome em itálico.
 * O lado alterna de um ambiente para o outro. Ao rolar, a aquarela e a foto
 * andam em velocidades diferentes (`.prancha`, no index.css), onde o navegador
 * permite; onde não, ficam paradas.
 */
export default function PercursoEspacos() {
  return (
    <section aria-label="Os ambientes do clube" className="bg-paper px-6 sm:px-10 py-16 sm:py-24 overflow-hidden">
      {espacos.map((e, i) => {
        const d = prancha(arquivo[e.id])
        return (
          <article
            key={e.id}
            id={e.id}
            className={`prancha scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center ${i > 0 ? 'mt-24 lg:mt-36' : ''}`}
          >
            <div className={`prancha-cena relative lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
              <picture className="contents">
                <source srcSet={e.avif} sizes={TAMANHOS} type="image/avif" />
                <img
                  src={e.src}
                  srcSet={e.webp}
                  sizes={TAMANHOS}
                  alt={e.alt}
                  width={e.w}
                  height={e.h}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="prancha-aquarela w-full h-auto"
                />
              </picture>
              <div
                className={`prancha-detalhe absolute w-[30%] max-w-[15rem] ${i % 2 ? 'left-0 bottom-0' : 'right-0 top-0'}`}
                style={{ '--cor': DETALHE[e.id].cor }}
              >
                <picture className="contents">
                  <source srcSet={d.avif} type="image/avif" />
                  <img src={d.src} alt={DETALHE[e.id].alt} width={480} height={480} loading="lazy" decoding="async" className="relative block w-full h-auto" />
                </picture>
              </div>
            </div>

            <div className={`lg:col-span-5 ${i % 2 ? 'lg:order-1 lg:pl-8 xl:pl-16' : 'lg:pr-8 xl:pr-16'}`}>
              <div className="flex items-baseline gap-4 mb-6">
                <span aria-hidden="true" className="font-display font-light text-terracotta text-2xl tabular-nums">{e.numero}</span>
                <span className="h-px flex-1 bg-paper-ink/25" />
                <span className="text-[0.65rem] tracking-[0.16em] uppercase text-paper-ink font-light font-body">{e.meta}</span>
              </div>
              <h3 className="font-display italic font-light text-navy text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-balance">{e.nome}</h3>
              <p className="mt-7 text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-md">{e.texto}</p>
              <Acesso espaco={e} />
            </div>
          </article>
        )
      })}
    </section>
  )
}
