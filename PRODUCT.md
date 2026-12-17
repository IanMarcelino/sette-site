# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primário — público geral de Fortaleza que quer jogar.** Chega procurando onde jogar tênis ou padel na cidade, ou pesquisando o clube depois de ouvir falar dele. Não é membro e não precisa ser: o clube atende não-membros. O que ele quer resolver é concreto e imediato — conseguir um horário de quadra.

**Secundário — interessados em virar membro.** As vagas de *Founding Member* encerraram em junho de 2026. Novas admissões acontecem por processo seletivo ou lista de prioridade, não por adesão aberta. Esse público chega com intenção de longo prazo e hoje não tem caminho próprio no site.

## Product Purpose

O Sette Racket Club é um clube de raquete **em operação** em Fortaleza, no Papicu, com tênis e padel.

O site existe para levar o visitante a **reservar uma quadra**. Desde setembro de 2026 a reserva acontece no **app do clube**, publicado na App Store e no Google Play; o WhatsApp permanece como canal de apoio, para quem prefere falar com alguém. Sucesso é o visitante sair do site com o app instalado ou com um horário encaminhado — não é tempo de permanência nem inscrição em lista.

## Positioning

O clube trata arquitetura e convívio como parte da oferta esportiva, não como cenário. A promessa é "onde esporte, arquitetura e experiência se encontram", e o posicionamento declarado é ser o novo marco do tênis moderno no Nordeste, com referência nos clubes mais sofisticados do mundo.

O modelo de acesso é o que um clube vizinho não copia de graça: **aberto ao público geral, com um número reduzido de membros com acesso privilegiado**. As duas portas convivem — não é clube fechado nem academia aberta.

## Operating Context

- **Endereço:** Rua Valdetário Mota, 1058 — Papicu, Fortaleza — CE, CEP 60175-740 (conferido com a ficha do Google em 17/12/2026)
- **Funcionamento:** Segunda a sexta 05h00–23h00 · Sábado 06h00–19h00 · Domingo 06h00–14h00 (a ficha do clube no Google é a referência para horário e endereço; decisão do Ian em 17/12/2026)
- **Canal de reserva:** o app **SETTE RACKET CLUB** (App Store `id6796340153` · Google Play `es.tpc.matchpoint.appclient.setteracketclub`), white-label da TPC Matchpoint Brasil, publicado em 4 de setembro de 2026. Gratuito, iOS 12+.
- **Link curto do app:** `setteclub.com/app` — rota do próprio site que detecta o aparelho e redireciona para a loja certa. É o destino do QR e serve para bio de rede social, mensagem e material impresso.
- **Canal de apoio:** WhatsApp (85) 98557-5252, para quem prefere atendimento humano.
- **Outros canais:** Instagram @setteracketclub · e-mail contato@setteclub.com
- **Domínio:** setteclub.com — a Vercel serve em `www.setteclub.com` (o domínio sem www redireciona). Canonical, sitemap e JSON-LD usam o `www`; a origem fica em `src/seo/paginas.js`.
- **SEO:** título, descrição e dados estruturados de cada página saem de `src/seo/paginas.js`, que também define as rotas do site (`src/rotas.jsx` só associa componente a caminho; divergência entre os dois quebra o build). O build pré-renderiza cada rota em HTML (`scripts/prerender.mjs`), o navegador hidrata esse HTML em vez de redesenhá-lo, e saem também `sitemap.xml`, `robots.txt` e `llms.txt`. Cada página disputa um assunto próprio: Home o clube, Aulas de tênis as aulas e os professores, O Clube a história e a marca, O Espaço as quadras, Contato a reserva. As perguntas frequentes (`src/data/perguntas.js`) aparecem em Contato, no JSON-LD `FAQPage` e no `llms.txt` com o mesmo texto. Depois de cada deploy com mudança de conteúdo: `npm run indexnow` (Bing).

## Capabilities and Constraints

