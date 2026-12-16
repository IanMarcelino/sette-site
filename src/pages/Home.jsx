import Hero from '../components/Hero'
import Modalidades from '../components/Modalidades'
import PorDentro from '../components/PorDentro'
import MapaReserva from '../components/MapaReserva'
import EntreSetsHome from '../components/EntreSetsHome'
import AppSette from '../components/AppSette'

// Navy (abertura e quatro partes), cal aquecida (fotos), papel (Entre Sets) e
// navy de novo no app: nenhuma seção é só uma frase sobre fundo liso.
export default function Home() {
  return (
    <>
      <Hero />
      <Modalidades />
      <PorDentro />
      <MapaReserva />
      <EntreSetsHome />
      <AppSette campo="escuro" id="app" />
    </>
  )
}
