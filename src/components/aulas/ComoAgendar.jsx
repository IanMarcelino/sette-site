import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { CLUBE, urlAgendarAula } from '../../config/clube'

/**
 * Três passos, na ordem em que acontecem. É o processo que o clube confirmou em
 * novembro de 2026: aula se marca pelo WhatsApp, não pelo app.
 */
const PASSOS = [
  {
    titulo: 'Chame no WhatsApp',
    texto: `O número é ${CLUBE.telefone}. O botão abaixo já abre a conversa com a mensagem escrita.`,
  },
  {
    titulo: 'Conte para quem é a aula',
    texto: 'Diga se é para você ou para uma criança, se já jogou alguma vez e se prefere aula individual ou em grupo.',
  },
  {
    titulo: 'Combine o horário',
    texto: `O clube acerta com você o dia e a hora. A aula é na ${CLUBE.endereco}, no ${CLUBE.bairro}.`,
  },
]

export default function ComoAgendar() {
  const [ref, controls] = useScrollReveal(0.2)
  const agendar = urlAgendarAula()

  return (
    <section className="bg-warm py-20 sm:py-28 px-6 sm:px-10" ref={ref}>
      <motion.div
        className=""
        initial={{ opacity: 0, y: 30 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1 } } }}
      >
        <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
          Agendamento
        </span>
        <h2 className="font-display font-light text-navy text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-balance">
          Como agendar sua aula
        </h2>
        <div className="w-12 h-[2px] bg-terracotta my-8" />

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-x-10 gap-y-10 mt-12">
          {PASSOS.map((p, i) => (
            <li key={p.titulo} className="border-t border-sand-deep/60 pt-6">
              <span aria-hidden="true" className="block font-display text-5xl sm:text-6xl font-light text-terracotta tabular-nums leading-none">
                {i + 1}
              </span>
              <h3 className="mt-5 font-display text-2xl sm:text-3xl font-light text-navy">{p.titulo}</h3>
              <p className="mt-3 text-sm sm:text-base text-stone font-light leading-relaxed font-body max-w-sm">
                {p.texto}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8">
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
          <p className="text-sm text-stone font-light font-body">
            Só quer jogar?{' '}
            <Link
              to="/contato"
              className="text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300"
            >
              Reserve uma quadra pelo app
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </section>
  )
}