**Decisões do dono em 16 e 17/12/2026 (valem sobre o que este documento diz em contrário):**
- **Reserva:** os botões principais do site (menu, abertura da Home, planta do clube) levam ao **WhatsApp** do clube. O app continua existindo e é oferecido nas seções próprias dele. Onde este documento diz que "a reserva é no app e o WhatsApp é a segunda porta", leia-se: as duas portas valem, e a principal no site é o WhatsApp.
- **Páginas:** o site tem Home, Aulas de tênis, O Clube, Contato e Guia do jogador. O Espaço e Experiência foram absorvidas por O Clube (`/o-espaco` e `/experiencia` redirecionam). Os professores ficam só em Aulas.
- **Aula de padel existe** (confirmado pelo Ian em 17/12/2026). Tênis infantil: há turmas por idade (7, 8, 9 anos); idade de início e horários se confirmam com o atendimento. **Preços continuam fora do site.** Empréstimo de raquete: sem resposta do clube.
- **Ambientes nomeados no material de arquitetura:** Casa Sette Café (bar e gastronomia) e Giardino (jardim coberto). A planta em aquarela mostra seis quadras de tênis, duas de padel, área social, lounge, jardim e estacionamento.

**Aulas de tênis são parte central da oferta** (confirmado pelo clube em novembro de 2026): o clube vende aulas de tênis em Fortaleza, dadas pelo elenco de `src/data/elenco.js`. **A aula se agenda pelo WhatsApp** (também confirmado), com mensagem já preenchida (`urlAgendarAula` em `src/config/clube.js`). No site, as aulas têm página própria (`/aulas-de-tenis`, desde dezembro de 2026), com a ficha completa dos professores; aparecem também na seção do elenco em O Clube (`/o-clube#aulas`), no fecho dessa página, no card de Tênis da Home, numa linha própria em Contato, nas perguntas frequentes e no SEO. Os formatos citados — individuais e em grupo, crianças e adultos, da iniciação à competição — vêm das fichas do elenco; turmas, pacotes e preços não estão registrados.

**Guia do jogador** (`/guia-do-jogador`; nasceu como "Entre Sets" e foi renomeado em 17/12/2026, antes de ir ao ar) é a seção de conteúdo: a pausa do jogo em que se conversa sobre a partida. Reúne artigos para quem ainda não conhece o clube e pesquisa dúvidas de tênis e padel. Metadados em `src/data/artigos.js`, texto em `src/artigos/<slug>.md`. Os artigos se dividem pelo *momento* de quem lê (primeira vez, entender o jogo, crianças), não por categoria. No texto do site a seção se chama Entre Sets, e cada peça, artigo; não usar "blog" nem "post". A linha editorial está no comentário de `artigos.js`: só assunto que o clube tem, sempre terminando em aula ou reserva.

**Modalidades:** Tênis (saibro) e Padel. Somente essas duas. Beach Tennis chegou a aparecer no site e foi removido em agosto de 2026 por não existir no clube — não reintroduzir sem confirmação.

**Estrutura confirmada:** 8 quadras (seis de tênis no saibro e duas de padel, com paredes de vidro e grama sintética) · 25 vagas de estacionamento · 1 área VIP · lounge e área social · bar e gastronomia.

**Programação:** torneios internos entre membros com ranking e premiação, clínicas e workshops com profissionais convidados, encontros sociais no lounge.

**A reserva é no app.** O agendamento, os horários livres, o ranking e a inscrição em campeonatos acontecem no app do clube — é ele que "reserve agora" deve alcançar. O site não tem, e não deve simular, disponibilidade em tempo real ou pagamento: ele leva à loja, e a loja leva ao app.

O que o app promete é o que a ficha das lojas lista — reservas, horários, promoções, descontos, notícias, sistema play, amigos, ranking, campeonatos e agenda. Não atribuir ao app função que a ficha não declara.

**O WhatsApp não saiu.** Ele deixou de ser o mecanismo da reserva e virou o canal de quem prefere falar com alguém. Removê-lo do site transformaria uma escolha do visitante em imposição. Tem botão flutuante próprio, presente em todas as páginas a partir da segunda tela — é o único elemento de contato permanente do site.

