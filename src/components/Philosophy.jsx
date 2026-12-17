import { marca } from '../data/heroi'

const lines = [
  'Não existe vitória sem set.',
  'Não existe jogo sem ele.',
  'É no set que tudo muda.',
]

/**
 * De onde vem o nome. O brasão gravado no saibro ocupa metade da tela e o texto
 * conta, ao lado, as duas leituras de "Sette".
 */
export default function Philosophy() {
  return (
    <section className="bg-cream grid grid-cols-1 lg:grid-cols-2">
      <div className="relative min-h-[60svh] lg:min-h-[100svh] overflow-hidden">
        <picture className="contents">
          <source srcSet={marca.avif} sizes="(min-width: 1024px) 50vw, 100vw" type="image/avif" />
          <img
            src={marca.src}
            srcSet={marca.webp}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={marca.alt}
            width={marca.w}
            height={marca.h}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </picture>
      </div>

      <div className="flex items-center px-6 sm:px-10 lg:px-16 xl:px-24 py-20 sm:py-28">
        <div className="max-w-xl">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
            Por que Sette?
          </span>
          <h2 className="font-display font-light text-navy text-3xl sm:text-4xl lg:text-5xl leading-[1.08]">
            Sete, em italiano. <em className="text-terracotta">Set</em>, no tênis.
          </h2>
          <div className="w-12 h-[2px] bg-terracotta my-8" />
          <p className="text-base sm:text-lg text-stone font-light leading-relaxed font-body">
            Sette significa sete em italiano — um número perfeito, símbolo de completude. E sua
            pronúncia remete ao set, a essência de cada partida no tênis.
          </p>
          <ul className="mt-6 space-y-2">
            {lines.map((line) => (
              <li key={line} className="text-sm sm:text-base text-stone font-light font-body">
                {line}
              </li>
            ))}
          </ul>
          <blockquote className="mt-10 font-display italic font-light text-navy text-2xl sm:text-3xl leading-snug">
            “O jogo não é decidido no ponto. É decidido no <span className="text-terracotta">SETTE</span>.”
          </blockquote>
        </div>
      </div>
    </section>
  )
}
