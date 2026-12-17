/**
 * Respostas curtas do Guia do jogador.
 *
 * Duas linhas resolvem a dúvida ali mesmo; o link é para quem quer o porquê.
 * Não repetem as perguntas de Contato nem as de Aulas de tênis. Como em todo o
 * site, o que o clube não confirmou não é afirmado.
 */
import { caminhoDoArtigo } from './artigos.js'

const artigo = caminhoDoArtigo

export const RESPOSTAS = [
  {
    esporte: 'Tênis',
    itens: [
      {
        pergunta: 'Preciso comprar raquete antes da primeira aula?',
        resposta: 'Não. Pergunte ao agendar se há uma para usar no dia e deixe a compra para depois, com a ajuda do professor.',
        link: { to: artigo('como-comecar-no-tenis'), rotulo: 'O que levar na primeira aula' },
      },
      {
        pergunta: 'Por que o saibro é bom para aprender?',
        resposta: 'Porque a bola perde velocidade quando quica. Sobra tempo para chegar e preparar o golpe.',
        link: { to: artigo('saibro-ou-quadra-rapida'), rotulo: 'Saibro ou quadra rápida' },
      },
      {
        pergunta: 'Criança joga com a mesma bola do adulto?',
        resposta: 'Não no começo. Existem bolas mais lentas, que quicam mais baixo, para cada etapa até os 10 anos.',
        link: { to: artigo('com-que-idade-a-crianca-pode-comecar-no-tenis'), rotulo: 'As etapas por idade' },
      },
    ],
  },
  {
    esporte: 'Padel',
    itens: [
      {
        pergunta: 'Quantas pessoas preciso para jogar padel?',
        resposta: 'Quatro. O padel se joga em duplas, dois de cada lado da rede.',
        link: { to: artigo('primeira-partida-de-padel'), rotulo: 'Como marcar a primeira partida' },
      },
      {
        pergunta: 'A bola pode bater na parede?',
        resposta: 'Pode, desde que quique no chão antes. Se for direto na parede do outro lado, é ponto do adversário.',
        link: { to: artigo('como-funciona-o-padel'), rotulo: 'As regras do padel' },
      },
      {
        pergunta: 'Dá para jogar padel com tênis de corrida?',
        resposta: 'Para experimentar, dá. Para jogar sempre, prefira calçado de quadra, que segura melhor as mudanças de lado.',
        link: { to: artigo('primeira-partida-de-padel'), rotulo: 'O que levar' },
      },
    ],
  },
]
