import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import badgeWhite from '../assets/badge-white.svg'
import { useMovimentoReduzido } from '../hooks/useMovimentoReduzido'
import { urlWhatsapp } from '../config/clube'

// O botão do menu abre a conversa de reserva no WhatsApp do clube.
const RESERVAR = urlWhatsapp('Olá! Quero reservar uma quadra no Sette.')

const links = [
  { to: '/aulas-de-tenis', label: 'Aulas' },
  { to: '/o-clube', label: 'O Clube' },
  { to: '/contato', label: 'Contato' },
]

export default function Navbar() {
  const { scrollY } = useScroll()
  const location = useLocation()
  // Na Home a barra fica limpa durante toda a sequência de abertura (uma tela
  // e meia de rolagem) e só então ganha fundo.
  const bgOpacity = useTransform(scrollY, (v) => {
    const inicio = location.pathname === '/' && typeof window !== 'undefined' ? window.innerHeight * 1.45 : 0
    return Math.min(0.95, Math.max(0, ((v - inicio) / 200) * 0.95))
  })
  const [open, setOpen] = useState(false)
  const semMovimento = useMovimentoReduzido()
  const botaoRef = useRef(null)

  // Páginas cuja abertura é uma imagem de tela cheia começam com a barra limpa;
  // as outras, com ela sólida, para legibilidade.
  const solidByDefault = !['/', '/o-clube', '/aulas-de-tenis', '/contato'].includes(location.pathname)

  const fundo = useTransform(
    bgOpacity,
    (v) => `rgba(29, 41, 56, ${solidByDefault ? Math.max(v, 0.95) : v})`,
  )

  // O desfoque acompanha o fundo: sobre a abertura da Home a barra é limpa, sem
  // uma faixa borrada cortando a fotografia.
  const desfoque = useTransform(bgOpacity, (v) => `blur(${(solidByDefault ? 1 : v / 0.95) * 12}px)`)

  // Esc fecha o menu e devolve o foco ao botão que o abriu.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        botaoRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <motion.nav
      aria-label="Navegação principal"
      className="fixed top-0 left-0 right-0 z-50 px-6 sm:px-10 py-4 flex items-center justify-between"
      style={{ backgroundColor: fundo, backdropFilter: desfoque }}
    >
      {/* Marca. O selo redondo é o mesmo lockup da abertura da Home — o mesmo
          desenho na barra e na primeira coisa que a página mostra. */}
      <Link to="/" className="flex items-center" onClick={() => setOpen(false)}>
        <img
          src={badgeWhite}
          alt="Sette Racket Club — início"
          width={44}
          height={44}
          className="w-10 h-10 sm:w-11 sm:h-11"
        />
      </Link>

      {/* Navegação desktop */}
      <div className="hidden md:flex items-center gap-5 lg:gap-8">
        {links.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            className={({ isActive }) =>
              `text-[0.65rem] tracking-ultra-wide uppercase font-light font-body transition-colors duration-300 ${
                isActive ? 'text-terracotta-on-dark' : 'text-cream/75 hover:text-cream'
              }`
            }
          >
            {l.label}
          </NavLink>
        ))}
        <a
          href={RESERVAR}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-2 px-6 py-3 bg-terracotta border border-terracotta text-cream text-[0.65rem] tracking-ultra-wide uppercase font-light font-body hover:bg-terracotta-light hover:border-terracotta-light transition-colors duration-500 ease-out"
        >
          Reservar
          <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
        </a>
      </div>

      {/* Botão mobile. O padding negativo amplia a área de toque para 44×44
          sem mexer no desenho das três linhas. */}
      <button
        ref={botaoRef}
        type="button"
        aria-label={open ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={open}
        aria-controls="menu-mobile"
        onClick={() => setOpen((v) => !v)}
        className="md:hidden flex flex-col items-end justify-center gap-1.5 w-7 h-7 p-3 -m-3 box-content"
      >
        <motion.span
          animate={open ? { rotate: 45, y: 6, width: '100%' } : { rotate: 0, y: 0, width: '100%' }}
          className="block h-px w-full bg-cream origin-center"
        />
        <motion.span
          animate={open ? { opacity: 0 } : { opacity: 1, width: '70%' }}
          className="block h-px bg-cream"
        />
        <motion.span
          animate={open ? { rotate: -45, y: -6, width: '100%' } : { rotate: 0, y: 0, width: '40%' }}
          className="block h-px bg-cream origin-center"
        />
      </button>

      {/* Menu mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-mobile"
            initial={semMovimento ? { opacity: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={semMovimento ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            /* Era `bg-navy-deep/98` — valor fora da escala do Tailwind, então a
               classe nunca era gerada e o painel ficava sem fundo sobre a foto
               do Hero. `/95` existe e é indistinguível a olho nu. */
            className="md:hidden absolute top-full left-0 right-0 bg-navy-deep/95 backdrop-blur-lg border-t border-terracotta/20 px-6 py-6 flex flex-col"
          >
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-xs tracking-ultra-wide uppercase font-light font-body ${
                    isActive ? 'text-terracotta-on-dark' : 'text-cream/85'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href={RESERVAR}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-4 py-4 text-center bg-terracotta text-cream text-xs tracking-ultra-wide uppercase font-light font-body"
            >
              Reservar
              <span className="sr-only"> pelo WhatsApp (abre em nova aba)</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
