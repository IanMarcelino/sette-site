/**
 * Abertura das páginas internas.
 *
 * Mesma linguagem do fim da abertura da Home: a imagem toma a tela inteira, sem
 * coluna de texto separada dela, e o título assenta embaixo, à esquerda, na
 * calha do menu. A imagem se abre de uma faixa ao carregar e as linhas do título
 * sobem uma a uma; tudo em CSS (`.topo`, no index.css), então funciona sem
 * JavaScript e some sob movimento reduzido.
 *
 * `foco` é o `object-position` da imagem, para quando o assunto não está no
 * centro. `titulo` recebe as quebras já postas. `children` são as ações, quando há.
 */
export default function AberturaPagina({ eyebrow, titulo, texto, imagem, foco, children }) {
  return (
    <section className="topo bg-navy-deep">
      <div className="topo-imagem">
        <picture className="contents">
          <source srcSet={imagem.avif} sizes="100vw" type="image/avif" />
          <source srcSet={imagem.webp} sizes="100vw" type="image/webp" />
          <img
            src={imagem.src}
            srcSet={imagem.webp}
            sizes="100vw"
            alt={imagem.alt}
            width={imagem.w}
            height={imagem.h}
            fetchpriority="high"
            decoding="async"
            style={foco ? { objectPosition: foco } : undefined}
          />
        </picture>
      </div>
      <div aria-hidden="true" className="topo-veu" />

      <div className="topo-texto px-6 sm:px-10 pb-10 sm:pb-14 pt-28">
        <p className="topo-sobe text-[0.7rem] sm:text-xs tracking-ultra-wide uppercase text-terracotta-on-photo font-light font-body mb-5">
          {eyebrow}
        </p>
        <h1 className="topo-sobe font-display font-light text-cream text-5xl xs:text-6xl sm:text-7xl lg:text-8xl baixa:text-4xl leading-[0.98] text-balance">
          {titulo}
        </h1>
        <div className="topo-sobe mt-7 sm:mt-9 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
          <p className="text-base sm:text-lg text-cream/85 font-light leading-relaxed font-body max-w-xl">{texto}</p>
          {children && <div className="flex flex-wrap items-center gap-x-10 gap-y-4 flex-shrink-0">{children}</div>}
        </div>
      </div>
    </section>
  )
}
