import { Link } from 'react-router-dom'

const eventos = [
  { titulo: 'Torneios internos', desc: 'Competições entre membros ao longo da temporada, com ranking e premiação.' },
  { titulo: 'Clínicas e workshops', desc: 'Treinos com profissionais convidados para evoluir técnica e jogo mental.' },
  { titulo: 'Encontros sociais', desc: 'Confraternizações e encontros no lounge, entre uma partida e outra.' },
]

/** A agenda do clube, em linhas largas: o nome à esquerda, o que é à direita. */
export default function Agenda() {
  return (
    <section className="bg-cream px-6 sm:px-10 py-20 sm:py-28">
      <span className="inline-block text-[0.65rem] tracking-ultra-wide uppercase text-terracotta font-light font-body mb-5">
        Agenda
      </span>
      <h2 className="font-display font-light text-navy text-4xl sm:text-5xl lg:text-6xl leading-[1.05] max-w-3xl text-balance">
        O que acontece fora da partida
      </h2>

      <ul className="mt-12 lg:mt-16 border-t border-sand">
        {eventos.map((e, i) => (
          <li key={e.titulo} className="agenda-linha group relative grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-10 items-baseline py-8 sm:py-10 border-b border-sand">
            <span aria-hidden="true" className="lg:col-span-1 font-display font-light text-terracotta text-2xl tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="lg:col-span-6 font-display font-light text-navy text-3xl sm:text-5xl leading-tight">{e.titulo}</h3>
            <p className="lg:col-span-5 text-sm sm:text-base text-stone font-light leading-relaxed font-body max-w-md">{e.desc}</p>
            <span aria-hidden="true" className="agenda-fio" />
          </li>
        ))}
      </ul>

      <p className="mt-10 text-sm sm:text-base text-stone font-light leading-relaxed font-body">
        Para chegar ao torneio, o caminho começa nas{' '}
        <Link to="/aulas-de-tenis" className="text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300">
          aulas de tênis
        </Link>{' '}
        ou numa{' '}
        <a href="#reserva" className="text-terracotta underline underline-offset-4 decoration-1 hover:text-navy transition-colors duration-300">
          quadra reservada
        </a>
        .
      </p>
    </section>
  )
}
