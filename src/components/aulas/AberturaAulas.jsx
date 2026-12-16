import { motion } from 'framer-motion'
import { tempos } from '../../data/tempos'
import { urlAgendarAula } from '../../config/clube'
import { useMovimentoReduzido } from '../../hooks/useMovimentoReduzido'

const ease = [0.25, 0.1, 0.25, 1]
const saque = tempos.find((t) => t.id === 'saque')
const TAMANHOS = '(min-width: 1024px) 480px, 17rem'

/**
 * Abertura de "Aulas de tênis".
 *
 * Segue o desenho da abertura de "O Espaço" — aquarela inteira, assentada no
 * papel em que foi pintada — e não o de `AberturaPagina`, que pede fotografia.
 *
 * O h1 é o termo que a pessoa digitou, sem metáfora: quem chega aqui vem de uma
 * busca por aula e precisa reconhecer, na primeira linha, que acertou a porta.
 * Pela mesma razão o botão de agendar já está na primeira tela.
 */
export default function AberturaAulas() {
  const semMovimento = useMovimentoReduzido()
  const agendar = urlAgendarAula()

  return (
    <section className="relative bg-paper overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta z-10" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center px-6 sm:px-10 lg:px-16 pt-32 pb-16 sm:pt-36 sm:pb-20 lg:pt-28 lg:pb-16">
        <motion.div
          className="lg:col-span-7"
          initial={semMovimento ? { opacity: 0 } : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
        >
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-8">
            Tênis no saibro
          </span>

          <h1 className="font-display text-4xl xs:text-5xl sm:text-6xl xl:text-7xl baixa:text-4xl font-light text-navy leading-[1.02] tracking-tight text-balance">
            Aulas de tênis em Fortaleza
          </h1>

          <div className="w-16 h-[2px] bg-terracotta my-8 sm:my-10 baixa:my-6" />

          <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
            O Sette dá aulas de tênis no Papicu, individuais e em grupo, para
            crianças e adultos. Quem nunca segurou uma raquete começa aqui, e
            quem já compete também treina aqui.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {agendar && (
              <a
                href={agendar}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center px-9 py-5 sm:py-4 bg-terracotta border border-terracotta text-cream text-[0.7rem] tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta-light hover:border-terracotta-light active:bg-terracotta-light active:border-terracotta-light transition-all duration-500 ease-out [-webkit-tap-highlight-color:transparent]"
              >
                Agendar pelo WhatsApp
              </a>
            )}
            <a
              href="#professores"
              className="block text-center px-9 py-5 sm:py-4 border border-terracotta text-terracotta text-[0.7rem] tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta hover:text-cream active:bg-terracotta active:text-cream transition-all duration-500 ease-out [-webkit-tap-highlight-color:transparent]"
            >
              Ver os professores
            </a>
          </div>
        </motion.div>

        <motion.div
          className="lg:col-span-5 flex justify-center"
          initial={semMovimento ? { opacity: 0 } : { opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease }}
        >
          <picture className="contents">
            <source srcSet={saque.avif} sizes={TAMANHOS} type="image/avif" />
            <source srcSet={saque.webp} sizes={TAMANHOS} type="image/webp" />
            <img
              src={saque.src}
              srcSet={saque.webp}
              sizes={TAMANHOS}
              alt={saque.alt}
              width={saque.w}
              height={saque.h}
              fetchpriority="high"
              decoding="async"
              className="w-auto h-auto max-w-[17rem] lg:max-w-full max-h-[76svh] object-contain"
            />
          </picture>
        </motion.div>
      </div>
    </section>
  )
}
