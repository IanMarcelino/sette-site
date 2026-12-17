import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useMovimentoReduzido } from '../../hooks/useMovimentoReduzido'
import { RESPOSTAS } from '../../data/respostas'
import Grain from '../Grain'

const ease = [0.25, 0.1, 0.25, 1]
const ITENS = RESPOSTAS.flatMap((r) => r.itens.map((i) => ({ ...i, esporte: r.esporte })))
const LINK =
  'inline-block py-3 text-terracotta-on-dark underline underline-offset-4 decoration-1 hover:text-cream transition-colors duration-300'

/** Desktop: as perguntas são o índice; a resposta, a voz grande ao lado. */
function Dialogo() {
  const [ativa, setAtiva] = useState(0)
  const semMovimento = useMovimentoReduzido()
  const atual = ITENS[ativa]

  return (
    <div className="grid grid-cols-12 gap-16 items-center">
      <ul className="col-span-6 border-t border-cream/20">
        {ITENS.map((i, n) => (
          <li key={i.pergunta} className="relative border-b border-cream/20">
            <button
              type="button"
              onClick={() => setAtiva(n)}
              aria-pressed={n === ativa}
              aria-controls="resposta-curta"
              className="group w-full flex items-baseline gap-5 py-5 text-left transition-colors duration-300 hover:bg-cream/[0.04] active:bg-cream/[0.08] [-webkit-tap-highlight-color:transparent]"
            >
              <span
                className={`flex-1 font-display text-xl xl:text-2xl font-light leading-snug transition-colors duration-300 ${
                  n === ativa ? 'text-cream' : 'text-stone-light group-hover:text-cream'
                }`}
              >
                {i.pergunta}
              </span>
              <span className="text-[0.65rem] tracking-[0.16em] uppercase text-stone-light/80 font-light font-body">
                {i.esporte}
              </span>
            </button>
            <span
              aria-hidden="true"
              className={`absolute -bottom-px left-0 h-[2px] bg-terracotta-on-dark transition-all duration-700 ease-out motion-reduce:transition-none ${
                n === ativa ? 'w-full' : 'w-0'
              }`}
            />
          </li>
        ))}
      </ul>

      <div id="resposta-curta" aria-live="polite" className="col-span-6 min-h-[20rem] flex items-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={atual.pergunta}
            initial={{ opacity: 0, x: semMovimento ? 0 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: semMovimento ? 0 : -24 }}
            transition={{ duration: semMovimento ? 0 : 0.4, ease }}
          >
            <p className="font-display text-3xl xl:text-4xl font-light text-cream leading-snug text-balance">
              {atual.resposta}
            </p>
            <p className="mt-7 text-base font-light font-body">
              <Link to={atual.link.to} className={LINK}>
                {atual.link.rotulo}
              </Link>
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

/** Celular e HTML do build: `<details>` nativo, com toda resposta no documento. */
function Lista() {
  return (
    <div className="border-t border-cream/20">
      {ITENS.map((i) => (
        <details key={i.pergunta} className="group border-b border-cream/20">
          <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden [-webkit-tap-highlight-color:transparent]">
            <h3 className="font-display text-xl sm:text-2xl font-light text-cream leading-snug text-balance">
              {i.pergunta}
            </h3>
            <span aria-hidden="true" className="relative w-4 h-4 flex-shrink-0">
              <span className="absolute top-1/2 left-0 w-full h-px -translate-y-1/2 bg-terracotta-on-dark" />
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-terracotta-on-dark transition-transform duration-500 ease-out group-open:scale-y-0 motion-reduce:transition-none" />
            </span>
          </summary>
          <div className="pb-5 pr-10 text-base text-stone-light font-light leading-relaxed font-body">
            <p>{i.resposta}</p>
            <Link to={i.link.to} className={LINK}>
              {i.link.rotulo}
            </Link>
          </div>
        </details>
      ))}
    </div>
  )
}

/**
 * Respostas curtas, em campo escuro.
 *
 * É a parte da página que se comporta como conversa: a pessoa escolhe a
 * pergunta e ouve a resposta. Por isso a resposta vai em Cormorant, que no
 * sistema é voz, e a pergunta escolhida só clareia, sem virar botão cheio.
 */
export default function Respostas() {
  const [ref, controls] = useScrollReveal(0.15)
  const noDesktop = useMediaQuery('(min-width: 1024px)')

  return (
    <section className="relative bg-navy overflow-hidden py-20 sm:py-28 lg:py-32 px-6 sm:px-10" ref={ref}>
      <Grain />
      <div className="absolute top-0 left-0 w-full h-[2px] bg-terracotta" />

      <motion.div
        className="relative z-10 max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1 } } }}
      >
        <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta-on-dark font-light font-body mb-6">
          Em duas linhas
        </span>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-cream leading-[1.08] text-balance">
          Respostas curtas
        </h2>
        <div className="w-12 h-[2px] bg-terracotta-on-dark mt-8 mb-12 lg:mb-16" />

        {noDesktop ? <Dialogo /> : <Lista />}
      </motion.div>

      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-terracotta" />
    </section>
  )
}
