import { elenco } from '../../data/elenco'
import Grain from '../Grain'

const TAMANHOS = '(min-width: 1024px) 200px, (min-width: 640px) 160px, 112px'

/**
 * Quem dá aula, com a ficha inteira de cada um.
 *
 * Em O Clube o mesmo elenco é um carrossel: ali a seção apresenta o clube, e um
 * rosto por vez basta. Aqui a pessoa está escolhendo com quem vai ter aula, e
 * comparar exige ver todos. Há também uma razão de busca: no carrossel só a
 * ficha do primeiro professor chega ao HTML, e as outras quatro existem apenas
 * depois de um clique — o Google não clica.
 *
 * Sem animação de entrada: a seção é alta demais para um reveal único, e o que
 * ela tem a mostrar é texto.
 */
export default function Professores() {
  return (
    <section
      id="professores"
      className="relative bg-navy overflow-hidden py-20 sm:py-28 px-6 sm:px-10 scroll-mt-16"
    >
      <Grain />
      <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta-on-dark font-light font-body mb-6">
            Elenco
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-cream leading-tight text-balance">
            Os professores de tênis do Sette
          </h2>
          <div className="w-12 h-[2px] bg-terracotta-on-dark/70 my-8" />
          <p className="text-sm sm:text-base text-stone-light/85 font-light leading-relaxed font-body">
            Quatro professores em quadra e um preparador físico. Três dos quatro
            professores têm certificação da Confederação Brasileira de Tênis
            (CBT) ou da International Tennis Federation (ITF). A ficha de cada
            um está abaixo.
          </p>
        </div>

        <ul className="divide-y divide-cream/15 border-t border-b border-cream/15">
          {elenco.map((p) => (
            <li
              key={p.id}
              id={p.id}
              className="py-10 sm:py-12 grid grid-cols-[7rem_1fr] sm:grid-cols-[10rem_1fr] lg:grid-cols-12 gap-x-6 sm:gap-x-10 gap-y-6 scroll-mt-24"
            >
              <div className="lg:col-span-2">
                <picture className="contents">
                  <source srcSet={p.avif} sizes={TAMANHOS} type="image/avif" />
                  <source srcSet={p.webp} sizes={TAMANHOS} type="image/webp" />
                  <img
                    src={p.src}
                    srcSet={p.webp}
                    sizes={TAMANHOS}
                    alt={`${p.nome}, ${p.papel} no Sette Racket Club`}
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto"
                  />
                </picture>
              </div>

              <div className="self-center lg:self-start lg:col-span-4">
                <h3 className="font-display text-2xl sm:text-3xl font-light text-cream leading-tight text-balance">
                  {p.nome}
                </h3>
                <p className="mt-2 text-sm text-terracotta-on-dark font-light font-body">{p.papel}</p>
              </div>

              <div className="col-span-2 lg:col-span-6">
                <p className="text-sm sm:text-base text-cream/85 font-light leading-relaxed font-body max-w-xl">
                  {p.resumo}
                </p>
                <ul className="mt-5 space-y-1.5 max-w-xl">
                  {p.credenciais.map((c) => (
                    <li key={c} className="text-sm text-stone-light/75 font-light leading-relaxed font-body">
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-terracotta" />
    </section>
  )
}
