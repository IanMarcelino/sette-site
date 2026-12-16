import { Link } from 'react-router-dom'
import { caminhoDoArtigo } from '../../data/artigos'

/**
 * Um artigo numa lista sobre papel.
 *
 * O filete de 2px cresce sob a linha, como no trilho do carrossel: é o mesmo
 * gesto dizendo a mesma coisa, "é este". `onAtivar` avisa a figura ao lado, no
 * cursor e no foco do teclado.
 */
export default function LinhaArtigo({ artigo, onAtivar, nivel: Titulo = 'h4', resumo = true }) {
  return (
    <li className="relative border-b border-paper-ink/25">
      <Link
        to={caminhoDoArtigo(artigo.slug)}
        onMouseEnter={onAtivar}
        onFocus={onAtivar}
        className="group block py-6 sm:py-7 [-webkit-tap-highlight-color:transparent]"
      >
        <span className="flex items-baseline justify-between gap-6">
          <Titulo className="font-display text-2xl sm:text-3xl font-light text-navy leading-snug text-balance group-hover:text-terracotta group-active:text-terracotta transition-colors duration-500 ease-out">
            {artigo.titulo}
          </Titulo>{' '}
          {/* Seta em traço de 1px, como as do carrossel. */}
          <svg
            viewBox="0 0 24 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
            className="w-6 h-3 flex-shrink-0 text-terracotta transition-transform duration-500 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none"
          >
            <path d="M0 6h23M18 1l5 5-5 5" />
          </svg>
        </span>
        {resumo && (
          <span className="block mt-3 text-sm sm:text-base text-paper-ink font-light leading-relaxed font-body max-w-xl">
            {artigo.descricao}
          </span>
        )}{' '}
        <span className="block mt-3 text-sm text-paper-ink font-light font-body">
          <span className="text-terracotta">{artigo.tema}</span>{' '}
          <span aria-hidden="true">·</span> {artigo.minutos} min de leitura
        </span>
        <span
          aria-hidden="true"
          className="absolute -bottom-px left-0 h-[2px] w-0 bg-terracotta transition-all duration-700 ease-out group-hover:w-full group-focus-visible:w-full motion-reduce:transition-none"
        />
      </Link>
    </li>
  )
}
