import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import avif from '../assets/planta-clube-1360.avif'
import webp from '../assets/planta-clube-1360.webp'
import webpP from '../assets/planta-clube-800.webp'
import { CLUBE, urlWhatsapp } from '../config/clube'
import { horariosPorExtenso } from '../data/perguntas'
import Grain from './Grain'

// Caixas medidas sobre a aquarela original (1680px de largura); o recorte
// publicado começa em (180, 578) e mede 1292 x 1267.
const cx = (x) => (x - 180) / 1292
const cy = (y) => (y - 578) / 1267
const caixa = (x0, y0, x1, y1) => ({ x: cx(x0), y: cy(y0), w: cx(x1) - cx(x0), h: cy(y1) - cy(y0) })

const TENIS = {
  tipo: 'Tênis',
  texto: 'Saibro em padrão internacional. Seis quadras, para jogo e para aula.',
  acao: 'Reservar pelo WhatsApp',
  msg: 'Olá! Quero reservar uma quadra de tênis no Sette.',
}
const PADEL = {
  tipo: 'Padel',
  texto: 'Paredes de vidro e grama sintética. Não precisa ser membro para jogar.',
  acao: 'Reservar pelo WhatsApp',
  msg: 'Olá! Quero reservar uma quadra de padel no Sette.',
}
const CONHECER = { acao: 'Falar com o clube', msg: 'Olá! Quero conhecer o Sette Racket Club.' }

const AREAS = [
  { id: 't1', nome: 'Quadra 1', ...TENIS, ...caixa(218, 605, 455, 1180) },
  { id: 't2', nome: 'Quadra 2', ...TENIS, ...caixa(458, 605, 708, 1180) },
  { id: 't3', nome: 'Quadra 3', ...TENIS, ...caixa(711, 605, 962, 1180) },
  { id: 'social', nome: 'Área social', tipo: 'Convívio', texto: 'Mesas entre as quadras, para o tempo entre uma partida e outra.', ...CONHECER, ...caixa(962, 605, 1028, 1180) },
  { id: 't4', nome: 'Quadra 4', ...TENIS, ...caixa(1028, 605, 1283, 1180) },
  { id: 'lounge', nome: 'Lounge', tipo: 'Convívio', texto: 'Sombra, sofá e conversa. O clube fora da quadra.', ...CONHECER, ...caixa(1288, 680, 1425, 1020) },
  { id: 't5', nome: 'Quadra 5', ...TENIS, ...caixa(218, 1222, 452, 1805) },
  { id: 't6', nome: 'Quadra 6', ...TENIS, ...caixa(455, 1222, 688, 1805) },
  { id: 'jardim', nome: 'Jardim', tipo: 'Convívio', texto: 'O verde no meio do clube, ao lado das quadras de padel.', ...CONHECER, ...caixa(740, 1282, 1022, 1515) },
  { id: 'p1', nome: 'Padel 1', ...PADEL, ...caixa(742, 1522, 883, 1788) },
  { id: 'p2', nome: 'Padel 2', ...PADEL, ...caixa(886, 1522, 1024, 1788) },
  { id: 'vagas', nome: 'Estacionamento', tipo: 'Chegada', texto: '25 vagas dentro do clube.', ...CONHECER, ...caixa(1055, 1280, 1440, 1780) },
]

const pct = (v) => `${(v * 100).toFixed(3)}%`

/**
 * A planta do clube como porta de reserva.
 *
 * Cada área da aquarela se destaca sob o cursor: cresce, o resto da planta
 * escurece e o painel ao lado diz o que ela é. Qualquer área leva ao WhatsApp
 * do clube, com a mensagem já escrita. No toque, o primeiro toque escolhe a
 * área e o botão do painel abre a conversa.
 */
