import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { useCarrossel } from '../../hooks/useCarrossel'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useMovimentoReduzido } from '../../hooks/useMovimentoReduzido'
import { ARTIGOS, MOMENTOS } from '../../data/artigos'
import Capa from './Capa'
import Figuras from './Figuras'
import LinhaArtigo from './LinhaArtigo'

const ease = [0.25, 0.1, 0.25, 1]

// Um momento sem artigo não aparece: o trilho não promete página vazia.
const GRUPOS = MOMENTOS.map((m) => ({ ...m, artigos: ARTIGOS.filter((a) => a.momento === m.id) })).filter(
  (g) => g.artigos.length,
)
const numero = (i) => String(i + 1).padStart(2, '0')

/**
 * Desktop: um momento por vez, e a figura que segue o cursor.
 *
 * O trilho vem em cima, e não embaixo como em "Quatro tempos": lá ele mostra
 * onde se está numa sequência; aqui ele é a resposta à pergunta do título, e
 * embaixo ficava fora da primeira tela.
 */
function MomentosInterativos() {
  const { ativo, ir } = useCarrossel(GRUPOS.length)
  const botoes = useRef([])
  const semMovimento = useMovimentoReduzido()
  const grupo = GRUPOS[ativo]
  const [artigo, setArtigo] = useState(null)
  const [anuncio, setAnuncio] = useState('')
  const escolher = (i) => {
    ir(i)
    setAnuncio(`${GRUPOS[i].titulo}. ${GRUPOS[i].texto}`)
  }

  // As setas valem só no trilho, e levam o foco junto. Se valessem na seção
  // inteira, trocar o momento com o foco num artigo tiraria esse artigo do DOM,
  // e quem navega por teclado voltaria ao começo da página.
  const aoTeclar = (e) => {
    const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!passo || e.altKey || e.ctrlKey || e.metaKey) return
    e.preventDefault()
    const alvo = (ativo + passo + GRUPOS.length) % GRUPOS.length
    escolher(alvo)
    botoes.current[alvo]?.focus()
  }

  const emFoco = grupo.artigos.includes(artigo) ? artigo : grupo.artigos[0]

  return (
    <div role="group" aria-roledescription="carrossel" aria-label="Artigos por momento">
      <nav aria-label="Momentos" onKeyDown={aoTeclar} className="mb-14 grid grid-cols-3 border-t border-paper-ink/20">
        {GRUPOS.map((g, i) => (
          <button
            key={g.id}
            type="button"
            ref={(el) => {
              botoes.current[i] = el
            }}
            onClick={() => escolher(i)}
            aria-current={i === ativo ? 'true' : undefined}
            className="group relative text-left py-6 pr-5 transition-colors duration-300 hover:bg-navy/[0.03] active:bg-navy/[0.05] [-webkit-tap-highlight-color:transparent]"
          >
            <span
              aria-hidden="true"
              className={`absolute top-0 left-0 h-[2px] bg-terracotta transition-all duration-700 ease-out motion-reduce:transition-none ${
                i === ativo ? 'w-full' : 'w-0 group-hover:w-6'
              }`}
            />
            <span
              aria-hidden="true"
              className={`block font-body text-[0.65rem] tracking-[0.2em] tabular-nums transition-colors duration-300 ${
                i === ativo ? 'text-terracotta' : 'text-paper-ink'
              }`}
            >
              {numero(i)}
            </span>
            <span
              className={`block mt-3 font-display text-2xl font-light transition-colors duration-300 ${
                i === ativo ? 'text-navy' : 'text-paper-ink group-hover:text-navy'
              }`}
            >
              {g.titulo}
            </span>
          </button>
        ))}
      </nav>

      <div className="grid grid-cols-12 gap-16 items-center">
        <Figuras
          nomes={ARTIGOS.map((a) => a.capa)}
          ativa={emFoco.capa}
          sizes="440px"
          className="col-span-5 aspect-[1095/1300] max-h-[66svh] w-full"
        />

        <div className="col-span-7 min-h-[30rem] flex flex-col justify-center">
          {/* O anúncio mora fora da troca: só o momento e a frase, em vez da
              lista inteira lida de uma vez. */}
          <p className="sr-only" aria-live="polite">
            {anuncio}
          </p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={grupo.id}
              initial={{ opacity: 0, y: semMovimento ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: semMovimento ? 0 : -16 }}
              transition={{ duration: semMovimento ? 0 : 0.5, ease }}
            >
              <h3 className="sr-only">{grupo.titulo}</h3>
              <p className="text-lg text-paper-ink font-light leading-relaxed font-body">{grupo.texto}</p>
              <ul className="mt-6 border-t border-paper-ink/25">
                {grupo.artigos.map((a) => (
                  <LinhaArtigo key={a.slug} artigo={a} onAtivar={() => setArtigo(a)} />
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

/** Celular e HTML do build: todos os momentos em sequência, nada escondido. */
function MomentosEmpilhados() {
  return GRUPOS.map((g, i) => (
    <div key={g.id} id={g.id} className={`scroll-mt-24 ${i > 0 ? 'mt-20' : ''}`}>
      <div className="flex items-end justify-between gap-6">
        <div>
          <span aria-hidden="true" className="block font-body text-[0.65rem] tracking-[0.2em] text-terracotta tabular-nums">
            {numero(i)}
          </span>
          <h3 className="mt-3 font-display text-3xl sm:text-4xl font-light text-navy leading-tight">{g.titulo}</h3>
          <p className="mt-3 text-base text-paper-ink font-light leading-relaxed font-body">{g.texto}</p>
        </div>
        <Capa nome={g.artigos[0].capa} sizes="112px" decorativa className="w-24 sm:w-28 h-32 object-contain flex-shrink-0" />
      </div>
      <ul className="mt-6 border-t border-paper-ink/25">
        {g.artigos.map((a) => (
          <LinhaArtigo key={a.slug} artigo={a} />
        ))}
      </ul>
    </div>
  ))
}

/**
 * "Em que ponto do jogo você está?" — os artigos pelo momento de quem lê.
 *
 * Mesmo vocabulário de "Quatro tempos do mesmo dia": uma composição por vez e o
 * trilho mostrando a série. O que esta tem de próprio é a figura, que acompanha
 * o artigo sob o cursor ou sob o foco.
 *
 * O HTML do build sai na versão empilhada, com todos os artigos ligados: é a que
 * o buscador lê. A interativa só existe depois de o JavaScript medir a tela.
 */
export default function Momentos() {
  const [ref, controls] = useScrollReveal(0.1)
  const noDesktop = useMediaQuery('(min-width: 1024px)')

  return (
    <section id="artigos" className="bg-paper py-20 sm:py-28 lg:py-32 px-6 sm:px-10 scroll-mt-16" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end mb-14"
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1 } } }}
        >
          <div className="lg:col-span-7">
            <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">
              Artigos
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-light text-navy leading-[1.08] text-balance">
              Em que ponto do jogo você está?
            </h2>
            <div className="w-12 h-[2px] bg-terracotta mt-8" />
          </div>
          <p className="lg:col-span-5 text-base text-paper-ink font-light leading-relaxed font-body max-w-md">
            Cada artigo responde a uma dúvida e leva três ou quatro minutos.
            Comece pelo que se parece com você.
          </p>
        </motion.div>

        {noDesktop ? <MomentosInterativos /> : <MomentosEmpilhados />}
      </div>
    </section>
  )
}
