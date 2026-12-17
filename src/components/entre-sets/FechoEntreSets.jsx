import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { urlAgendarAula } from '../../config/clube'
import Capa from './Capa'

/**
 * Fecho de Entre Sets: a conversa acaba e a quadra chama.
 *
 * Claro porque a seção anterior é escura. A figura é a da mesa, o único tempo do
 * dia que acontece sentado, e devolve a página ao lugar de onde o nome saiu.
 */
export default function FechoEntreSets() {
  const [ref, controls] = useScrollReveal(0.2)
  const agendar = urlAgendarAula()

  return (
    <section className="bg-paper overflow-hidden px-6 sm:px-10" ref={ref}>
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center py-20 sm:py-28"
        initial={{ opacity: 0, y: 24 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1 } } }}
      >
        <div className="lg:col-span-7">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
            De volta à quadra
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-navy leading-[1.08] text-balance">
            A pausa acabou. Qual é o próximo set?
          </h2>
          <div className="w-12 h-[2px] bg-terracotta my-8" />
          <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-md">
            O Sette atende o público em geral. A aula de tênis se agenda pelo
            WhatsApp; a quadra de tênis ou de padel, pelo app do clube.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            {agendar && (
              <a
                href={agendar}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center px-9 lg:px-7 xl:px-9 py-5 sm:py-4 whitespace-nowrap bg-terracotta border border-terracotta text-cream text-[0.7rem] tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta-light hover:border-terracotta-light active:bg-terracotta-light active:border-terracotta-light transition-all duration-500 ease-out [-webkit-tap-highlight-color:transparent]"
              >
                Agendar uma aula
              </a>
            )}
            <Link
              to="/contato#app-sette"
              className="block text-center px-9 lg:px-7 xl:px-9 py-5 sm:py-4 whitespace-nowrap border border-terracotta text-terracotta text-[0.7rem] tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta hover:text-cream active:bg-terracotta active:text-cream transition-all duration-500 ease-out [-webkit-tap-highlight-color:transparent]"
            >
              Reservar uma quadra
            </Link>
          </div>
        </div>

        <div className="hidden lg:flex lg:col-span-5 justify-center">
          <Capa nome="mesa" sizes="360px" className="w-auto h-auto max-h-[32rem] object-contain" />
        </div>
      </motion.div>
    </section>
  )
}