export default function MapaReserva() {
  const [ativa, setAtiva] = useState(null)
  const tocou = useRef(false)
  const escolhida = useRef(null)
  const area = AREAS.find((a) => a.id === ativa)
  const info = area ?? { tipo: 'Reserve sua quadra', nome: 'Escolha na planta', texto: 'Seis quadras de tênis no saibro, duas de padel e 25 vagas de estacionamento. Passe pela planta e escolha onde quer jogar.', acao: 'Reservar pelo WhatsApp', msg: 'Olá! Quero reservar uma quadra no Sette.' }

  return (
    <section id="reserva" className="relative bg-navy-deep overflow-hidden scroll-mt-20 px-6 sm:px-10 py-20 sm:py-28">
      <Grain />
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-4 order-2">
          <h2 className="sr-only">Reserve sua quadra pela planta do clube</h2>
          <div aria-live="polite" className="mapa-painel" key={info.nome}>
            <span className="block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta-on-dark font-light font-body mb-5">
              {info.tipo}
            </span>
            <p className="font-display font-light text-cream text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-balance">{info.nome}</p>
            <div className="w-12 h-[2px] bg-terracotta-on-dark my-7" />
            <p className="text-sm sm:text-base text-stone-light font-light leading-relaxed font-body max-w-sm min-h-[4.5rem]">
              {info.texto}
            </p>
          </div>
          <a
            href={urlWhatsapp(info.msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-10 py-4 bg-terracotta border border-terracotta text-cream text-[0.7rem] sm:text-xs tracking-ultra-wide uppercase font-body font-light hover:bg-terracotta-light hover:border-terracotta-light active:bg-terracotta-light transition-colors duration-500 ease-out"
          >
            {info.acao}
            <span className="sr-only"> (abre em nova aba)</span>
          </a>
          <p className="mt-6 text-sm text-stone-light font-light font-body">
            Prefere o aplicativo?{' '}
            <Link to="/app" className="text-terracotta-on-dark underline underline-offset-4 decoration-1 hover:text-cream transition-colors duration-300">
              Reserve pelo app
            </Link>
          </p>
          {/* Endereço e horário vieram da antiga página O Espaço: quem busca o
              clube precisa dos dois, e é aqui que a reserva acontece. */}
          <p className="mt-8 pt-6 border-t border-cream/15 text-sm text-stone-light font-light leading-relaxed font-body max-w-sm">
            {CLUBE.endereco}, {CLUBE.bairro}, Fortaleza. Abrimos todos os dias: {horariosPorExtenso}.
          </p>
        </div>

        <div className="lg:col-span-8 order-1">
          <div
            className="mapa"
            data-ativa={ativa ? '' : undefined}
            style={{ '--img': `image-set(url(${avif}) type("image/avif"), url(${webp}) type("image/webp"))`, '--img-f': `url(${webp})` }}
            onMouseLeave={() => setAtiva(null)}
          >
            <img
              src={webp}
              srcSet={`${webpP} 800w, ${webp} 1360w`}
              sizes="(min-width: 1024px) 60vw, 100vw"
              alt="Planta do Sette Racket Club em aquarela: seis quadras de tênis no saibro, duas de padel, jardim, lounge e estacionamento"
              width={1360}
              height={1334}
              loading="lazy"
              decoding="async"
              className="mapa-base"
            />
            {AREAS.map((a) => (
              <a
                key={a.id}
                href={urlWhatsapp(a.msg)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${a.nome}: ${a.acao.toLowerCase()} (abre em nova aba)`}
                className="mapa-area"
                data-ativa={ativa === a.id ? '' : undefined}
                style={{
                  left: pct(a.x),
                  top: pct(a.y),
                  width: pct(a.w),
                  height: pct(a.h),
                  backgroundSize: `${pct(1 / a.w)} ${pct(1 / a.h)}`,
                  backgroundPosition: `${pct(a.x / (1 - a.w))} ${pct(a.y / (1 - a.h))}`,
                }}
                onMouseEnter={() => !tocou.current && setAtiva(a.id)}
                onFocus={() => setAtiva(a.id)}
                onTouchStart={() => (tocou.current = true)}
                onClick={(e) => {
                  // No toque não há cursor: o primeiro toque só escolhe a área.
                  if (tocou.current && escolhida.current !== a.id) {
                    e.preventDefault()
                    escolhida.current = a.id
                    setAtiva(a.id)
                  }
                }}
              >
                <span aria-hidden="true" className="mapa-rotulo">{a.nome}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
