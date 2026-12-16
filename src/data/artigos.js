/**
 * Artigos de Entre Sets — fonte única dos metadados.
 *
 * Entre Sets é a seção de conteúdo do site: a pausa do jogo em que se conversa
 * sobre a partida. Chame de artigo, nunca de post.
 *
 * O texto de cada um mora em `src/artigos/<slug>.md`; aqui fica o que a lista,
 * as rotas, o sitemap e os dados estruturados precisam. Artigo novo entra nos
 * dois lugares: um item sem arquivo de texto quebra o build.
 *
 * Este módulo é JavaScript puro, sem recurso do Vite: `scripts/indexnow.mjs` o
 * lê direto no Node, por meio de `src/seo/paginas.js`.
 *
 * Linha editorial: cada artigo responde a uma dúvida de quem quer jogar e
 * termina numa ação do clube. Só tênis, padel e a rotina do Sette. Não entram
 * beach tennis (não existe no clube), notícia de circuito profissional, resenha
 * de produto nem fato do clube que não esteja em PRODUCT.md.
 *
 * Campos:
 * - `titulo`: o h1; `tituloBusca`: o <title>, até 60 caracteres;
 * - `descricao`: 120 a 160 caracteres, aparece na lista e no Google;
 * - `data` e `atualizado`: AAAA-MM-DD;
 * - `minutos`: tempo de leitura, a cerca de 200 palavras por minuto;
 * - `capa`: chave de `src/data/capas.js`;
 * - `momento`: chave de `MOMENTOS`, o ponto em que a pessoa está. É a divisão da
 *   página; o esporte (`tema`) é só uma etiqueta;
 * - `acao`: `aula` ou `quadra`, a porta que o artigo abre no fim.
 *
 * A ordem é a de leitura dentro de cada momento. O primeiro da lista é o destaque.
 */
export const ARTIGOS = [
  {
    slug: 'como-comecar-no-tenis',
    tema: 'Tênis',
    titulo: 'Como começar no tênis: o que levar e o que esperar da primeira aula',
    tituloBusca: 'Como começar no tênis: guia da primeira aula | Sette',
    descricao:
      'Roupa, calçado, raquete e o que costuma acontecer na primeira aula de tênis. Um guia para quem nunca jogou e quer começar sem comprar nada à toa.',
    data: '2026-12-16',
    minutos: 3,
    capa: 'chegada',
    momento: 'primeira-vez',
    acao: 'aula',
  },
  {
    slug: 'primeira-partida-de-padel-em-fortaleza',
    tema: 'Padel',
    titulo: 'Sua primeira partida de padel em Fortaleza: o que levar e como reservar',
    tituloBusca: 'Primeira partida de padel em Fortaleza | Sette',
    descricao:
      'Quantas pessoas chamar, o que levar, as cinco regras que bastam e como reservar a quadra no Papicu. Para quem nunca jogou padel e quer marcar o jogo.',
    data: '2026-12-16',
    minutos: 3,
    capa: 'quadra-padel',
    momento: 'primeira-vez',
    acao: 'quadra',
  },
  {
    slug: 'como-funciona-o-padel',
    tema: 'Padel',
    titulo: 'Como funciona o padel: regras, pontuação e quadra',
    tituloBusca: 'Como funciona o padel: regras e pontuação | Sette',
    descricao:
      'O padel se joga em dupla, com paredes que fazem parte da quadra e saque por baixo. Veja as regras, a pontuação e o que muda em relação ao tênis.',
    data: '2026-12-16',
    minutos: 4,
    capa: 'padel',
    momento: 'entender',
    acao: 'quadra',
  },
  {
    slug: 'saibro-ou-quadra-rapida',
    tema: 'Tênis',
    titulo: 'Saibro ou quadra rápida: o que muda para quem está aprendendo',
    tituloBusca: 'Saibro ou quadra rápida: qual a diferença? | Sette',
    descricao:
      'No saibro a bola chega mais devagar e quica mais alto; na quadra rápida, o contrário. Entenda o que isso muda no jogo, no calçado e no aprendizado.',
    data: '2026-12-16',
    minutos: 3,
    capa: 'saibro',
    momento: 'entender',
    acao: 'aula',
  },
  {
    slug: 'com-que-idade-a-crianca-pode-comecar-no-tenis',
    tema: 'Tênis',
    titulo: 'Com que idade a criança pode começar no tênis',
    tituloBusca: 'Com que idade a criança pode começar no tênis | Sette',
    descricao:
      'As etapas por idade, por que a bola da criança é mais lenta, os sinais de que está na hora e quando escolher aula em grupo ou individual.',
    data: '2026-12-16',
    minutos: 3,
    capa: 'saque',
    momento: 'crianca',
    acao: 'aula',
  },
]

/** Os momentos, na ordem da página. Um momento sem artigo não aparece. */
export const MOMENTOS = [
  {
    id: 'primeira-vez',
    titulo: 'Primeira vez em quadra',
    texto: 'Você ainda não jogou, ou jogou uma vez só.',
  },
  {
    id: 'entender',
    titulo: 'Entender o jogo',
    texto: 'Você já troca bola e quer saber o porquê das coisas.',
  },
  {
    id: 'crianca',
    titulo: 'Tênis para crianças',
    texto: 'Quem vai jogar é seu filho ou sua filha.',
  },
]

export const CAMINHO_ENTRE_SETS = '/entre-sets'
export const caminhoDoArtigo = (slug) => `${CAMINHO_ENTRE_SETS}/${slug}`

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

/** "2026-12-16" → "16 de dezembro de 2026". Sem `Date`, que mudaria o dia conforme o fuso. */
export const dataPorExtenso = (iso) => {
  const [ano, mes, dia] = iso.split('-').map(Number)
  return `${dia} de ${MESES[mes - 1]} de ${ano}`
}
