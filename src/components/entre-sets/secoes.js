/** "O que levar" → "o-que-levar". Mesmo valor no título e no índice do artigo. */
export const ancora = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** Os títulos de seção de um artigo, na ordem. */
export const secoes = (texto) =>
  texto
    .split('\n')
    .filter((l) => l.startsWith('## '))
    .map((l) => l.slice(3))
