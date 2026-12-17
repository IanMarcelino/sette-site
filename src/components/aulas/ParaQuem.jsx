import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../../hooks/useScrollReveal'

/**
 * Para quem é a aula.
 *
 * Três situações, com as palavras que cada pessoa usaria para se descrever. Os
 * fatos saem das fichas em `src/data/elenco.js` e das perguntas frequentes:
 * idade mínima, turmas e preço não estão registrados e por isso não aparecem.
 */
const PUBLICOS = [
  {
    titulo: 'Para quem nunca jogou',
    texto:
      'Não é preciso saber jogar para marcar a primeira aula. O começo é segurar a raquete, acertar a bola e entender a quadra. Aula individual dá atenção inteira a quem está começando; em grupo, você divide a quadra com outros alunos.',
    link: { to: '/guia-do-jogador/como-comecar-no-tenis', rotulo: 'O que levar na primeira aula' },
  },
  {
    titulo: 'Tênis infantil',
    texto:
      'O elenco tem professores com anos de trabalho com crianças. Ednardo de Oliveira criou a metodologia Kids, de desenvolvimento infantil pelo tênis, e Danilo Lobão ensina da iniciação à performance há mais de quinze anos.',
  },
  {
    titulo: 'Para quem já joga e quer competir',
    texto:
      'Técnica, estratégia e movimentação com treinadores certificados pela CBT e pela ITF. Danilo é capitão da equipe do Ceará na Copa das Federações, e Alberto Araripe cuida da preparação física de quem disputa torneio.',
  },
]

export default function ParaQuem() {
  const [ref, controls] = useScrollReveal(0.15)

  return (
    <section className="bg-cream py-20 sm:py-28 px-6 sm:px-10" ref={ref}>
      <motion.div
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16"
        initial={{ opacity: 0, y: 30 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1 } } }}
      >
        <div className="lg:col-span-4">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
            Para quem é
          </span>
          <h2 className="font-display font-light text-navy text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-balance">
            Do primeiro contato à competição
          </h2>
          <div className="w-12 h-[2px] bg-terracotta mt-8" />
        </div>

        <div className="lg:col-span-8 divide-y divide-sand border-t border-b border-sand">
          {PUBLICOS.map((p) => (
            <div key={p.titulo} className="py-10 sm:py-12 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8">
              <h3 className="sm:col-span-5 font-display text-2xl sm:text-3xl font-light text-navy leading-snug text-balance">
                {p.titulo}
              </h3>
              <div className="sm:col-span-7 text-sm sm:text-base text-stone font-light leading-relaxed font-body">
                <p>{p.texto}</p>
                {p.link && (
                  <p className="mt-1">
                    <Link
                      to={p.link.to}
                      className="inline-block py-3 text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300"
                    >
                      {p.link.rotulo}
                    </Link>
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
