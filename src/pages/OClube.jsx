import AberturaPagina from '../components/AberturaPagina'
import { lounge } from '../data/heroi'
import Philosophy from '../components/Philosophy'
import PercursoEspacos from '../components/espaco/PercursoEspacos'
import MapaReserva from '../components/MapaReserva'
import TemposDoDia from '../components/experiencia/TemposDoDia'
import Agenda from '../components/clube/Agenda'
import Elenco from '../components/clube/Elenco'
import AppSette from '../components/AppSette'

// O Clube reúne o que antes eram três páginas (O Clube, O Espaço, Experiência):
// o nome, os ambientes, a planta, o dia dentro do clube, a agenda e o elenco.
// Os endereços antigos redirecionam para cá (vercel.json), e as âncoras
// `#espaco` e `#experiencia` marcam onde cada página antiga começa.
export default function OClube() {
  return (
    <>
      <AberturaPagina
        eyebrow="O Clube"
        titulo={
          <>
            Do saibro
            <br />
            ao lounge
          </>
        }
        texto="O nome, os ambientes, a planta, o dia dentro do clube e quem ensina. O Sette inteiro numa página."
        imagem={lounge}
      />
      <Philosophy />
      <div id="espaco" className="scroll-mt-20">
        <PercursoEspacos />
      </div>
      <MapaReserva />
      <div id="experiencia" className="scroll-mt-20">
        <TemposDoDia />
      </div>
      <Agenda />
      <Elenco />
      <AppSette campo="quente" />
    </>
  )
}
