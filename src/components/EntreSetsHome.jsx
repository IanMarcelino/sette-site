import { useState } from 'react'
import { Link } from 'react-router-dom'
import Figuras from './entre-sets/Figuras'
import LinhaArtigo from './entre-sets/LinhaArtigo'
import { ARTIGOS, CAMINHO_ENTRE_SETS } from '../data/artigos'

/**
 * Entre Sets na Home.
 *
 * Mostra os artigos que servem a quem ainda não conhece o clube, um de padel e
 * dois de tênis. A capa é a do padel de propósito: a Home já aparece nas buscas
 * de padel em Fortaleza, e aqui é onde ela passa a ter o que dizer sobre ele.
 * Ela muda com o artigo sob o cursor, como na página da seção.
 */
const ESCOLHIDOS = [
  'primeira-partida-de-padel',
  'como-comecar-no-tenis',
  'com-que-idade-a-crianca-pode-comecar-no-tenis',
].map((slug) => ARTIGOS.find((a) => a.slug === slug))

export default function EntreSetsHome() {
  const [ativo, setAtivo] = useState(ESCOLHIDOS[0])

  return (
    <section className="bg-paper py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
          <Figuras
            nomes={ESCOLHIDOS.map((a) => a.capa)}
            ativa={ativo.capa}
            sizes="(min-width: 1024px) 400px, 15rem"
            className="w-full max-w-[15rem] lg:max-w-[24rem] aspect-[1095/1300]"
          />
        </div>

        <div className="lg:col-span-7 order-1 lg:order-2">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
            Antes de entrar em quadra
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-navy leading-tight text-balance">
            Entre Sets
          </h2>
          <div className="w-12 h-[2px] bg-terracotta my-8" />
          <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
            O que saber antes da primeira aula de tênis ou da primeira partida de
            padel em Fortaleza.
          </p>

          <ul className="mt-10 border-t border-paper-ink/25">
            {ESCOLHIDOS.map((a) => (
              <LinhaArtigo key={a.slug} artigo={a} onAtivar={() => setAtivo(a)} nivel="h3" resumo={false} />
            ))}
          </ul>

          <p className="mt-5 text-sm sm:text-base font-light font-body">
            <Link
              to={CAMINHO_ENTRE_SETS}
              className="inline-block py-3 text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300"
            >
              Ver todos os artigos
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
