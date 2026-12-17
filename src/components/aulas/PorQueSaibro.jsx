import { Link } from 'react-router-dom'
import { espacos } from '../../data/espacos'
import { prancha } from '../../data/pranchas'

const quadra = espacos.find((e) => e.id === 'tenis')
const detalhe = prancha('detalhe-tenis')
const TAMANHOS = '(min-width: 1024px) 56vw, 100vw'

/** O piso, na mesma composição das pranchas de O Clube: aquarela, foto e texto. */
export default function PorQueSaibro() {
  return (
    <section className="bg-paper px-6 sm:px-10 py-20 sm:py-28 overflow-hidden">
      <div className="prancha grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="prancha-cena relative lg:col-span-7">
          <picture className="contents">
            <source srcSet={quadra.avif} sizes={TAMANHOS} type="image/avif" />
            <img src={quadra.src} srcSet={quadra.webp} sizes={TAMANHOS} alt={quadra.alt} width={quadra.w} height={quadra.h} loading="lazy" decoding="async" className="prancha-aquarela w-full h-auto" />
          </picture>
          <div className="prancha-detalhe absolute right-0 top-0 w-[30%] max-w-[15rem]" style={{ '--cor': '#b5532c' }}>
            <picture className="contents">
              <source srcSet={detalhe.avif} type="image/avif" />
              <img src={detalhe.src} alt="Tênis de um jogador levantando saibro sobre a linha da quadra" width={480} height={480} loading="lazy" decoding="async" className="relative block w-full h-auto" />
            </picture>
          </div>
        </div>

        <div className="lg:col-span-5 lg:pr-8 xl:pr-16">
          <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-6">O piso</span>
          <h2 className="font-display font-light text-navy text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-balance">
            Por que aprender tênis no saibro
          </h2>
          <div className="w-12 h-[2px] bg-terracotta my-8" />
          <p className="text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
            O saibro é a superfície mais lenta do tênis. A bola perde velocidade e sobe mais depois do quique, e isso dá
            tempo: de chegar, de preparar o golpe, de devolver.
          </p>
          <p className="mt-5 text-base sm:text-lg text-paper-ink font-light leading-relaxed font-body max-w-lg">
            Para quem está começando, são mais bolas em jogo. Para quem já joga, é o piso que ensina a construir o ponto
            em vez de apressar o fim.
          </p>
          <p className="mt-5 text-sm sm:text-base font-light font-body">
            <Link to="/o-clube#tenis" className="inline-block py-3 text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300">
              Conheça as seis quadras de saibro do Sette
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
