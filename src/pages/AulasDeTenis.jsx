import AberturaPagina from '../components/AberturaPagina'
import { jogador } from '../data/heroi'
import { urlAgendarAula } from '../config/clube'
import ParaQuem from '../components/aulas/ParaQuem'
import Professores from '../components/aulas/Professores'
import PorQueSaibro from '../components/aulas/PorQueSaibro'
import ComoAgendar from '../components/aulas/ComoAgendar'
import PerguntasFrequentes from '../components/PerguntasFrequentes'
import { PERGUNTAS_AULAS } from '../data/perguntas'

// "Aulas de tênis" responde a quem pesquisou aula, na ordem em que a dúvida
// aparece: é para mim? com quem? por que aqui? como marco? o que falta saber?
//
// Campos alternados: abertura em imagem → cal → crepúsculo → papel → cal aquecida → cal.
export default function AulasDeTenis() {
  return (
    <>
      <AberturaPagina
        eyebrow="Tênis no saibro"
        titulo={
          <>
            Aulas de tênis
            <br />
            em Fortaleza
          </>
        }
        texto="Aulas no Papicu, individuais e em grupo, para crianças e adultos. Quem nunca segurou uma raquete começa aqui, e quem já compete também treina aqui."
        imagem={jogador}
        foco="50% 9%"
      >
        <a href={urlAgendarAula()} target="_blank" rel="noopener noreferrer" className="abre-acao">
          Agendar pelo WhatsApp
        </a>
        <a href="#professores" className="abre-acao abre-acao-2">
          Ver os professores
        </a>
      </AberturaPagina>
      <ParaQuem />
      <Professores />
      <PorQueSaibro />
      <ComoAgendar />
      <PerguntasFrequentes perguntas={PERGUNTAS_AULAS} eyebrow="Antes de agendar" titulo="Perguntas sobre as aulas" />
    </>
  )
}