**Sem captação ativa de membros.** O formulário de adesão foi retirado em junho de 2026 junto com as integrações de Google Sheets e Resend. O `email-template.html` na raiz é o confirmatório daquela fase e está inativo.

## Brand Commitments

- **Nome:** Sette Racket Club. *Sette* é sete em italiano — número tido como completo — e a pronúncia remete ao *set* do tênis. A dupla leitura é a origem do nome e não deve ser reescrita.
- **Símbolo:** a bola estilizada formando um "S", representando o ciclo do jogo — movimento, direção, ponto, retorno.
- **Lockups oficiais em `src/assets/`:** `badge-white.svg`, `badge-navy.svg`, `logo-horizontal-white.svg`, `logo-horizontal-navy.svg`, `logo-stacked-white.svg`. São os arquivos da marca; não redesenhar em SVG inline (uma versão inline divergente já existiu no projeto e foi removida).
- **Voz:** primeira pessoa do plural, afirmativa e sóbria, sem superlativo publicitário. A linha "O jogo não é decidido no ponto. É decidido no SETTE." é assinatura da marca.

## Evidence on Hand

**Renders 3D do projeto arquitetônico** — `carousel-1..4`, `court-aerial`, `floor-plan`. São o projeto, não registro fotográfico. **O clube está construído e operando, mas não há fotografia dele no repositório.** Nenhum trabalho futuro pode apresentar esses renders como foto do espaço, nem afirmar que mostram o clube como ele está hoje. Produzir fotografia real é a lacuna de conteúdo mais relevante do projeto.

**Imagens de detalhe** — `tenis.webp`, `padel.webp`, `obra.webp`, `lifestyle.webp`. Genéricas (bola no saibro, raquete de padel, pá com saibro, jogador). A procedência não está registrada no repositório; tratar como não confirmada até que alguém ateste.

**Marca aplicada** — `clube.webp` e `court-aerial`: o brasão gravado no saibro. É o ativo mais próprio da marca e o único que nenhum concorrente teria.

**Tecnologia — lacuna mapeada (nov/2026):** o clube se posiciona como inovador e com tecnologia, mas nenhuma tecnologia específica está descrita (o app de reservas é a única registrada). Enquanto o clube não disser quais são — filmagem de jogo, análise de desempenho, sensores, iluminação, o que for —, nenhum texto do site ou do SEO pode prometer "tecnologia". Quando vier, é argumento de venda para as aulas.

**Ausências que não podem ser inventadas:** não há depoimentos, número de membros, preço, mensalidade, premiação de torneio, cobertura de imprensa, parceria ou data de fundação registrados. Nenhum desses fatos existe no projeto — se um trabalho precisar deles, tem de pedir.

## Product Principles

1. **O clube opera hoje.** Boa parte do texto ainda fala no futuro — "Fortaleza receberá", "o Sette nasce", "poderá ser frequentado" — resíduo da fase de pré-lançamento. Trabalho futuro escreve no presente.
2. **A reserva é no app, a conversa continua aberta.** O app é o mecanismo real desde setembro de 2026; o WhatsApp é a segunda porta, não a principal. O site também não desenha checkout próprio: ele entrega o visitante à loja, e o que acontece depois é do app.
3. **Render não é prova.** Enquanto não houver fotografia do espaço construído, a imagem ilustra a intenção — nunca atesta o que existe.
4. **Duas portas, uma delas estreita.** Público geral entra pela reserva; membro entra por seleção. Confundir as duas transforma o clube em academia ou em clube fechado, e ele não é nenhum dos dois.
5. **A marca vive no detalhe material.** O saibro, a régua, o brasão gravado no chão. A identidade é tátil antes de ser gráfica.

## Accessibility & Inclusion

WCAG 2.1 nível AA é o piso do projeto, estabelecido e verificado em agosto de 2026: todo par de texto/fundo foi medido, inclusive sobre fotografia, onde a medição usa o pixel composto e não a cor do token. `prefers-reduced-motion` tem alternativa desenhada — o movimento grande é desligado e o feedback de estado preservado —, e alvos de toque respeitam 44px. Regressão nesses pontos é defeito, não questão de gosto.
