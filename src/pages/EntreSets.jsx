import { Link } from 'react-router-dom'
import Capa from '../components/entre-sets/Capa'
import FechoClube from '../components/clube/FechoClube'
import { ARTIGOS, MOMENTOS, caminhoDoArtigo } from '../data/artigos'
import { RESPOSTAS } from '../data/respostas'

/**
 * Entre Sets — a seção de conteúdo do clube.
 *
 * Não é uma lista de publicações por data. Quem chega aqui tem uma dúvida e está
 * num ponto do caminho, então a página se organiza por esse ponto: um destaque
 * para quem só quer começar, os artigos agrupados pelo momento de quem lê, e
 * respostas de duas linhas para quem não quer ler artigo nenhum.
 *
 * O nome é da marca e ninguém o digita numa busca. Por isso o h1 carrega também
 * "tênis e padel", no tamanho de uma linha de apoio.
 *
 * Campos: papel (as capas são aquarelas) → cal → cal aquecida → crepúsculo.
 */

const LINK = 'text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300'

function Abertura() {
  const destaque = ARTIGOS[0]

  return (
    <section className="relative bg-paper overflow-hidden px-6 sm:px-10 lg:px-16">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta z-10" />

      <div className="max-w-7xl mx-auto pt-32 sm:pt-40 pb-16 sm:pb-24">
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-8 lg:items-end">
          <h1 className="lg:col-span-7 font-display font-light text-navy">
            <span className="block text-5xl xs:text-6xl sm:text-7xl lg:text-8xl baixa:text-5xl leading-none tracking-tight">
              Entre Sets
            </span>
            <span className="block mt-4 sm:mt-6 text-2xl sm:text-3xl text-terracotta leading-snug text-balance">
              Tênis e padel, do primeiro golpe em diante
            </span>
          </h1>
          <p className="lg:col-span-5 text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-md">
            A pausa entre um set e outro é quando se conversa sobre o jogo.
            Aqui essa conversa está por escrito, para quem vai entrar em quadra
            e para quem acabou de sair dela.
          </p>
        </header>

        <Link
          to={caminhoDoArtigo(destaque.slug)}
          className="group mt-14 sm:mt-20 pt-10 sm:pt-14 border-t border-paper-ink/25 grid grid-cols-1 md:grid-cols-12 gap-x-16 gap-y-8 items-center [-webkit-tap-highlight-color:transparent]"
        >
          <div className="md:col-span-5 flex justify-center">
            <Capa
              nome={destaque.capa}
              sizes="(min-width: 768px) 380px, 15rem"
              prioridade
              decorativa
              className="w-auto h-auto max-w-[15rem] md:max-w-full max-h-[22rem] lg:max-h-[30rem] object-contain"
            />
          </div>
          <div className="md:col-span-7">
            <p className="text-sm text-paper-ink font-light font-body">
              Para começar por aqui
              <span aria-hidden="true"> · </span>
              {destaque.minutos} min de leitura
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-light text-navy leading-tight text-balance group-hover:text-terracotta group-active:text-terracotta transition-colors duration-500 ease-out">
              {destaque.titulo}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-xl">
              {destaque.descricao}
            </p>
            <p className="mt-7 text-sm sm:text-base font-light font-body text-terracotta underline underline-offset-4 decoration-1">
              Ler o artigo
            </p>
          </div>
        </Link>
      </div>
    </section>
  )
}

/** Sumário por momento: quem você é à esquerda, o que ler à direita. */
function Momentos() {
  const grupos = MOMENTOS.map((m) => ({ ...m, artigos: ARTIGOS.filter((a) => a.momento === m.id) })).filter(
    (g) => g.artigos.length,
  )

  return (
    <section className="bg-cream py-20 sm:py-28 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
          Artigos
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-navy leading-tight text-balance">
          Em que ponto do jogo você está?
        </h2>
        <div className="w-12 h-[2px] bg-terracotta mt-8 mb-12 sm:mb-16" />

        {grupos.map((g) => (
          <div
            key={g.id}
            id={g.id}
            className="border-t border-sand-deep/60 py-10 sm:py-14 grid grid-cols-1 lg:grid-cols-12 gap-x-16 gap-y-6 scroll-mt-24"
          >
            <div className="lg:col-span-4">
              <h3 className="font-display text-2xl sm:text-3xl font-light text-navy leading-snug">{g.titulo}</h3>
              <p className="mt-2 text-sm sm:text-base text-stone font-light leading-relaxed font-body max-w-xs">
                {g.texto}
              </p>
            </div>

            <ul className="lg:col-span-8 divide-y divide-sand">
              {g.artigos.map((a) => (
                <li key={a.slug} className="py-7 first:pt-0 last:pb-0">
                  <Link
                    to={caminhoDoArtigo(a.slug)}
                    className="group block [-webkit-tap-highlight-color:transparent]"
                  >
                    <h4 className="font-display text-xl sm:text-2xl font-light text-navy leading-snug text-balance group-hover:text-terracotta group-active:text-terracotta transition-colors duration-500 ease-out">
                      {a.titulo}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base text-stone font-light leading-relaxed font-body max-w-2xl">
                      {a.descricao}
                    </p>
                    <p className="mt-3 text-sm text-stone font-light font-body">
                      <span className="text-terracotta">{a.tema}</span>
                      <span aria-hidden="true"> · </span>
                      {a.minutos} min
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

/** Tudo visível de uma vez: abrir e fechar duas linhas daria mais trabalho que lê-las. */
function Respostas() {
  return (
    <section className="bg-warm py-20 sm:py-28 px-6 sm:px-10 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
          Em duas linhas
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-navy leading-tight text-balance">
          Respostas curtas
        </h2>
        <div className="w-12 h-[2px] bg-terracotta mt-8 mb-12 sm:mb-16" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 lg:gap-x-24 gap-y-16">
          {RESPOSTAS.map((r) => (
            <div key={r.esporte}>
              <h3 className="font-display text-2xl sm:text-3xl font-light text-terracotta">{r.esporte}</h3>
              <dl className="mt-6 border-t border-sand-deep/60 divide-y divide-sand-deep/40">
                {r.itens.map((i) => (
                  <div key={i.pergunta} className="py-6">
                    <dt className="font-display text-xl font-light text-navy leading-snug text-balance">{i.pergunta}</dt>
                    <dd className="mt-2 text-sm sm:text-base text-stone font-light leading-relaxed font-body max-w-lg">
                      <p>{i.resposta}</p>
                      <p>
                        <Link to={i.link.to} className={`inline-block py-3 ${LINK}`}>
                          {i.link.rotulo}
                        </Link>
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function EntreSets() {
  return (
    <>
      <Abertura />
      <Momentos />
      <Respostas />
      <FechoClube />
    </>
  )
}
