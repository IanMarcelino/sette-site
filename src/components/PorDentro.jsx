import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const arquivos = import.meta.glob('../assets/fotos/*.{avif,webp}', { eager: true, import: 'default' })
const projeto = import.meta.glob('../assets/carousel-[234].{avif,webp}', { eager: true, import: 'default' })

// Fotografia do clube (várias larguras) ou imagem do projeto (uma só, 2400px).
const fontes = (f, tipo) =>
  f.projeto
    ? projeto[`../assets/${f.projeto}.${tipo}`]
    : f.l.map((w) => `${arquivos[`../assets/fotos/${f.nome}-${w}.${tipo}`]} ${w}w`).join(', ')

// `r` é largura ÷ altura do arquivo: é ela que dá a largura do quadro.
const FOTOS = [
  { projeto: 'carousel-2', nome: 'social', r: 2400 / 1340, titulo: 'Área social', texto: 'Mesas ao lado das quadras de padel, para o tempo entre uma partida e outra.', alt: 'Área social com mesas de madeira ao lado de uma quadra de padel, cercada de palmeiras' },
  { projeto: 'carousel-3', nome: 'lounge3d', r: 2400 / 1340, titulo: 'Lounge', texto: 'Sombra, sofá e conversa. O clube fora da quadra.', alt: 'Lounge com sofás verdes, mesa de pedra e vista para as quadras' },
  { nome: 'raquetes', l: [1000, 1800], r: 1800 / 1013, titulo: 'Parede de raquetes', texto: 'A história do jogo, em madeira.', alt: 'Raquetes antigas de madeira penduradas numa parede de madeira' },
  { projeto: 'carousel-4', nome: 'padel3d', r: 2400 / 1339, titulo: 'Quadras de padel', texto: 'Duas quadras com paredes de vidro e grama sintética.', alt: 'Quadra de padel com grama sintética e paredes de vidro' },
  { nome: 'lounge', l: [600, 1000], r: 1000 / 1386, titulo: 'Vista para a quadra', texto: 'Do lounge, o jogo continua do outro lado do vidro.', alt: 'Lounge do clube à noite, com janela para a quadra de saibro' },
  { nome: 'vestiario', l: [600, 1000], r: 1000 / 1386, titulo: 'Vestiários', texto: 'Armários numerados, à meia-luz.', alt: 'Vestiário com armários escuros numerados e dois bancos' },
]

/**
 * O clube por dentro, em fotografia.
 *
 * No computador a seção prende e a rolagem vertical leva a fila de fotos para o
 * lado; uma linha embaixo mostra quanto falta. No toque, e para quem pediu
 * movimento reduzido, é uma fila que se arrasta com o dedo, sem prender nada.
 */
export default function PorDentro() {
  const secao = useRef(null)
  const trilho = useRef(null)
  const linha = useRef(null)
  const [preso, setPreso] = useState(false)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)', () => {
      setPreso(true)
      const percurso = () => Math.max(0, trilho.current.scrollWidth - secao.current.clientWidth)
      gsap.to(trilho.current, {
        x: () => -percurso(),
        ease: 'none',
        scrollTrigger: {
          trigger: secao.current,
          pin: true,
          scrub: 0.6,
          end: () => `+=${percurso()}`,
          invalidateOnRefresh: true,
          onUpdate: (st) => gsap.set(linha.current, { scaleX: st.progress }),
        },
      })
      return () => setPreso(false)
    })
    return () => mm.revert()
  }, [])

  return (
    <section
      ref={secao}
      aria-label="O clube por dentro"
      className={`pordentro bg-warm relative ${preso ? 'h-svh overflow-hidden' : 'py-16 sm:py-24'}`}
    >
      <div
        ref={trilho}
        className={`flex items-center gap-6 sm:gap-10 px-6 sm:px-10 ${
          preso ? 'h-full w-max pt-16 pb-10 will-change-transform' : 'overflow-x-auto snap-x snap-mandatory scroll-px-6 sm:scroll-px-10 pb-6'
        }`}
      >
        <div className="flex-shrink-0 w-[78vw] sm:w-[26rem] snap-start pr-4">
          <span className="block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-5">
            Por dentro
          </span>
          <h2 className="font-display font-light text-navy text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-balance">
            O clube continua fora da quadra
          </h2>
          <div className="w-12 h-[2px] bg-terracotta my-7" />
          <p className="text-sm sm:text-base text-stone font-light leading-relaxed font-body max-w-sm">
            Seis quadras de tênis no saibro, duas de padel, um bar, um lounge e um jardim, no mesmo
            quarteirão do Papicu.
          </p>
          <Link
            to="/o-clube"
            className="group inline-flex items-center gap-4 mt-8 text-[0.7rem] tracking-ultra-wide uppercase text-terracotta font-light font-body"
          >
            Conheça o clube
            <svg viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true" className="w-8 h-4 transition-transform duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none">
              <path d="M0 6h23M18 1l5 5-5 5" />
            </svg>
          </Link>
        </div>

        {FOTOS.map((f, i) => (
          <figure key={f.nome} className="pordentro-foto flex-shrink-0 snap-start" style={{ '--r': f.r }}>
            <div className="overflow-hidden bg-sand">
              <picture>
                <source srcSet={fontes(f, 'avif')} sizes={f.r > 1 ? '(min-width:1024px) 60vw, 90vw' : '(min-width:1024px) 30vw, 70vw'} type="image/avif" />
                <img
                  srcSet={f.projeto ? undefined : fontes(f, 'webp')}
                  sizes={f.projeto ? undefined : f.r > 1 ? '(min-width:1024px) 60vw, 90vw' : '(min-width:1024px) 30vw, 70vw'}
                  src={f.projeto ? fontes(f, 'webp') : arquivos[`../assets/fotos/${f.nome}-${f.l[1]}.webp`]}
                  alt={f.alt}
                  loading="lazy"
                  decoding="async"
                  width={f.projeto ? 2400 : f.l[1]}
                  height={Math.round((f.projeto ? 2400 : f.l[1]) / f.r)}
                  className="block w-full h-full object-cover"
                  draggable={false}
                />
              </picture>
            </div>
            <figcaption className="mt-4 flex items-baseline gap-4">
              <span aria-hidden="true" className="text-[0.65rem] tracking-[0.2em] text-terracotta font-light font-body tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span>
                <span className="block font-display font-light text-navy text-2xl">{f.titulo}</span>
                <span className="block mt-1 text-sm text-stone font-light font-body">{f.texto}</span>
              </span>
            </figcaption>
          </figure>
        ))}
        <div aria-hidden="true" className="flex-shrink-0 w-px sm:w-6" />
      </div>

      {preso && (
        <div aria-hidden="true" className="absolute left-6 sm:left-10 right-6 sm:right-10 bottom-8 h-[2px] bg-sand">
          <div ref={linha} className="h-full bg-terracotta origin-left" style={{ transform: 'scaleX(0)' }} />
        </div>
      )}
    </section>
  )
}
