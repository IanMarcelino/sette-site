import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { urlWhatsapp } from '../config/clube'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// A quadra de saibro ao anoitecer, na imagem do projeto de arquitetura: é a que
// melhor mostra o clube inteiro, da cobertura ao bar.
import paisagemAvif from '../assets/carousel-1.avif'
import paisagemWebp from '../assets/carousel-1.webp'
import retratoAvif from '../assets/carousel-1-retrato.avif'
import retratoWebp from '../assets/carousel-1-retrato.webp'

gsap.registerPlugin(ScrollTrigger)

/**
 * Abertura da Home, em três tempos.
 *
 * 1. A página abre no escuro: o nome do clube, enorme, e a quadra vista por uma
 *    janela estreita no meio da tela. A foto acompanha o cursor.
 * 2. Rolar abre a janela até a foto tomar a tela inteira; o nome desce para o
 *    canto e encolhe.
 * 3. A frase e os dois caminhos (reservar, conhecer) entram por último.
 *
 * Sem JavaScript ou com movimento reduzido a página já começa no tempo 3: o
 * desenho do index.css (`.abre`) trata disso.
 */
export default function Hero() {
  const secao = useRef(null)

  useEffect(() => {
    const el = secao.current
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const q = gsap.utils.selector(el)
      el.dataset.viva = ''

      // Entrada, uma vez: a janela se abre de uma linha e o nome sobe.
      gsap.fromTo(q('.abre-foto'), { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.out', delay: 0.15 })
      gsap.from(q('.abre-letra'), { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.06, delay: 0.35 })
      gsap.from(q('.abre-sub, .abre-role'), { opacity: 0, duration: 1, delay: 1.2 })

      // A rolagem conduz o resto.
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top top', end: 'bottom bottom', scrub: 0.5 },
      })
      tl.fromTo(q('.abre-janela'), { '--a': 1 }, { '--a': 0, duration: 0.6 }, 0)
        .fromTo(q('.abre-foto-in'), { scale: 1.25 }, { scale: 1, duration: 0.6 }, 0)
        .to(q('.abre-role'), { opacity: 0, duration: 0.1 }, 0)
        .fromTo(q('.abre-veu'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.35)
        .to(q('.abre-nome'), { scale: 0.42, x: () => -el.clientWidth / 2 + margem(el), y: () => window.innerHeight * 0.16, duration: 0.5 }, 0.15)
        .to(q('.abre-sub'), { opacity: 0, duration: 0.15 }, 0.15)
        .fromTo(q('.abre-fim > *'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.2, stagger: 0.06 }, 0.62)

      // A foto acompanha o cursor, de leve.
      const mover = (e) => {
        const r = el.getBoundingClientRect()
        gsap.to(q('.abre-foto-in'), {
          x: (e.clientX / r.width - 0.5) * -28,
          y: (e.clientY / window.innerHeight - 0.5) * -18,
          duration: 1.2,
          ease: 'power3.out',
        })
      }
      el.addEventListener('pointermove', mover)
      return () => {
        el.removeEventListener('pointermove', mover)
        delete el.dataset.viva
      }
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={secao} className="abre bg-navy-deep">
      <div className="abre-palco">
        <div className="abre-janela">
          <div className="abre-foto">
            <picture className="contents">
              <source media="(orientation: portrait)" srcSet={retratoAvif} type="image/avif" />
              <source media="(orientation: portrait)" srcSet={retratoWebp} type="image/webp" />
              <source srcSet={paisagemAvif} type="image/avif" />
              <source srcSet={paisagemWebp} type="image/webp" />
              <img
                src={paisagemWebp}
                alt="Quadra de saibro coberta do Sette Racket Club ao anoitecer, com o bar e a área social ao lado"
                width={2400}
                height={1340}
                fetchpriority="high"
                decoding="async"
                className="abre-foto-in"
              />
            </picture>
          </div>
          <div aria-hidden="true" className="abre-veu" />
        </div>

        <h1 className="abre-nome font-display font-light text-cream">
          {/* O nome inteiro é o que leitores de tela e buscadores leem; as letras
              soltas são só o desenho. */}
          <span className="sr-only">Sette Racket Club: clube de tênis e padel em Fortaleza </span>
          <span aria-hidden="true" className="abre-palavra">
            {'Sette'.split('').map((l, i) => (
              <span key={i} className="abre-letra">{l}</span>
            ))}
          </span>
        </h1>
        <p className="abre-sub text-[0.7rem] sm:text-xs tracking-ultra-wide uppercase text-cream/80 font-light font-body">
          Tênis e padel <span aria-hidden="true" className="mx-3 text-terracotta-on-photo">·</span> Fortaleza
        </p>

        <div className="abre-fim">
          <p className="font-display italic font-light text-cream text-2xl sm:text-3xl lg:text-4xl leading-snug text-balance">
            Onde esporte, arquitetura e experiência se encontram.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
            <a href={urlWhatsapp('Olá! Quero reservar uma quadra no Sette.')} target="_blank" rel="noopener noreferrer" className="abre-acao">
              Reserve pelo WhatsApp
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            <Link to="/o-clube" className="abre-acao abre-acao-2">
              Conheça o clube
            </Link>
          </div>
        </div>

        <span aria-hidden="true" className="abre-role text-[0.65rem] tracking-ultra-wide uppercase text-cream/70 font-light font-body">
          Role para entrar
        </span>
      </div>
    </section>
  )
}

// Calha lateral da página, a mesma do menu: 24px no celular, 40px acima disso.
const margem = (el) => (el.clientWidth >= 640 ? 40 : 24) + el.querySelector('.abre-nome').offsetWidth * 0.21
