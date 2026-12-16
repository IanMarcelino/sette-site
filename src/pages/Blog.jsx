import { Link } from 'react-router-dom'
import Capa from '../components/blog/Capa'
import FechoClube from '../components/clube/FechoClube'
import { ARTIGOS, caminhoDoArtigo } from '../data/artigos'

/**
 * Lista de artigos.
 *
 * Lista editorial entre filetes, não grade de cartões: o sistema rejeita o
 * cartão repetido, e com poucos artigos uma grade de três só mostra que faltam
 * artigos. A lista fica bem com três e continua bem com trinta.
 *
 * O campo é o papel das pranchas porque as capas são as aquarelas do clube.
 */
export default function Blog() {
  return (
    <>
      <section className="relative bg-paper">
        <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta z-10" />

        <div className="max-w-6xl mx-auto px-6 sm:px-10 pt-32 pb-20 sm:pt-40 sm:pb-28">
          <header className="max-w-2xl">
            <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-8">
              Blog
            </span>
            <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl md:text-7xl baixa:text-4xl font-light text-navy leading-[1.02] tracking-tight text-balance">
              Tênis e padel, do começo
            </h1>
            <div className="w-16 h-[2px] bg-terracotta my-8 sm:my-10" />
            <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
              Respostas diretas para quem está chegando à quadra: regras, piso,
              calçado e primeira aula.
            </p>
          </header>

          <ul className="mt-16 sm:mt-20 border-t border-paper-ink/25">
            {ARTIGOS.map((a, i) => (
              <li key={a.slug} className="border-b border-paper-ink/25">
                <Link
                  to={caminhoDoArtigo(a.slug)}
                  className="group grid grid-cols-[5.5rem_1fr] sm:grid-cols-[11rem_1fr] lg:grid-cols-[15rem_1fr] gap-x-6 sm:gap-x-12 items-center py-8 sm:py-10 [-webkit-tap-highlight-color:transparent]"
                >
                  <div className="h-28 sm:h-48 lg:h-56 flex items-center justify-center">
                    <Capa
                      nome={a.capa}
                      sizes="(min-width: 1024px) 240px, (min-width: 640px) 176px, 88px"
                      prioridade={i === 0}
                      decorativa
                      className="max-w-full max-h-full w-auto h-auto object-contain"
                    />
                  </div>

                  <div>
                    <p className="text-sm text-paper-ink font-light font-body">
                      <span className="text-terracotta">{a.tema}</span>
                      <span aria-hidden="true"> · </span>
                      {a.minutos} min de leitura
                    </p>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-4xl font-light text-navy leading-tight text-balance group-hover:text-terracotta group-active:text-terracotta transition-colors duration-500 ease-out">
                      {a.titulo}
                    </h2>
                    <p className="hidden sm:block mt-4 text-base text-paper-ink font-light leading-relaxed font-body max-w-xl">
                      {a.descricao}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FechoClube />
    </>
  )
}
