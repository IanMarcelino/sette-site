import { tempos } from './tempos'
import { espacos } from './espacos'

/**
 * Capas de Entre Sets.
 *
 * São as aquarelas que o site já tem, não fotografia de banco de imagem: é o que
 * mantém a seção dentro do clube. Todas foram pintadas sobre o mesmo papel e só
 * assentam no campo `bg-paper`.
 */
const tempo = (id) => tempos.find((t) => t.id === id)
const espaco = (id) => espacos.find((e) => e.id === id)

export const CAPAS = {
  chegada: tempo('chegada'),
  saque: tempo('saque'),
  padel: tempo('padel'),
  mesa: tempo('mesa'),
  saibro: espaco('tenis'),
  'quadra-padel': espaco('padel'),
}
