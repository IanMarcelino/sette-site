import { Link } from 'react-router-dom'
import { ancora } from './indice'

/**
 * Desenha o texto de um artigo a partir do Markdown de `src/artigos`.
 *
 * Entende só o que os artigos usam: parágrafo, `##`, `###`, lista com `-` ou
 * `1.`, tabela, **ênfase** e [link](/caminho). É pouco de propósito: uma
 * biblioteca de Markdown pesaria mais que os textos, e o que ela traz a mais
 * (HTML cru, imagem solta) é justamente o que tiraria o artigo do sistema.
 */

const EH_LISTA = /^(-|\d+\.)\s+/

function blocos(texto) {
  return texto
    .trim()
    .split(/\n{2,}/)
    .map((bruto) => {
      const linhas = bruto.split('\n')
      if (bruto.startsWith('### ')) return { tipo: 'h3', texto: bruto.slice(4) }
      if (bruto.startsWith('## ')) return { tipo: 'h2', texto: bruto.slice(3) }
      if (linhas.every((l) => EH_LISTA.test(l))) {
        return { tipo: /^\d/.test(bruto) ? 'ol' : 'ul', itens: linhas.map((l) => l.replace(EH_LISTA, '')) }
      }
      if (linhas.every((l) => l.startsWith('|'))) {
        const celulas = linhas.map((l) => l.slice(1, -1).split('|').map((c) => c.trim()))
        return { tipo: 'tabela', cabeca: celulas[0], corpo: celulas.slice(2) }
      }
      return { tipo: 'p', texto: linhas.join(' ') }
    })
}

const CLASSE_LINK =
  'text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300'

/** Ênfase vira cor, não peso: o sistema inteiro vive em peso 300. */
function Linha({ children }) {
  return children.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((parte, i) => {
    if (parte.startsWith('**')) {
      return (
        <strong key={i} className="font-light text-navy">
          {parte.slice(2, -2)}
        </strong>
      )
    }
    const link = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (!link) return parte
    const [, rotulo, destino] = link
    return destino.startsWith('/') ? (
      <Link key={i} to={destino} className={CLASSE_LINK}>
        {rotulo}
      </Link>
    ) : (
      <a key={i} href={destino} target="_blank" rel="noopener noreferrer" className={CLASSE_LINK}>
        {rotulo}
      </a>
    )
  })
}

const CORPO = 'text-base sm:text-lg text-stone font-light leading-relaxed font-body'

function Tabela({ cabeca, corpo, nome }) {
  return (
    // Cabe no celular quebrando linha; se uma tabela for larga demais, rola
    // dentro da própria caixa, nunca a página.
    <div className="my-10 overflow-x-auto" tabIndex={0} role="region" aria-label={`Tabela: ${nome}`}>
      <table className="w-full border-collapse text-left font-body font-light text-sm sm:text-base">
        <thead>
          <tr className="border-b border-terracotta">
            {/* Canto vazio é célula comum: cabeçalho sem texto não nomeia nada. */}
            {cabeca.map((c, i) =>
              c ? (
                <th key={i} scope="col" className="py-3 pr-4 sm:pr-6 font-display font-light text-lg sm:text-xl text-navy">
                  {c}
                </th>
              ) : (
                <td key={i} />
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {corpo.map((linha) => (
            <tr key={linha[0]} className="border-b border-sand align-top">
              {linha.map((c, i) =>
                i === 0 ? (
                  <th key={i} scope="row" className="py-3.5 pr-4 sm:pr-6 font-light text-navy">
                    {c}
                  </th>
                ) : (
                  <td key={i} className="py-3.5 pr-4 sm:pr-6 text-stone">
                    {c}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function TextoArtigo({ children }) {
  const lista = blocos(children)
  const secaoDe = (i) => lista.slice(0, i).filter((b) => b.tipo === 'h2').at(-1)?.texto ?? 'comparação'

  return lista.map((b, i) => {
    if (b.tipo === 'h2') {
      return (
        <h2 key={i} id={ancora(b.texto)} className="scroll-mt-28 mt-14 sm:mt-16 mb-5 font-display text-3xl sm:text-4xl font-light text-navy leading-tight text-balance">
          {b.texto}
        </h2>
      )
    }
    if (b.tipo === 'h3') {
      return (
        <h3 key={i} className="mt-10 mb-3 font-display text-2xl font-light text-navy leading-snug">
          {b.texto}
        </h3>
      )
    }
    if (b.tipo === 'tabela') return <Tabela key={i} cabeca={b.cabeca} corpo={b.corpo} nome={secaoDe(i)} />
    if (b.tipo === 'ul' || b.tipo === 'ol') {
      const Lista = b.tipo
      return (
        <Lista
          key={i}
          className={`my-6 pl-5 space-y-3 marker:text-terracotta ${b.tipo === 'ol' ? 'list-decimal' : 'list-[square]'} ${CORPO}`}
        >
          {b.itens.map((item) => (
            <li key={item} className="pl-2">
              <Linha>{item}</Linha>
            </li>
          ))}
        </Lista>
      )
    }
    return (
      <p key={i} className={i === 0 ? 'mb-8 font-display text-xl sm:text-2xl text-navy font-light leading-relaxed' : `my-5 ${CORPO}`}>
        <Linha>{b.texto}</Linha>
      </p>
    )
  })
}
