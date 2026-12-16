import { useState } from 'react'
import { Link } from 'react-router-dom'
import Figuras from './entre-sets/Figuras'
import { ARTIGOS, CAMINHO_ENTRE_SETS, caminhoDoArtigo } from '../data/artigos'

/**
 * O guia do jogador na Home (os artigos da seção Entre Sets).
 *
 * Três artigos para quem ainda não conhece o clube, um de padel e dois de tênis.
 * No computador um fica aberto por vez, no cursor e no foco: o título acende, o
 * resumo desce e a aquarela ao lado troca. No toque os três já vêm abertos.
 */
const ESCOLHIDOS = [
  'primeira-partida-de-padel',
  'como-comecar-no-tenis',
  'com-que-idade-a-crianca-pode-comecar-no-tenis',
].map((slug) => ARTIGOS.find((a) => a.slug === slug))

export default function EntreSetsHome() {
  const [ativo, setAtivo] = useState(0)

  return (
    <section className="guia bg-paper py-20 sm:py-28 px-6 sm:px-10 overflow-hidden">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 lg:mb-16">
        <div>
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-5">
            Dicas e respostas
          </span>
          <h2 className="font-display font-light text-navy text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
            Guia do jogador
          </h2>
        </div>
        <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-md">
          O que saber antes da primeira aula de tênis ou da primeira partida de padel em Fortaleza.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="hidden lg:flex lg:col-span-5 justify-center">
          <Figuras
            nomes={ESCOLHIDOS.map((a) => a.capa)}
            ativa={ESCOLHIDOS[ativo].capa}
            sizes="480px"
            className="w-full max-w-[30rem] aspect-[1095/1300]"
          />
        </div>

        <ol className="lg:col-span-7 border-t border-paper-ink/25">
          {ESCOLHIDOS.map((a, i) => (
            <li key={a.slug} className="guia-item relative border-b border-paper-ink/25" data-aberto={ativo === i || undefined}>
              <Link
                to={caminhoDoArtigo(a.slug)}
                onMouseEnter={() => setAtivo(i)}
                onFocus={() => setAtivo(i)}
                className="group flex gap-5 sm:gap-8 py-7 sm:py-9 [-webkit-tap-highlight-color:transparent]"
              >
                <span aria-hidden="true" className="guia-num font-display font-light text-2xl sm:text-3xl tabular-nums pt-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 min-w-0">
                  <h3 className="guia-titulo font-display font-light text-2xl sm:text-4xl leading-tight text-balance">
                    {a.titulo}
                  </h3>
                  <span className="guia-corpo">
                    <span className="block overflow-hidden">
                      <span className="block pt-4 text-sm sm:text-base text-paper-ink font-light leading-relaxed font-body max-w-xl">
                        {a.descricao}
                      </span>
                      <span className="flex items-center gap-4 pt-5 text-[0.7rem] tracking-[0.2em] uppercase text-terracotta font-light font-body">
                        {a.tema} · {a.minutos} min de leitura
                        <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className="w-8 h-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none">
                          <path d="M0 6h23M18 1l5 5-5 5" />
                        </svg>
                      </span>
                    </span>
                  </span>
                </span>
              </Link>
              <span aria-hidden="true" className="guia-linha" />
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-10 lg:text-right">
        <Link
          to={CAMINHO_ENTRE_SETS}
          className="group inline-flex items-center gap-4 py-3 text-[0.7rem] tracking-ultra-wide uppercase text-terracotta font-light font-body"
        >
          Ver o guia completo
          <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className="w-8 h-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none">
            <path d="M0 6h23M18 1l5 5-5 5" />
          </svg>
        </Link>
      </p>
    </section>
  )
}
