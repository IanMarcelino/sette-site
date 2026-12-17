import AberturaPagina from '../components/AberturaPagina'
import { lounge } from '../data/heroi'
import Philosophy from '../components/Philosophy'
import PercursoEspacos from '../components/espaco/PercursoEspacos'
import MapaReserva from '../components/MapaReserva'
import TemposDoDia from '../components/experiencia/TemposDoDia'
import Agenda from '../components/clube/Agenda'
import AppSette from '../components/AppSette'

// O Clube reúne o que antes eram três páginas (O Clube, O Espaço, Experiência):
// o nome, os ambientes, a planta, o dia dentro do clube, e a agenda. Os professores ficam em Aulas.
// Os endereços antigos redirecionam para cá (vercel.json), e as âncoras
// `#espaco` e `#experiencia` marcam onde cada página antiga começa.
export default function OClube() {
  return (
    <>
      <AberturaPagina
        eyebrow="O Clube · do saibro ao lounge"
        titulo={
          <>
            Quadras de saibro
            <br />
            e padel no Papicu
          </>
        }
        texto="Seis quadras de tênis no saibro, duas de padel, café e jardim no Papicu, em Fortaleza. O clube inteiro numa página."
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
      <AppSette campo="quente" />
    </>
  )
}
