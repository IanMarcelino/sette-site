import { CLUBE } from '../config/clube.js'

/**
 * Perguntas frequentes — fonte única.
 *
 * O mesmo texto aparece em três lugares: na seção visível da página Contato,
 * no JSON-LD `FAQPage` dessa página e no `llms.txt`. O Google só aceita dado
 * estruturado que o visitante também consegue ler, e uma resposta de IA vale o
 * que vale a fonte — por isso não há uma versão "para robô".
 *
 * Toda resposta se apoia em fato registrado no projeto (PRODUCT.md,
 * `config/clube.js`, `data/elenco.js`). Preço, mensalidade, número de membros e
 * datas não estão registrados e não entram aqui sem confirmação do clube.
 * Valores que mudam (telefone, horário, endereço) vêm de `CLUBE`, nunca
 * digitados à mão.
 */

/** "Segunda — Sexta" + "06h00 — 23h00" → "segunda a sexta, das 06h00 às 23h00" */
const faixaDeHorario = ({ dia, hora }) => {
  const dias = dia.replace(' — ', ' a ').replace(' & ', ' e ').toLowerCase()
  const [abre, fecha] = hora.split(' — ')
  return `${dias}, das ${abre} às ${fecha}`
}

const horarios = CLUBE.horarios.map(faixaDeHorario)
/** A semana inteira numa frase. Também usado no fecho de O Espaço. */
export const horariosPorExtenso = `${horarios.slice(0, -1).join('; ')}; e ${horarios.at(-1)}`

export const PERGUNTAS = [
  {
    pergunta: 'Preciso ser membro para jogar no Sette?',
    resposta: `Não. O ${CLUBE.nome} é aberto ao público: qualquer pessoa reserva quadra de tênis ou de padel pelo WhatsApp ou pelo app do clube. Os membros, em número reduzido, têm acesso privilegiado.`,
  },
  {
    pergunta: 'Como reservo uma quadra?',
    resposta: `Pelo WhatsApp ${CLUBE.telefone}, numa conversa com o clube, ou pelo app gratuito SETTE RACKET CLUB, para iPhone e Android, onde ficam os horários livres.`,
  },
  {
    pergunta: 'Quais esportes posso jogar no clube?',
    resposta: 'Tênis, em quadras de saibro, e padel. São as duas modalidades do clube, em oito quadras no total.',
  },
  {
    pergunta: 'O Sette tem beach tennis?',
    resposta:
      'Não. O Sette tem tênis no saibro e padel. Quem procura um jogo de duplas, rápido de aprender, encontra isso no padel: são duas quadras, abertas ao público.',
  },
  {
    pergunta: 'O clube tem aulas de tênis?',
    resposta: `Sim. O Sette dá aulas de tênis no saibro, individuais e em grupo, para crianças e adultos, da iniciação à competição. Quem ensina é o elenco do clube: professores e treinadores com certificações da CBT e da ITF, além de preparação física.`,
  },
  {
    pergunta: 'O clube tem aula de padel?',
    resposta: `Tem. O Sette dá aula de padel, além das aulas de tênis. Dias, horários e formato se combinam com o atendimento pelo WhatsApp ${CLUBE.telefone}.`,
  },
  {
    pergunta: 'Como agendo uma aula de tênis?',
    resposta: `Pelo WhatsApp do clube, ${CLUBE.telefone}. Diga se a aula é para você ou para uma criança e qual o seu nível de jogo, e o clube combina o horário com você.`,
  },
  {
    pergunta: 'Preciso saber jogar para fazer aula?',
    resposta:
      'Não. As aulas vão do primeiro contato com a raquete à preparação de quem compete, e o elenco tem experiência com todos os níveis.',
  },
  {
    pergunta: 'Qual é o horário de funcionamento?',
    resposta: `O clube abre todos os dias: ${horariosPorExtenso}.`,
  },
  {
    pergunta: 'Onde fica o clube? Tem estacionamento?',
    resposta: `Na ${CLUBE.endereco}, no ${CLUBE.bairro}, em Fortaleza (CE), CEP ${CLUBE.cep}. O clube tem 25 vagas de estacionamento.`,
  },
  {
    pergunta: 'O que há no clube além das quadras?',
    resposta:
      'Lounge e área social, bar e gastronomia e uma área VIP. Ao longo da temporada há torneios internos com ranking e premiação, clínicas e workshops com profissionais convidados e encontros sociais.',
  },
  {
    pergunta: 'Quanto custa jogar no Sette?',
    resposta: `Os valores não são publicados no site. Consulte pelo app do clube ou pelo WhatsApp ${CLUBE.telefone}.`,
  },
  {
    pergunta: 'Como faço para me tornar membro?',
    resposta: `As novas admissões de membros acontecem por processo seletivo ou por lista de prioridade. Para saber como participar, fale com o clube pelo WhatsApp ${CLUBE.telefone}.`,
  },
]

/**
 * Perguntas da página Aulas de tênis.
 *
 * Não repetem as de cima com as mesmas palavras: duas páginas com o mesmo par
 * de pergunta e resposta concorrem entre si na busca. O que o clube ainda não
 * informou (idade mínima, preço, grade de turmas) é dito como tal e mandado
 * para o WhatsApp, nunca estimado.
 */
export const PERGUNTAS_AULAS = [
  {
    pergunta: 'Nunca joguei tênis. Posso começar no Sette?',
    resposta:
      'Pode. As aulas partem do primeiro contato com a raquete, e os professores têm experiência com todos os níveis. Ao agendar, avise que é a sua primeira vez.',
  },
  {
    pergunta: 'As aulas são individuais ou em grupo?',
    resposta:
      'Os dois formatos existem. Na aula individual o professor trabalha só com você; na aula em grupo, você divide a quadra com outros alunos. Diga qual prefere ao agendar.',
  },
  {
    pergunta: 'Tem aula de tênis infantil?',
    resposta: `Sim, o Sette dá aula de tênis para crianças, e há turmas por idade, como as de 7, 8 e 9 anos. A idade para começar e os horários variam: confirme com o atendimento do clube pelo WhatsApp ${CLUBE.telefone}.`,
  },
  {
    pergunta: 'Preciso ser membro do clube para ter aula?',
    resposta: `Não. O ${CLUBE.nome} atende o público em geral, e isso inclui as aulas.`,
  },
  {
    pergunta: 'Quanto custa uma aula de tênis no Sette?',
    resposta: `Os valores não são publicados no site. O clube informa pelo WhatsApp ${CLUBE.telefone}.`,
  },
  {
    pergunta: 'Em quais dias e horários posso ter aula?',
    resposta: `O horário é combinado no agendamento. O clube abre todos os dias: ${horariosPorExtenso}.`,
  },
  {
    pergunta: 'O Sette também tem aula de padel?',
    resposta: `Tem. Além das aulas de tênis, o clube dá aula de padel. Para saber dias, horários e formato, fale com o atendimento pelo WhatsApp ${CLUBE.telefone}.`,
  },
  {
    pergunta: 'Preciso levar raquete para a primeira aula?',
    resposta:
      'Não é preciso comprar raquete antes da primeira aula. Ao agendar, pergunte se há raquete para usar no dia. Quando for comprar, peça ajuda ao professor, que já viu você bater na bola.',
  },
  {
    pergunta: 'Onde acontecem as aulas?',
    resposta: `Nas quadras de saibro do clube, na ${CLUBE.endereco}, no ${CLUBE.bairro}, em Fortaleza. Há 25 vagas de estacionamento.`,
  },
]
