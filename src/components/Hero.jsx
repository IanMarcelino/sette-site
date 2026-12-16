import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import quadra2400Avif from '../assets/fotos/quadra-2400.avif'
import quadra2400Webp from '../assets/fotos/quadra-2400.webp'
import quadra1400Avif from '../assets/fotos/quadra-1400.avif'
import quadra1400Webp from '../assets/fotos/quadra-1400.webp'
import retratoAvif from '../assets/fotos/quadra-retrato-900.avif'
import retratoWebp from '../assets/fotos/quadra-retrato-900.webp'
import { useMovimentoReduzido } from '../hooks/useMovimentoReduzido'

const FATOS = [
  ['6', 'quadras de tênis no saibro'],
  ['2', 'quadras de padel'],
  ['Papicu', 'Fortaleza, Ceará'],
  ['6h às 23h', 'de segunda a sexta'],
]

const SUAVE = [0.16, 1, 0.3, 1]

/**
 * Abertura da Home.
 *
 * A fotografia é a página: a quadra coberta do clube, de borda a borda, sem
 * coluna de texto separada dela. O texto assenta embaixo, à esquerda, na mesma
 * calha do menu, e a faixa de fatos fecha a tela.
 */
export default function Hero() {
  const ref = useRef(null)
  const semMovimento = useMovimentoReduzido()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const escala = useTransform(scrollYProgress, [0, 1], [1, 1.12])
  const sobe = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])

  const entra = (i) =>
    semMovimento
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.4, delay: i * 0.08 } }
      : {
          initial: { opacity: 0, y: 28 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: 0.25 + i * 0.12, ease: SUAVE },
        }

  return (
    <section ref={ref} className="relative min-h-svh flex flex-col justify-end overflow-hidden bg-navy-deep">
      {/* LCP da página: sem lazy, prioridade alta. */}
      <motion.div
        className="absolute inset-0 portrait:bottom-[22%]"
        style={semMovimento ? undefined : { scale: escala }}
        initial={semMovimento ? false : { scale: 1.08 }}
        animate={semMovimento ? undefined : { scale: 1 }}
        transition={{ duration: 1.8, ease: SUAVE }}
      >
        <picture className="contents">
          <source media="(orientation: portrait)" srcSet={retratoAvif} type="image/avif" />
          <source media="(orientation: portrait)" srcSet={retratoWebp} type="image/webp" />
          <source srcSet={`${quadra1400Avif} 1400w, ${quadra2400Avif} 2400w`} sizes="100vw" type="image/avif" />
          <source srcSet={`${quadra1400Webp} 1400w, ${quadra2400Webp} 2400w`} sizes="100vw" type="image/webp" />
          <img
            src={quadra2400Webp}
            alt="Quadra de saibro coberta do Sette Racket Club, com a rede e o nome do clube ao fundo"
            width={2400}
            height={1358}
            fetchpriority="high"
            decoding="async"
            className="w-full h-full object-cover object-[50%_100%] portrait:object-top"
          />
        </picture>
      </motion.div>

      <div aria-hidden="true" className="hero-veu absolute inset-0" />

      <motion.div
        style={semMovimento ? undefined : { y: sobe }}
        className="relative z-10 w-full px-6 sm:px-10 pt-28 pb-10 sm:pb-14 baixa:pt-20 baixa:pb-6"
      >
        <motion.p {...entra(0)} className="text-[0.7rem] sm:text-xs tracking-ultra-wide uppercase text-terracotta-on-photo font-light font-body mb-5 baixa:mb-2">
          Tênis e padel em Fortaleza
        </motion.p>

        <motion.h1 {...entra(1)} className="font-display font-light text-cream text-5xl xs:text-6xl sm:text-7xl lg:text-8xl baixa:text-4xl leading-[0.95]">
          Sette Racket Club
        </motion.h1>

        <div className="mt-6 sm:mt-8 baixa:mt-3 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 baixa:gap-4">
          <motion.p {...entra(2)} className="font-display italic font-light text-cream/90 text-xl sm:text-2xl md:text-3xl baixa:text-lg leading-snug max-w-xl text-balance">
            Onde esporte, arquitetura e experiência se encontram.
          </motion.p>

          {/* A reserva é o objetivo do site e acontece no app: a âncora desce
              para a seção do app, no fim desta página. */}
          <motion.div {...entra(3)} className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
            <a
              href="#app"
              className="inline-block text-center px-10 py-4 bg-terracotta border border-terracotta text-cream text-[0.7rem] sm:text-xs tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta-light hover:border-terracotta-light active:bg-terracotta-light transition-colors duration-500 ease-out [-webkit-tap-highlight-color:transparent]"
            >
              Reserve no app
            </a>
            <Link
              to="/o-clube"
              className="inline-block text-center px-10 py-4 border border-cream/60 text-cream text-[0.7rem] sm:text-xs tracking-ultra-wide uppercase font-body font-light hover:bg-cream hover:text-navy-deep active:bg-cream active:text-navy-deep transition-colors duration-500 ease-out [-webkit-tap-highlight-color:transparent]"
            >
              Conheça o clube
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Os fatos que antes ocupavam uma seção inteira de texto centralizado. */}
      <motion.dl
        {...entra(4)}
        className="relative z-10 grid grid-cols-2 lg:grid-cols-4 border-t border-cream/25 bg-navy-deep/55 backdrop-blur-sm"
      >
        {FATOS.map(([valor, rotulo], i) => (
          <div
            key={rotulo}
            className={`flex flex-col-reverse px-6 sm:px-10 py-4 sm:py-5 baixa:py-3 border-cream/25 ${i % 2 ? 'border-l' : ''} ${i > 1 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
          >
            <dt className="text-[0.65rem] tracking-[0.2em] uppercase text-cream/75 font-light font-body mt-1">{rotulo}</dt>
            <dd className="font-display font-light text-cream text-2xl sm:text-3xl baixa:text-xl">{valor}</dd>
          </div>
        ))}
      </motion.dl>
    </section>
  )
}
