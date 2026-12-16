import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'

import tenis from '../assets/tenis.webp'
import padel from '../assets/padel.webp'
import clube from '../assets/clube.webp'
import lifestyle from '../assets/lifestyle.webp'

// `foco` diz qual trecho da foto fica à vista quando ela é maior que o painel.
// Na horizontal, o ponto (0 a 1) que fica no meio: a bola, a raquete, o brasão,
// o rosto. Na vertical, de 0 (mostra o topo) a 1 (mostra a base), escolhido para
// o assunto ficar acima do texto.
const modalidades = [
  {
    img: tenis,
    lado: 1100,
    foco: [0.74, 0.85],
    label: 'Tênis',
    desc: 'Quadras de saibro em padrão internacional e aulas com professores certificados, da iniciação à competição.',
    // Leva às aulas, não às quadras: aula de tênis é o centro da oferta.
    to: '/aulas-de-tenis',
  },
  {
    img: padel,
    lado: 1100,
    foco: [0.64, 0.8],
    label: 'Padel',
    desc: 'Duas quadras de padel no Papicu, com paredes de vidro e grama sintética. Reserva pelo app, sem precisar ser membro.',
    to: '/o-clube#padel',
  },
  {
    img: clube,
    lado: 1100,
    foco: [0.5, 0.6],
    label: 'O Clube',
    desc: 'Uma marca construída com propósito — o símbolo que representa o ciclo do jogo, gravado no saibro.',
    to: '/o-clube',
  },
  {
    img: lifestyle,
    lado: 1291,
    foco: [0.46, 0.12],
    label: 'Lifestyle',
    desc: 'Convívio e encontro: o clube continua depois que a partida acaba.',
    to: '/o-clube#experiencia',
  },
]

// Tempo que o cursor precisa parar num painel antes de ele abrir. Sem isso,
// atravessar a faixa a caminho de outra coisa abre os quatro em sequência.
const ESPERA_CURSOR = 90

/**
 * As quatro portas do clube, de borda a borda.
 *
 * No computador os painéis dividem a largura da tela e um fica aberto por vez,
 * no cursor e no foco do teclado. O painel que abre só cresce, nunca sai de
 * baixo do cursor. No toque não existe cursor, então nada fica escondido: os
 * quatro aparecem inteiros, com o texto à vista. O desenho mora em `.partes`,
 * no index.css.
 */
export default function Modalidades() {
  const [ref, controls] = useScrollReveal(0.1)
  const faixa = useRef(null)
  const espera = useRef(null)
  const alvo = useRef(null)
  // O HTML do build já sai com o primeiro aberto: sem JavaScript a faixa
  // continua completa.
  const [aberto, setAberto] = useState(0)

  // A faixa chega dividida em quatro partes iguais e a primeira se abre diante
  // de quem rolou até aqui. É o que mostra, sem instrução, que ela se move.
  useEffect(() => {
    const el = faixa.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight) return

    setAberto(null)
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        setAberto((atual) => atual ?? 0)
        io.disconnect()
      },
      { threshold: 0.45 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => () => clearTimeout(espera.current), [])

  const cancelarEspera = () => {
    clearTimeout(espera.current)
    alvo.current = null
  }

  // Só o cursor que se moveu de verdade abre um painel. Quando o teclado abre
  // outro, os painéis deslizam sob o cursor parado e o navegador avisa a entrada
  // mesmo assim: sem este filtro, o cursor tomaria a faixa de quem usa o teclado.
  const abrirNoCursor = (i, e) => {
    if (alvo.current === i || (!e.movementX && !e.movementY)) return
    cancelarEspera()
    alvo.current = i
    espera.current = setTimeout(() => setAberto(i), ESPERA_CURSOR)
  }

  const abrirNoFoco = (i) => {
    cancelarEspera()
    setAberto(i)
  }

  return (
    <section className="bg-navy relative overflow-hidden" ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={controls}
        variants={{ visible: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.2 } } }}
        className="text-center px-6 pt-20 pb-10 sm:pt-24 sm:pb-12"
      >
        <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta-on-dark font-light font-body mb-4">
          O universo Sette
        </span>
        <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light text-cream text-balance">
          O clube em quatro partes
        </h2>
        <div className="mx-auto mt-5 w-12 h-[2px] bg-terracotta-on-dark" />
      </motion.div>

      <ul ref={faixa} className="partes" onMouseLeave={cancelarEspera}>
        {modalidades.map((m, i) => (
          <li key={m.label} className="parte" data-aberta={aberto === i || undefined}>
            <Link
              to={m.to}
              onMouseMove={(e) => abrirNoCursor(i, e)}
              onFocus={() => abrirNoFoco(i)}
              className="parte-link group"
            >
              <img
                src={m.img}
                alt=""
                loading="lazy"
                decoding="async"
                width={m.lado}
                height={m.lado}
                className="parte-foto"
                style={{ '--fx': m.foco[0], '--fy': m.foco[1] }}
              />
              <span className="parte-veu" aria-hidden="true" />

              <div className="parte-texto">
                <div>
                  <div className="parte-topo">
                    <h3 className="parte-nome font-display font-light text-cream">{m.label}</h3>
                    {/* Seta em traço de 1px, como as de Entre Sets. Fica na linha do
                        nome, e não no rodapé, para o botão do WhatsApp não cobri-la. */}
                    <svg
                      viewBox="0 0 24 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      aria-hidden="true"
                      className="parte-seta text-terracotta-on-photo"
                    >
                      <path d="M0 6h23M18 1l5 5-5 5" />
                    </svg>
                  </div>
                  <span className="parte-linha bg-terracotta-on-photo" aria-hidden="true" />
                </div>
                <p className="parte-desc text-sm sm:text-base text-cream/85 font-light leading-relaxed font-body">
                  {m.desc}
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
