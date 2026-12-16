/**
 * Artigos do blog — fonte única dos metadados.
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
 * - `acao`: `aula` ou `quadra`, a porta que o artigo abre no fim.
 *
 * A ordem é a da lista: o mais recente primeiro.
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
    acao: 'aula',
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
    acao: 'aula',
  },
]

export const caminhoDoArtigo = (slug) => `/blog/${slug}`

const MESES = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

/** "2026-12-16" → "16 de dezembro de 2026". Sem `Date`, que mudaria o dia conforme o fuso. */
export const dataPorExtenso = (iso) => {
  const [ano, mes, dia] = iso.split('-').map(Number)
  return `${dia} de ${MESES[mes - 1]} de ${ano}`
}
