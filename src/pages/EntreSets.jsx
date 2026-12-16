import AberturaPagina from '../components/AberturaPagina'
import Momentos from '../components/entre-sets/Momentos'
import Respostas from '../components/entre-sets/Respostas'
import FechoEntreSets from '../components/entre-sets/FechoEntreSets'
import { anoitecer } from '../data/heroi'

/**
 * Entre Sets — a seção de conteúdo do clube.
 *
 * Não é uma lista de publicações por data. Quem chega aqui tem uma dúvida e está
 * num ponto do caminho: a página pergunta qual é, mostra os artigos daquele
 * momento e responde na hora às dúvidas que cabem em duas linhas.
 *
 * Campos alternados, como nas outras páginas internas: crepúsculo na abertura →
 * papel nos artigos → crepúsculo nas respostas → papel no fecho.
 */
export default function EntreSets() {
  return (
    <>
      <AberturaPagina
        campo="escuro"
        eyebrow="Entre Sets"
        titulo={
          <>
            Entre
            <br />
            um set
            <br />
            e outro
          </>
        }
        texto="A pausa do jogo é quando se conversa sobre ele. Aqui está essa conversa por escrito: tênis e padel para quem vai entrar em quadra e para quem acabou de sair dela."
        imagem={anoitecer}
      />
      <Momentos />
      <Respostas />
      <FechoEntreSets />
    </>
  )
}
