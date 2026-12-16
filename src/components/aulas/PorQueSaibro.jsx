import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { espacos } from '../../data/espacos'

const quadra = espacos.find((e) => e.id === 'tenis')
const TAMANHOS = '(min-width: 1024px) 560px, (min-width: 640px) calc(100vw - 5rem), calc(100vw - 3rem)'

/** O piso como argumento de aula, não como característica da quadra. */
export default function PorQueSaibro() {
  const [ref, controls] = useScrollReveal(0.2)

  return (
    <section className="bg-paper py-20 sm:py-28 px-6 sm:px-10 overflow-hidden" ref={ref}>
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
        initial={{ opacity: 0, y: 24 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1 } } }}
      >
        <div className="lg:col-span-6">
          <picture className="contents">
            <source srcSet={quadra.avif} sizes={TAMANHOS} type="image/avif" />
            <source srcSet={quadra.webp} sizes={TAMANHOS} type="image/webp" />
            <img
              src={quadra.src}
              srcSet={quadra.webp}
              sizes={TAMANHOS}
              alt={quadra.alt}
              width={quadra.w}
              height={quadra.h}
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
          </picture>
        </div>

        <div className="lg:col-span-6">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
            O piso
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-navy leading-tight text-balance">
            Por que aprender tênis no saibro
          </h2>
          <div className="w-12 h-[2px] bg-terracotta my-8" />
          <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
            O saibro é a superfície mais lenta do tênis. A bola perde velocidade
            e sobe mais depois do quique, e isso dá tempo: de chegar, de
            preparar o golpe, de devolver.
          </p>
          <p className="mt-5 text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
            Para quem está começando, são mais bolas em jogo. Para quem já joga,
            é o piso que ensina a construir o ponto em vez de apressar o fim.
          </p>
          <p className="mt-5 text-sm sm:text-base font-light font-body">
            <Link
              to="/o-clube#espaco"
              className="inline-block py-3 text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300"
            >
              Conheça as seis quadras de saibro do Sette
            </Link>
          </p>
        </div>
      </motion.div>
    </section>
  )
}
