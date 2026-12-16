import { Link } from 'react-router-dom'
import Capa from '../components/entre-sets/Capa'
import TextoArtigo from '../components/entre-sets/TextoArtigo'
import { ancora, secoes } from '../components/entre-sets/indice'
import Grain from '../components/Grain'
import { ARTIGOS, CAMINHO_ENTRE_SETS, caminhoDoArtigo, dataPorExtenso } from '../data/artigos'
import { urlAgendarAula } from '../config/clube'

/** A porta que o artigo abre no fim: aula pelo WhatsApp ou quadra pelo app. */
const ACOES = {
  aula: {
    titulo: 'A primeira aula começa com uma conversa',
    texto: 'Diga se é para você ou para uma criança e se já jogou. O clube combina o horário com você.',
    principal: { rotulo: 'Agendar uma aula', href: urlAgendarAula() },
    segunda: { rotulo: 'Ver os professores', to: '/aulas-de-tenis' },
  },
  quadra: {
    titulo: 'Agora falta a quadra',
    texto: 'O Sette atende o público em geral. Os horários livres e a reserva ficam no app do clube.',
    principal: { rotulo: 'Reservar no app', to: '/contato#app-sette' },
    segunda: { rotulo: 'Conhecer o espaço', to: '/o-espaco' },
  },
}

const CHEIO =
  'block text-center px-9 py-5 sm:py-4 bg-terracotta border border-terracotta text-cream text-[0.7rem] tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta-light hover:border-terracotta-light active:bg-terracotta-light active:border-terracotta-light transition-all duration-500 ease-out [-webkit-tap-highlight-color:transparent]'
const CONTORNO =
  'block text-center px-9 py-5 sm:py-4 border border-terracotta-on-dark text-terracotta-on-dark text-[0.7rem] tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta-on-dark hover:text-navy active:bg-terracotta-on-dark active:text-navy transition-all duration-500 ease-out [-webkit-tap-highlight-color:transparent]'

export default function Artigo({ slug, texto }) {
  const artigo = ARTIGOS.find((a) => a.slug === slug)
  // Primeiro os do mesmo momento, depois os outros, na ordem da lista.
  const outros = ARTIGOS.filter((a) => a.slug !== slug)
    .sort((a, b) => (b.momento === artigo.momento) - (a.momento === artigo.momento))
    .slice(0, 2)
  const acao = ACOES[artigo.acao]
  const { principal, segunda } = acao

  return (
    <>
      <article>
        <header className="relative bg-paper overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta z-10" />
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center px-6 sm:px-10 pt-32 pb-12 sm:pt-36 sm:pb-16 lg:pb-20">
            <div className="lg:col-span-8">
              <p className="text-sm text-paper-ink font-light font-body mb-4">
                <Link
                  to={CAMINHO_ENTRE_SETS}
                  className="inline-block py-3 text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300"
                >
                  Entre Sets
                </Link>
                <span aria-hidden="true"> · </span>
                {artigo.tema}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl baixa:text-4xl font-light text-navy leading-[1.06] tracking-tight text-balance">
                {artigo.titulo}
              </h1>
              <div className="w-16 h-[2px] bg-terracotta my-8" />
              <p className="text-sm text-paper-ink font-light font-body">
                <time dateTime={artigo.data}>{dataPorExtenso(artigo.data)}</time>
                <span aria-hidden="true"> · </span>
                {artigo.minutos} min de leitura
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center">
              <Capa
                nome={artigo.capa}
                sizes="(min-width: 1024px) 360px, 15rem"
                prioridade
                className="w-auto h-auto max-w-[15rem] lg:max-w-full max-h-[20rem] lg:max-h-[58svh] object-contain"
              />
            </div>
          </div>
        </header>

        {/* O índice acompanha a leitura só onde há margem para ele. No celular
            o texto vem direto: são três ou quatro minutos. */}
        <div className="bg-cream px-6 sm:px-10 py-16 sm:py-24">
          <div className="max-w-2xl lg:max-w-6xl mx-auto lg:grid lg:grid-cols-12 lg:gap-16">
            <aside aria-label="Neste artigo" className="hidden lg:block lg:col-span-4">
              <ul className="sticky top-28 border-t border-sand-deep/60 text-sm font-light font-body">
                {secoes(texto).map((s) => (
                  <li key={s} className="border-b border-sand">
                    <a
                      href={`#${ancora(s)}`}
                      className="block py-3 text-stone hover:text-terracotta transition-colors duration-300"
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
            <div className="lg:col-span-8 max-w-2xl">
              <TextoArtigo>{texto}</TextoArtigo>
            </div>
          </div>
        </div>
      </article>

      <section className="relative bg-navy overflow-hidden px-6 py-20 sm:py-28">
        <Grain />
        <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta" />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta-on-dark font-light font-body mb-8">
            Próximo passo
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-cream leading-snug text-balance">
            {acao.titulo}
          </h2>
          <p className="mt-6 text-base text-stone-light/85 font-light leading-relaxed max-w-lg mx-auto font-body text-balance">
            {acao.texto}
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
            {principal.to ? (
              <Link to={principal.to} className={CHEIO}>
                {principal.rotulo}
              </Link>
            ) : (
              principal.href && (
                <a href={principal.href} target="_blank" rel="noopener noreferrer" className={CHEIO}>
                  {principal.rotulo}
                </a>
              )
            )}
            <Link to={segunda.to} className={CONTORNO}>
              {segunda.rotulo}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-terracotta" />
      </section>

      {outros.length > 0 && (
        <section aria-label="Outros artigos" className="bg-warm px-6 sm:px-10 py-16 sm:py-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-display text-2xl sm:text-3xl font-light text-navy">Continue lendo</h2>
            <ul className="mt-8 border-t border-sand-deep/60">
              {outros.map((o) => (
                <li key={o.slug} className="border-b border-sand-deep/60">
                  <Link to={caminhoDoArtigo(o.slug)} className="group block py-6">
                    <span className="text-sm text-terracotta font-light font-body">{o.tema}</span>
                    <span className="block mt-1 font-display text-xl sm:text-2xl font-light text-navy leading-snug text-balance group-hover:text-terracotta transition-colors duration-500 ease-out">
                      {o.titulo}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
