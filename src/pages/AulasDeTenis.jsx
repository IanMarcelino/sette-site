import AberturaAulas from '../components/aulas/AberturaAulas'
import ParaQuem from '../components/aulas/ParaQuem'
import Professores from '../components/aulas/Professores'
import PorQueSaibro from '../components/aulas/PorQueSaibro'
import ComoAgendar from '../components/aulas/ComoAgendar'
import PerguntasFrequentes from '../components/PerguntasFrequentes'
import { PERGUNTAS_AULAS } from '../data/perguntas'

// "Aulas de tênis" responde a quem pesquisou aula, na ordem em que a dúvida
// aparece: é para mim? com quem? por que aqui? como marco? o que falta saber?
//
// Campos alternados: papel → cal → crepúsculo → papel → cal aquecida → cal.
export default function AulasDeTenis() {
  return (
    <>
      <AberturaAulas />
      <ParaQuem />
      <Professores />
      <PorQueSaibro />
      <ComoAgendar />
      <PerguntasFrequentes perguntas={PERGUNTAS_AULAS} eyebrow="Antes de agendar" titulo="Perguntas sobre as aulas" />
    </>
  )
}
