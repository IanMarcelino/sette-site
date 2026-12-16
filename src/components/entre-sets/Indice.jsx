import { useEffect, useState } from 'react'
import { ancora, secoes } from './secoes'

/**
 * Índice do artigo, ao lado do texto, com a seção em leitura marcada.
 *
 * A marca é o filete de 2px do trilho dos carrosséis. Vale a última seção cujo
 * título já chegou ao topo da leitura. Só no
 * desktop: no celular não há margem para ele, e são três ou quatro minutos.
 */
export default function Indice({ texto }) {
  const titulos = secoes(texto)
  const [ativa, setAtiva] = useState(-1)

  useEffect(() => {
    const alvos = secoes(texto).map((t) => document.getElementById(ancora(t)))
    let quadro = 0
    const medir = () => {
      quadro = 0
      // Logo abaixo de onde um título para quando se clica nele (scroll-mt-28).
      const linha = 130
      // No fim da página as últimas seções podem não alcançar a linha.
      const noFim = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setAtiva(noFim ? alvos.length - 1 : alvos.filter((el) => el && el.getBoundingClientRect().top <= linha).length - 1)
    }
    const aoRolar = () => {
      if (!quadro) quadro = requestAnimationFrame(medir)
    }
    medir()
    window.addEventListener('scroll', aoRolar, { passive: true })
    window.addEventListener('resize', aoRolar)
    return () => {
      cancelAnimationFrame(quadro)
      window.removeEventListener('scroll', aoRolar)
      window.removeEventListener('resize', aoRolar)
    }
  }, [texto])

  return (
    <aside aria-label="Neste artigo" className="hidden lg:block lg:col-span-4">
      <ul className="sticky top-28 border-t border-sand-deep/60 text-sm font-light font-body">
        {titulos.map((t, i) => (
          <li key={t} className="relative border-b border-sand">
            <a
              href={`#${ancora(t)}`}
              aria-current={i === ativa ? 'location' : undefined}
              className={`block py-3 transition-colors duration-300 hover:text-terracotta ${
                i === ativa ? 'text-navy' : 'text-stone'
              }`}
            >
              {t}
            </a>
            <span
              aria-hidden="true"
              className={`absolute -bottom-px left-0 h-[2px] bg-terracotta transition-all duration-700 ease-out motion-reduce:transition-none ${
                i === ativa ? 'w-full' : 'w-0'
              }`}
            />
          </li>
        ))}
      </ul>
    </aside>
  )
}
