Atualizado em 21/12/2026

# Catálogo de telas do Velloo Club (app do gestor de arena)

Este catálogo mostra e descreve as telas do Velloo Club como estão na `main` em **21/12/2026**, no visual "seco" (o mesmo do painel web). Serve para fazer vídeo sem abrir o código: como é cada tela, o que tem nela de cima para baixo, como se chega e o que cada toque faz.

- **Imagens**: cada tela é um JPG de iPhone com 402 × 874 pt a @2x (804 × 1748 px), na pasta da área (`02-agora/…`).
  - `-inteira.jpg` é a tela rolada até o fim, numa imagem alta.
  - `<tela>-<estado>.jpg` é a mesma tela num estado diferente: aba trocada, folha aberta, formulário preenchido.
- **Dados**: todos fictícios.
  - A arena é a "Arena Pé na Areia" (Rua das Areias, 123, São Paulo) e o dono logado é Marcelo Duarte. Lucas Almeida, Bia Ferreira, Camila Reis, Rafael Mello, o professor André Souza e os outros são inventados, assim como as arenas "Clube Beira-Mar" e "Arena Sol Nascente".
  - A data simulada é **segunda-feira, 21/12/2026, 18:30**. O relógio do topo sempre marca 9:41 (é falso, de propósito).
  - Os avatares saem como círculos vazios de propósito, porque não usamos rosto de ninguém.
- **Peças repetidas** (barra de abas, folha do "+", linhas de reserva, botões, etiquetas, números, cards de torneio), com cores, fontes e medidas: `../../componentes/club/COMPONENTES.md`.
- **Nome técnico**: cada entrada traz a rota técnica (ex.: `Schedule`), que é o nome da tela no código. Ajuda a pedir mudança para o Claude que tem o código.
- **App do jogador**: tem outro catálogo, em `../app/CATALOGO.md`, com outro visual (o "Vidro" escuro). Não misture as telas dos dois num vídeo sem querer.

## Como o Club se organiza

- **Barra de abas** (branca, presa embaixo): **Home** · **Agora** · botão redondo ciano **+** no meio · **Eventos** · **Arena**. O app abre na aba **Agora**. A aba Agora ganha um selo laranja com o número de pendências.
- **Agora** (02): o "painel de agora" da arena: números do momento (em quadra, livres, para aprovar), o que precisa de ação ("Acontecendo na arena"), a mesa do dia com as quadras e os horários, os próximos horários, os jogos abertos e o feed dos atletas.
- **Home** (03): faixa petróleo com o logo, o nome da arena, conversa e sino; três atalhos grandes ("Agenda", "Torneio", "Convocar"), a busca, a grade "Gestão da arena" (Agendamentos, Horário fixo, Turmas, Diárias, Inatividades, Clientes, Professores, Quadras, Planos), quem joga ali, planos, eventos e o bloco do dinheiro.
- **"+"** (folha "O QUE VAMOS FAZER?"): "Convocar a galera", "Ativação relâmpago", "Nova reserva (balcão)", "Publicar no feed", "Criar com o assistente".
- **Eventos**: seletor "Torneios · Ligas · Rankings" (áreas 08, 09 e 10).
- **Arena** (11): a vitrine da arena (como o atleta vê), comunidade, eventos e ranking, mais o caminho para **Configurações** (12).
- **Vel**: a bolinha ciano com rostinho no canto de baixo, em toda tela do dono, é o assistente. Tocar abre o Vel. Ela fica por cima da tela, então às vezes cobre a ponta de um botão na captura (está anotado onde isso acontece).
- **Equipe**: o dono pode dar acesso a outras pessoas (Gestor, Recepção ou Personalizado). Quem é da equipe vê só as seções liberadas; o resto mostra "Sem acesso" (12.9).
- **Visual "seco"**: chão bege claro `#FAF6F2`, cards brancos com borda areia, botão de ação ciano `#16B0C4`, escolha marcada numa placa petróleo `#0D5C6D` com texto branco e faixa de marca petróleo. Sem foto de fundo e sem vidro.

## O que não tem imagem (e por quê)

| Tela / momento | Motivo |
|---|---|
| Carregamento (`Loader`) | Aparece só por um instante ao abrir o app. Está descrito em 01 |
| Login com "Reativar a arena" | Só aparece para arena desativada, que não existe no teste. Descrito em 01 |
| Torneio rápido no padel ("Americano") | O formulário é o mesmo do Super 8 e do Mexicano (08); só o nome do formato muda com o esporte |
| Conversa com o Vel (a criação de liga/campeonato pelo assistente e o copiloto da bolha) | Depende da IA ao vivo, que a captura não chama. Só a escolha inicial tem imagem (02.7); o resto está descrito no texto |
| Folhas e segundos passos de formulário (escolher data, confirmar, peso do torneio, vincular torneio, passos 2 a 5 dos formulários de criação) | Só abrem com toques que gravam ou com escolhas que a captura não faz, para não mexer no servidor de teste. Os rótulos estão descritos no texto de cada tela |
| Telas vazias e de erro ("Nenhum … ainda", "Não deu para carregar…", "Tentar de novo") | A conta de teste tem dados em tudo. Os textos estão em Observações |
| "Importar contatos" com a agenda do celular | Precisa da agenda de verdade do telefone |
| Seletores do sistema (data e hora do iPhone/Android, câmera, galeria, folha de compartilhar, WhatsApp, Pix) | São nativos do celular |

## Limites desta captura (para não estranhar)

- **Números que não batem entre telas**: parte dos dados vem do servidor de teste e parte foi inventada para a captura, então alguns totais de uma tela não fecham com outra (ex.: Financeiro × Relatórios, "214 clientes" × lista de 24, Fatura do Velloo com 61 taxas × 5 lançamentos, líderes de escada e de pontos corridos). Cada caso está em Observações da tela. Num vídeo, não mostre duas telas cujos números o público possa comparar sem conferir antes.
- **Nome da arena sem acento em alguns lugares** ("Arena Pe na Areia"): vem assim do servidor de teste. No ar, aparece o nome que a arena cadastrou.
- **Mapas** aparecem vazios (bege). No celular é o mapa de verdade.
- **Imagens "-inteira"** param em 9.000 pt de altura. As telas mais longas da Arena (11.1 e o perfil público, 11.2) ficam cortadas embaixo.
- **Datas dos torneios** do servidor de teste foram empurradas para perto do dia simulado, por isso algumas horas parecem estranhas ("19/12, 23:08").
- **O servidor de teste está atrás da `main`** em algumas rotas (ex.: anuidade da liga). Onde a tela mostra um aviso de erro por causa disso, está anotado.

## Índice

| Área | Telas (entradas) | Imagens de tela e estado | Imagens no total (com as "inteiras") |
|---|---|---|---|
| [01 · Entrada](#01--entrada) | 3 | 4 | 4 |
| [02 · Agora (a aba que abre)](#02--agora-a-aba-que-abre) | 7 | 9 | 11 |
| [03 · Home](#03--home) | 1 | 1 | 2 |
| [04 · Agenda, reservas e quadras](#04--agenda-reservas-e-quadras) | 16 | 24 | 36 |
| [05 · Aulas e cobranças](#05--aulas-e-cobranças) | 10 | 20 | 25 |
| [06 · Financeiro, relatórios e planos](#06--financeiro-relatórios-e-planos) | 6 | 10 | 15 |
| [07 · Clientes e avaliações](#07--clientes-e-avaliações) | 4 | 7 | 10 |
| [08 · Torneios](#08--torneios) | 15 | 26 | 45 |
| [09 · Ligas](#09--ligas) | 4 | 11 | 16 |
| [10 · Rankings](#10--rankings) | 11 | 13 | 22 |
| [11 · Arena e social](#11--arena-e-social) | 5 | 14 | 26 |
| [12 · Configurações e equipe](#12--configurações-e-equipe) | 9 | 10 | 15 |
| **Total** | **91** | **149** | **227** |

---

## 01 · Entrada

O que o gestor vê antes de estar logado. O Club tem uma tela só de entrada (`Login`), com o mesmo login do painel web (e-mail ou WhatsApp e senha). Ela muda de estado no mesmo lugar: pedir o código do WhatsApp quando o aparelho é novo e escolher a arena quando o login entra em mais de uma. Não há cadastro de arena dentro do app: o link do rodapé leva ao painel no navegador.

Antes da entrada, enquanto o app confere se já existe sessão, aparece por um instante o **carregamento** (`Loader`): chão bege claro, o logo "velloo" petróleo no centro e, embaixo, uma rodinha girando em ciano. Não tem texto nem botão. Essa tela ainda não tem imagem no catálogo.

### 01.1 Entrar (e-mail ou WhatsApp e senha)
![Entrar](01-entrada/01-login.jpg)

- **Rota técnica:** `Login`
- **Como se chega:** é a primeira tela de quem abre o Club sem estar logado (depois do carregamento). Também volta para ela quem toca "Sair" em Configurações (12.1). O link `vellooclub://login?email=...`, que o app do jogador manda depois de a pessoa reivindicar a arena, abre esta tela com o e-mail já preenchido.
- **O que aparece (de cima para baixo):** chão bege claro `#FAF6F2`, sem cabeçalho e sem barra de abas.
  - Logo "velloo" petróleo, com o traço ciano por baixo, e a etiqueta "CLUB" em letras espaçadas ao lado.
  - Título grande, fino: "O dia a dia da sua arena, no bolso."; embaixo, em cinza, "Entre com a mesma conta do painel Velloo."
  - Quatro linhas com ícone petróleo dentro de um círculo ciano clarinho: "Aprove reservas em 1 toque" (calendário), "Torneios e Super 8" (troféu), "Convoque a galera" (pessoas), "Compartilhe rankings" (compartilhar).
  - Rótulo "E-mail ou WhatsApp" e campo branco com borda areia (exemplo apagado "arena@email.com ou (46) 99999-0000").
  - Rótulo "Senha" e campo de senha (exemplo apagado em bolinhas), com o link ciano "Mostrar" dentro do campo, à direita.
  - Link ciano "Esqueci minha senha", alinhado à direita.
  - Botão grande em pílula ciano `#16B0C4` com texto escuro: "Entrar".
  - Rodapé centralizado: "Ainda não tem arena no Velloo? **Cadastre no painel**" (a segunda parte em ciano, negrito).
- **Toques:**
  - "Entrar" confere o login. Campo vazio ou inválido mostra o erro embaixo do campo ("Informe o e-mail ou o WhatsApp com DDD", "Informe a senha"). Login certo abre o app na aba **Agora** (02.1). Se o aparelho é novo e a conta tem verificação em duas etapas, a tela passa para "Confirme que é você" (01.2). Se o login entra em mais de uma arena, passa para "Qual arena abrir?" (01.3). Senha errada mostra a frase do servidor num aviso (sem ela, "Não foi possível entrar. Confira o e-mail ou WhatsApp e a senha.").
  - "Mostrar" mostra a senha e vira "Ocultar".
  - "Esqueci minha senha" abre no navegador a página de esqueci a senha do painel web.
  - "Cadastre no painel" abre no navegador o cadastro de arena do painel, com o assistente.
- **Estados capturados:**
  - [vazio](01-entrada/01-login.jpg) — campos com os exemplos apagados.
  - [preenchido](01-entrada/01-login-preenchido.jpg) — e-mail "contato@arenapenaareia.com.br" digitado e a senha em bolinhas.
- **Observações:** estados que não têm imagem: se a arena foi desativada há menos de 30 dias, aparece acima dos campos um botão claro "Reativar a arena" (ao entrar, aviso "Arena reativada. Ela volta a aparecer no app."). Se a pessoa da equipe foi removida ou o dono mudou o acesso dela, aparece uma caixa de aviso com a frase do servidor acima dos campos, até ela entrar de novo.

### 01.2 Confirme que é você (código no WhatsApp)
![Confirme que é você](01-entrada/02-login-codigo-whatsapp.jpg)

- **Rota técnica:** `Login` (estado de verificação em duas etapas)
- **Como se chega:** tela de entrar (01.1) → "Entrar", com a verificação em duas etapas ligada na conta e um aparelho que a conta ainda não conhece.
- **O que aparece (de cima para baixo):** a parte de cima é igual à 01.1 (logo "velloo" + "CLUB", "O dia a dia da sua arena, no bolso.", as quatro linhas de vantagens). No lugar dos campos de login:
  - Título "Confirme que é você" (aparece em caixa alta, como "CONFIRME QUE É VOCÊ").
  - Texto cinza: "Este aparelho é novo para a conta. Mandamos um código no WhatsApp de acesso (60) 9••••-1300." (o número vem escondido no meio).
  - Rótulo "Código" e campo com o exemplo apagado "000000" (teclado numérico).
  - Botão ciano "Entrar".
  - Na mesma linha, à esquerda, o link ciano "Mandar outro código"; à direita, o link cinza "Voltar".
  - O mesmo rodapé "Ainda não tem arena no Velloo? Cadastre no painel".
- **Toques:** "Entrar" confere o código e abre o app na aba Agora (código com menos de 4 dígitos mostra "Digite o código que chegou no WhatsApp"). "Mandar outro código" pede um código novo. "Voltar" volta para o e-mail e a senha (01.1). Se o código venceu (10 minutos), a tela volta sozinha para o e-mail e a senha, com o aviso do servidor.
- **Estados capturados:** só este (campo vazio).

### 01.3 Qual arena abrir?
![Qual arena abrir?](01-entrada/03-login-escolher-arena.jpg)

- **Rota técnica:** `Login` (estado de escolher a arena)
- **Como se chega:** tela de entrar (01.1) → "Entrar", com o login de uma pessoa que está na equipe de mais de uma arena (na captura, "carla@arenapenaareia.com.br").
- **O que aparece (de cima para baixo):** a parte de cima igual à 01.1. No lugar dos campos:
  - Título "Qual arena abrir?" (em caixa alta: "QUAL ARENA ABRIR?").
  - Texto cinza: "Seu login entra em mais de uma arena. Escolha qual abrir."
  - Um botão largo em pílula bege, com o nome em negrito escuro, para cada arena: "Arena Pé na Areia" e "Clube Beira-Mar".
  - Link cinza centralizado "Voltar".
  - O rodapé "Ainda não tem arena no Velloo? Cadastre no painel".
- **Toques:** tocar no nome de uma arena entra nela (e abre na aba Agora; se a conta pedir, passa antes por 01.2). "Voltar" volta para o e-mail e a senha.
- **Estados capturados:** só este.

---

## 02 · Agora (a aba que abre)

A aba **Agora** é a primeira coisa que o gestor vê ao abrir o Club: o resumo do dia, o que está acontecendo na arena (torneios para encerrar, aulas, day use), a mesa das quadras com a linha do "agora", os próximos horários, os jogos abertos e o feed dos atletas. Desta área também fazem parte a folha do botão **+** ("O que vamos fazer?") e as telas que saem do topo da aba: Notificações, Conversas e uma conversa aberta. Entram aqui ainda Buscar (que sai da busca da Home) e "Criar com o Vel" (o último item da folha do +). Os títulos das telas por cima da aba aparecem em caixa alta no cabeçalho (ex.: "NOTIFICAÇÕES").

### 02.1 Agora
![Agora](02-agora/01-agora.jpg)

- **Rota técnica:** `Now` (aba)
- **Como se chega:** é a aba que abre depois do login e sempre que o app abre. Na barra de baixo, é o segundo ícone (raio), "Agora". O card "Agenda" da Home (03.1) também leva para cá.
- **O que aparece (de cima para baixo):**
  - Cabeçalho no chão bege: à esquerda o logo da arena num círculo (vazio na captura), o título "Agora" e, embaixo, a data "segunda-feira, 21 de dezembro". À direita, dois botões redondos bege: balão de conversa (Conversas) e sino (Notificações).
  - Três quadradinhos de resumo lado a lado, em bege com borda areia: "3/5" em verde com "em quadra"; "7" escuro com "livres hoje"; "4" em laranja com "para aprovar".
  - "Acontecendo na arena", com uma bolinha verde na frente. Uma linha por coisa ativa, em cards brancos com seta ">" à direita:
    - os torneios que já acabaram e ainda não foram encerrados vêm primeiro, com borda laranja e troféu laranja numa pastilha bege-laranja: "Encerrar Super 6 Pickleball — Último jogo lançado. O pódio e os pontos só saem depois de encerrar.", "Encerrar Torneio do Dia BT", "Encerrar Mexicano de Beach Tennis" e "Encerrar Desafio de Sábado BT" (os três com "O período acabou e ainda há jogo sem placar. Lance os resultados ou encerre.");
    - embaixo, o link ciano "Ver mais (5)" com uma setinha para baixo.
  - "Quadras hoje" com "3 de 5 quadras em jogo"; à direita, setas redondas "<" e ">" em volta da janela de horas "18:00–22:00". Linha de baixo: ícone de calendário, "**Hoje**, 21 de dezembro" e duas setas redondas bege para trocar o dia.
  - A **mesa do dia** (ver a tela inteira): um card branco com as quadras nas linhas e 4 horas nas colunas, e a linha vermelha do agora com a etiqueta vermelha "18:30".
  - Embaixo, a barra de abas com "Agora" aceso em petróleo e um selinho laranja "4" no ícone (as reservas para aprovar). O botão redondo ciano "+" fica no meio, mais alto. A bolha do Vel fica no canto de baixo à direita, por cima da seta ">" da janela de horas.
- **Toques:**
  - Círculo da arena (canto esquerdo) → aba Arena. Balão → Conversas (02.4). Sino → Notificações (02.3).
  - "em quadra" → tela Quadras (as quadras com foto e quem está em cada uma). "livres hoje" → abre "Nova publicação" já com os horários livres de hoje marcados, para divulgar no feed (sem horário livre, abre a Agenda). "para aprovar" → Agenda filtrada nas reservas esperando aprovação (com uma só, abre direto a reserva).
  - Linha "Encerrar …" → abre o torneio (ou a categoria, ou o Super 8) para lançar os placares e encerrar. Linha de torneio rolando → o torneio. Linha de aula → a chamada da aula. Linha de day use → o day use.
  - "Ver mais (5)" abre as outras linhas ali mesmo; vira "Ver menos".
  - Setas da janela trocam as 4 horas mostradas. Setas do dia trocam o dia da mesa (o título vira "Quadras").
  - Na mesa: tocar num bloco abre a reserva (ou o day use); tocar num horário livre marca aquele horário e aparecem embaixo os botões "Reservar" (abre Nova reserva já com quadra, dia e hora) e "Divulgar" (abre Convocar a galera já com o horário); tocar no nome da quadra abre embaixo o dia inteiro daquela quadra.
  - "Agenda" (em Próximos horários) → Agenda. Card de reserva → detalhe da reserva. "Mais 4 horários hoje" abre o resto ali mesmo (vira "Recolher").
  - "Ver todos" e cada jogo aberto → Jogos abertos. "Abrir jogo da casa" → formulário "Abrir jogo da casa".
  - "Ver tudo" (Feed dos atletas) → aba Arena, no feed dos atletas.
  - Puxar a tela para baixo atualiza tudo.
- **Estados capturados:**
  - [Rolada até o fim](02-agora/01-agora-inteira.jpg) — abaixo da dobra:
    - **mesa do dia**: colunas 19:00, 20:00, 21:00 e a etiqueta "18:30". Linhas "Quadra 1 …" (Beach Ten…), "Quadra 2 …" (Beach Ten…), "Quadra 4 …" (Padel), "Quadra 5 …" (Tênis), "Quadra 6 …" (Pickleball). Blocos com o primeiro nome: Quadra 1 com "Bia / Em quad…" (borda petróleo grossa = em quadra agora, check de paga), "Diego" (bolinha "D"), "Rafael / Pendente" (anel laranja = pendente), "Ferna…"; Quadra 2 com 18:00 e 19:00 livres, "Pedro" e "Rodr…" (rostinho = sem cadastro); Quadra 4 com dois blocos sem nome; Quadra 5 com a turma "Têni…" (em quadra), "Julia" e "Rafa…" (horário fixo, bolinha "R"), 21:00 livre; Quadra 6 com "Jogo da casa" (bege, em quadra) e "Troca da…" (bloqueio), 21:00 livre. Horário livre aparece só como a hora em cinza.
    - **legenda** embaixo da mesa: tipos "Avulsa" (ciano claro), "Horário fixo" (petróleo claro), "Turma", "Day use" (verde), "Evento" (laranja), "Bloqueio" (bege); marcas "Paga" (check), "A receber" (bolinha laranja), "Pendente de confirmação" (anel laranja), "Em quadra agora" (quadrado de borda grossa), "Sem cadastro" (rostinho ciano). Abaixo do card: "Toque num horário livre pra reservar ou divulgar, ou na quadra pra ver o dia dela."
    - **"Próximos horários"** ("Ainda hoje", link ciano "Agenda"): três cards brancos com avatar vazio, nome, quadra e hora, etiqueta ciano clara "Confirmada", valor em negrito e de onde veio — "Diego Martins · Quadra 1 - Areia · 19:00 – 20:00 · R$ 120,00 · Balcão", "Julia Moura · Quadra 5 - Tênis · 19:00 – 20:… · R$ 130,00 · Pelo app", "Pedro Vieira · Quadra 2 - Areia coberta · 20… · R$ 140,00 · Pelo site". Link ciano "Mais 4 horários hoje".
    - **"Jogos abertos"** ("Nenhum jogo hoje · 2 nos próximos dias", link "Ver todos"): "amanhã 19:00 — Dupla · C — Beach Tennis · Aberto por Lucas — 3/4 · falta 1" (bolinhas de vaga: 3 cheias, 1 vazia; três avatares) e "qua, 23/12 20:00 — Dupla · Intermediário — Padel · Aberto por Felipe — 2/4 · faltam 2". Botão bege largo "+ Abrir jogo da casa".
    - **"Feed dos atletas"** ("O que quem joga aqui está postando no Velloo", link "Ver tudo"): vazio, com ícone de pessoas num círculo ciano claro, "Nada por aqui ainda" e "Os jogos e fotos de quem joga aqui aparecem neste feed."
  - [Ver mais aberto](02-agora/01-agora-ver-mais.jpg) — depois das quatro linhas "Encerrar…", aparecem em cards brancos de borda areia, com troféu ciano: "Mata-mata Feminino BT — Chave ainda não gerada", "Encontro de Pickleball — Chave ainda não gerada" e, rolando, "Torneio de Natal BT" e "Mata-mata de Tênis" (os dois com "Chave ainda não gerada") e a aula "Tênis intermediário — Quadra 5 - Tênis · até 19:00 · Prof. Renata Lima". No fim, "Ver menos".
- **Observações:**
  - Sem nenhum horário marcado hoje, "Próximos horários" diz "Nenhum horário marcado pra hoje" e mostra "Horário parado é receita parada. Solta uma ativação relâmpago ou convoca a galera." com os botões "Ativação" e "Convocar". Sem torneio nem aula ativos, "Acontecendo na arena" some.
  - Se a arena ainda não confirmou endereço e pino no mapa, aparece abaixo dos números um card de borda ciano "Atualize a localização da arena — Sem ela, os jogadores não te acham na busca" com o botão "Atualizar" (leva à Localização, 12.3). Arena com cadastro incompleto também mostra o banner do cadastro no topo.
  - Na Quadra 4 - Padel os dois blocos aparecem sem nome.
  - Na captura o sino da Agora está sem o ponto laranja de "não lida" (na Home ele aparece); o ponto é atualizado a cada 30 s.
  - Nos cards de Próximos horários, a hora é cortada com "…" quando o nome da quadra é comprido.

### 02.2 Folha do + (O que vamos fazer?)
![O que vamos fazer?](02-agora/02-criar.jpg)

- **Rota técnica:** folha `CreateSheet` (abre por cima da aba, sem rota própria; na captura, sobre `Now`)
- **Como se chega:** botão redondo ciano "+" no meio da barra de abas (rótulo de acessibilidade "Criar"), de qualquer aba.
- **O que aparece (de cima para baixo):** a aba Agora fica atrás, escurecida. De baixo sobe uma folha bege que ocupa uns dois terços da tela, com alça cinza no topo. Título em caixa alta "O QUE VAMOS FAZER?" e um botão redondo com "X" à direita. Cinco cards brancos de borda areia, cada um com ícone petróleo numa pastilha ciano clara, o nome e uma linha cinza:
  - "Convocar a galera" — "Push pra quem tem o app: evento, horário vago, torneio" (ícone de pessoas);
  - "Ativação relâmpago" — "Cupom instantâneo pra encher horário parado" (raio);
  - "Nova reserva (balcão)" — "Reserva feita por telefone ou no balcão" (calendário);
  - "Publicar no feed" — "Horário livre, torneio, ranking, turma ou aviso" (foto);
  - "Criar com o assistente" — "Liga ou campeonato conversando: ele pergunta e cria" (balão).
- **Toques:** cada card fecha a folha e abre a tela dele: Convocar a galera, Ativação relâmpago, Nova reserva, Nova publicação, Criar com o Vel (02.7). "X" ou arrastar a alça para baixo fecha.
- **Estados capturados:** só este.
- **Observações:** a pessoa da equipe vê só as ações das seções que o dono liberou; "Criar com o assistente" é só do dono. Torneio não está aqui (fica no card "Torneio" da Home e em Eventos).

### 02.3 Notificações
![Notificações](02-agora/03-notificacoes.jpg)

- **Rota técnica:** `Notifications`
- **Como se chega:** sino no topo da Agora, da Home ou de Eventos.
- **O que aparece (de cima para baixo):** cabeçalho com botão redondo de voltar, título "NOTIFICAÇÕES" e, à direita, um botão redondo com check (marcar todas como lidas). Lista de cards, cada um com um ícone num círculo bege à esquerda, o título, o texto cinza e o tempo:
  - não lidas: fundo ciano claro `#E3F5F8`, borda ciano e título em negrito — "Nova reserva — Rafael Mello — Quadra 1 - Areia hoje, 20:00. Aguardando sua confirmação. — há 6 min" (calendário), "Nova reserva — Gabriela Lopes — Quadra 4 - Padel hoje, 19:30. Aguardando sua confirmação. — há 25 min", "Inscrição no torneio — Diego Martins se inscreveu em Open de Verão — Masculino Open. — há 52 min" (troféu);
  - lidas: card branco, título sem negrito — "Mensalidade paga — Pedro Vieira pagou R$ 240,00. — há 3 h" (sino), "Chamada feita — Prof. André Souza marcou 5/5 presentes em Beach tennis iniciante (21/12, 07:00). — há 10 h" (sino), "Reserva cancelada — Ana Teixeira — Quadra 2 - Areia coberta 20/12, 18:00. — ontem" (X), "Novo comentário — Camila Reis comentou no seu post. — ontem" (balão).
- **Toques:** tocar numa notificação marca como lida e abre o lugar dela: reserva nova → a reserva (ou a Agenda nas pendentes); reserva cancelada → Agenda; inscrição → o torneio; placar contestado → aba Eventos; comentário/curtida → o post (comentário já abre os comentários); mensagem → a conversa; chamada feita → a chamada da aula; mensalidade/cobrança de aula → Cobranças. O botão de check marca todas como lidas. Puxar para baixo atualiza.
- **Estados capturados:**
  - [Rolada até o fim](02-agora/03-notificacoes-inteira.jpg) — depois de "Novo comentário": "Placar contestado — Lucas Almeida / Bruno Lima x Diego Martins / Rafael Mello (Masculino Open): 6/4 ou 4/6? Decida na mesa. — ontem", "Entrou no day use — Sofia Campos entrou em Day Use de Natal (Quadra 1 - Areia) qui., 24/12 às 08:00–12:00. — 19/12" e "Nova curtida — Marina Alves curtiu seu post. — 19/12" (coração).
- **Observações:** sem notificações, a tela mostra o sino com "Tudo em dia" e "Reservas novas, inscrições e mensagens chegam aqui." A bolha do Vel cobre o fim da linha "…Areia coberta 20/12," na primeira tela.

### 02.4 Conversas
![Conversas](02-agora/04-conversas.jpg)

- **Rota técnica:** `ChatList`
- **Como se chega:** balão no topo da Agora, da Home ou de Eventos.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "CONVERSAS". Um card branco com uma linha por conversa, separadas por um fio: avatar vazio, nome, a última mensagem em cinza (cortada com "…" se for longa), o tempo à direita e, quando há mensagem não lida, uma bolinha ciano com o número:
  - "Rafael Mello — Consigo trocar minha reserva das 20h… — há 4 min — 2";
  - "Camila Reis — Obrigada! Até quarta 😊 — há 38 min";
  - "Diego Martins — Tem vaga no Open de Verão ainda? — há 1 h — 1";
  - "Fernanda Costa — Vocês alugam raquete? — há 5 h";
  - "Thiago Ramos — Paguei o fixo de dezembro pelo Pix — ontem".
  O resto da tela fica bege vazio.
- **Toques:** tocar numa conversa abre a conversa (02.5). Tocar no avatar, ou segurar a linha, abre o perfil do jogador.
- **Estados capturados:** só este.
- **Observações:** sem conversas, aparece "Nenhuma conversa" e "Quando um jogador mandar mensagem pela arena no app, ela aparece aqui." A pessoa da equipe sem a seção Pessoas não vê o balão.

### 02.5 Conversa (Rafael Mello)
![Conversa](02-agora/05-conversa.jpg)

- **Rota técnica:** `Chat` (`roomId`, `title`, `avatar`)
- **Como se chega:** Conversas (02.4) → tocar numa conversa; também por uma notificação de mensagem.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e o nome da pessoa em negrito, sem caixa alta ("Rafael Mello"). As mensagens em balões com a hora no canto de baixo:
  - as do jogador à esquerda, em balão branco de borda areia: "Boa tarde! Reservei a Quadra 1 às 20h pelo app" (18:18), "Consigo trocar minha reserva das 20h pra 21h?" (18:25), "Se não der tudo bem" (18:26);
  - as da arena à direita, em balão ciano com texto branco: "Oi, Rafael! Vi aqui, já confirmo pra você" (18:20).
  Embaixo, separado por um fio: campo de texto branco "Mensagem" e um botão redondo bege com o aviãozinho de enviar (fica ciano quando há texto). A bolha do Vel some nesta tela.
- **Toques:** enviar manda a mensagem (se falhar, aviso "Mensagem não enviada."). Tocar no nome do cabeçalho abre o perfil do jogador. Mensagem com post ou campeonato encaminhado aparece como um cartão com "Ver campeonato" / "Inscrever a dupla".
- **Estados capturados:** só este.
- **Observações:** a última mensagem da arena ganha "Lida" embaixo quando o jogador lê.

### 02.6 Buscar
![Buscar](02-agora/06-buscar.jpg)

- **Rota técnica:** `Search`
- **Como se chega:** Home (03.1) → campo "Buscar jogador, cliente ou torneio".
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "BUSCAR". Campo branco arredondado com lupa e o exemplo apagado "Jogador, cliente, arena ou torneio". Abaixo, em cinza: "Digite pelo menos duas letras. Dá pra achar um cliente da arena, qualquer jogador do Velloo, outra arena ou um torneio seu." O resto da tela fica vazio.
- **Toques:** digitar duas letras ou mais busca. Cliente ou jogador → perfil do jogador. Arena → perfil da arena. Torneio → o torneio (ou o Super 8).
- **Estados capturados:**
  - [Digitando "ma"](02-agora/06-buscar-digitando.jpg) — os resultados em blocos:
    - "Clientes da arena": card branco com "Bruno Lima +5560990001102", "Marina Alves +5560990001104" e "Diego Martins +5560990001106"; os dois últimos com a etiqueta ciano clara "No app".
    - "Jogadores do Velloo" com "Ainda não são clientes — dá pra convidar": "Mariana Alves — @mariana.alves · São Paulo" e "Mateus Costa — @mateus.costa · São Paulo".
    - "Torneios": cards com troféu verde numa pastilha verde clara, "Mata-mata de Tên…", "Campeonato · Onte…", "1 categoria" e a etiqueta verde "● Em andamento"; depois "Mata-mata Femin…" igual.
- **Observações:** sem resultado, "Nada encontrado — Tente outro nome." O bloco "Arenas" só aparece quando alguma arena bate com a busca (na captura não apareceu). Os telefones saem crus, sem formatação ("+5560990001102"). Os nomes dos torneios ficam bem cortados por causa da etiqueta "Em andamento". A pessoa da equipe vê no exemplo e no texto só o que pode buscar.

### 02.7 Criar com o Vel
![Criar com o Vel](02-agora/07-vel-assistente.jpg)

- **Rota técnica:** `Assistant` (sem `flow`)
- **Como se chega:** botão + → "Criar com o assistente" (02.2).
- **O que aparece (de cima para baixo):** cabeçalho com botão redondo "X" (em vez de voltar) e o título "CRIAR COM O VEL". Texto cinza: "O Vel, nosso assistente, faz as perguntas uma de cada vez e cria no fim. Você confere antes." Dois cards brancos de borda areia: "Liga — Circuito de etapas com ranking acumulado por categoria." e "Campeonato — Inscrições, valores, categorias e premiação." O resto vazio, sem a bolha do Vel.
- **Toques:** "X" fecha. "Liga" ou "Campeonato" abre a conversa com o Vel (não capturada): cabeçalho "Vel" com "Criar liga com o assistente" / "Criar campeonato com o assistente", balões de conversa, respostas prontas em botões, o campo "Escreva sua resposta" e, no fim, o card "Confira antes de criar" com o resumo, "Dá para ajustar tudo depois, nas configurações." e o botão "Confirmar e criar" (aviso "Liga criada." / "Campeonato criado.").
- **Estados capturados:** só a escolha inicial.
- **Observações:** o card "Liga" só aparece quando o esporte tem ranking. A **bolha do Vel** (canto de baixo de toda tela) abre outra coisa, o copiloto, sem imagem: cabeçalho "Vel — Seu assistente da arena", um menu com "Nova conversa", sugestões em botões e o campo "Pergunte ou peça algo". Ele responde e pode abrir telas do app ou propor uma ação com "Confirmar" / "Cancelar".

---

## 03 · Home

A aba **Home** é o painel de atalhos do gestor: a faixa petróleo com a marca, três atalhos grandes (Agenda, Torneio, Convocar), a busca, a grade "Gestão da arena", a faixa de quem joga na arena, os planos e mensalidades, o bloco Financeiro e os últimos eventos.

### 03.1 Home
![Home](03-home/01-home.jpg)

- **Rota técnica:** `Home` (aba)
- **Como se chega:** primeiro ícone da barra de abas (casinha), "Home". O app não abre nela; abre na Agora.
- **O que aparece (de cima para baixo):**
  - Faixa petróleo `#0D5C6D` no topo: logo "velloo" branco com o traço ciano e a etiqueta "CLUB" ao lado; embaixo, em branco suave, "Arena Pé na Areia". À direita, dois botões redondos petróleo mais claro: balão (Conversas) e sino (Notificações), o sino com um ponto laranja de não lida.
  - Três cards brancos grandes que avançam sobre a faixa, cada um com ícone petróleo numa pastilha ciano clara, o nome em negrito e uma linha cinza: "Agenda — Quadras de hoje" (calendário), "Torneio — Rápido ou campeonato" (troféu), "Convocar — Push pra galera" (pessoas).
  - Campo de busca branco com lupa: "Buscar jogador, cliente ou torneio".
  - "Gestão da arena": grade de 3 × 3 cards brancos, cada um com ícone escuro num círculo bege e o nome embaixo — "Agendamentos" (calendário), "Horário fixo" (relógio), "Turmas" (pessoas); "Diárias" (bola), "Inatividades" (X), "Clientes" (pessoa); "Professores" (medalha), "Quadras" (quadra), "Planos" (marcador).
  - Botão largo bege em pílula: "Aprovar 4 reservas pendentes".
  - Começo da faixa petróleo "QUEM JOGA AQUI", cortada pela barra de abas. A bolha do Vel fica por cima do canto direito do botão "Aprovar…".
  - Barra de abas com "Home" aceso em petróleo e o selinho laranja "4" no ícone da Agora (as reservas para aprovar).
- **Toques:**
  - Logo / nome da arena → aba Arena. Balão → Conversas (02.4). Sino → Notificações (02.3).
  - "Agenda" → aba Agora (02.1). "Torneio" → "Novo torneio" (escolher rápido ou campeonato). "Convocar" → Convocar a galera.
  - Campo de busca → Buscar (02.6).
  - Grade: "Agendamentos" → lista de reservas; "Horário fixo" → horários fixos; "Turmas" → turmas; "Diárias" → day use; "Inatividades" → a tela Inatividades; "Clientes" → Jogadores (os clientes); "Professores" → professores; "Quadras" → tela Quadras (as quadras com foto, cada uma abre a agenda dela); "Planos" → planos da arena.
  - "Aprovar 4 reservas pendentes" → Agenda filtrada nas reservas esperando aprovação.
  - Puxar para baixo atualiza.
- **Estados capturados:**
  - [Rolada até o fim](03-home/01-home-inteira.jpg) — abaixo da dobra:
    - **Faixa petróleo "QUEM JOGA AQUI"**: logo "velloo" pequeno + "QUEM JOGA AQUI" em letras espaçadas, "12 jogadores com o app do Velloo" e o link branco "Ver todos". Um carrossel de cards brancos com avatar redondo (vazio, com aro cinza), primeiro nome em negrito e "Jogador": "Lucas", "Bia", "Camila" e um quarto card cortado na borda (o resto — Marina, Diego, Rafael, Paula, Thiago, Henrique, Larissa, Ana, Rodrigo — aparece ao arrastar para o lado).
    - **"Planos e mensalidades"** ("2 planos ativos · 2 assinantes · R$ 940,00/mês", link ciano "Ver planos"): card com fundo ciano claro `#E3F5F8` e borda ciano, com "Mensal 4x — 1 assinante — R$ 320,00 /mês" e "Mensal ilimitado — 1 assinante — R$ 690,00 /mês" (valores grandes em negrito) e dois botões: ciano "+ Adicionar pes…" (cortado; o rótulo é "Adicionar pessoas") e bege "Compartilhar" com ícone de compartilhar.
    - **"Financeiro"** ("R$ 545,00 recebidos hoje", link ciano "Ver tudo"): grade de 2 × 3 cards iguais aos da gestão — "Resumo", "Cobranças", "Relatórios"; "Repasse", "Saques" ($), "Taxa do Velloo" (selo).
    - **"Eventos"** ("Os últimos torneios e Super 8 da arena", link ciano "Ver todos"): três cards brancos com ícone numa pastilha ciano clara (troféu nos campeonatos, raio no Super 8), nome cortado, tipo e data cortados, uma linha pequena e a etiqueta laranja "Aguardando encerramento": "Mexicano … — Campeonat… — 1 categoria", "Desafio de … — Campeonat… — 1 categoria", "Super 6 Pic… — Super 8 · Ont… — 6 inscritos". A tela termina aí; na imagem rolada a bolha do Vel cobre a ponta da etiqueta do último evento.
- **Toques (abaixo da dobra):**
  - "Ver todos" (Quem joga aqui) → Jogadores; card de jogador → perfil do jogador.
  - "Ver planos" ou um plano → planos da arena; "Adicionar pessoas" → planos, já para adicionar assinante; "Compartilhar" → planos, já para compartilhar.
  - "Ver tudo" ou "Resumo" → Financeiro; "Saques" → Financeiro na aba de saques; "Cobranças" → cobranças das aulas; "Relatórios" → relatórios; "Repasse" → Professores; "Taxa do Velloo" → Taxa do Velloo.
  - "Ver todos" (Eventos) → aba Eventos; card de evento → o torneio (ou o Super 8).
- **Observações:**
  - Sem eventos, o bloco mostra um card com troféu, "Nenhum evento ainda" e "Um Super 8 leva um minuto pra montar e enche a arena numa noite." (abre "Novo torneio"). Sem reserva pendente, o botão "Aprovar…" some.
  - Arena com cadastro incompleto mostra o banner do cadastro ("Completar cadastro", "Depois") abaixo da busca; arena sem pino no mapa mostra o card "Atualize a localização da arena".
  - A pessoa da equipe vê só os atalhos e blocos das seções que o dono liberou.
  - Possíveis problemas de texto: o botão "Adicionar pessoas" fica cortado ("Adicionar pes…"), e nos Eventos a etiqueta "Aguardando encerramento" espreme o nome ("Mexicano …", "Desafio de …"). O "Super 6 Pickleball" aparece com o tipo "Super 8".

---

## 04 · Agenda, reservas e quadras

Tudo o que mexe no horário da quadra: a Agenda (a linha do dia de uma quadra, com o que está marcado e o que está livre), a lista de Agendamentos (todas as reservas da arena), a tela de uma reserva, a Nova reserva de balcão, o quadro das Quadras com quem está jogando agora, o cadastro e a edição de quadra, os preços por esporte, o bloqueio de quadra, os horários fixos (mensalistas), as diárias e o Day Use, os jogos abertos pelos jogadores e o jogo da casa, e as duas ferramentas de encher a arena: a Ativação relâmpago (cupom) e o Convocar a galera (push). Os títulos das telas aparecem em CAIXA ALTA no cabeçalho por estilo do app (ex.: "Agenda" aparece como "AGENDA"); aqui eles vão escritos como estão no código. A exceção é a Nova reserva, que abre como janela de cadastro e mostra o título normal, "Nova reserva".

### 04.1 Agenda
![Agenda](04-agenda-e-reservas/01-agenda.jpg)

- **Rota técnica:** `Schedule` (params opcionais `courtId`, `date`, `filter`)
- **Como se chega:** aba **Agora** → seção "Próximos horários", link "Agenda"; aba Agora → quadradinho "para aprovar" (abre já no filtro Pendentes); tela Quadras (04.5) → tocar no card de uma quadra (abre a agenda daquela quadra); Agendamentos (04.2) → ícone de calendário no topo; Home → botão "Aprovar N reservas pendentes" (aparece embaixo da grade "Gestão da arena" quando há pendência); Relatórios → "Agenda"; notificação de reserva nova, cancelada ou alterada. Atenção: o atalho grande "Agenda" da Home NÃO abre esta tela, abre a aba Agora (a mesa do dia, área 02).
- **O que aparece (de cima para baixo):**
  - Cabeçalho: botão redondo de voltar, título "Agenda" e, embaixo, o dia e a quadra: "Segunda-feira, 21 de dezembro · Quadra 1 - Areia". À direita, botão redondo "+" (Nova reserva).
  - Fileira de dias que desliza para o lado: primeiro um quadrado com ícone de calendário e "Data"; depois um quadradinho por dia com a letra do dia da semana e o número ("S 18", "S 19", "D 20", "S 21", "T 22"…), de 3 dias atrás até 3 semanas para a frente. O dia escolhido fica com fundo azul-clarinho `#E3F5F8`, borda ciano e número ciano.
  - Linha do filtro: pílula branca com ícone de funil "Todos ⌄" à esquerda e, à direita, em cinza, o resumo do dia daquela quadra: "7 reservas · 1 livre · R$ 730,00".
  - Fileira de quadras que desliza para o lado: cards brancos com a miniatura da foto (no teste, o logo "velloo" cinza) e o nome. A quadra escolhida fica com fundo azul-clarinho e borda ciano ("Quadra 1 - Areia"). Ordem: as ativas primeiro (Quadra 1, 2, 4, 5, 6) e a inativa no fim (Quadra 3 - Padel).
  - A linha do dia, em ordem de horário. Cada reserva é um card branco com borda areia: círculo do avatar, nome do cliente em negrito, "07:00 – 08:00 · R$ 80,00" embaixo, e o selo de status à direita:
    - "Concluída" — selo verde-clarinho com texto verde (Lucas Almeida 07:00, Marina Alves 08:00);
    - "Confirmada" — selo azul-clarinho com texto petróleo (Gustavo Rocha 17:00 R$ 90,00, Bia Ferreira 18:00, Diego Martins 19:00, Fernanda Costa 21:00, todos R$ 120,00);
    - "Aguardando" — selo pêssego com texto laranja; esse card ganha dois botões embaixo: "Recusar" (bege) e "Aprovar" (ciano) (Rafael Mello 20:00 – 21:00).
    - Aula aparece com selo "Aula" e uma linha ciano "Aula da turma · professor · N alunos"; horário fixo ganha a linha ciano "Horário fixo"; bloqueio aparece com o motivo no lugar do nome.
  - Horário livre: faixa com borda tracejada e fundo transparente, "22:00 – 23:00" em negrito, "Livre · R$ 120,00" em cinza e um "+" ciano num círculo azul-clarinho à direita.
  - No fim, texto cinza centralizado: "Toque num horário livre pra reservar, ou numa reserva pra aprovar, cancelar ou falar com o cliente."
- **Toques:**
  - "+" do topo → Nova reserva (04.4) já com a quadra e o dia da agenda.
  - "Data" → abre um calendário em folha para escolher qualquer dia (não capturado). Um dia da fileira troca o dia.
  - "Todos ⌄" → sobe a folha "Mostrar" (não capturada) com seis opções: "Todos" (Marcados e livres da quadra), "Pendentes" (Esperando aprovação ou cancelamento, de qualquer dia), "Confirmados", "Concluídos", "Aulas", "Bloqueios". "Pendentes" muda a tela: some a fileira de dias e de quadras, o subtítulo vira "N pendências" e aparece a lista "Esperando aprovação — Todas as quadras, de hoje em diante".
  - Card de quadra → troca a quadra.
  - Horário livre → Nova reserva (04.4) já com quadra, dia e horário marcados.
  - "Aprovar" / "Recusar" no card → aprova ou recusa na hora (aviso "Reserva aprovada." / "Reserva recusada.").
  - Tocar numa reserva → sobe uma folha de ações (não capturada) com o nome e o status no topo e, conforme o caso: "Ver detalhes" (abre 04.3), "Ver cliente", "Compartilhar" (dia, horário, quadra e quem joga), "WhatsApp", "Aprovar reserva" / "Recusar", "Marcar como paga / concluída" (ou "Receber", no modelo de taxa por pagamento) e "Cancelar reserva" (pede motivo opcional), "Liberar só este dia" (horário fixo), "Chamada" e "Abrir turma" (aula), "Liberar quadra" (bloqueio), "Abrir Day Use" (Day Use).
  - Puxar a lista para baixo atualiza.
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/01-agenda-inteira.jpg) — a mesma Quadra 1 com o último livre "22:00 – 23:00" e o texto de ajuda no fim.
  - [Quadra 4 - Padel](04-agenda-e-reservas/01-agenda-quadra-padel.jpg) — subtítulo "Segunda-feira, 21 de dezembro · Quadra 4 - Padel", resumo "3 reservas · 2 livres · R$ 675,00"; Sofia Campos 16:30 – 18:00 R$ 195,00 "Concluída", Felipe Barros 18:00 – 19:30 R$ 240,00 "Confirmada", Gabriela Lopes 19:30 – 21:00 R$ 240,00 "Aguardando" com "Recusar"/"Aprovar", e dois livres "21:00 – 22:00" e "22:00 – 23:00" a "R$ 160,00".
- **Estados não capturados (do código):** sem nada no dia, aparece o desenho de calendário com "Nada em hoje" (ou "Nenhum confirmado em …" com filtro) e "Horário livre é convite pra convocar a galera.", com o botão "Nova reserva"; quadra que não abre no dia: "Quadra X não abre hoje — Confira o horário de funcionamento da quadra no painel."; sem pendências: "Nenhuma pendência — Toda reserva pelo app já foi respondida."; falha: "Não deu pra carregar a agenda" com "Tentar de novo".
- **Observações:** a lógica de cores da mesa do dia (`dayBoardStatus`) é da aba Agora (área 02); a Agenda usa só os selos de status acima. Na fileira de dias as letras se repetem ("S" para segunda, sexta e sábado; "Q" para quarta e quinta). A bolha do Vel cobre a ponta do botão "Aprovar" na primeira tela.

### 04.2 Agendamentos
![Agendamentos](04-agenda-e-reservas/02-agendamentos.jpg)

- **Rota técnica:** `Appointments`
- **Como se chega:** Home → grade "Gestão da arena" → "Agendamentos". Também pelo Vel ("reservas").
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, título "Agendamentos" com "15 reservas · 4 pendentes" embaixo; à direita dois botões redondos: calendário (abre a Agenda) e "+" (Nova reserva).
  - Seletor de duas posições "Próximos" (marcado, placa branca) | "Passados".
  - Campo de busca branco "Buscar cliente ou quadra".
  - Fileira de chips de status que desliza: "Pendentes", "Aguardando pagamento", "Confirmados", "Concluídos", "Cancelados" (nenhum marcado = todos).
  - Pílula bege "Mais cedo primeiro ⌃" (inverte a ordem; em Passados a ordem padrão é a mais recente primeiro).
  - Lista de cards brancos, um por reserva: avatar, nome ("Bia Ferreira"), "Quadra 1 - Areia · Hoje · 18:00 …" (cortado com reticências), selo de status à direita, e embaixo o valor em negrito "R$ 120,00" e a origem em cinza ("Pelo app", "Balcão", "Pelo site"). Reserva "Aguardando" ganha "Recusar" e "Aprovar".
- **Toques:** card → Reserva (04.3). "Aprovar" aprova e avisa ("Reserva aprovada. O jogador foi avisado."). "Recusar" pede confirmação ("Recusar reserva"; no iPhone com campo para escrever o motivo, opcional). Ícone de calendário → Agenda (04.1). "+" → Nova reserva (04.4). Chips filtram; busca filtra por cliente ou quadra. Com mais de 40 reservas aparece "Mostrar mais (N)".
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/02-agendamentos-inteira.jpg) — as 15 próximas: Bia Ferreira, Felipe Barros, Diego Martins, Julia Moura (Quadra 5 - Tênis, R$ 130,00), Gabriela Lopes (Aguardando), Rafael Mello (Aguardando), Pedro Vieira (Quadra 2, R$ 140,00, "Pelo site"), Fernanda Costa (Quadra 1, Hoje, 21:00), Rodrigo (WhatsApp) (Quadra 2, Balcão), Ana Teixeira (Quadra 2, Amanhã, Aguardando), Paula Nunes (Quadra 1, Amanhã), Igor Pires (Quadra 4, Amanhã, R$ 240,00, Balcão), Rodrigo Freitas (Quadra 5, quarta, 23/…, R$ 90,00), Thiago Ramos (Quadra 1, quarta, 23/…, Aguardando) e, por último, a diária "Confraternização Empr…" (Quadra 1, domingo, 2…, R$ 1.800,00, Balcão, "Confirmada").
  - [Aba "Passados"](04-agenda-e-reservas/02-agendamentos-passados.jpg) — "Passados" marcado, subtítulo "10 reservas", a pílula de ordem vira "Mais recentes primeiro ⌄"; as reservas que já acabaram, a mais recente primeiro: Gustavo Rocha (Quadra 1 - Areia · Hoje · 17:00, R$ 90,00, Balcão, "Confirmada"), Larissa Moura (Quadra 2 - Areia coberta, R$ 110,00, Balcão, "Confirmada"), Caio Prado (Quadra 5 - Tênis · Hoje · 17:00, R$ 100,00, Balcão, "Confirmada"), Sofia Campos (Quadra 4 - Padel · Hoje · 16:30, R$ 195,00, Pelo app, "Concluída") e Henrique Castro ("Concluída") entrando embaixo.
  - [Chip "Pendentes"](04-agenda-e-reservas/02-agendamentos-pendentes.jpg) — de volta em "Próximos", com o chip "Pendentes" marcado em azul-clarinho com borda ciano; subtítulo "4 reservas · 4 pendentes"; só as que esperam aprovação: Gabriela Lopes (Quadra 4 - Padel · Hoje · 19:30 – 21:00, R$ 240,00), Rafael Mello (Quadra 1 - Areia · Hoje · 20:00 – 21:00, R$ 120,00), Ana Teixeira (Quadra 2 - Areia coberta · Amanhã · 18:00 – 19:00, R$ 140,00) e Thiago Ramos (Quadra 1 - Areia · quarta, 23/12 · 20:00 – 21:00, R$ 120,00, abaixo da dobra), cada uma com "Recusar"/"Aprovar".
- **Estados não capturados:** sem filtro e sem reservas: "Nenhuma reserva pela frente" / "Nenhuma reserva passada — As reservas do balcão, do app e do site aparecem aqui."
- **Observações:** a lista mostra só reservas de verdade (sem bloqueio, aula nem horário fixo); a diária entra porque é uma reserva do dia inteiro. Em "Passados", reserva que já acabou e não foi fechada continua "Confirmada" (Gustavo Rocha, Larissa Moura, Caio Prado). A diária "Confraternização Empresa Sol" aparece aqui como "Confirmada" e na tela Diárias (04.10) como "A pagar": é o mesmo status com dois nomes. A bolha do Vel cobre o selo "Confirmada" do 4º card.

### 04.3 Reserva (em três situações)
![Reserva confirmada no balcão](04-agenda-e-reservas/03-reserva.jpg)

- **Rota técnica:** `ReservationDetail` (`reservation`)
- **Como se chega:** Agendamentos (04.2) → card; Agenda → tocar na reserva → "Ver detalhes"; Quadras (04.5) → nome de quem está em quadra; aba Agora → reserva na lista; notificação de reserva; Diárias (04.10) → uma diária.
- **O que aparece (de cima para baixo):** cabeçalho com voltar, título "Reserva" e, à direita, botão redondo de compartilhar. Um card branco: avatar grande, nome do cliente ("Diego Martins"), quadra embaixo ("Quadra 1 - Areia") e o selo de status à direita ("Confirmada"); uma linha fina; depois a ficha em duas colunas (rótulo cinza à esquerda, valor em negrito à direita): "Quando" "Hoje · 19:00 – 20:00", "Valor" "R$ 120,00", "Pagamento" "Dinheiro", "Origem" "Balcão", "Jogadores" "4". (Quando existem, aparecem também "Telefone", "Observação", "Motivo".) Embaixo do card, botão bege largo "Chat" (e "WhatsApp" ao lado, quando a reserva tem telefone). Depois os botões de ação, que mudam com o status:
  - confirmada: "Marcar como paga / concluída" (ciano) e "Cancelar reserva" (vermelho `#FF2D37`, texto branco);
  - aguardando: "Aprovar reserva" (ciano) e "Recusar" (bege).
- **Toques:** compartilhar → manda dia, horário, quadra e quem joga (sem telefone nem valor). Nome/avatar → perfil do cliente. "Chat" → abre a conversa com o cliente no app (se ele não usa o app: "Esse cliente ainda não usa o app do Velloo. Tente o WhatsApp."). "WhatsApp" → abre o WhatsApp. "Marcar como paga / concluída" → fecha a reserva na hora, sem pergunta ("Reserva concluída."). "Cancelar reserva" → confirmação "Se foi paga online, o estorno é feito automaticamente." "Aprovar reserva" → "Aprovada. O jogador foi avisado." "Recusar" → confirmação "O jogador recebe o aviso e o horário volta a ficar livre."
- **Estados capturados:**
  - [Aguardando aprovação](04-agenda-e-reservas/03-reserva-pendente.jpg) — Rafael Mello, Quadra 1 - Areia, selo laranja "Aguardando"; "Hoje · 20:00 – 21:00", "R$ 120,00", "Cartão", "Pelo app", "4"; botões "Chat", "Aprovar reserva" (ciano) e "Recusar" (bege).
  - [Paga pelo app](04-agenda-e-reservas/03-reserva-paga-pelo-app.jpg) — Bia Ferreira, "Confirmada", "Hoje · 18:00 – 19:00", "R$ 120,00", "PIX", "Pelo app", "4"; mesmos botões da confirmada.
- **Estados não capturados (do código):** com o modelo de taxa por pagamento ligado, "Marcar como paga / concluída" vira "Receber" (abre a folha de receber: balcão, cobrança pelo app ou cortesia). Pedido de cancelamento do jogador: selo "Pediu cancelamento" e card "Pedido de cancelamento" com "Aprovar cancelamento" / "Recusar pedido". Pagamento dividido: card com quem já pagou a parte. Horário fixo: título "Horário fixo", botões "Liberar só este dia" e "Ver horários fixos". Aula: título "Aula", linhas "Professor" e "Alunos", botões "Chamada" e "Abrir turma". Bloqueio: botão "Liberar quadra". Day Use abre direto o Day Use (04.12).

### 04.4 Nova reserva (balcão)
![Nova reserva](04-agenda-e-reservas/04-nova-reserva.jpg)

- **Rota técnica:** `NewReservation` (params opcionais `courtId`, `date`, `start`, `starts`)
- **Como se chega:** botão **+** da barra de abas → "Nova reserva (balcão)"; "+" da Agenda ou de Agendamentos; horário livre na Agenda (já marcado); horários livres marcados na mesa da aba Agora; perfil de um cliente.
- **O que aparece (de cima para baixo):** cabeçalho de janela com botão redondo "X" (fechar) e o título "Nova reserva" (em letra normal, não em caixa alta).
  - "Cliente", com o link ciano "Novo cliente" à direita; campo de busca "Buscar cliente ou jogador do app..."; fileira de avatares redondos com o primeiro nome dos clientes recentes ("Thiago", "Rodrigo", "Igor", "Paula", "Ana"; os que têm o app ganham um aro cinza); link ciano "Cliente sem cadastro".
  - "Quadra": fileira de cards de quadra (só as ativas: Quadra 1, 2, 4, 5, 6); a escolhida com fundo azul-clarinho e borda ciano.
  - "Dia": quadrado "Outra" com ícone de calendário e uma fileira de 30 dias, cada um com dia da semana, número e mês ("SEG 21 dez" marcado, "TER 22 dez"…).
  - "Horário" com a dica "Toque em horários seguidos para reservar mais de 1h.": grade de quadradinhos com o intervalo grande e o preço embaixo. Ocupado fica bege com o horário riscado e "Ocupado" ("19:00–20:00", "20:00–21:00", "21:00–22:00"); livre fica branco ("22:00–23:00 R$ 120,00"). Bate com a Agenda (04.1) da Quadra 1: Diego Martins, Rafael Mello e Fernanda Costa nesses horários, e só 22:00–23:00 livre.
  - Botão fixo no rodapé, apagado enquanto falta algo: "Escolha o cliente" → "Escolha o horário" → acende em ciano "Confirmar reserva · R$ 120,00".
- **Toques:** avatar ou resultado da busca escolhe o cliente (o card dele aparece com "Trocar"). "Novo cliente" sobe a folha de cadastro de cliente (não capturada). "Cliente sem cadastro" abre dois campos: "Nome de quem joga" e "WhatsApp (opcional)". "Outra" abre o calendário. Horário livre marca/desmarca (dá para marcar vários seguidos). "Mudar o valor ou anotar algo" abre os campos "Valor da reserva" (vazio = pela tabela da quadra) e "Observação" ("Ex: pagou PIX"). "Confirmar reserva" cria a reserva, mostra "Reservado: Quadra 1 - Areia · 22:00–23:00" e volta. Com "Pelo app", a cobrança vai para o app do cliente ("· cobrança enviada para Thiago"; se ele não tem o app: "a cobrança ficou em Cobranças, avise pelo WhatsApp").
- **Estados capturados:**
  - [Cliente e horário escolhidos](04-agenda-e-reservas/04-nova-reserva-preenchida.jpg) — card azul-clarinho de borda ciano com o círculo "TR", "Thiago Ramos", "Cliente da arena · 1 reserva" e "Trocar"; os três primeiros horários ocupados e "22:00–23:00" marcado (fundo azul-clarinho, borda e texto ciano); campo "Cupom" ("Ex.: PROMO10"); botão "Confirmar reserva · R$ 120,00" aceso.
  - [Preenchida, rolada até o fim](04-agenda-e-reservas/04-nova-reserva-preenchida-inteira.jpg) — abaixo do cupom: "Pagamento" com seletor "No local" (marcado) | "Pelo app" e a dica "Dinheiro, PIX ou maquininha, no balcão."; card de resumo "22:00 às 23:00 · Quadra 1 - Areia" "R$ 120,00", linha, "Total" "R$ 120,00" em negrito grande e o link ciano "Mudar o valor ou anotar algo".
- **Observações:** "Pelo app" muda a dica para "Thiago paga PIX ou cartão pelo app e o valor cai direto na sua conta." e, sem cliente com app, o botão vira "Sem conta no app para cobrar" ou "Cobrar pelo app pede o cliente".

### 04.5 Quadras
![Quadras](04-agenda-e-reservas/05-quadras.jpg)

- **Rota técnica:** `CourtBoard`
- **Como se chega:** Home → grade "Gestão da arena" → "Quadras"; aba Agora → quadradinho "em quadra"; aba Arena → linha "N quadras ativas"; Preços das quadras (04.7) → "Preço diferente numa quadra".
- **O que aparece (de cima para baixo):** cabeçalho com voltar, título "Quadras" e "6 de 6 ocupadas agora" embaixo; à direita um "+" num círculo ciano cheio (Nova quadra). Depois um card grande por quadra:
  - foto da quadra no topo (areia de praia com rede azul, padel azul com vidro, saibro laranja, pickleball azul e verde); no canto de cima à esquerda, um selo: verde "● em quadra há 31 min" quando há reserva rolando, laranja "● Bloqueada" quando o que está rolando não é reserva (aula, evento, bloqueio, jogo da casa), ou, sem nada, o status da quadra ("Livre", "Manutenção", "Reforma", "Inativa"); no canto de baixo à direita, placa marrom com o preço ("R$ 80/h");
  - nome em negrito ("Quadra 1 - Areia", "Quadra 3 - Padel · Coberta");
  - até duas etiquetas bege ("Areia", "LED"; "Sintético", "Coberta");
  - quem está na quadra: avatar, nome ("Bia Ferreira") e "18:00 – 19:00 · termina 19:00" (sem ninguém: "Livre até 19:00", "Livre pelo resto do dia" ou o motivo de a quadra estar fora);
  - "Próximo: Diego Martins às 19:00 · 6 hoje" em cinza pequeno;
  - rodapé com "Ver horários e agendar" (ciano) à esquerda e "✎ Editar" (ciano) à direita.
- **Toques:** card → Agenda (04.1) daquela quadra. Foto → amplia a foto. Nome de quem está em quadra → Reserva (04.3). "Editar" → Editar quadra (04.6). "+" → Nova quadra (04.6).
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/05-quadras-inteira.jpg) — as seis: Quadra 1 (Bia Ferreira, em quadra), Quadra 2 - Areia coberta (R$ 100/h, "Bloqueada", "Clínica de saque" 18:00 – 20:00, próximo Pedro Vieira às 20:00 · 6 hoje), Quadra 3 - Padel · Coberta (R$ 120/h, "Bloqueada", "Troca do vidro" 07:00 – 23:00), Quadra 4 - Padel · Coberta (R$ 80/h, em quadra há 31 min, Felipe Barros 18:00 – 19:30), Quadra 5 - Tênis · Coberta (R$ 80/h, "Bloqueada", "Tênis intermediário" 18:00 – 19:00, próximo Julia Moura às 19:00 · 5 hoje), Quadra 6 - Pickleball · Coberta (R$ 80/h, "Bloqueada", "Jogo da casa" 18:00 – 20:00, próximo "Troca da rede às 20:00 · 2 hoje").
- **Estados não capturados:** sem quadra: "Nenhuma quadra cadastrada — Cadastre a primeira quadra pra ela aparecer na agenda e no app do jogador." com "Nova quadra".
- **Observações:** aula ("Clínica de saque", "Tênis intermediário") e jogo da casa também aparecem com o selo laranja "Bloqueada" (ver bugs). O "6 de 6 ocupadas" conta aula e bloqueio como ocupado. A bolha do Vel cobre o "Editar" do 2º card na primeira tela.

### 04.6 Nova quadra e Editar quadra
![Nova quadra](04-agenda-e-reservas/06-nova-quadra.jpg)

- **Rota técnica:** `CourtForm` (sem params = nova; `court` = editar)
- **Como se chega:** Quadras (04.5) → "+" do topo (Nova quadra) ou "Editar" num card (Editar quadra).
- **O que aparece (de cima para baixo):** cabeçalho com voltar e o título "Nova quadra" (na edição, "Editar quadra" com o nome da quadra embaixo).
  - Área bege grande para a foto, com a pílula marrom "Adicionar foto" no meio.
  - "Nome": campo "Ex.: Quadra 1, Quadra Central".
  - "Tipo da quadra": chips "Beach Tennis" (marcado), "Padel", "Tênis", "Pickleball".
  - "Características": chips "Coberta", "Descoberta", "Iluminação", "Areia", "Grama sintética", "Saibro", "Piso rápido", "Paredes de vidro", "Arquibancada", "Climatizada", "Placar"; campo "Outra característica" com o botão bege "Adicionar".
  - Card "Duração de cada horário" ("O offset (minutos depois da hora cheia) é de cada dia, logo abaixo."): chips "30 min", "45 min", "60 min" (marcado), "90 min", "120 min".
  - "Horários e preços por dia", com a explicação "Cada hora da faixa é o início de um horário: de 16:00 às 22:00 gera reservas de 16:00 até 22:00 (a última termina 23:00, mais o offset). Faixa que vira a noite é “de 22:00 às 02:00”."
  - Um card por dia (Segunda a Domingo): nome do dia, "Aberta" com interruptor ligado; "Offset (começa em)" com chips ":00" (marcado), ":15", ":30", ":45"; um aviso em laranja quando a faixa não bate com o horário da arena (ex.: "A arena abre às 07:00 neste dia e o primeiro horário desta quadra é às 08:00. Se a quadra abre junto, comece a faixa às 07:00." ou "O último horário termina às 23:00, depois do fechamento da arena (20:00). O que passa do fechamento não aparece para reserva: estique o funcionamento no Perfil ou encurte a faixa."); a faixa com dois relógios "08:00 às 22:00", o campo "R$ Valor/hora" e o chip "☆ Nobre"; links "Adicionar faixa" e "Replicar para…".
  - Card "Formas de pagamento" ("Como o jogador paga a reserva desta quadra pelo app e pelo link da arena. Com as três, vale o que a arena aceita. A reserva que você lança aqui não muda."): chips "Na arena", "PIX pelo app", "Cartão pelo app" (todos marcados) e a nota "Na arena: dinheiro, maquininha ou PIX no balcão. PIX e cartão pelo app só valem com o pagamento online liberado."
  - Botão ciano fixo "Criar quadra" (na edição, "Salvar alterações").
- **Toques:** "Adicionar foto" escolhe a foto. Chips marcam e desmarcam. Interruptor "Aberta" fecha o dia. "Nobre" marca a faixa como horário nobre. "Adicionar faixa" cria outra faixa de horário com outro preço; o "x" da faixa a remove. "Replicar para…" sobe a folha "Replicar Segunda" ("Os dias escolhidos recebem os mesmos horários, offset e preços.") com os dias para marcar e o botão "Replicar para N dias" (não capturada). "Criar quadra"/"Salvar alterações" grava, mostra "Quadra criada."/"Quadra atualizada." e volta.
- **Estados capturados:**
  - [Nova quadra, rolada até o fim](04-agenda-e-reservas/06-nova-quadra-inteira.jpg) — os sete dias com a faixa padrão 08:00 às 22:00 e o preço vazio; avisos laranja em todos os dias; formas de pagamento no fim.
  - [Editar quadra](04-agenda-e-reservas/06-editar-quadra.jpg) — título "Editar quadra", subtítulo "Quadra 1 - Areia", nome preenchido, "Beach Tennis" marcado, características marcadas "Arquibancada" e uma criada à mão "Rede nova"; botão "Salvar alterações".
- **Estados não capturados (do código e do texto da captura):** na edição, mais abaixo, cada dia tem três faixas (07:00 às 12:00, 12:00 às 18:00, 18:00 às 23:00; sábado e domingo 08:00 às 13:00 e 13:00 às 20:00) e o aviso "O último horário termina às 00:00, depois do fechamento da arena (23:00)…"; card "Aceitando reservas — A quadra aparece na grade e no app do jogador." com interruptor (desligado: "Até uma data" / "Indeterminado", "Volta a funcionar depois de", "Motivo (opcional)" "Ex.: troca da areia"); botão "Excluir quadra" (pede confirmação: "Excluir a quadra … permanentemente? Se ela só vai parar por um tempo, desative em vez de excluir.").
- **Observações:** na edição a área de foto aparece vazia ("Adicionar foto") e a quadra vem sem "Areia" marcada, embora o quadro de Quadras mostre a foto de areia e as etiquetas "Areia" e "LED" (ver "Dados que não batem").

### 04.7 Preços das quadras
![Preços das quadras](04-agenda-e-reservas/07-precos-das-quadras.jpg)

- **Rota técnica:** `CourtPrices`
- **Como se chega:** pelo aviso "Complete o cadastro da arena" (Home e aba Agora) → item "Preços das quadras" (só aparece em arena com cadastro incompleto). Não há outro botão para esta tela.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e o título "Preços das quadras". Texto cinza: "O valor vale para todas as quadras do esporte, em todos os dias em que ela abre. Quem reserva pelo app vê esse preço." Depois um card branco por esporte:
  - nome do esporte em negrito ("Beach Tennis") e, à direita, "2 quadras";
  - "Valor por hora": campo "R$ 90,00";
  - "Horário nobre" com "Outro valor a partir de uma hora do dia" e interruptor (ligado = ciano com bolinha verde-petróleo);
  - lado a lado: "A partir de" (relógio "18:00") e "Valor nobre" ("R$ 120,00");
  - no pé do card, o link ciano "Preço diferente numa quadra" e o botão ciano "Salvar preços".
- **Toques:** "Salvar preços" grava aquele esporte ("Preços salvos em 2 quadras."). "Preço diferente numa quadra" → Quadras (04.5), onde se edita cada quadra. Desligar "Horário nobre" esconde os dois campos de baixo.
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/07-precos-das-quadras-inteira.jpg) — Beach Tennis 2 quadras R$ 90,00 / nobre 18:00 R$ 120,00; Padel 2 quadras R$ 130,00 / R$ 160,00; Tênis 1 quadra R$ 90,00 / R$ 120,00; Pickleball 1 quadra R$ 90,00 / R$ 120,00.
- **Estados não capturados:** sem quadra: "Nenhuma quadra — Cadastre a primeira quadra para definir o preço."

### 04.8 Bloquear quadra
![Bloquear quadra](04-agenda-e-reservas/08-bloquear-quadra.jpg)

- **Rota técnica:** `Inactivity`
- **Como se chega:** Home → grade "Gestão da arena" → "Inatividades". Também pelo Vel ("bloqueios").
- **O que aparece (de cima para baixo):** cabeçalho de janela com "X" e o título "Bloquear quadra".
  - "Tipo": chips "Bloqueio" (marcado) e "Manutenção".
  - "Quadras (0)" com o link ciano "Todas" à direita; fileira de cards de quadra (todas as seis, inclusive a inativa), nenhuma marcada.
  - "A partir de": campo de data com ícone de calendário "Segunda, 21/12/2026"; chips de duração "Só esse dia" (marcado), "2 dias", "3 dias", "7 dias".
  - Chips "Dia inteiro" e "Horário" (marcado); com "Horário", os campos "Das" "18:00" e "Até" "21:00".
  - "Motivo": chips "Manutenção", "Chuva", "Evento privado", "Aula", "Reforma" e o campo "Ou escreva o motivo".
  - Botão fixo no rodapé, apagado: "Escolha as quadras" (com quadra marcada vira "Bloquear 1 quadra" / "Bloquear N quadras").
- **Toques:** cards marcam as quadras; "Todas" marca todas. "Bloquear…" cria o bloqueio, mostra "N quadra(s) bloqueada(s)." e volta; se havia reserva no horário, avisa "N reserva(s) ficaram por baixo do bloqueio. Avise: (nomes)".
- **Estados capturados:** só este (sem quadra marcada).

### 04.9 Horários fixos
![Horários fixos](04-agenda-e-reservas/09-horarios-fixos.jpg)

- **Rota técnica:** `FixedSchedules`
- **Como se chega:** Home → grade "Gestão da arena" → "Horário fixo"; Configurações → "Horários fixos" ("Mensalistas com horário toda semana"); Reserva de um horário fixo → "Ver horários fixos".
- **O que aparece (de cima para baixo):** cabeçalho com voltar, título "Horários fixos", "4 ativos" embaixo e o "+" redondo à direita. A lista vem agrupada por dia da semana, com o nome do dia como título ("Segunda", "Terça", "Quinta", "Sábado"). Cada horário é um card branco: avatar, nome ("Rafael Mello"), linha cinza "20:00 – 21:00 · Quadra 5 - Tênis · R$ …" (cortada), interruptor ligado (ciano com bolinha verde-petróleo) e um "X" à direita.
- **Toques:** card → perfil do cliente. Interruptor desligado → pede confirmação "Pausar horário fixo" ("Rafael Mello sai da agenda de Seg 20:00 até você reativar."); pausado ganha o selo cinza "Pausado". "X" → confirmação "Apagar horário fixo". "+" → abre, no topo da própria tela, o formulário de novo horário fixo (não capturado): "Cliente" (busca "Buscar cliente cadastrado..."), "Dia da semana", "Início"/"Fim", quadra, "Valor" ("Por horário", "0 = a combinar"), "Cobrança" ("Sem cobrança", "Dia fixo do mês" com "Dia 5"… "Outro", "Dias corridos"), "Por quanto tempo" ("Sem fim", "1 mês", "3 meses", "6 meses", "1 ano") e o botão "Criar horário fixo"; o "+" vira "X" (Fechar).
- **Estados capturados:** só este.
- **Observações:** a linha de cada horário corta o fim: o texto completo (na captura) é "20:00 – 21:00 · Quadra 5 - Tênis · R$ 520,00 · vence dia 5"; Thiago Ramos (Terça, 19:00 – 20:00, Quadra 1 - Areia, R$ 480,00), Paula Nunes (Quinta, 20:00 – 21:00, Quadra 2 - Areia coberta, R$ 560,00), Igor Pires (Sábado, 09:00 – 10:00, Quadra 4 - Padel, R$ 640,00), todos com vencimento dia 5. Sem nenhum: "Nenhum horário fixo".

### 04.10 Diárias (e a aba Day Use)
![Diárias](04-agenda-e-reservas/10-diarias.jpg)

- **Rota técnica:** `DayUse` (param opcional `tab`)
- **Como se chega:** Home → grade "Gestão da arena" → "Diárias". Também pelo Vel ("diarias").
- **O que aparece (de cima para baixo):** cabeçalho com voltar, título "Diárias", "1 diária" embaixo e o "+" à direita. Seletor "Diárias" (marcado) | "Day Use". Na aba Diárias (quadra alugada o dia inteiro), as diárias vêm agrupadas por dia: título "domingo, 27/12" e "1 diária"; um card branco com avatar, "Confraternização Empresa Sol", "Quadra 1 - Areia · R$ 1.800,00" e o selo laranja "A pagar" (paga = selo verde).
- **Toques:** diária → Reserva (04.3) daquela diária. "+" → Nova diária (04.11) na aba Diárias, ou o formulário de novo Day Use na aba Day Use (não capturado: "Nome" "Day Use de sábado", "Descrição", "Quando", "Adicionar horário" com quadra, início, fim, "Vagas" e "Por pessoa", botão "Criar Day Use"). Card de Day Use → Day Use (04.12). Interruptor "Day Use aberto no app" liga/desliga para a arena toda.
- **Estados capturados:**
  - [Aba Day Use](04-agenda-e-reservas/10-diarias-day-use.jpg) — subtítulo "1 próximo"; card "Day Use aberto no app" ("Com isso ligado, os horários publicados aparecem na página da arena e o jogador pega a vaga sozinho.") com interruptor ligado; seção "Próximos" com o card "Day Use de Natal", selo verde "Publicado", "23 de dezembro · 2 horários" e "7/24 vagas ocupadas · 5 pagas".
- **Observações:** o título do dia sai em minúscula ("domingo, 27/12"), diferente de outras telas.

### 04.11 Nova diária
![Nova diária](04-agenda-e-reservas/11-nova-diaria.jpg)

- **Rota técnica:** `DayUseForm` (param `mode: 'daily'`; com `dayUse` = editar Day Use)
- **Como se chega:** Diárias (04.10), aba Diárias → "+".
- **O que aparece (de cima para baixo):** cabeçalho de janela com "X" e o título "Nova diária".
  - "Quem alugou": campo de busca "Buscar cliente cadastrado..." e, embaixo, o campo "ou nome do avulso" com um botão bege "+" ao lado.
  - "Dia": campo de data "Segunda, 21/12/2026" e a nota "A diária ocupa a quadra o dia inteiro na agenda."
  - "Quadras (0)" com o link ciano "Arena inteira"; fileira de cards de quadra (as ativas).
  - "Pagamento": chips "A pagar" (marcado) e "Já pago".
  - "Valor por quadra": campo "R$ 0,00" e a nota "Vazio = calcula pela tabela de cada quadra."
  - "Observação": caixa de texto "Aniversário, empresa, confraternização..."
  - Botão fixo apagado "Escolha as quadras".
- **Toques:** cliente da busca ou nome avulso + "+" definem quem alugou. Cards marcam quadras; "Arena inteira" marca todas (vira "Limpar"). O botão de baixo lança a diária e volta.
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/11-nova-diaria-inteira.jpg) — o formulário inteiro, com a caixa "Observação" aberta e o botão "Escolha as quadras" no fim.
- **Observações:** sem quadra marcada: "Escolha pelo menos uma quadra."; sem ninguém: "Diga quem alugou: cliente ou nome."

### 04.12 Day Use de Natal (detalhe de um Day Use)
![Day Use de Natal](04-agenda-e-reservas/12-day-use.jpg)

- **Rota técnica:** `DayUseDetail` (`id`, opcional `dayUse`)
- **Como se chega:** Diárias (04.10), aba Day Use → card; bloco de Day Use na Agenda ou na aba Agora → "Abrir Day Use"; notificação de Day Use.
- **O que aparece (de cima para baixo):** cabeçalho com voltar, o nome como título ("Day Use de Natal") e a data embaixo ("23 de dezembro"); à direita, dois botões redondos: lápis (editar) e compartilhar.
  - Card de resumo: "7/24 vagas ocupadas" em negrito com o selo verde "Publicado"; barra de progresso ciano (cerca de 30% cheia); "2 horários · 5 pagamentos recebidos"; a descrição "Manhã de jogos livres com rodízio de duplas. Água e frutas inclusas."; botão bege largo "Compartilhar link" com ícone.
  - Um bloco por horário: título "Quadra 1 - Areia ·", subtítulo "R$ 60,00 por pessoa" e o link ciano "Inscrever" à direita; card branco com "7/12 vagas" e o selo azul-clarinho "5 vagas livres"; lista de inscritos: avatar, nome, telefone ("Sofia Campos +5560990001117"), selo verde "Pago" ou laranja "A pagar" e um "X".
- **Toques:** lápis → edita o Day Use (formulário "Editar Day Use", não capturado). Compartilhar / "Compartilhar link" → texto "Day Use de Natal na Arena Pé na Areia · 23 de dezembro · 17 vagas. Garanta a sua: (link)". "Inscrever" → folha "Inscrever no horário" (cliente ou avulso com "WhatsApp (opcional)", botão "Inscrever"; não capturada). Selo "Pago"/"A pagar" → alterna o pagamento. "X" → confirmação "Tirar do horário". Nome de quem tem o app → perfil.
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/12-day-use-inteira.jpg) — Quadra 1 com Sofia Campos, Ana Teixeira, Pedro Vieira, Larissa Moura, Felipe Barros ("Pago") e Gabriela Lopes, Igor Pires ("A pagar"); bloco "Quadra 2 - Areia coberta ·" "R$ 60,00 por pessoa" com "0/12 vagas", "12 vagas livres" e "Ninguém ainda. Inscreva na mão ou compartilhe o link."; botão vermelho "Apagar Day Use" no fim (pede confirmação: "7 pessoa(s) já estão inscritas. Avise antes de apagar.").
- **Observações:** o título de cada bloco deveria trazer o horário ("Quadra 1 - Areia · 08:00 – 12:00"); na captura ele termina no "·" porque o dado de teste veio sem a hora. Os telefones aparecem crus, sem formatação. Rascunho mostra o selo "Rascunho" e o botão "Publicar".

### 04.13 Jogos abertos
![Jogos abertos](04-agenda-e-reservas/13-jogos-abertos.jpg)

- **Rota técnica:** `OpenGames`
- **Como se chega:** aba Agora → bloco de jogos abertos de hoje → "Ver todos"; depois de abrir um jogo da casa; notificação de jogo aberto.
- **O que aparece (de cima para baixo):** cabeçalho com voltar, título "Jogos abertos", subtítulo "Nenhum jogo hoje · 2 nos próximos dias" e o "+" à direita. Texto cinza: "Os jogos que os jogadores abrem na sua arena pelo app e os jogos da casa, de hoje a 14 dias." Chips de esporte: "Todos" (marcado), "Pickleball", "Beach Tennis", "Padel". Depois os jogos agrupados por dia ("Hoje — 1 jogo", "Amanhã — 1 jogo", "Quarta, 23 de dezembro — 1 jogo"). Cada jogo é um card branco:
  - a hora grande à esquerda ("18:00"); formato e esporte em negrito ("Dupla · Pickleball"); embaixo, "Jogo da casa" em ciano (card com borda ciano) ou "Aberto por Lucas" em cinza; selo de estado à direita ("Não fechou" cinza, "Aberto" azul-clarinho; outros: "Fechado", "Em jogo", "Encerrado", "Cancelado");
  - linha cinza "Nível Iniciante+Intermediário · Quadra 6 - Pickleball · R$ 30 por pessoa";
  - bolinhas de vaga (cheias em ciano, vazias em contorno) e "6/8 · faltam 2";
  - avatares sobrepostos com "+2" e os nomes "Henrique, Larissa, Pedro e mais 3";
  - recado em itálico entre aspas: "“Jogo da casa: rodízio a cada 15 min”".
- **Toques:** "+" → Abrir jogo da casa (04.14). Chips filtram por esporte. Nome/avatar de jogador → perfil. Jogo da casa que ainda pode ser cancelado mostra "Cancelar jogo" (confirmação "Cancelar jogo da casa"; quem entrou recebe o aviso).
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/13-jogos-abertos-inteira.jpg) — os três: Pickleball da casa hoje 18:00 (Não fechou, 6/8), "Dupla · Beach Tennis" amanhã 19:00 aberto por Lucas ("Categoria C · Quadra 1 - Areia · R$ 30 por pessoa", 3/4 · falta 1, "Lucas, Bruno e Gustavo") e "Dupla · Padel" quarta 20:00 aberto por Felipe ("Categoria Intermediário · Quadra 4 - Padel · R$ 60 por pessoa", 2/4 · faltam 2, "Felipe e Gabriela").
- **Estados não capturados:** sem jogo: "Nenhum jogo aberto na sua arena" com o botão "Abrir jogo da casa"; erro: "Não deu pra carregar os jogos abertos".
- **Observações:** o subtítulo diz "Nenhum jogo hoje" com um jogo de hoje na lista (ele "Não fechou", e a conta do subtítulo ignora esse estado). O jogo de pickleball é "Dupla" mas tem 8 vagas.

### 04.14 Abrir jogo da casa
![Abrir jogo da casa](04-agenda-e-reservas/14-abrir-jogo-da-casa.jpg)

- **Rota técnica:** `HouseGameForm`
- **Como se chega:** Jogos abertos (04.13) → "+"; bloco de jogos abertos da aba Agora → "Abrir jogo da casa".
- **O que aparece (de cima para baixo):** cabeçalho de janela com "X" e o título "Abrir jogo da casa". Texto cinza: "O jogo aparece no app com o selo Jogo da casa. Os jogadores entram nas vagas e o jogo fecha quando lota."
  - "Esporte": chips "Beach Tennis" (marcado), "Padel", "Tênis", "Pickleball".
  - "Quadra": cards das quadras daquele esporte ("Quadra 1 - Areia" marcada, "Quadra 2 - Areia coberta").
  - "Dia": "Outra" e a fileira de dias ("SEG 21 dez" marcado … até 4 de janeiro).
  - "Horário": campo com relógio "Escolher horário" e a nota "O jogo ocupa a Quadra 1 - Areia por 1h30: só os horários em que ela fica livre esse tempo todo, a partir de 30 minutos."
  - "Formato": chips "Dupla · 4 vagas" (marcado), "Simples · 2 vagas", "Super 8 · 8 vagas" (cortado na borda; a fileira desliza).
  - Rodapé fixo: resumo cinza "Dupla · Quadra 1 - Areia" e o botão ciano "Abrir jogo".
- **Toques:** "Escolher horário" abre a lista dos horários livres da quadra no dia (sem nenhum: "Nenhum horário livre na Quadra 1 - Areia nesse dia. Troque o dia ou a quadra."). "Abrir jogo" confere o que falta (mostra o erro em cima do botão), cria o jogo ("Jogo da casa aberto. Os jogadores já podem entrar pelo app.") e volta para Jogos abertos.
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/14-abrir-jogo-da-casa-inteira.jpg) — abaixo do formato: "Categorias do jogo" com chips "Iniciante", "D", "C", "B", "A", "Pro" e a nota "Escolha uma ou mais. Só entra quem tem uma delas no perfil."; "Valor por pessoa (opcional)" "R$ 0,00" ("Aparece no jogo para quem entra."); "Recado (opcional)" "Ex.: Bolas por conta da casa" com o contador "0/80".
- **Observações:** sem quadra do esporte: "Cadastre uma quadra de beach tennis, padel, tênis ou pickleball para abrir um jogo da casa." com "Ir para Quadras".

### 04.15 Ativação relâmpago
![Ativação relâmpago](04-agenda-e-reservas/15-ativacao-relampago.jpg)

- **Rota técnica:** `Activation`
- **Como se chega:** botão **+** da barra de abas → "Ativação relâmpago"; aba Agora → botão "Ativação" (aparece quando não há nenhum horário no dia, com "Horário parado é receita parada. Solta uma ativação relâmpago ou convoca a galera.").
- **O que aparece (de cima para baixo):** cabeçalho de janela com "X" e o título "Ativação relâmpago".
  - Card petróleo `#0D5C6D` (cor da marca) com a prévia do cupom: "CUPOM" espaçado em cinza-azulado, "20% off" enorme em branco e o código "QUADRA89".
  - "Desconto": chips "Porcentagem" (marcado) e "Valor fixo"; chips "10%", "15%", "20%" (marcado), "30%", "50%" (em "Valor fixo" viram valores em reais); campo "Outro % (ex.: 15)".
  - "Vale por": chips "3 horas", "Hoje" (marcado), "24 horas", "3 dias", "1 semana".
  - "Onde vale": chips "Só no app" (marcado) e "App e site", com a nota "\"Só no app\" é o empurrão pra galera baixar o Velloo e receber as próximas ativações por push."
  - Botão ciano fixo "Lançar 20% off" (o texto acompanha o desconto).
- **Toques:** chips mudam a prévia na hora. "Lançar…" cria o cupom ("Cupom QUADRA89 no ar até …") e pergunta "Ativação criada — Quer avisar a galera agora?" com "Depois", "Compartilhar" (manda o texto do cupom) e "Convocar" (abre o Convocar a galera, 04.16, com a mensagem do cupom pronta).
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/15-ativacao-relampago-inteira.jpg) — "Código" "QUADRA89" com ícone de raio (sorteia outro código) e "Limite" "∞" (vazio = sem limite); seção "Valendo agora" com "Nenhuma ativação no ar".
- **Estados não capturados:** com cupom no ar, "Valendo agora" lista os cupons com o selo "App" ou "Todos"; tocar compartilha, segurar pergunta "Encerrar ativação".

### 04.16 Convocar a galera
![Convocar a galera](04-agenda-e-reservas/16-convocar.jpg)

- **Rota técnica:** `Summon` (params opcionais `tournament`, `client`, `template: 'slot'` + `slot`, `message`)
- **Como se chega:** botão **+** da barra de abas → "Convocar a galera"; Home → atalho grande "Convocar"; aba Agora → botão "Convocar" ou um horário vago da mesa do dia (já abre em "Horário vago"); Ativação relâmpago → "Convocar"; perfil de um cliente (já com ele escolhido).
- **O que aparece (de cima para baixo):** cabeçalho de janela com "X" e o título "Convocar a galera".
  - Card branco da cota: sino ciano num quadrado azul-clarinho, "3 de 3 convocações esta semana" (as que ainda restam) e "Chega como push pra 45 jogadores com o app".
  - "Chamar pra quê?": chips com ícone "Torneio" (troféu), "Horário vago" (relógio), "Livre" (marcado, ícone de grupo).
  - "A mensagem": prévia em fundo bege com "Arena Pé na Areia chama" em negrito e o texto "Bora pra Arena Pé na Areia? Reserve pelo Velloo: https://velloo-dashboard.vercel.app/p/arena/6aa01d0be1d1e37dab22b57a"; embaixo, caixa "Quer escrever do seu jeito? Digite aqui."
  - "Enviar para": seletor "Todo mundo" (marcado) | "Escolher pessoas" e a nota "Todo mundo com vínculo com a arena e o app instalado: 45 jogadores."
  - Linha com ícone do WhatsApp "Também pelo WhatsApp" e o link ciano "Escolher".
  - Botão ciano "Enviar push (45 jogadores)" e, embaixo, o link ciano "Compartilhar (grupo, story, Instagram)".
- **Toques:** "Torneio" mostra a lista de torneios para escolher; "Horário vago" mostra quadra, dia e horários livres (não capturados). "Escolher pessoas" abre a lista de quem tem o app para marcar ("N selecionados"). "Escolher" (WhatsApp) abre a lista "Pra quem (N)" dos clientes com WhatsApp e o botão "Mandar no WhatsApp (N)", que abre uma conversa por vez. "Enviar push" manda e mostra a confirmação; sem cota: "A arena já usou as 3 convocações desta semana." e o botão vira "Cota da semana esgotada". "Compartilhar…" abre a folha de compartilhar do celular com o texto.
- **Estados capturados:**
  - [Rolada até o fim](04-agenda-e-reservas/16-convocar-inteira.jpg) — a tela inteira, com a nota dos 45 jogadores e a linha do WhatsApp visíveis.
- **Observações:** a mensagem pronta mostra o endereço longo da página da arena (com o código da arena). Com convocações já enviadas, aparece a seção "Últimas convocações" (não capturada).

---

## 05 · Aulas e cobranças

O módulo de aulas do gestor: a lista de turmas, cada turma com alunos, aulas, presença e cobranças, o formulário de turma nova, o check-in (chamada) do dia, as cobranças mensais dos alunos e a fatura de cada um, os professores com o repasse do mês e o link de chamada, as reposições de quem faltou e a aula avulsa. Os títulos das telas aparecem em CAIXA ALTA no cabeçalho por estilo (ex.: "Turmas" sai "TURMAS"); nos nomes de turma, aluno e professor o cabeçalho mantém maiúsculas e minúsculas.

### 05.1 Turmas
![Turmas](05-aulas-e-cobrancas/01-turmas.jpg)

- **Rota técnica:** `Classes`
- **Como se chega:** Home → grade "Gestão da arena" → "Turmas"; ou aba Arena → Configurações → "Turmas". Também pelo botão "Abrir Turmas" no detalhe de uma reserva de aula e pelo "Ver turmas" do Check-in vazio.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar redondo à esquerda, título "Turmas" com "4 turmas" embaixo, e um botão redondo "+" à direita (Nova turma).
  - Barra de filtro branca, larga: ícone de filtro, "Filtros" em negrito, "Ativas" em cinza e uma setinha à direita. Abre os grupos "Situação" (Ativas, Pausadas, Arquivadas), "Esporte" e "Professor" (esses dois só aparecem com mais de uma opção).
  - Um card branco por turma: quadradinho azul-claro com o ícone de grupo de pessoas, nome da turma em negrito ("Beach tennis iniciante"), dias e horários ("Seg, Qua · 07:00–08:00 / 18:00–19…", cortado com reticências), linha cinza com esporte, professor e quadra ("Beach Tennis · Prof. André Souza · Qua…"), e embaixo as bolinhas dos alunos empilhadas (com "+1"/"+2" quando passam de quatro) e "5 alunos de 6". À direita, uma pílula com o tipo da turma: "Grupo" (verde) ou "Dupla" (azul-claro). Turma pausada ou arquivada mostra a situação no lugar do tipo.
  - Turmas na captura: "Beach tennis iniciante" (5 de 6), "Clínica de saque" (Sáb · 09:00–10:30, 6 de 8), "Tênis intermediário" (Seg, Qui · 18:00–19:00, Prof. Renata Lima, 4 de 4), "Tênis kids" (Ter · 08:00–09:00, Dupla, 2 de 4).
  - Rolando (ver tela inteira): botão largo bege "Aula avulsa" e três links ciano lado a lado: "Reposições", "Cobranças", "Professores".
  - Botão ciano fixo no rodapé, com ícone de check: "Check-in de hoje".
- **Toques:** "+" → Nova turma (05.3). Card → a turma (05.2). "Aula avulsa" → 05.10. "Reposições" → 05.9. "Cobranças" → 05.5. "Professores" → 05.7. "Check-in de hoje" → Check-in (05.4).
- **Estados capturados:**
  - [Rolada até o fim](05-aulas-e-cobrancas/01-turmas-inteira.jpg) — os quatro cards, "Aula avulsa" e os três links; a bolha do Vel fica em cima do link "Professores".
- **Observações:** sem turma ativa, a lista dá lugar a "Nenhuma turma ativa" com a explicação "A turma tem professor, dias e horários, quadra e preço por composição. Os alunos entram depois, cada um com sua data e vencimento.", botão "Criar turma" e link "Professores" (não capturado). A frase "próxima dd/mm hh:mm" pode aparecer depois de "alunos de N" quando a turma tem próxima aula marcada.

### 05.2 Turma (Beach tennis iniciante)
![Turma](05-aulas-e-cobrancas/02-turma.jpg)

- **Rota técnica:** `ClassDetail` (`id`, `name`)
- **Como se chega:** Turmas (05.1) → card da turma; também pela aba "Turmas" do professor (05.8). Depois de criar uma turma nova, o app cai direto aqui.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, o nome da turma ("Beach tennis iniciante") e dois botões redondos à direita: lápis (Editar) e check (Chamada).
  - Card branco de resumo: pílula verde "Ativa", "Beach Tennis · Prof. André Souza"; os horários "Seg, Qua · 07:00–08:00 / 18:00–19:00"; a quadra "Quadra 2 - Areia coberta"; dois ladrilhos bege lado a lado: "ALUNOS" com "5 / 6" grande e "Composição: grupo", e "MENSALIDADE" com "R$ 280,00" e "preço único"; e a frase "Ciclo de faturamento no dia 5: a mensalidade cobre do dia 5 à véspera do próximo e vence nesse dia."
  - Seletor de quatro abas em pílula: "Alunos" (marcada, fundo branco), "Aulas", "Presença", "Cobranças".
  - Aba Alunos: "Matriculados" com "5 ativos de 6 vagas" e o link ciano "Matricular" à direita. Card com uma linha por aluno: bolinha vazia, nome ("Camila Reis", "Marina Alves", "Bia Ferreira", "Larissa Moura", "Sofia Campos"), "desde 01/09 · vence dia 5 · R…" (o preço é cortado), e os links "Pausar" (ciano) e "Remover" (vermelho).
  - No fim, o link ciano "Arquivar turma".
- **Toques:**
  - Lápis → Nova turma em modo edição (título "Editar turma", 05.3). Check → Check-in (05.4) já filtrado nesta turma.
  - "Matricular" sobe a folha "Matricular aluno": busca "Buscar cliente cadastrado...", "Começa em" (dias para escolher), "Dia do vencimento" (aqui fixo: "Dia 5: é o dia do ciclo de faturamento da turma."), "Preço especial" e "Desconto mensal", "Como cobrar a mensalidade" (quando a arena usa a taxa do Velloo) e o botão "Matricular" (não capturada).
  - Linha do aluno → Perfil do jogador (07.2). "Pausar" pergunta "Pausar — Camila Reis: pausar a matrícula nesta turma?" ("Voltar" / "Pausar"); aluno pausado mostra "Reativar". "Remover" pergunta "Remover aluno da turma" ("… sai da turma hoje. As faturas em aberto dos próximos meses são ajustadas e o histórico de presença continua.", botões "Voltar" / "Remover aluno").
  - Aula (aba Aulas) → folha "Aula" com "Fazer chamada", "Reagendar só esta aula" (dia + início/fim + botão "Reagendar") e "Cancelar esta aula" ("A turma continua nas outras semanas.").
  - "Fazer chamada" (aba Presença) → Check-in. "Todas" (aba Cobranças) → Cobranças (05.5); fatura da lista → 05.6.
  - "Arquivar turma" pergunta: "As aulas futuras são canceladas e as matrículas encerram. As cobranças já emitidas ficam."
- **Estados capturados:**
  - [Rolada até o fim](05-aulas-e-cobrancas/02-turma-inteira.jpg) — aba Alunos inteira, com os cinco alunos e "Arquivar turma".
  - [Aba Aulas](05-aulas-e-cobrancas/02-turma-aulas.jpg) — "Próximas aulas · 2 aulas": cards com a hora num quadradinho azul-claro (início grande em ciano, fim embaixo), nome da turma, dia, quadra e professor, e as bolinhas dos alunos. Primeiro "07:00/08:00 · Beach tennis iniciante · Hoje · Quadra 2 - Areia coberta · Prof.…" com "0 de 5 presentes" e um check verde (chamada já feita); depois "18:00/19:00 · Beach tennis iniciante · qua., 23/12 · Quadra 2 - Areia coberta · Prof.…" com "5 alunos". Embaixo, "Arquivar turma".
  - [Aba Presença](05-aulas-e-cobrancas/02-turma-presenca.jpg) — "Presença · Aula a aula, últimas duas semanas", link "Fazer chamada"; vazio com bolinha de tênis num círculo azul-claro, "Ainda sem aulas passadas" e "A presença aparece aqui depois da primeira chamada." Com aulas passadas, cada aula vira um card com a data e hora ("qui., 17/12 · 18:00") e uma linha por aluno, com a pílula Presente/Falta/Justificada ou "sem chamada" em cinza.
  - [Aba Cobranças](05-aulas-e-cobrancas/02-turma-cobrancas.jpg) — "Cobranças dos alunos · Faturas que têm esta turma como item", link "Todas"; um card por fatura, como em Cobranças (05.5): "Camila Reis · dez/2026 · paga 04/12/2026 · R$ 280,00 · Paga", "Marina Alves · … paga 06/12/2026 · R$ 280,00 · Paga", "Bia Ferreira · dez/2026 · vence 26/12 · R$ 280,00 · Em aberto" e, rolando, "Larissa Moura · dez/2026 · vence 10/12 · R$ 280,00 · Vencida". Sem faturas, aparece "Nenhuma cobrança ainda" / "A fatura de cada aluno nasce no vencimento dele, com a mensalidade desta turma como item."
- **Observações:**
  - No teste, a aba Presença diz "Ainda sem aulas passadas", mas o repasse do André (05.8) lista aulas desta turma em 09/12, 14/12 e 16/12, dentro das últimas duas semanas, e a aula de hoje às 07:00 já tem chamada.
  - A aula das 07:00 aparece com "0 de 5 presentes" e o check verde, ou seja, chamada feita sem ninguém presente.
  - Matrículas encerradas aparecem no link "Ver matrículas encerradas (N)" (não capturado).

### 05.3 Nova turma
![Nova turma](05-aulas-e-cobrancas/03-nova-turma.jpg)

- **Rota técnica:** `ClassForm` (sem params = nova; com `classGroup` = edição)
- **Como se chega:** Turmas (05.1) → "+"; vazio de Turmas → "Criar turma"; aba Turmas do professor vazia → "Nova turma". Com o lápis da turma (05.2), a mesma tela abre como "Editar turma".
- **O que aparece (de cima para baixo):** cabeçalho com um "X" redondo e o título "Nova turma". Depois o formulário, num fundo bege, com rótulos em negrito:
  - "Nome da turma": campo com o exemplo "Ex: Beach iniciante Ter/Qui 19h".
  - "Professor": pílulas "Prof. André Souza", "Prof. Renata Lima" (sem professor cadastrado, aparece o botão "Cadastrar professor").
  - "Esporte": pílulas que rolam para o lado — "Beach Tennis" (marcada: fundo azul-claro, borda e texto ciano), "Padel", "Tênis", "Pickleball", e mais à direita "Vôlei de praia", "Futevôlei", "Badminton", "Tênis de mesa", "Outro".
  - "Tipo e capacidade": "Individual", "Dupla", "Trio", "Grupo" (marcada); campo "Capacidade (alunos)" com "4" e a dica "O tipo ajusta a capacidade. O preço segue o número de alunos ativos."
  - "Horários da semana": campo "Duração da aula (min)" com "60" ("O fim de cada horário segue esta duração."); caixa bege com os dias "Dom" a "Sáb" ("Ter" marcado), cards de quadra com foto ("Quadra 1 - Areia", "Quadra 2 - …", rolam para o lado), campos "Início" "19:00" e "Fim" "20:00" com ícone de relógio, a dica "Escolha a quadra: o início segue os horários em que ela roda nesse dia." e o botão "Adicionar horário".
  - Rolando (ver tela inteira):
  - "Preço mensal por aluno": "Por composição" (marcada) ou "Preço único"; quatro campos "Individual", "Dupla", "Trio", "Grupo" com "R$ 0,00" e a dica "O sistema conta os alunos ativos e aplica a composição sozinho: 3 alunos = trio; sai um, vira dupla. Só as próximas cobranças mudam."
  - "Agenda": dois cartões de escolha — "Bloqueia só a aula / A quadra fica livre fora do horário da turma." (marcado: fundo azul-claro, borda ciano, check) e "Quadra do professor / Uma faixa contínua reservada pro professor, com as aulas dentro."
  - "Vigência": "Começa em" com ícone de calendário e "Segunda, 21/12/2026"; pílulas "Sem fim" (marcada) e "Com data de fim".
  - "Cobrança e reposição": "Dia do ciclo de faturamento" (exemplo "Mês cheio") com a dica "Ex.: 10 = a mensalidade cobre do dia 10 ao dia 9 e vence no dia 10. Quem entra no meio do ciclo paga proporcional às aulas que faltam. Vazio = mês-calendário, com vencimento por aluno."; "Validade da reposição (dias)" (exemplo "Regra do esporte"; "Vazio = regra do esporte ou, sem ela, a geral da arena.").
  - "Observações": caixa de texto com o exemplo "Nível, material, combinados...".
  - Botão ciano fixo no rodapé "Criar turma".
- **Toques:** "X" fecha sem salvar. Pílulas e cartões marcam a escolha. "Adicionar horário" põe o dia/quadra/horário na lista de horários da turma. "Quadra do professor" abre o editor da faixa ("Adicionar faixa do professor"). "Criar turma" confere os campos (avisos como "Dê um nome à turma.", "Escolha o professor.", "Preencha o preço das quatro composições (ou use preço único).") e cria a turma: aviso "Turma criada. As aulas já entraram na agenda." e vai para a turma (05.2). Em edição, "Turma atualizada." e volta.
- **Estados capturados:**
  - [Rolada até o fim](05-aulas-e-cobrancas/03-nova-turma-inteira.jpg) — formulário completo até "Criar turma".
- **Observações:** a bolha do Vel não aparece neste formulário, de propósito. As fotos das quadras aparecem como o logo "velloo" cinza (sem foto no teste). Com "Preço único" no lugar de "Por composição", os quatro campos viram um só, "Mensalidade" (não capturado).

### 05.4 Check-in (chamada)
![Check-in](05-aulas-e-cobrancas/04-check-in.jpg)

- **Rota técnica:** `ClassCheckIn` (opcional `classGroupId`, `lessonId`, `date`)
- **Como se chega:** Turmas (05.1) → "Check-in de hoje"; botão de check da turma (05.2); "Fazer chamada" na turma ou numa aula; aula na aba Agora; reserva de aula na agenda ("Fazer chamada").
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Check-in" com "2 aulas no dia", e "+" redondo à direita.
  - Fileira de dias que rola para o lado: primeiro o quadradinho "Outra" com ícone de calendário, depois "SEX 18 dez", "SÁB 19 dez", "DOM 20 dez", "SEG 21 dez" (marcado: fundo azul-claro, borda e texto ciano), "TER 22 dez"… (três dias para trás e quatorze à frente).
  - "Aulas do dia" com "Toque numa aula pra fazer a chamada".
  - Um card por aula: quadradinho azul-claro com o início ("07:00", grande, ciano) e o fim ("08:00"); nome da turma; "Quadra 2 - Areia coberta · Prof. André…"; bolinhas e "0 de 5 presentes" com check verde (chamada já feita). Segundo card: "18:00/19:00 · Tênis intermediário · Quadra 5 - Tênis · Prof. Renata Lima · 4 alunos".
- **Toques:** "Outra" abre um calendário para escolher qualquer dia. Dia → mostra as aulas daquele dia. "+" → Aula avulsa (05.10) já no dia escolhido. Card da aula → abre a chamada (estado abaixo).
- **Estados capturados:**
  - [Chamada aberta](05-aulas-e-cobrancas/04-check-in-chamada.jpg) — a aula "18:00 · Tênis intermediário · Quadra 5 - Tênis · Prof. Renata Li…" vira um card compacto com a pílula "Fechar". Abaixo, card "Chamada · 0 de 4" com o link ciano "Todos presentes" e uma linha por aluno (Caio Prado, Julia Moura, Helena Cardoso, Igor Pires) com três botões redondos bege: "P" (Presente), "F" (Falta), "J" (Justificada). No rodapé, botão cinza apagado "Marque os alunos".
- **Observações:**
  - Marcado, o botão fica verde (P), vermelho (F) ou amarelo (J). Em "F" ou "J" aparece embaixo do aluno o interruptor "Gera direito a reposição" (ligado, o aluno entra em Reposições, 05.9).
  - Com alunos marcados, o rodapé vira "Salvar chamada (N)", em ciano; ao salvar aparece "Chamada salva: X de Y presentes."
  - Aluno de reposição ou de aula avulsa aparece com "Reposição"/"Avulsa" em ciano embaixo do nome.
  - Dia sem aula: "Nenhuma aula neste dia" / "As aulas nascem da grade da turma. Confira a turma ou o dia escolhido." e o botão "Ver turmas" (não capturado).

### 05.5 Cobranças
![Cobranças](05-aulas-e-cobrancas/05-cobrancas.jpg)

- **Rota técnica:** `ClassInvoices` (opcional `invoiceId`)
- **Como se chega:** Home → bloco Financeiro → "Cobranças"; Configurações → "Cobranças das aulas"; link "Cobranças" no fim de Turmas (05.1); "Todas" na aba Cobranças da turma; atalhos do Financeiro (06.1), de Relatórios (06.2) e do Perfil do jogador (07.2).
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Cobranças" com "R$ 1.770,00 a receber" embaixo, e "+" redondo (Nova cobrança).
  - Seletor de três abas: "Abertas" (marcada), "Vencidas", "Pagas".
  - Campo de busca branco "Buscar aluno".
  - Três ladrilhos bege lado a lado: "EM ABERTO" (escuro), "VENCIDAS" (laranja), "RECEBIDO" (verde). Os valores aparecem cortados: "R$ 1....", "R$ 6...", "R$ 1.6..." (os valores inteiros são R$ 1.080,00, R$ 690,00 e R$ 1.640,00).
  - Pílula de ordem "Vencimento mais recente primeiro ⌄" (troca para "Vencimento mais antigo primeiro").
  - Um card por fatura: bolinha, nome ("Bia Ferreira"), "dez/2026 · vence 26/12", e à direita o valor ("R$ 280,00") e a pílula azul-claro "Em aberto". Embaixo de cada card, à direita, o botão bege "Marcar pago". Na captura: Bia Ferreira R$ 280,00, Julia Moura R$ 320,00, Thiago Ramos R$ 480,00.
  - Rodapé cinza: "3 faturas · quem paga pelo app entra aqui sozinho".
- **Toques:** abas e ladrilhos trocam a lista (o ladrilho leva à aba dele). Card → Fatura do aluno (05.6). "Marcar pago" sobe a folha "Registrar pagamento" ("Nome · dez/2026 · total R$ …"): "Forma de pagamento" (PIX, Dinheiro, Cartão, Outro), "Desconto (R$)", "Valor recebido (R$)", "Pago em" (hoje, "Ontem" e anteontem), "Observação" e o botão "Confirmar R$ … em …" (não capturada). "+" sobe a folha "Nova cobrança" ("Entra na fatura do aluno"): busca do aluno, "Ajuste" ou "Pacote", "Descrição", "Valor" ("Valor negativo (com -) vira desconto na fatura."), o mês da fatura e o botão "Lançar cobrança" (não capturada).
- **Estados capturados:**
  - [Vencidas](05-aulas-e-cobrancas/05-cobrancas-vencidas.jpg) — linhas em vermelho: "Larissa Moura · dez/2026 · vence 10/12 · R$ 280,00" e "Helena Cardoso · dez/2026 · vence 10/12 · 2 itens · R$ 410,00", cada uma com a pílula rosa "Vencida" e "Marcar pago"; rodapé "2 faturas · …".
  - [Pagas](05-aulas-e-cobrancas/05-cobrancas-pagas.jpg) — "Camila Reis · dez/2026 · paga 04/12/2026 · R$ 280,00", "Marina Alves … 06/12/2026 · R$ 280,00", "Caio Prado … 05/12/2026 · R$ 320,00", "Rafael Mello … 02/12/2026 · R$ 520,00", "Pedro Vieira … 09/12/2026 · R$ 240,00", cada uma com a pílula verde "Paga" e sem "Marcar pago".
- **Observações:**
  - **Possível bug:** os três ladrilhos de número cortam os valores com reticências ("R$ 1....", "R$ 6...", "R$ 1.6..."). No celular o texto encolhe até 70% antes de cortar, então pode caber em parte; na captura (web) aparece cortado.
  - Os números batem entre si: 280 + 320 + 480 = R$ 1.080,00; 280 + 410 = R$ 690,00; 1.080 + 690 = R$ 1.770,00 a receber; as cinco pagas somam R$ 1.640,00.
  - No teste, Bia Ferreira (turma com vencimento no dia 5) aparece com vencimento 26/12.

### 05.6 Fatura de um aluno
![Fatura de um aluno](05-aulas-e-cobrancas/06-cobranca.jpg)

- **Rota técnica:** `ClassInvoiceDetail` (`id`)
- **Como se chega:** Cobranças (05.5) → card de uma fatura; aba Cobranças da turma (05.2).
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar e "Fatura dez/2026" (em caixa alta: "FATURA DEZ/2026").
  - Card branco: bolinha grande, "Helena Cardoso", "Vence 10/12/2026", e a pílula rosa "Vencida" à direita. Linha fina. Os itens, cada um com descrição, tipo em cinza, valor e um "×" para tirar: "Mensalidade — Tênis intermediário — dezembro / Mensalidade · R$ 320,00" e "Aula avulsa — Tênis — 15/12 18:00 / Aula avulsa · R$ 90,00". Linha fina e "Total" com "R$ 410,00" grande.
  - Botão ciano largo "Marcar como paga".
  - Dois botões bege lado a lado: "Lembrar pelo app" e "WhatsApp".
  - Links ciano: "Isentar" e "Cancelar fatura".
- **Toques:**
  - Card do aluno → Perfil do jogador (07.2).
  - "×" de um item pergunta "Remover item" e tira o item da fatura.
  - "Marcar como paga" sobe a folha "Registrar pagamento" (ver 05.5).
  - "Lembrar pelo app" manda aviso no app do aluno ("Lembrete enviado."). Sem o app, avisa "O aluno não tem o app do Velloo. Mande pelo WhatsApp."
  - "WhatsApp" abre o WhatsApp com a mensagem pronta "Oi Helena! Sua mensalidade de dez/2026 (R$ 410,00) vence dia 10/12/2026."
  - "Isentar" pergunta "A fatura fecha sem cobrança (cortesia/bolsa)." ("Voltar" / "Isentar").
  - "Cancelar fatura" pergunta "As mensalidades voltam a ficar pendentes de lançamento."
- **Estados capturados:** só este (fatura vencida).
- **Observações:** fatura paga mostra "Paga dd/mm hh:mm · forma" no lugar do vencimento e o botão "Reabrir fatura", que pergunta "Ela volta a ficar em aberto, o pagamento registrado é desfeito e o aluno volta a dever…" (não capturado).

### 05.7 Professores
![Professores](05-aulas-e-cobrancas/07-professores.jpg)

- **Rota técnica:** `Teachers`
- **Como se chega:** Home → "Professores" (grade Gestão) ou "Repasse" (bloco Financeiro); Configurações → "Professores"; link "Professores" de Turmas; atalho no Financeiro (aba Repasse).
- **O que aparece (de cima para baixo):** cabeçalho com voltar, "Professores", "2 professores" e "+" redondo. Duas pílulas: "Ativos" (marcada, azul-claro com borda ciano) e "Todos". Um card branco com uma linha por professor: bolinha, nome ("Prof. André Souza"), regra de repasse e esportes em cinza ("50% da receita · Beach Tennis"; "Regra personalizada · Tênis") e a pílula azul-clara "Com link" à direita (professor com link de chamada ativo). Professor desativado mostra "Inativo".
- **Toques:** linha → Professor (05.8). "Todos" inclui os inativos. "+" sobe a folha "Novo professor": "Nome", "WhatsApp", "E-mail", "Esportes" ("Na turma, só os esportes marcados aqui aparecem para este professor."), "Repasse" com quatro cartões ("Percentual", "Fixo por aula", "Por hora", "Misto", cada um com uma explicação), os campos da regra escolhida, "Dia de fechamento do repasse" e o botão "Cadastrar". Ao cadastrar, aparece "Professor cadastrado." e abre a tela dele (folha não capturada).
- **Estados capturados:** só este.
- **Observações:** sem professor, aparece "Nenhum professor" com o botão "Cadastrar professor" (não capturado).

### 05.8 Professor (Prof. André Souza)
![Professor](05-aulas-e-cobrancas/08-professor.jpg)

- **Rota técnica:** `TeacherDetail` (`id`, `name`)
- **Como se chega:** Professores (05.7) → linha do professor.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar e "Prof. André Souza".
  - Card do professor: bolinha grande, nome em negrito, "50% da receita", "Beach Tennis · +5560990001201 · fecha dia 5". Linha fina; "Sem perfil do app vinculado" e o botão bege "Vincular".
  - Card "Link de chamada": "Ativo · usado 21/12/2026. O professor abre no celular, vê as aulas do dia e marca presença, sem login." Botão bege "Gerar novo link" e link ciano "Revogar".
  - Seletor de três abas: "Repasse" (marcada), "Turmas", "Cadastro".
  - Aba Repasse: navegação de mês "‹ dez/2026 ›"; três ladrilhos bege: "BRUTO" (escuro, "8 aulas"), "PROFESSOR" (verde, "50% da receita") e "ARENA". Os valores aparecem cortados: "R$ 1.9...", "R$ 9...", "R$ 9...". Abaixo, "Aulas de 01/12 a 31/12 · Regra: 50% da receita"; pílula "Em aberto" com "Recalcula sozinho até fechar."; botão bege largo "Fechar repasse do mês".
  - Rolando (ver tela inteira): "Aula a aula · Receita das faturas rateada por aula dada", com um card de linhas: data e hora · turma ("02/12 07:00 · Beach tennis iniciante"), "Grupo · 5 alunos · bruto R$ 240,00" e, à direita em verde, a parte do professor ("R$ 120,00"). Oito aulas de 02/12 a 21/12: "Beach tennis iniciante" às segundas e quartas, 07:00 (Grupo, 4 a 5 alunos, bruto R$ 192,00–240,00 → R$ 96,00–120,00), e "Clínica de saque" aos sábados, 09:00 (05/12 e 12/12, Grupo · 6 alunos · bruto R$ 300,00 → R$ 150,00).
- **Toques:**
  - "Vincular" sobe a folha "Perfil no app", com "Mesmo telefone do professor", a busca "Buscar por nome, @ ou telefone" e, se já houver vínculo, "Desvincular". Com perfil vinculado, tocar nele abre o Perfil do jogador.
  - "Gerar novo link" sobe a folha "Link de chamada": "PIN (opcional)" ("Com PIN, quem tiver o link ainda precisa digitar o código."), botão "Gerar link" e, depois, "Enviar pro professor" (abre o compartilhar do celular).
  - "Revogar" pergunta "Revogar link — O link atual para de funcionar. Dá pra gerar outro depois."
  - "‹ ›" troca o mês.
  - "Fechar repasse do mês" pede confirmação e fecha os valores. Depois aparecem "Atualizar fechamento" e "Marcar repasse como pago", e a pílula vira "Fechado" (amarela) ou "Pago" (verde).
  - Aba Turmas: card → a turma (05.2).
  - Aba Cadastro: "Editar cadastro e repasse" abre o formulário do professor na própria tela ("Salvar" / "Cancelar"; "Cadastro atualizado. A regra nova vale para os próximos repasses."). "Desativar professor" pergunta "Some das listas; as turmas dele continuam."
- **Estados capturados:**
  - [Rolada até o fim](05-aulas-e-cobrancas/08-professor-inteira.jpg) — aba Repasse com as oito aulas de dezembro.
  - [Aba Turmas](05-aulas-e-cobrancas/08-professor-turmas.jpg) — cards brancos com nome da turma e "dias · horário · N alunos": "Beach tennis iniciante — Seg, Qua · 07:00–08:00 / 18:00–19:00 · 5 alunos", "Clínica de saque — Sáb · 09:00–10:30 · 6 alunos".
  - [Aba Cadastro](05-aulas-e-cobrancas/08-professor-cadastro.jpg) — botão bege largo "Editar cadastro e repasse" e o link ciano "Desativar professor".
- **Observações:**
  - **Possível bug:** os ladrilhos BRUTO / PROFESSOR / ARENA cortam os valores ("R$ 1.9...", "R$ 9..."). Pelas linhas, os valores inteiros são R$ 1.992,00, R$ 996,00 e R$ 996,00.
  - **Possível bug (visual):** o telefone sai cru, "+5560990001201", sem a máscara "(60) 99000-1201".
  - O repasse (R$ 1.992,00 bruto, R$ 996,00 para cada lado) bate com a aba Repasse do Financeiro (06.1).

### 05.9 Reposições
![Reposições](05-aulas-e-cobrancas/09-reposicoes.jpg)

- **Rota técnica:** `Makeups`
- **Como se chega:** Turmas (05.1) → link "Reposições".
- **O que aparece (de cima para baixo):** cabeçalho com voltar, "Reposições" e "2 alunos". Seletor de três abas: "A repor" (marcada), "Agendadas", "Repostas". Pílula de ordem "Mais recentes primeiro ⌄". Card com uma linha por aluno: bolinha, nome ("Helena Cardoso", "Igor Pires"), "Tênis intermediário · faltou qui.,…" (cortado; a linha inteira traz o dia da falta e "vale até dd/mm") e o botão ciano "Agendar".
- **Toques:** linha → Perfil do jogador (07.2). "Agendar" sobe a folha "Agendar reposição" ("Helena Cardoso · Tênis intermediário"): "Numa aula existente" (escolhe o dia e uma aula da lista, com "Escolher") ou "Horário novo" (dia, quadra, horário, professor e o botão "Agendar reposição"). Ao agendar: "Reposição de … agendada. O aluno foi avisado." (folha não capturada).
- **Estados capturados:**
  - [Agendadas](05-aulas-e-cobrancas/09-reposicoes-agendadas.jpg) — "1 aluno": "Larissa Moura · Beach tennis iniciante · faltou seg., 1…" com o link vermelho "Desmarcar" (pergunta "Desmarcar reposição — Larissa Moura volta pra lista de "a repor".").
  - [Repostas](05-aulas-e-cobrancas/09-reposicoes-repostas.jpg) — "0 alunos", vazio com relógio num círculo azul-claro, "Nada por aqui" e "A reposição nasce na chamada: falta com o interruptor “gera direito a reposição” ligado."
- **Observações:**
  - **Possível bug (visual):** a linha do aluno corta no meio da data ("faltou qui.,…"), e some justamente o dia e o "vale até".
  - Na aba Agendadas a linha não mostra para quando a reposição foi marcada.
  - Em "A repor", o vazio diz "Ninguém pra repor".
  - No teste, Helena e Igor aparecem com falta, mas a aba Presença da turma (05.2) mostra os dois "sem chamada" em 17/12.

### 05.10 Aula avulsa
![Aula avulsa](05-aulas-e-cobrancas/10-aula-avulsa.jpg)

- **Rota técnica:** `SingleLesson` (opcional `date`)
- **Como se chega:** Turmas (05.1) → "Aula avulsa"; "+" do Check-in (05.4), já no dia escolhido.
- **O que aparece (de cima para baixo):** cabeçalho com "X" redondo e "Aula avulsa". "Aluno": busca "Buscar cliente cadastrado...". "Professor": cartões grandes, um por professor, com nome e esporte ("Prof. André Souza / Beach Tennis", "Prof. Renata Lima / Tênis"). "Esporte": pílulas "Beach Tennis" (marcada), "Padel", "Tênis", "Pickleball"… "Quando": "Outra" + dias "SEG 21 dez" (marcado), "TER 22 dez"… até 19/jan. "Quadra": cards com foto e nome ("Quadra 1 - Areia", "Quadra 2 - A…", rolam para o lado). Rolando (ver tela inteira): "Início" "19:00" e "Fim" "20:00"; "Valor da aula" "R$ 0,00" com a dica "Entra na próxima fatura do aluno, junto com o que mais ele dever." Botão ciano fixo "Marcar aula avulsa".
- **Toques:** busca → escolhe um cliente cadastrado (aparece com "Trocar"). Cartão de professor marca o professor (com check), e as pílulas de esporte passam a mostrar os esportes dele. "Outra" abre o calendário. "Marcar aula avulsa" confere ("Escolha um cliente cadastrado.", "Escolha o professor.", "Escolha a quadra.", "O fim precisa ser depois do início.", "Informe o valor da aula."), marca a aula e volta. O aviso diz "Aula avulsa marcada. Entrou na fatura de dez/2026 (R$ …)."
- **Estados capturados:**
  - [Rolada até o fim](05-aulas-e-cobrancas/10-aula-avulsa-inteira.jpg) — até "Valor da aula" e o botão.
- **Observações:** a bolha do Vel não aparece nesta tela, de propósito. As fotos das quadras saem como o logo "velloo" cinza.

---

## 06 · Financeiro, relatórios e planos

Tudo que é dinheiro da arena: o Financeiro, com as abas de resumo, receita das aulas, repasse dos professores, contas bancárias e saques; os Relatórios do mês e o relatório por quadra; a Taxa do Velloo e a fatura mensal do Velloo; e os planos (mensalidades) que a arena vende. A Taxa do Velloo mostra que o Club é grátis e que o Velloo ganha R$ 0,47 por pagamento. Os títulos das telas aparecem em CAIXA ALTA no cabeçalho por estilo (ex.: "Financeiro" sai "FINANCEIRO").

### 06.1 Financeiro
![Financeiro](06-financeiro-e-planos/01-financeiro.jpg)

- **Rota técnica:** `Financial` (opcional `tab`: `summary`, `classes`, `payouts`, `accounts`, `withdrawals`)
- **Como se chega:** Home → bloco Financeiro → "Resumo" (ou "Ver tudo" no título do bloco), ou "Saques" (abre já na aba Saques); Configurações → "Financeiro". Também por avisos de cadastro ("conta para receber" abre a aba Contas) e por telas de torneio e liga.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Financeiro" e, embaixo, "Receita, aulas, repasse, contas e saques".
  - Seletor de cinco abas: "Resumo" (marcada), "Aulas", "Repasse", "Contas", "Saques".
  - Aba Resumo:
    - card branco "RECEBIDO EM DEZ/2026", "R$ 17.450,00" bem grande, "Reservas fechadas mais cobranças pagas";
    - dois ladrilhos bege: "RESERVAS" "R$ 15.810,00" ("Horários concluídos no mês") e "COBRANÇAS PAGAS" "R$ 1.640,00" em verde ("Turmas, planos e horário fixo");
    - ladrilho largo "A RECEBER" "R$ 1.770,00" em laranja, com "R$ 690,00 já venceu · abrir cobranças";
    - card "Últimos 6 meses" com o link "Ver tabela": "R$ 104.040,00 no período. Dezembro está em R$ 15.810,00 (-26% sobre novembro).", o mês escolhido ("DEZEMBRO" "R$ 15.810,00", "eixo até 25 mil"), a legenda "■ R$ 10.940,00 Reservas" (petróleo) e "■ R$ 4.870,00 Cobranças" (laranja) e um gráfico de barras empilhadas de jul a dez (dezembro com fundo bege de selecionado).
  - Rolando (ver tela inteira):
    - card "Dia a dia em dezembro" ("Reservas pelo dia do jogo; cobranças pelo dia do pagamento."), "Ver tabela", "21/12" "R$ 1.120,00" ("eixo até 1,5 mil"), legenda "R$ 1.120,00 Reservas" e "R$ 0,00 Cobranças", e barras finas de 1 a 21 de dezembro (algumas com topo laranja);
    - card "Forma de pagamento" ("Neste mês. Pagamento pelo app entra como PIX ou cartão.", legenda Reservas/Cobranças) com "Nada recebido neste mês ainda.";
    - card "Origem" ("Neste mês. Cobrança com mais de um item é rateada.") com "Nada recebido neste mês ainda."
- **Toques:**
  - Ladrilho "A receber" → Cobranças (05.5).
  - Barra de mês ou de dia → mostra aquele mês ou dia no número grande.
  - "Ver tabela" troca o gráfico por uma tabela (e o link vira "Ver gráfico").
  - Aba Aulas: "Cobranças" e o ladrilho "Pendente" → Cobranças (05.5).
  - Aba Repasse: "Professores" → Professores (05.7); linha de professor → Professor (05.8).
  - Aba Contas: "Nova conta" sobe a folha "Nova conta" (titular "Nome ou razão social", banco "Itaú"/código "341", agência, conta, tipo, chave PIX "CPF, e-mail, telefone ou aleatória", botão "Cadastrar conta"). O card abre a edição ("Editar conta" / "Salvar conta"). O "×" pergunta "Remover conta — … deixa de receber saques."
  - Aba Saques: "Solicitar saque" sobe a folha "Solicitar saque" (escolher a conta, "Valor", "Observação", botão "Confirmar solicitação"). Ao confirmar: "Saque solicitado. A equipe Velloo processa em até 2 dias úteis." Sem conta cadastrada, avisa "Cadastre uma conta — O saque vai pra uma conta bancária da arena. Cadastre uma na aba Contas." Saque pendente tem "Cancelar solicitação" ("Cancelar o saque de R$ …?").
- **Estados capturados:**
  - [Resumo rolado até o fim](06-financeiro-e-planos/01-financeiro-inteira.jpg) — com "Dia a dia em dezembro", "Forma de pagamento" e "Origem".
  - [Aba Aulas](06-financeiro-e-planos/01-financeiro-aulas.jpg) — pílulas de mês "out/2026", "nov/2026", "dez/2026" (marcada); três ladrilhos "RECEBIDO" (verde), "PENDENTE" (laranja), "BRUTO", com os valores cortados ("R$ 3....", "R$ 1....", "R$ 4...."); "Por professor · Faturas dos alunos com aula no mês" com link "Cobranças"; card com "Prof. André Souza · 11 alunos · 11 faturas · R$ 2.240,00 · R$ 840,00 pendente" e "Prof. Renata Lima · 6 alunos · 6 faturas · R$ 1.070,00 · R$ 720,00 pendente" (o pendente em laranja).
  - [Aba Repasse](06-financeiro-e-planos/01-financeiro-repasse.jpg) — mesmas pílulas de mês; ladrilhos "BRUTO", "PROFESSORES" (laranja), "ARENA" (verde), cortados ("R$ 2....", "R$ 1.2...", "R$ 1...."); "Repasse por professor" com "Pago pelo aluno → bruto → professor → are…" (cortado) e o link "Professores"; card com "Prof. André Souza · 8 aulas · bruto R$ 1.992,00 · arena R$ 996,00 · R$ 996,00" e a pílula cinza "Em aberto", e "Prof. Renata Lima · 5 aulas · bruto R$ 835,00 · arena R$ 535,00 · R$ 300,00" com a pílula laranja "Fechado".
  - [Aba Contas](06-financeiro-e-planos/01-financeiro-contas.jpg) — "Contas bancárias · Onde os saques caem", link "Nova conta"; card com ícone verde de mão com moeda, "Arena Pé na Areia Ltda", "Inter · ag. 0001 · 1234567-8 · Corrente", "PIX financeiro@arenapenaareia.com.br", a pílula azul-clara "Padrão" e um "×".
  - [Aba Saques](06-financeiro-e-planos/01-financeiro-saques.jpg) — "Saques · 2 solicitações", "Mais recentes primeiro ⌄"; cards "R$ 3.200,00 · Inter · ag. 0001 · 1234567-8 · terça, 15/12 · 09:00" e "R$ 2.850,00 · … · terça, 01/12 · 09:00", os dois com a pílula verde "Pago"; botão ciano fixo "Solicitar saque".
- **Observações:**
  - **Possível bug:** os ladrilhos de três colunas das abas Aulas e Repasse cortam todos os valores ("R$ 3....", "R$ 1.2..."). Pelas linhas, os valores inteiros são: Aulas — recebido R$ 3.310,00, pendente R$ 1.560,00, bruto R$ 4.870,00; Repasse — bruto R$ 2.827,00, professores R$ 1.296,00, arena R$ 1.531,00.
  - **Possível bug (visual):** na aba Repasse, o subtítulo "Pago pelo aluno → bruto → professor → arena" corta em "are…".
  - **Possível bug (visual):** no gráfico "Dia a dia", os números do eixo depois do dia 21 saem como "2..", "2..21" e "3.." (rótulos cortados).
  - O botão "Fatura do Velloo" do cabeçalho só aparece quando a arena está no modelo de taxa por pagamento. Na captura ele não apareceu, embora a Taxa do Velloo (06.4) mostre a taxa ativa. Para chegar na fatura, o caminho capturado é Taxa do Velloo → "Ver fatura".
  - No teste, os números não batem entre si:
    - o ladrilho "Reservas" é R$ 15.810,00, mas o gráfico divide os mesmos R$ 15.810,00 de dezembro em R$ 10.940,00 de reservas e R$ 4.870,00 de cobranças;
    - "Cobranças pagas" é R$ 1.640,00 (igual a Cobranças, 05.5), mas a aba Aulas diz R$ 3.310,00 recebidos;
    - "Forma de pagamento" e "Origem" dizem "Nada recebido neste mês ainda." com R$ 17.450,00 recebidos.
  - Repasse do André (R$ 1.992,00 bruto, R$ 996,00 para cada lado, 8 aulas) bate com a tela do professor (05.8).

### 06.2 Relatórios
![Relatórios](06-financeiro-e-planos/02-relatorios.jpg)

- **Rota técnica:** `Reports`
- **Como se chega:** Home → bloco Financeiro → "Relatórios"; Configurações → "Relatórios".
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Relatórios", "Mês de dezembro" e um botão redondo de compartilhar à direita.
  - "Receita · O que já foi pago neste mês": ladrilhos "QUADRAS" "R$ 15.810,00" ("já recebido no mês") e "AULAS" "R$ 4.870,00" ("R$ 1.530,00 a receber").
  - Card "ÚLTIMOS 7 DIAS" com sete barras ciano e o valor em cima de cada uma: ter R$ 520, qua R$ 610, qui R$ 450, sex R$ 980, sab R$ 1.120, dom R$ 890, seg R$ 760.
  - "Agendamentos · Reservas e eventos, sem bloqueios" com o link "Agenda": ladrilhos "NO MÊS" 176, "HOJE" 19, "PENDENTES" 3 (laranja); card "ÚLTIMOS 7 DIAS" com barras de 11, 13, 9, 17, 22, 18, 19.
  - Rolando (ver tela inteira):
    - "Quadras mais usadas · Agendamentos no mês, por quadra" com o link "Por quadra": card com uma linha por quadra, nome, "N reservas" à direita, "R$ … recebidos" e uma barra ciano proporcional — Quadra 1 - Areia (52, R$ 5.240,00), Quadra 2 - Areia coberta (41, R$ 4.380,00), Quadra 4 - Padel (33, R$ 6.140,00), Quadra 5 - Tênis (28, R$ 2.830,00), Quadra 6 - Pickleball (14, R$ 980,00);
    - "Clientes e eventos" com o link "Jogadores": ladrilhos "CLIENTES" 214 ("cadastrados"), "NOVOS" 18 em verde ("neste mês"), "TORNEIOS" 2 ("ativos");
    - botões bege largos "Relatório por quadra" e "Compartilhar resumo";
    - rodapé cinza: "Receita, horas e ocupação de cada quadra ficam em Relatório por quadra. Relatórios por cliente ficam no painel web."
- **Toques:**
  - Compartilhar (cabeçalho) e "Compartilhar resumo" abrem o compartilhar do celular com um texto pronto: "Arena Pé na Areia · resumo de dezembro / Receita das quadras … / Receita das aulas … / N agendamentos no mês / clientes novos …".
  - Ladrilho "Aulas" → Cobranças (05.5).
  - "Agenda" → Agenda. "Pendentes" → Agenda filtrada nas pendentes.
  - "Por quadra" e "Relatório por quadra" → 06.3.
  - "Jogadores" → Jogadores (07.1). "Torneios" → aba Eventos.
- **Estados capturados:**
  - [Rolada até o fim](06-financeiro-e-planos/02-relatorios-inteira.jpg) — com quadras, clientes e os dois botões.
- **Observações:**
  - **Possível bug (visual):** o dia "sab" sai sem acento nos dois gráficos (no resto do app é "sáb").
  - No teste, os números não batem:
    - as cinco quadras somam R$ 19.570,00 recebidos, mais que os R$ 15.810,00 do ladrilho "Quadras";
    - "R$ 1.530,00 a receber" das aulas não bate com os R$ 1.560,00 pendentes do Financeiro nem com os R$ 1.770,00 de Cobranças;
    - "Clientes 214 cadastrados" contra "24 cadastrados" em Jogadores (07.1);
    - o Relatório por quadra (06.3) traz outros números para as mesmas quadras.

### 06.3 Relatório por quadra
![Relatório por quadra](06-financeiro-e-planos/03-relatorio-por-quadra.jpg)

- **Rota técnica:** `CourtReport` (sem params = todas as quadras; com `courtId` = uma quadra)
- **Como se chega:** Relatórios (06.2) → "Por quadra" ou "Relatório por quadra".
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Relatório por quadra", o período "01/12 a 21/12" e o botão redondo de compartilhar.
  - Pílulas de período que rolam para o lado: "Este mês" (marcada), "Mês passado", "7 dias", "30 dias", "Datas".
  - Ladrilhos em duas colunas: "RECEITA" "R$ 56.985,..." (cortado; "fechadas, fixos e day use") e "EM ABERTO" "R$ 1.670,00" em laranja ("13 não fechadas").
  - Ladrilhos em três colunas: "HORAS" "400,..." (cortado; "de 2016 h"), "OCUPAÇÃO" "20%", "TICKET" "R$ 135" ("22 canceladas").
  - "De onde veio a receita": card com "Reservas avulsas — R$ 50.385,00 · 88%" e "Horário fixo — R$ 6.600,00 · 12%", cada um com uma barra ciano.
  - "Quadras · Toque para ver o detalhe": um card por quadra, da maior receita para a menor: nome e valor em negrito, barra ciano proporcional, "74 reservas · 78,5 h · ocupação 23%" e "Mais forte: sábado, às 18h e 21h". Na captura: Quadra 4 - Padel R$ 13.475,00; Quadra 2 - Areia coberta R$ 11.300,00; Quadra 5 - Tênis R$ 10.490,00; Quadra 1 - Areia R$ 10.120,00; Quadra 3 - Padel R$ 8.000,00; Quadra 6 - Pickleball R$ 3.600,00.
- **Toques:** pílulas trocam o período. "Datas" mostra os campos "De" e "Até" (se o início vier depois do fim, aparece "Escolha as datas — O início precisa ser antes do fim."). Compartilhar abre o compartilhar do celular com o resumo em texto. Card de quadra abre esta mesma tela só daquela quadra, com o nome da quadra no título e blocos a mais: "Forma de pagamento" ("Reservas fechadas"), "Horas por dia da semana", "Horas por horário", "Reservas, diárias e day use" (lista) e "Horário fixo" ("Valor de cada vez no período"). O detalhe de uma quadra não foi capturado.
- **Estados capturados:**
  - [Rolada até o fim](06-financeiro-e-planos/03-relatorio-por-quadra-inteira.jpg) — as seis quadras.
- **Observações:**
  - **Possível bug:** os ladrilhos cortam valores grandes: "R$ 56.985,..." (inteiro: R$ 56.985,00) e "400,..." (inteiro: 400,5 h).
  - As seis quadras somam exatamente R$ 56.985,00.
  - No teste, "Quadra 3 - Padel" só aparece aqui; nas outras telas a arena tem as quadras 1, 2, 4, 5 e 6. A receita (R$ 56.985,00) e as reservas (386) também não batem com Relatórios (R$ 15.810,00 e 176 agendamentos).

### 06.4 Taxa do Velloo
![Taxa do Velloo](06-financeiro-e-planos/04-taxa-do-velloo.jpg)

- **Rota técnica:** `Subscription` (nome antigo, da época da assinatura; hoje a tela é a da taxa)
- **Como se chega:** Home → bloco Financeiro → "Taxa do Velloo"; Configurações → "Taxa do Velloo".
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Taxa do Velloo" e o nome da arena "Arena Pé na Areia".
  - Faixa petróleo grande, de cantos redondos: título branco "O Velloo Club é grátis para a sua arena." e o texto "O Velloo ganha R$ 0,47 por pagamento: o atleta paga junto quando paga pelo app ou pelo link, e o que você recebe no balcão entra na fatura do mês." Dentro dela, um quadro petróleo mais claro: "Fatura de dezembro até agora", "R$ 28,67" grande, "Fecha em 31/12 · sai dos seus recebimentos" e o botão ciano "Ver fatura".
  - "Taxa por ação" com "Vale para cobranças enviadas pelo Velloo. Pelo app, o atleta sempre paga." Card branco com cinco linhas. Cada linha tem o nome da ação, a unidade em cinza, "R$ 0,47" à direita e um seletor de duas posições "Atleta paga" | "Arena absorve" (a escolhida fica branca):
    - "Reserva avulsa, diária e day use" (por reserva ou entrada) — Atleta paga;
    - "Aula avulsa e pacote de aulas" (por venda) — Arena absorve;
    - "Mensalidade: aula, plano ou horário fixo" (por pessoa, por mês) — Arena absorve;
    - "Inscrição em torneio ou etapa" (por atleta) — Atleta paga;
    - "Taxa de liga e filiação" (por atleta) — Atleta paga.
  - Linha cinza: "Custo do pagamento pelo Velloo: Pix 0,99%, cartão R$ 0,39 + 3,99%, pago por quem paga a taxa."
  - Rolando (ver tela inteira): "Pagamento da fatura" — card com "Descontar dos meus recebimentos" ("O que o saldo não cobrir fica na fatura do mês, que vence no dia 10.") e um interruptor ligado (ciano); linha fina; campo "E-mail da fatura" com "financeiro@arenapenaareia.com.br".
  - No fim, o link ciano "Gerenciar no painel".
- **Toques:**
  - "Ver fatura" → Fatura do Velloo (06.5).
  - "Atleta paga"/"Arena absorve" muda na hora quem paga a taxa daquela ação ("Quem paga a taxa foi salvo.").
  - O interruptor liga ou desliga o desconto ("Desconto dos recebimentos ligado."/"…desligado."). Desligado, a faixa de cima passa a dizer "vence no dia 10".
  - Ao mudar o e-mail aparece o botão "Salvar e-mail" ("E-mail da fatura salvo.").
  - "Gerenciar no painel" abre a página de assinatura do painel web no navegador.
- **Estados capturados:**
  - [Rolada até o fim](06-financeiro-e-planos/04-taxa-do-velloo-inteira.jpg) — com "Pagamento da fatura" e "Gerenciar no painel".
- **Observações:** não existe mais mensalidade, teste grátis nem botão "Assinar". Só para a arena que ainda tem a assinatura antiga ativa no Stripe aparece o card "Assinatura antiga no Stripe" ("O Velloo Club não tem mais mensalidade, mas a assinatura de antes da sua arena ainda existe no Stripe. Veja ou cancele no portal.") com "Abrir o portal do Stripe" (não capturado). Os R$ 28,67 batem com a Fatura do Velloo (06.5).

### 06.5 Fatura do Velloo
![Fatura do Velloo](06-financeiro-e-planos/05-fatura-do-velloo.jpg)

- **Rota técnica:** `VellooInvoice`
- **Como se chega:** Taxa do Velloo (06.4) → "Ver fatura"; também pelo botão "Fatura do Velloo" no cabeçalho do Financeiro, quando ele aparece.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Fatura do Velloo" e "Dezembro de 2026 · em aberto até 31/12".
  - Navegação de mês: botões redondos "‹" e "›" com "Dezembro de 2026" no meio.
  - Card branco "ATÉ AGORA", "R$ 28,67" grande, "Taxas do que foi por fora, cortesia ou absorvido pela arena".
  - Dois ladrilhos bege: "RECEBIDOS PELO VELLOO" "R$ 4.870,00" ("no mês") e "A PAGAR" "R$ 0,00" ("sai do saldo").
  - "Resumo por ação": card com "Reservas recebidas no balcão — 31 × R$ 0,47 — R$ 14,57", "Aulas em que a arena absorve a taxa — 18 × R$ 0,47 — R$ 8,46", "Mensalidades recebidas por fora — 12 × R$ 0,47 — R$ 5,64", linha fina e "Total — R$ 28,67".
  - Rolando (ver tela inteira): "Lançamentos" com "5 lançamentos" à direita. Card com uma linha por taxa: descrição, data, hora e forma em cinza, e "R$ 0,47" à direita.
    - "Reserva no balcão — Bruno Lima — Quadra 1 - Areia 20/12 18:00" (20/12 18:05 · Dinheiro no balcão);
    - "Mensalidade — Pedro Vieira — Tênis kids" (09/12 10:20 · Pix direto na conta da arena);
    - "Horário fixo — Rafael Mello — dezembro" (02/12 09:00 · Dinheiro no balcão);
    - "Reserva no balcão — Sofia Campos — Quadra 4 - Padel 19/12 16:30" (19/12 16:40 · Maquininha da arena);
    - "Mensalidade — Marina Alves — Beach tennis iniciante" (06/12 12:02 · Maquininha da arena).
  - Nota com ícone "i": "Na reserva paga pelo app ou na cobrança enviada, a taxa é do atleta e não aparece aqui."
- **Toques:** "‹" e "›" trocam o mês. Com mais lançamentos que cabem na página, aparece o botão "Ver mais (N)".
- **Estados capturados:**
  - [Rolada até o fim](06-financeiro-e-planos/05-fatura-do-velloo-inteira.jpg) — com os cinco lançamentos e a nota.
- **Observações:**
  - A bolha do Vel cobre o valor do último lançamento na tela inteira.
  - Mês sem taxa mostra "Nenhuma taxa neste mês — Aparece aqui a taxa do que a arena recebe por fora, dá de cortesia ou absorve na cobrança." (não capturado).
  - No teste, o resumo conta 61 taxas (31 + 18 + 12), mas a lista diz "5 lançamentos", sem "Ver mais".
  - Os dias e valores dos lançamentos batem com Cobranças (Pedro Vieira pagou em 09/12, Marina Alves em 06/12).

### 06.6 Planos da arena
![Planos da arena](06-financeiro-e-planos/06-planos-da-arena.jpg)

- **Rota técnica:** `Plans` (opcional `action`: `new`, `add`, `share`; `planId`)
- **Como se chega:** Home → grade "Gestão da arena" → "Planos", ou o destaque de planos da Home; Configurações → "Planos da arena"; aba Arena → botão de planos na vitrine.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Planos da arena", "2 planos ativos" e, à direita, um botão redondo ciano cheio com "+" branco (Novo plano).
  - Três pílulas: "Todos" (marcada, azul-claro com borda ciano), "Ativos", "Inativos".
  - Um card branco por plano: quadradinho verde-claro com ícone de mão com moeda, nome ("Mensal 4x"), o limite em cinza ("4 horários por mês · todas as quadras"), o preço grande à direita ("R$ 320,00") com a pílula verde "Ativo" embaixo, a descrição ("4 horas por mês, qualquer quadra.") e, depois de uma linha fina, três ações em ciano: "+ Pesso…" (cortado, é "Pessoas"), "Card" (ícone de compartilhar) e "Link" (ícone de avião de papel).
  - Segundo plano: "Mensal ilimitado", "Horários ilimitados · todas as quadras", "R$ 690,00", "Ativo", "Sem limite de horas. Sujeito a disponibilidade."
  - Rodapé cinza: "Toque num plano pra ver os assinantes, adicionar pessoas e conferir o saldo de horas de cada um."
- **Toques:**
  - Card → detalhe do plano, que ocupa a tela: título com o nome do plano, "Plano ativo", botões de compartilhar e editar, e as abas "Assinantes (N)" e "Adicionar pessoas" (não capturado).
  - "Pessoas" → o mesmo detalhe, já em "Adicionar pessoas": "1 · Para quem?", "2 · Condições" ("Valor mensal", "Vence todo dia", "Início").
  - "Card" → tela de card para compartilhar o plano (imagem para redes).
  - "Link" → compartilhar do celular com "Mensal 4x na Arena Pé na Areia: R$ 320,00/mês · …. Assine pelo Velloo: <link>".
  - "+" → formulário "Novo plano" ("1 · Informações básicas": "Nome" ("Ex.: Mensalidade Ouro"), "Descrição"; "2 · Preço e limites": "Mensalidade", "Limite de horários" ("Vazio = ilimitado"); "3 · Quadras elegíveis"; "4 · Status"; botão "Criar plano"). Na edição: "Editar plano", "Salvar plano" e "Excluir plano" ("… sai da vitrine. Quem já assinou continua com o que contratou."). Não capturado.
- **Estados capturados:** só este.
- **Observações:** **possível bug (visual):** o botão "Pessoas" sai cortado como "Pesso…" nos dois cards.

---

## 07 · Clientes e avaliações

Os clientes da arena: a lista de jogadores (com os frequentes e os sumidos), o perfil de cada um como a arena vê (histórico na arena e vida no Velloo), a importação de vários contatos da agenda do celular e as avaliações que os atletas deixaram, com curtir e responder. Os títulos das telas aparecem em CAIXA ALTA no cabeçalho por estilo (ex.: "Jogadores" sai "JOGADORES"); no perfil, o nome da pessoa fica como foi escrito.

### 07.1 Jogadores
![Jogadores](07-clientes/01-jogadores.jpg)

- **Rota técnica:** `Clients`
- **Como se chega:** Home → grade "Gestão da arena" → "Clientes", ou "Ver todos" na faixa de jogadores da Home; aba Arena → "Ver todos" em "Comunidade"; Relatórios (06.2) → "Jogadores".
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Jogadores" com "24 cadastrados" embaixo e, à direita, um botão redondo ciano cheio com "+" branco (Novo cliente).
  - Campo de busca branco "Nome, telefone ou e-mail".
  - Três pílulas: "Todos" (marcada, azul-claro com borda ciano), "Frequentes", "Sumidos". Frequentes e Sumidos só aparecem quando há gente nelas.
  - Um card branco com uma linha por cliente, em ordem de cadastro: bolinha vazia, nome ("Lucas Almeida") e telefone em cinza ("+5560990001100"), e à direita a pílula azul-clara "No app" para quem tem conta no app do Velloo. Na captura: Lucas Almeida, Bia Ferreira, Bruno Lima, Camila Reis, Marina Alves, Gustavo Rocha, Diego Martins, Rafael Mello, Fernanda Costa, Paula Nunes…
  - Rolando (ver tela inteira), a lista segue até o 24º: Thiago Ramos, Carla Duarte, Henrique Castro, Larissa Moura, Pedro Vieira, Ana Teixeira, Rodrigo Freitas, Sofia Campos, Felipe Barros, Gabriela Lopes, Igor Pires, Helena Cardoso, Caio Prado, Julia Moura.
- **Toques:**
  - Linha → Perfil do jogador (07.2).
  - A busca filtra por nome, telefone ou e-mail.
  - "+" sobe a folha "Novo cliente" ("Telefone é obrigatório; e-mail, opcional"): "Importar do contato", "Importar vários contatos", "Nome" ("Nome e sobrenome"), "Telefone (WhatsApp)" ("(11) 91234-5678"), "E-mail" ("Opcional"), "Sexo" ("Usado nas categorias de torneio por gênero.") e o botão "Cadastrar cliente" (aviso "Fulano cadastrado."). O que já estava digitado na busca vira o nome. Folha não capturada.
  - Em Sumidos, "Chamar" abre o WhatsApp da pessoa com a mensagem pronta "Oi, Henrique! Faz um tempo que você não joga aqui na Arena Pé na Areia. Quer que eu veja um horário para esta semana?"
- **Estados capturados:**
  - [Rolada até o fim](07-clientes/01-jogadores-inteira.jpg) — os 24 clientes.
  - [Frequentes](07-clientes/01-jogadores-frequentes.jpg) — "Camila Reis · 11 dias no último mês", "Lucas Almeida · 9 dias…", "Bruno Lima · 8 dias…", "Marina Alves · 7 dias…", "Diego Martins · 6 dias no último mês", com "No app" onde vale.
  - [Sumidos](07-clientes/01-jogadores-sumidos.jpg) — "Henrique Castro · Veio há 39 dias", "Rodrigo Freitas · Veio há 48 dias", "Fernanda Costa · Veio há 54 dias", cada um com o link ciano "Chamar" à direita.
- **Observações:**
  - No celular que permite, aparece no cabeçalho um segundo botão (ícone de pessoa) para "Importar contatos" (07.3). Na captura ele não aparece.
  - Lista vazia: "Nenhum jogador" com "Quem reserva ou entra em torneio vira cliente da arena. Dá pra cadastrar na mão ou importar dos contatos.", botão "Novo cliente" e "Importar contatos" (não capturado).
  - **Possível bug (visual):** os telefones saem crus ("+5560990001100"), sem a máscara "(60) 99000-1100".
  - No teste, Bruno Lima aparece sem "No app", mas o perfil dele (07.2) tem "@bruno.lima", posts e níveis do app.
  - No teste, Bruno aparece em Frequentes com "8 dias no último mês", mas o perfil mostra 1 reserva, a última em 27/11.
  - Relatórios (06.2) fala em 214 clientes cadastrados; aqui são 24.

### 07.2 Perfil do jogador (Bruno Lima)
![Perfil do jogador](07-clientes/02-perfil-do-jogador.jpg)

- **Rota técnica:** `PlayerProfile` (`clientId` e/ou `userId`, `name`; ou `client`)
- **Como se chega:**
  - linha de Jogadores (07.1) ou da faixa de jogadores da Home;
  - aluno de uma turma (05.2), aluno de uma fatura (05.6), linha de Reposições (05.9);
  - autor de uma avaliação (07.4);
  - pessoas em reservas, torneios e no feed.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar e "Bruno Lima".
  - Card do perfil:
    - capa petróleo com o desenho da bolinha em linhas mais claras e um avatar redondo grande com aro amarelo-laranja (cor do nível) sobrepondo a capa;
    - à direita, "Beach Tennis" e a pílula de nível "Kicker" com um anel de progresso laranja em volta da bolinha;
    - "Bruno Lima" em negrito grande, "@bruno.lima", alfinete com "São Paulo, SP";
    - "0 Seguidores" | "0 Seguindo";
    - três botões: "Con…" (ciano, ícone de grupo; é "Convidar", cortado), "Chat" (bege) e "Whats…" (bege; é "WhatsApp", cortado).
  - "Na sua arena · Cliente desde nov. de 2026": card com três números ("1 Reservas", "R$ 80… Gasto", cortado, e "27/11 Última vez") e, embaixo, a reserva "Quadra 1 - Areia · sexta, 27/11 · 10:00 – 11:00 · R$ 80,00" com a pílula azul-clara "Confirmada".
  - "No Velloo · 4 posts recentes": card "0 Vitórias" | "0 Torneios".
  - Rolando (ver tela inteira):
    - card "Nível por esporte" ("Cada esporte tem o seu nível. O XP vem dos jogos dele."), uma linha por esporte com o anel colorido, o nível, o XP e uma barra fina:
      - "Beach Tennis · Kicker — 2.290 XP — Faltam 1.710 XP para Finisher" (laranja);
      - "Padel · Víbora — 1.030 XP — Faltam 970 XP para Rulo" (roxo);
      - "Pickleball · Driver — 240 XP — Faltam 60 XP para Dinker" (verde);
      - "Tênis · Server — 920 XP — Faltam 1.080 XP para Netter" (roxo).
    - Os posts recentes, no mesmo visual do feed:
      - "PÓDIO · Super 8 Padel duplas sorteadas" (da Arena Pé na Areia, sex 27 nov · 13:22), com o pódio "Kaique Ramos / Enzo Moura" em 1º e "Bruno Lima / Pedro Prado" em 2º, "campeões e vices", "Ver torneio";
      - três posts "TORNEIO · PADEL" do Bruno: "Rodada 7" (placar escuro "Vitória em dupla", "Bruno e Pedro 13–11 Mateus e Diego"), "Rodada 6" ("11–13 Kaique e Enzo") e "Rodada 5" ("11–13 Rafael e Lucas"). Cada um tem o quadro "Rodadas · Super 8 Padel duplas sorteadas · Ver torneio", quem jogou ("Pedro no jogo · Mateus e Diego marcados"), coração, comentários "0" e compartilhar.
    - No fim, o link ciano "Mesclar cadastro repetido".
- **Toques:**
  - "Convidar" → Convocar a galera, já com este jogador.
  - "Chat" abre (ou cria) a conversa com ele no Club.
  - "WhatsApp" abre o WhatsApp no número dele.
  - "Seguidores"/"Seguindo" abrem a lista de pessoas numa folha.
  - Nos posts: o coração curte, o balão abre os comentários (folha), e "Ver torneio" leva ao torneio.
  - "Mesclar cadastro repetido" sobe a folha "Mesclar cadastro repetido" ("Fica: Bruno Lima"): escolhe o cadastro repetido e confirma com "Mesclar Fulano" (não capturada).
- **Estados capturados:**
  - [Rolada até o fim](07-clientes/02-perfil-do-jogador-inteira.jpg) — perfil completo, com níveis e os quatro posts.
- **Observações:**
  - **Possível bug (visual):** os botões "Convidar" e "WhatsApp" saem cortados ("Con…", "Whats…"), e o número "Gasto" também ("R$ 80…"; o valor inteiro é R$ 80,00).
  - Aluno de turma ganha uma seção "Aulas", com as turmas e o link "Cobranças" se houver fatura aberta. Bruno não tem turma, então a seção não aparece.
  - Pessoa só do app, sem cadastro na arena, não tem "Na sua arena" nem "Mesclar". Quem não tem o app aparece com a pílula "Sem o app do Velloo".
  - Com mais reservas, a lista avisa "Mostrando as N últimas de M."

### 07.3 Importar contatos
![Importar contatos](07-clientes/03-importar-contatos.jpg)

- **Rota técnica:** `ImportContacts`
- **Como se chega:** Jogadores (07.1) → botão de pessoa no cabeçalho (só no celular que permite), ou "Importar contatos" na lista vazia; folha "Novo cliente" → "Importar vários contatos".
- **O que aparece (de cima para baixo):** cabeçalho com voltar, "Importar contatos" e "0 contatos · 0 novos". No meio, ícone de pessoa num círculo azul-claro, "Nenhum contato com telefone" e "Só entram contatos com um telefone do Brasil."
- **Toques:**
  - Com contatos, a tela mostra a busca "Nome ou telefone", a linha "Toque pra marcar" com o botão "Selecionar todos" (ou "Desmarcar todos"), e a lista de contatos com telefone e e-mail. Quem já é cliente vem com a pílula "Já é cliente".
  - O botão fixo do rodapé diz "Selecione quem importar" e vira "Importar N contatos". Durante a importação aparece uma barra com "Importando X de Y…" e, no fim, "N clientes cadastrados."
- **Estados capturados:** só o vazio. A captura não tem agenda de contatos.
- **Observações:** sem permissão, aparece "Sem acesso aos contatos — Pra importar vários de uma vez, libere os Contatos do Velloo Club nos Ajustes do celular." (não capturado).

### 07.4 Avaliações
![Avaliações](07-clientes/04-avaliacoes.jpg)

- **Rota técnica:** `Reviews`
- **Como se chega:** aba Arena → linha de estrelas da vitrine ("4.6 · 5 avaliações" e o link "Ver avaliações"). Também por aviso de avaliação nova.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, "Avaliações" e "4.6 · 5 avaliações".
  - Pílulas que rolam para o lado: "Todas" (marcada), "Sem resposta", "5 estrelas", "3 ou menos" (a última aparece cortada na borda, "3 ou r…", porque a fileira continua para a direita).
  - Um card branco por avaliação: bolinha, nome ("Camila Reis"), data ("19/12"), cinco estrelas à direita (laranja as cheias, cinza as vazias) e o texto ("Quadras impecáveis e a areia sempre fofinha. Melhor arena da região!"). Quando a arena já respondeu, vem uma caixa bege "Sua resposta" com o texto ("Obrigado, Camila! Te esperamos na quarta."). Embaixo, à esquerda, a pílula do coração: "Curtido" (rosa, coração vermelho) ou "Curtir" (bege, coração vazio). À direita, o botão bege "Editar resposta" ou "Responder".
  - Avaliações na captura:
    - Camila Reis, 5 estrelas, respondida, curtida;
    - Lucas Almeida (16/12, 5 estrelas, "Reserva pelo app super fácil e o torneio de domingo foi muito bem organizado."), curtida, sem resposta;
    - Paula Nunes (12/12, 4 estrelas, "Quadra boa, vestiário pode melhorar.", resposta "Obrigado! Vestiário em reforma até janeiro.");
    - Gustavo Rocha (05/12, 5 estrelas, "Ambiente top e professores ótimos.");
    - Henrique Castro (30/11, 4 estrelas, "Faltou iluminação na quadra 2 na sexta.").
- **Toques:**
  - Nome ou bolinha de quem avaliou → Perfil do jogador (07.2).
  - "Curtir"/"Curtido" liga e desliga a curtida da arena.
  - "Responder"/"Editar resposta" sobe a folha "Responder avaliação", com a caixa de texto ("Obrigado pela visita! ...") e o botão "Publicar resposta" ("Resposta publicada."). Folha não capturada.
  - As pílulas filtram a lista.
- **Estados capturados:**
  - [Rolada até o fim](07-clientes/04-avaliacoes-inteira.jpg) — as cinco avaliações.
  - [Sem resposta](07-clientes/04-avaliacoes-sem-resposta.jpg) — só Lucas Almeida, Gustavo Rocha e Henrique Castro, todos com "Responder".
- **Observações:**
  - **Possível bug (visual):** a nota sai com ponto, "4.6", em vez de "4,6".
  - Filtro vazio: "Nada nesse filtro" / "Quem reserva pelo app pode avaliar a arena." (não capturado).

---

## 08 · Torneios

Tudo o que a arena organiza como torneio: a lista de Eventos › Torneios, o caminho de criação (escolher o esporte, o campeonato em 5 passos e a categoria em 4 passos), a tela do torneio com as abas Visão geral, Inscrições, Categorias e Editar, a tela da categoria com Jogos, Chaves, Inscritos, Check-in e Config (e as variações de formato: inscrições abertas, jogos gerados, consolação, equipes, rei da quadra) e os jogos rápidos (Super 8, Mexicano). Os títulos das telas de criação aparecem em caixa alta no cabeçalho por estilo ("NOVO TORNEIO", "NOVA CATEGORIA"); aqui eles vêm escritos como estão no código.

### 08.1 Eventos › Torneios
![Eventos › Torneios](08-torneios/01-eventos-torneios.jpg)

- **Rota técnica:** `Events` (aba `tournaments`, a que abre primeiro)
- **Como se chega:** aba **Eventos** da barra de baixo (ícone de troféu). Abre sempre em "Torneios".
- **O que aparece (de cima para baixo):**
  - Cabeçalho: círculo bege da arena à esquerda, título "Eventos" e subtítulo "Torneios, ligas e rankings"; à direita três botões redondos bege: **+** (rótulo de acessibilidade "Novo torneio"), conversa e sino.
  - Seletor de três abas numa faixa bege: "Torneios" (marcada, placa branca), "Ligas", "Rankings".
  - Barra de filtros recolhida, card branco: ícone de funil ciano, "Filtros", em cinza "Todos · 31" e uma setinha para baixo.
  - Seção "Avulsos" com ícone de troféu num quadrado bege e o texto "Não fazem parte de nenhuma liga."
  - Cards brancos de torneio, um embaixo do outro. Cada card traz:
    - em cima, o tipo em letras pequenas: "CAMPEONATO" (cinza) ou "TORNEIO RÁPIDO" (ciano escuro);
    - à direita, o selo de situação: "Aguardando encerramento" (laranja), "Em andamento" (verde, com bolinha), "Inscrições abertas" (ciano claro) ou "Encerrado" (bege);
    - o nome grande ("Torneio do Dia BT", "Super 6 Pickleball", "Desafio de Sábado BT"…);
    - esporte e tamanho ("Beach Tennis · 1 categoria", "Pickleball · Super 6");
    - datas e local ("19/12 → 20/12 · Arena Pé na Areia");
    - uma linha fina e, embaixo, à esquerda em negrito quantos estão inscritos ("4 duplas inscritas", "8 inscritos", "6 jogadores · rodada 6 de 6") e, à direita em cinza, o que o torneio vale ("Conta no ranking da arena" nos campeonatos, "Fora do ranking da liga" nos rápidos).
  - A ordem é por situação: primeiro os que esperam encerramento, depois os em andamento, os de inscrições abertas e, no fim, os encerrados (do mais novo para o mais velho).
  - No fim da lista, um card de liga com faixa ciano à esquerda e fundo ciano claro: ícone de louros, "Liga Pé na Areia", "1 etapa · conta pontos no ranking da liga" e o link "Abrir liga ›". Dentro dele, uma linha por etapa: "Etapa 1 · Liga Pé na Areia", selo "Em andamento", "20/12 → 21/12 · Arena Pé na Areia", uma barrinha ciano com "0 de 1 categorias" e "Próxima: Masculino C · seg 21/12".
  - Barra de abas embaixo com "Eventos" aceso em ciano escuro. A bolha do Vel fica sobre o canto direito do terceiro card.
- **Toques:**
  - **+** do cabeçalho → Novo torneio (08.2).
  - "Ligas" e "Rankings" trocam de aba (áreas 09 e 10).
  - "Filtros" abre a barra com três grupos: "Situação" ("Todos", "Em andamento", "Inscrições", "Rascunho", "Encerrados", e "Fora do ranking" quando existir, cada um com a contagem), "Tipo" ("Etapas de liga", "Rápidos", "Campeonatos") e "Esporte" (só quando a arena tem mais de um esporte). (Barra aberta não capturada.)
  - Card de campeonato → tela do torneio (08.5). Card de torneio rápido → tela do jogo rápido (08.14/08.15). Linha de etapa de liga → a liga, aberta na aba Etapas. "Abrir liga ›" → a liga (área 09).
  - Puxar a lista para baixo atualiza.
  - Quando há torneio excluído nos últimos 7 dias, aparece no fim o link cinza "N torneios excluídos · recuperar", que abre a lixeira (não capturado).
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/01-eventos-torneios-inteira.jpg) — a lista inteira: 4 "Aguardando encerramento", 19 "Em andamento" (Mata-mata Feminino BT, Encontro de Pickleball, Torneio de Natal BT, Mata-mata de Tênis, Copa de Verão BT, Copa Padel de Dezembro, Rei da Quadra BT, Rei da Quadra Pickleball, Padel Pro Set, Rainha da Quadra BT, Interclubes por Equipes, Copa Pé na Areia, Padel por Fases, Copa Verão BT, Padel Classic, Copa Convidados de Tenis, Open de Padel Duplas, Mexicano de Padel, Open de Padel), 2 "Inscrições abertas" ("Super 8 Padel", 23/12, 0 duplas; "Open de Verão", 29/12 → 30/12, 16 duplas inscritas), 5 rápidos "Encerrado" (Super 8 Padel duplas sorteadas, Super 8 de Domingo, Todos contra todos Tênis, Super 12 Tênis, Americano de Padel) e o card da "Liga Pé na Areia".
- **Observações:**
  - Sem torneio nenhum, a lista mostra "Nenhum torneio ainda" com "Escolha o esporte e monte um jogo rápido em um minuto ou abra as inscrições de um campeonato." e o botão "Novo torneio". Com filtro sem resultado: "Nada por aqui". Erro de conexão: "Não deu pra carregar" / "Tentar de novo".
  - Os torneios rápidos sem liga mostram "Fora do ranking da liga", mesmo quando a arena não tem liga nenhuma ligada a eles.
  - Na etapa da liga, a barrinha aparece toda ciano ao lado de "0 de 1 categorias" (a barra pinta a situação de cada categoria, não o progresso), o que pode confundir.
  - No teste, o "Torneio de Natal BT" aparece "Em andamento" mesmo com a única categoria encerrada (ver 08.6).

### 08.2 Novo torneio (escolha o esporte)
![Novo torneio](08-torneios/02-novo-torneio.jpg)

- **Rota técnica:** `TournamentKind` (params opcionais `type` = `quick`/`championship`/`league` e `sport`)
- **Como se chega:** **+** do cabeçalho de Eventos (aba Torneios); atalho "Torneio" da Home; "Novo torneio" da lista vazia. Pela aba Ligas, o mesmo botão abre esta tela já travada em "Liga".
- **O que aparece (de cima para baixo):**
  - Cabeçalho com botão redondo de fechar (X) e o título "Novo torneio" (em caixa alta).
  - Título "Escolha o esporte" (em caixa alta) e o texto "O esporte define as categorias disponíveis. O formato (campeonato, jogo rápido ou liga) vem no próximo passo."
  - Card "Criar com o assistente", com ícone de balão num quadrado ciano claro: "Prefere conversar? O assistente faz as perguntas uma de cada vez e cria no fim. Você confere antes." e setinha.
  - Quatro cards grandes com ícone de troféu ciano e setinha:
    - "Beach Tennis" — "Duplas ou simples. Categorias por nível, Open, idade ou Sub."
    - "Padel" — "Só duplas. Categorias por nível, idade ou Sub."
    - "Tênis" — "Simples ou duplas. Categorias por classe, veteranos ou Sub."
    - "Pickleball" — "Simples ou duplas. Categorias por rating, idade ou Sub."
  - Rolando: bloco "Fora do ranking" ("Só campeonato. Não entram no app nem no ranking; a divulgação é pela página pública.") com quatro cards menores, sem ícone:
    - "Vôlei de praia" — "Duplas. Nível, master ou Sub. Sets de 21, decisivo de 15."
    - "Futevôlei" — "Duplas. Nível, master ou Sub. Sets de 18, decisivo de 15."
    - "Badminton" — "Simples ou duplas. Nível A a D, sênior ou Sub. 3x21 (3x15 a partir de 2027)."
    - "Tênis de mesa" — "Simples ou duplas. Rating A a E, veteranos ou Sub. Sets de 11."
  - Sem barra de abas.
- **Toques:**
  - X fecha e volta.
  - "Criar com o assistente" troca esta tela pelo assistente (o Vel), que pergunta e cria no fim. Só aparece para o dono; a pessoa da equipe não vê.
  - Um dos quatro esportes do ranking troca a tela para o passo 2, "Como você quer criar?" (não capturado): link "‹ Trocar esporte", o texto "<Esporte>. Escolha o formato da competição." e três cards:
    - "Jogo rápido" — "Torneio de um dia: nome, data, formato e jogadores em uma tela." mais os formatos do esporte (no beach tennis: "Super 8, Super 10, Super 12, eliminatória ou todos contra todos."; no padel começa com "Americano", no tênis e pickleball com "Duplas rotativas") → Jogo rápido (08.13);
    - "Campeonato" — "Inscrições, valores, categorias, premiação e automações. Edição única ou série recorrente." → Novo campeonato (08.3);
    - "Liga" — "Circuito de etapas com ranking acumulado por categoria." → Nova liga (área 09);
    - e o card do assistente de novo.
  - Um esporte "Fora do ranking" vai direto para o Novo campeonato (08.3), porque esses esportes só têm campeonato.
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/02-novo-torneio-inteira.jpg) — mostra os quatro esportes "Fora do ranking".
- **Observações:** aberta a partir da aba Ligas, o título vira "Liga" e o texto "Liga: escolha o esporte"; tocar o esporte vai direto para a Nova liga e a parte "Fora do ranking" some.

### 08.3 Novo campeonato (passo 1 de 5 · Sobre)
![Novo campeonato](08-torneios/03-novo-campeonato.jpg)

- **Rota técnica:** `CreateTournament` (params opcionais `sport`; com `id`, a mesma tela edita o torneio e abre no passo pedido)
- **Como se chega:** Novo torneio (08.2) → esporte → "Campeonato"; ou direto ao tocar um esporte "Fora do ranking". Também por "Editar torneio" (no ⋮ do torneio) e pelas linhas da aba Editar (08.5), já com o título "Editar torneio".
- **O que aparece (de cima para baixo):**
  - Cabeçalho com X redondo e o título "Novo campeonato" (escrito normal, sem caixa alta). Logo abaixo, barra de progresso em 5 pedaços, o primeiro em ciano.
  - "Passo 1 de 5 · Sobre" em cinza e o título grande "O torneio".
  - "Nome do campeonato": campo branco com o exemplo apagado "Ex: Open de Verão".
  - "Esporte": oito botões em duas linhas e meia — "Beach Tennis", "Padel", "Tênis", "Pickleball", "Vôlei de Praia", "Futevôlei", "Badminton", "Tênis de mesa". O marcado fica em placa petróleo com texto branco (na captura, "Padel").
  - Card "Jogos" ("Opcional aqui: cada categoria tem as próprias datas de jogo."): dois campos com ícone de calendário, "Começam em" e "Terminam em", ambos "Escolher data", e o link ciano "Pôr a hora do primeiro jogo".
  - "Local": campo já preenchido com o endereço da arena, "Rua das Areias, 123 — São Paulo, SP".
  - Rolando (ver tela inteira):
    - card "Inscrições" ("Prazo em que o jogador consegue se inscrever.") com "Abrem em" e "Fecham em" ("Escolher data");
    - "Cartaz" ("Sem imagem, o app usa a arte padrão com a cor da arena."): faixa larga azul-marinho com o logo "velloo" branco e um desenho de bola em degradê, com o botão escuro "Adicionar capa" no canto;
    - "Descrição": caixa grande com o exemplo "O que é o campeonato, pra quem é, como funciona.";
    - card "Vale pra algum ranking ou liga?" ("Na liga, o torneio vira etapa e o pódio entra no ranking dela. No ranking, os pontos de cada categoria entram sozinhos.") com três botões: "Não" (marcado, petróleo), "Liga", "Ranking";
    - card "Repetir torneio" ("Cria várias edições com a mesma configuração.") com chave liga/desliga desligada.
  - Botão largo ciano fixo no rodapé: "Próximo: Categorias".
- **Toques:**
  - X fecha sem salvar.
  - Esporte troca as categorias que aparecem no passo 2.
  - Campos de data abrem o calendário. "Pôr a hora do primeiro jogo" troca o link pelo campo "Hora do primeiro jogo (opcional)".
  - "Adicionar capa" abre a galeria do celular (vira "Trocar capa" quando já tem imagem).
  - "Liga" mostra as ligas da arena daquele esporte para escolher (o torneio vira etapa; o aviso diz que ele passa a aparecer em "Eventos › Ligas › <liga> › Etapas"). "Ranking" mostra os rankings da arena para marcar.
  - "Repetir torneio" ligado mostra "Frequência" e "Repetir até"; no último passo o botão vira "Publicar a série".
  - "Próximo: Categorias" confere o passo e avança. Os passos seguintes (não capturados): 2 "Categorias" (montador de categorias), 3 "Inscrições e valores" (quem pode se inscrever: "Aberta", "Só a arena", "Por convite"; valor: "Valor fixo", "Por lote", "Gratuito"; "Por dupla"/"Por pessoa"; formas de pagamento), 4 "Premiação e equipe" (inclui "Publicar no feed") e 5 "Revisar", com o botão "Publicar o torneio". A partir do passo 2 aparece no cabeçalho o link "Salvar rascunho".
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/03-novo-campeonato-inteira.jpg) — Inscrições, Cartaz, Descrição, "Vale pra algum ranking ou liga?" e "Repetir torneio".
  - [Nome preenchido](08-torneios/03-novo-campeonato-preenchido.jpg) — "Open de Verão" digitado no campo do nome; o resto igual.
- **Observações:**
  - A tela abriu com "Padel" marcado sem ninguém escolher: o esporte inicial vem do histórico da arena (o último usado); sem histórico seria "Beach Tennis".
  - Com esporte "Fora do ranking", o título vira "Novo torneio" em vez de "Novo campeonato".

### 08.4 Nova categoria (passo 1 de 4 · Identidade)
![Nova categoria](08-torneios/04-nova-categoria.jpg)

- **Rota técnica:** `CategoryForm` (`tournamentId`, `tournamentName`, `sport`; com uma categoria, edita)
- **Como se chega:** tela do torneio (08.5) → aba "Categorias" → "Nova" ou "+ Nova categoria"; ou ⋮ do torneio → "Nova categoria". Editar: lápis da categoria (08.7), "Editar categoria" na aba Config, ou segurar a categoria → "Editar".
- **O que aparece (de cima para baixo):**
  - Cabeçalho com X redondo, título "Nova categoria" (em caixa alta) e, embaixo, "Open de Verão · Beach Tennis".
  - Barra de progresso em 4 pedaços, o primeiro ciano. "PASSO 1 DE 4", título "Identidade da categoria" e "Como esta categoria aparece para o jogador na hora da inscrição."
  - Card branco com três perguntas numeradas (número dentro de um círculo ciano claro):
    1. "Tipo": "Simples", "Duplas" (marcado, petróleo), "Equipes". Embaixo: "Cada inscrição é uma dupla (ou um jogador, se as duplas forem sorteadas)."
    2. "Gênero": "Masculino", "Feminino", "Misto", "Livre" (marcado).
    3. "Classificação": "Nenhuma" (marcado), "Nível", "Open", "Idade", "Sub".
  - Card "Nome da categoria" ("Gerado pela combinação acima. Para um recado próprio, use a observação."): caixa bege travada com o nome montado em letra grande, "Livre".
  - Rolando: "Observação (opcional)" com o exemplo "Ex.: sorteio às 8h · traga sua raquete" e "Aparece abaixo do nome, no card da categoria."; card com duas chaves desligadas: "Limitar quantidade de duplas" e "Duplas sorteadas" ("Jogadores se inscrevem individualmente e a dupla sai no sorteio.").
  - Botão largo ciano fixo: "Continuar".
- **Toques:**
  - Cada botão marca a escolha e o nome da categoria se monta sozinho (ex.: "Masculino" + "Nível" B vira "Masculino B"). "Nível", "Idade" e "Sub" abrem as opções do esporte (não capturado).
  - "Simples" troca o texto para "Cada inscrição é um jogador."; "Equipes" para "Cada inscrição é uma equipe, com capitão e elenco. O confronto entre duas equipes tem várias partidas." e acrescenta um passo.
  - "Limitar quantidade de duplas" ligado pede o número de vagas.
  - "Continuar" avança. Os passos seguintes (não capturados): 2 "Modelo da chave" (formatos "Grupos + Mata-mata" com selo "Recomendado", "Grupos + Mata-mata + Consolação", "Grupos + Mata-mata + Consolação dupla", "Mata-mata simples", "Grupo único", "Mexicano" (só individual), "Rei da quadra"), 3 "Datas e pontuação", 4 "Premiação da categoria". Em equipes entra antes das datas o passo "Equipes e confronto". O último botão diz "Criar <nome da categoria>" (ou "Salvar categoria" quando edita).
  - X fecha sem criar.
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/04-nova-categoria-inteira.jpg) — Observação e as duas chaves.
- **Observações:** as duas chaves aparecem só como uma bolinha branca, sem o trilho visível (no Novo campeonato o trilho cinza aparece); pode ser só da captura.

### 08.5 Torneio com inscrições abertas (Open de Verão)
![Torneio com inscrições abertas](08-torneios/05-torneio-inscricoes-abertas.jpg)

- **Rota técnica:** `TournamentDetail` (`id`)
- **Como se chega:** Eventos › Torneios → card de campeonato (08.1); busca da Home; links de notificação e da agenda.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar redondo, nome do torneio "Open de Verão" e, à direita, dois botões redondos: compartilhar e ⋮ ("Mais opções").
  - Seletor de quatro abas: "Visão geral" (marcada), "Inscrições", "Categorias", "Editar".
  - Linha de situação: selo ciano claro "Próximo" e "Beach Tennis"; depois "29 de dezembro a 30 de dezembro", "Inscrições até 27 de dezembro" e "Arena Pé na Areia".
  - Seis quadros bege em duas colunas:
    - "INSCRIÇÕES" — "16 duplas", "32 atletas · 2 categorias";
    - "JOGOS" — "0", "nenhum jogo gerado ainda";
    - "RECEBIDO" — "R$ 1.120", "de R$ 2.240 previstos";
    - "A RECEBER" — "R$ 1.120" em vermelho, "16 atletas pendentes";
    - "CATEGORIAS" — "2"; "PRA APROVAR" — "0".
  - Três botões numa linha: "+ Inscrever" (ciano), "Cronograma" (bege, ícone de calendário) e "Card" (bege, ícone de imagem). Na tela, os dois primeiros aparecem cortados: "Inscr…" e "Crono…".
  - Card "Sobre": "Duas categorias no fim de semana, chaves sorteadas na véspera. Premiação para os três primeiros."
  - Rolando (ver tela inteira):
    - "Financeiro das inscrições" → card "Recebido por forma de pagamento" com uma barra em três cores (petróleo, ciano, laranja) e as linhas "Pix pelo app · 10 inscrições · 63% · R$ 700", "Cartão pelo app · 4 inscrições · 25% · R$ 280", "Balcão · 2 inscrições · 12% · R$ 140" e, em vermelho, "Pendente · R$ 1.120"; botão bege com ícone do WhatsApp "Cobrar 16 pelo WhatsApp".
    - Card "Onde está o dinheiro": "Na conta do Velloo (Pix + cartão) R$ 980" com o link ciano "Ver saques ›"; "No caixa (balcão) R$ 140"; "Taxa Velloo na sua fatura R$ 0,94" ("2 inscrições no balcão × R$ 0,47") e a nota "A taxa das inscrições pagas pelo app fica com o atleta e não entra aqui."
    - "Por categoria" ("Toque para ver Pix, cartão e balcão"): "Feminino B · 8 duplas · R$ 560 · R$ 560 pendente", "Masculino Open · 8 duplas · R$ 560 · R$ 560 pendente" e a linha "Total · 16 duplas · R$ 1.120 · R$ 1.120 pendente".
    - "Categorias" ("Toque pra gerar a chave, publicar os jogos e lan…", cortado) com o link "Ver todas": cards "Feminino B" ("Grupo + Chaves · Duplas · …", "8/16 duplas · terça, 29/12") e "Masculino Open" ("Chave eliminatória · Dupla…", "8/16 duplas · quarta, 30/12"), cada um com o selo "Inscrições Abertas" e um ⋮.
    - Botão largo bege "Compartilhar inscrições".
  - Sem barra de abas. A bolha do Vel cobre o canto do card "Sobre".
- **Toques:**
  - Compartilhar (topo) e "Compartilhar inscrições" abrem a folha de compartilhar do celular com "Open de Verão — inscrições e chaves: <link público>".
  - ⋮ abre a folha com o nome do torneio e as ações: "Editar torneio" ("Nome, datas, inscrições, premiação, regras.") → 08.3 em modo edição; "Nova categoria" → 08.4; "Ocultar do app" ("Some da listagem; quem tem o link ainda abre.") ou "Tornar visível"; "Duplicar" ("Nova edição com as mesmas categorias e regras."); "Publicar no feed" → Nova publicação (área 11) com o torneio; "Excluir torneio" (vermelho), que pede confirmação: "Some do app, da página pública e do feed, com inscrições e chaves. Fica 7 dias na lixeira: dá pra recuperar em Eventos › Torneios, no fim da lista." (Folha não capturada.)
  - Quadros "INSCRIÇÕES" e "A RECEBER" → aba Inscrições; "JOGOS" → aba Categorias.
  - "+ Inscrever" abre a folha "Inscrever" para a arena inscrever alguém (desligado em torneio encerrado). "Cronograma" abre a folha "Editar cronograma". "Card" → Criar card (área 11) com a arte do torneio. (Folhas não capturadas.)
  - "Cobrar 16 pelo WhatsApp" → aba Inscrições (que abre nas Pendências). "Ver saques ›" → Financeiro, aba Saques. Linha de categoria do financeiro → a categoria (08.7).
  - Card de categoria → a categoria (08.7/08.8). "Ver todas" → aba Categorias. O ⋮ do card (ou segurar o card) abre "Editar", "Mudar formato" e "Excluir" (este pede confirmação).
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/05-torneio-inscricoes-abertas-inteira.jpg) — financeiro, por categoria, categorias e "Compartilhar inscrições".
  - [Aba Inscrições](08-torneios/05-torneio-inscricoes-abertas-inscricoes.jpg) — fileira de chips que rola para o lado: "Pendências · 8" (marcado, ciano claro), "Todos · 16", "Fila", "Recusadas" (cortado na borda). Seção "Pagamento pendente" com "8 inscrições · R$ 1.120,00" e um card por dupla: dois círculos de avatar, os nomes ("Ana Beatriz Ramos e G…", "Carla Menezes e Elisa …", "Renata Bastos e Sofia …", "Daniela Moreira e Edu…", "Bruno Tavares e Diego …"), a categoria e o valor ("Feminino B · pelo link · R$ 140,00"), selo laranja "Pendente" e dois botões bege: "Cobrar" (ícone do WhatsApp) e "Marcar como pago".
  - [Aba Inscrições rolada](08-torneios/05-torneio-inscricoes-abertas-inscricoes-inteira.jpg) — as 8 duplas pendentes: 4 do "Feminino B" e 4 do "Masculino Open" (Bruno Tavares e Diego…, Felipe Andrade e Henri…, Otávio Bastos e Paulo…, William Costa e Yuri A…).
  - [Aba Categorias](08-torneios/05-torneio-inscricoes-abertas-categorias.jpg) — "2 categorias", "Toque pra abrir; segure pra editar ou excluir." e o link "Nova"; os dois cards de categoria (iguais aos da Visão geral) e o botão largo ciano "+ Nova categoria".
  - [Aba Editar](08-torneios/05-torneio-inscricoes-abertas-editar.jpg) — card com quatro linhas com ícone e setinha: "Sobre o campeonato" ("Beach Tennis · Arena Pé na Areia · inscrições até 27/12"), "Inscrições e valores" ("Aberta · Valor fixo · PIX, Dinheiro"), "Premiação e regulamento" ("Nada definido ainda"), "Configurações avançadas" ("Padrão"); card "Visível no app" ("Aparece em Eventos da arena e na busca do Velloo.") com a chave ligada em ciano; "Operadores da mesa" ("Link pra árbitro ou ajudante lançar placar sem l…", cortado) com o link "Novo link" e o texto "Nenhum operador. Você lança tudo por aqui — ou gera um link pra quem estiver na mesa."; começo de "Configurar a mesa" com o aviso laranja-claro "Regras padrão da mesa. Confira e salve antes de gerar o link do operador."
  - [Aba Editar rolada](08-torneios/05-torneio-inscricoes-abertas-editar-inteira.jpg) — o resto da mesa e do torneio:
    - card "Chamadas": chaves ligadas "Avisar os jogadores no app" ("Push para os atletas com a quadra e o horário.") e "Liberar a quadra ao lançar o placar" ("A quadra volta para o rodízio e já puxa o próximo jogo da fila."); "Aquecimento" ("Tempo entre a chamada e o começo do jogo.") com os botões "Sem aquecimento" (marcado, ciano claro), "3 minutos", "5 minutos", "8 minutos", "10 minutos", "15 minutos";
    - card "Fila de jogos" ("As regras que a fila segue para sugerir o próximo jogo. É sugestão: a mesa pode chamar qualquer jogo pronto."): "Descanso entre jogos" ("Sem descanso", "5 minutos", "10 minutos" marcado); "Depois do jogo" (linhas "Quem ganhou descansa" marcada com check ciano, "Quem perdeu fica na quadra", "Sem regra"); "Fim do grupo" ("Última rodada em paralelo", "Jogo que decide sai por último", "Sem regra" marcada); "Entre categorias" ("Fecha o grupo antes de alternar", "Quem joga duas categorias entra primeiro", "Sem regra" marcada); quadro bege "Vale sempre" ("Nenhuma quadra fica parada mais de 5 min com jogo pronto: passou disso, a fila ignora a regra naquela quadra e avisa a mesa.");
    - botão ciano "Salvar regras da mesa";
    - "Financeiro" ("Inscrições: esperado, recebido e em aberto.") com três quadros: "ESPERADO R$ 2.240,00", "RECEBIDO R$ 700,00" (verde), "EM ABERTO R$ 980,00" (laranja);
    - "Histórico" ("Quem fez o quê no torneio.") com o link "Ver"; uma faixa bege "Edição única" e o botão largo bege "Excluir torneio".
- **Toques (aba Editar):** cada linha de cima abre o Novo campeonato em modo edição já no passo certo ("Sobre o campeonato" no 1, "Inscrições e valores" no 3, "Premiação e regulamento" no 4). "Visível no app" mostra/esconde o torneio. "Novo link" abre a folha para criar o link de um operador. As escolhas da mesa marcam na hora, mas só valem depois de "Salvar regras da mesa". "Ver" (Histórico) mostra a lista de quem fez o quê (vira "Atualizar"). "Excluir torneio" pede a mesma confirmação do ⋮.
- **Toques (aba Inscrições):** "Cobrar" abre o WhatsApp da dupla com o valor (só aparece quando há telefone). "Marcar como pago" dá baixa com a data de hoje e mostra "<nome> marcado como pago." Card da inscrição → a categoria dela. Em "Pendências" também aparecem, quando existem, "Aguardando aprovação" (com aprovar/recusar; recusar pede confirmação "Recusar inscrição") e "Fila de espera"; sem nada pendente, "Tudo em dia". "Todos" agrupa por categoria com o link "Abrir".
- **Observações:**
  - Botões "Inscrever" e "Cronograma" cortados ("Inscr…", "Crono…") por falta de espaço na linha de três.
  - Subtítulos cortados com "…": "Toque pra gerar a chave, publicar os jogos e lan…", "Link pra árbitro ou ajudante lançar placar sem l…", "Valem para todas as chamadas e para a fila de jogos dos o…"; formatos das categorias também cortados ("Grupo + Chaves · Duplas · …").
  - No quadro "ESPERADO" da aba Editar o valor quebra em duas linhas ("R$ 2.240," / "00"): o número não cabe.
  - O selo da categoria diz "Inscrições Abertas" (com A maiúsculo), enquanto Eventos diz "Inscrições abertas".
  - **No teste, os números de dinheiro não batem entre abas:** Visão geral diz "RECEBIDO R$ 1.120 de R$ 2.240" e "A RECEBER R$ 1.120"; a aba Editar diz "RECEBIDO R$ 700,00" e "EM ABERTO R$ 980,00" (somando R$ 1.680, não R$ 2.240). R$ 700 é só o Pix do app.
  - As "inscrições" do financeiro (10 + 4 + 2 = 16 pagas) contam cada atleta da dupla, enquanto a aba Inscrições conta duplas (16 no total, 8 pendentes). Na tela parece que tudo foi pago e ainda há 8 pendentes.

### 08.6 Torneio em andamento com a categoria encerrada (Torneio de Natal BT)
![Torneio de Natal BT](08-torneios/06-torneio-encerrado.jpg)

- **Rota técnica:** `TournamentDetail` (`id`)
- **Como se chega:** Eventos › Torneios → card "Torneio de Natal BT".
- **O que aparece (de cima para baixo):** mesmo cabeçalho e abas de 08.5 ("Torneio de Natal BT", compartilhar, ⋮; "Visão geral" marcada). Selo verde com bolinha "Em andamento" e "Beach Tennis"; "20 de dezembro a 21 de dezembro"; "Inscrições até 20 de dezembro" (sem linha de local). Três quadros bege numa linha: "CATEGORIAS 1", "INSCRIÇÕES 8", "PRA APROVAR 0". Botões "+ Inscr…", "Crono…", "Card". Card "Sobre": "Torneio aberto da arena. Premiação para os três primeiros de cada categoria." Seção "Categorias" ("Toque pra gerar a chave, publicar os jogos e lan…", link "Ver todas") com o card "Masculino B" ("Grupo + Chaves · Duplas · Mascul…", "8/8 duplas · lotada · Hoje", selo bege "Encerrada" e ⋮). Botão largo bege "Compartilhar inscrições", com a bolha do Vel por cima da ponta direita.
- **Toques:** iguais aos de 08.5. O card "Masculino B" → a categoria (08.7).
- **Estados capturados:** só este.
- **Observações:**
  - A tela não mostra o financeiro (os quatro números de dinheiro, "Financeiro das inscrições", "Por categoria"): no teste o servidor não respondeu o financeiro deste torneio, e a tela cai no formato antigo de três quadros.
  - Apesar do nome do arquivo, o torneio aparece "Em andamento": a única categoria está "Encerrada", mas o torneio em si não foi encerrado. Em Eventos ele também aparece "Em andamento" (e não "Aguardando encerramento", como outros na mesma situação).
  - Quando o torneio está encerrado, o botão "Inscrever" fica desligado.

### 08.7 Categoria (Masculino B) e as abas Jogos, Chaves, Inscritos, Check-in, Config
![Categoria, aba Jogos](08-torneios/07-categoria-jogos.jpg)

- **Rota técnica:** `CategoryDetail` (`tournamentId`, `categoryId`, opcional `tab` = `games`/`board`/`players`/`checkin`/`config`)
- **Como se chega:** tela do torneio → card da categoria (Visão geral ou aba Categorias); aba Inscrições do torneio → card de uma inscrição; "Por categoria" do financeiro.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar redondo, nome "Masculino B" com "Torneio de Natal BT" embaixo e, à direita, um lápis redondo ("Editar categoria").
  - Linha de situação: selo bege "Encerrada" e "8/8 duplas · lotada · 15/15 jogos".
  - Seletor de cinco abas: "Jogos" (marcada), "Chaves", "Inscritos", "Check-…" (cortado), "Config".
  - Na aba Jogos: chips "Todos" (marcado, ciano claro), "Pendentes", "Em quadra", "Finaliza…" (cortado na borda; é "Finalizados").
  - Os jogos agrupados por fase. "Grupo A" com "6 de 6 com placar". Cada jogo é um card branco: "JOGO 1" e a data/hora ("19/12, 23:08") à esquerda, selo à direita ("W.O." laranja ou "Finalizado" bege); duas faixas bege, uma por dupla, com os dois nomes e o placar grande à direita, separadas por um "x" num círculo branco. A dupla vencedora tem nomes em negrito, placar ciano e um traço ciano na borda esquerda (ex.: "Bruno Lima / Caio Almeida 0" × "Lucas Almeida / Mateus Costa 6", W.O.).
  - Rodapé fixo: botão largo ciano "Ver jogos" e, ao lado, um quadrado branco com ⋮ ("Mais ações").
- **Toques:**
  - Lápis → Nova categoria (08.4) em modo edição.
  - Chips filtram os jogos. Tocar um jogo abre a folha do jogo, com "Lançar placar"/"Corrigir placar" (a correção pede o motivo), "Chamar pra quadra"/"Trocar de quadra", "Agendar jogo" (dia, hora e quadra) e "Dar W.O." (não capturada). Com a categoria encerrada, os jogos são só leitura.
  - O botão principal muda com a situação da categoria: "Abrir inscrições" → "Gerar jogos" → "Publicar chaves" → "Lançar placares" → "Ver jogos" (encerrada; leva para a aba Jogos). Quando o último jogo é lançado e falta encerrar, ele vira "Encerrar categoria".
  - ⋮ abre a folha "Mais ações" (não capturada). Nesta categoria encerrada ela traz "Publicar pódio" ("Foto dos campeões com o pódio, no feed e no Instagram", que leva à Nova publicação com o pódio), "Reabrir inscrições" ("Desfaz o encerramento") e "Editar categoria" ("Formato, placar, vagas, datas, premiação"). Em outras situações aparecem "Encerrar sem jogar", "Cancelar jogos gerados", "Encerrar categoria", "Alterar formato dos jogos", mover dupla de grupo e "Aplicar W.O. nos ausentes". Ações que apagam pedem confirmação.
- **Estados capturados:**
  - [Aba Jogos rolada até o fim](08-torneios/07-categoria-jogos-inteira.jpg) — os 15 jogos: "Grupo A" (jogos 1 a 6), "Grupo B" (jogos 7 a 12, com Diego Martins/Enzo Moura, Felipe Martins/Gabriel Rocha, Nicolas Pires/Otavio Prado, Pedro Prado/Rafael Mello), "Semi" (2 de 2: Lucas/Mateus 6 × 4 Felipe/Gabriel; Diego/Enzo 6 × 4 Bruno/Caio) e "Final" (1 de 1: "Lucas Almeida / Mateus Costa 6" × "Diego Martins / Enzo Moura 3"). No fim, em cinza: "Categoria encerrada: os jogos são só leitura."
  - [Aba Chaves](08-torneios/07-categoria-jogos-chaves.jpg) — título "Chaves", "15 de 15 jogos" e o link ciano "Card"; um card que navega pelas fases com "‹ Semi" à esquerda, "Final" no meio ("1 jogo · 3/3") e "›" à direita; embaixo, o card do jogo 15 (a final, "Finalizado", Lucas Almeida/Mateus Costa 6 × 3 Diego Martins/Enzo Moura). As setas trocam de fase; "Card" → Criar card (área 11) com a chave.
  - [Aba Inscritos](08-torneios/07-categoria-jogos-inscritos.jpg) — quatro quadros bege: "8/8 Inscritos", "0 Fila", "0 Aprovar", "6 A pagar" (laranja); aviso laranja "Categoria lotada (8/8 duplas). Nova inscrição entra na fila de espera."; "Inscritos" com "Categoria encerrada"; lista num card branco, cada linha com avatar, "Bruno Lima & Caio Almeida", "pelo link" e o selo "Pendente" (laranja).
  - [Aba Inscritos rolada](08-torneios/07-categoria-jogos-inscritos-inteira.jpg) — as 8 duplas: 6 "Pendente" e as 2 últimas ("Nicolas Pires & Otavio Prado", "Pedro Prado & Rafael Mello") com selo verde "Pago". Tocar uma dupla abre a folha da inscrição (forma de pagamento "Pix"/"Dinheiro"/"Cartão", "Dupla toda paga", "Dupla isenta", "Mudar de categoria", "Remover inscrição"; não capturada). Com a categoria aberta, aparece o link "Adicionar".
  - [Aba Check-in](08-torneios/07-categoria-jogos-check-in.jpg) — três quadros "0 Presentes", "0 Ausentes", "16 Sem check-in"; "Check-in" com "Um por jogador — em duplas basta um faltar pra dupla per…" (cortado; termina em "perder por W.O."); uma linha por jogador (avatar, nome e, no parceiro, "Dupla de Bruno …") com dois botões bege "Presente" e "Ausente". Os botões marcam a presença; nesta categoria encerrada ficam desligados.
  - [Aba Config](08-torneios/07-categoria-jogos-config.jpg) — "Configuração", "Como a categoria foi montada" e o link "Editar"; tabela: "Formato — Grupo + Chaves · Duplas", "Naipe · nível — Masculino · B", "Placar — 1 set · 6 games com tie-break", "Vagas — 8/8 duplas · lotada", "Duplas — Fixas", "Gênero — Categoria masculina: só aceita homens.", "Grupos — 2 grupos · 2 classificam", "Inscrições até — —", "Jogos — 21/12 a 21/12"; botão largo bege "Editar categoria". "Editar" e "Editar categoria" → 08.4 em modo edição.
- **Observações:**
  - A aba "Check-in" aparece cortada ("Check-…") no seletor.
  - Na categoria encerrada, a aba Inscritos ainda diz "Categoria lotada (8/8 duplas). Nova inscrição entra na fila de espera.", o que não faz sentido depois do encerramento.
  - **Datas que não batem no teste:** os jogos mostram "19/12, 23:08" (hora em que a chave foi gerada no servidor de teste), a Config diz "Jogos 21/12 a 21/12" e o torneio diz "20 de dezembro a 21 de dezembro".
  - O nome do formato muda de tela para tela: "Grupo + Chaves" aqui e no torneio, "Grupos + Mata-mata" no passo 2 da Nova categoria.
  - Com o botão principal "Ver jogos" já na aba Jogos, tocar nele não muda nada.

### 08.8 Categoria com inscrições abertas (antes de gerar os jogos)
![Categoria com inscrições abertas](08-torneios/08-categoria-inscricoes-abertas.jpg)

- **Rota técnica:** `CategoryDetail` (`tournamentId`, `categoryId`)
- **Como se chega:** torneio com inscrições abertas (08.5, "Open de Verão") → aba "Categorias" → categoria "Feminino B".
- **O que aparece (de cima para baixo):** mesma estrutura da Categoria (08.7). O que muda:
  - cabeçalho "Feminino B" com "Open de Verão" embaixo, lápis à direita;
  - etiqueta ciano clara "Inscrições Abertas" e, ao lado, "8/16 duplas" (inscritas / vagas);
  - abas "Jogos" (marcada) · "Chaves" · "Inscritos" · "Check-..." (cortado, é "Check-in") · "Config";
  - no meio, um círculo ciano claro com o ícone de placar, o título "Jogos ainda não gerados", o texto "Todo mundo inscrito? Gere os jogos e comece." e um botão ciano "Gerar jogos";
  - rodapé fixo: botão largo ciano "Gerar jogos" e, ao lado, um quadrado branco com "⋮".
- **Toques:**
  - "Gerar jogos" (o do meio ou o do rodapé): se a categoria precisa de ajuste (grupos ou cabeças de chave), sobe uma folha "Formato dos grupos" / "Cabeças de chave" / "Gerar jogos" com o número de inscritos, "Grupos", "Classificam por grupo", "Vão pra consolação (por grupo)" e o botão "Gerar jogos" (ou "Sortear com N cabeças" / "Sortear sem cabeças"). Senão pede confirmação: "Gerar jogos — Encerra as inscrições e sorteia a chave com N inscritos." ("Voltar" / "Gerar"). Ao gerar, aparece "Jogos gerados. Confira a chave e publique para os jogadores verem." e a categoria passa para o estado de 08.9.
  - Se faltam inscritos, o botão fica apagado e o texto do meio troca pelo motivo.
  - "⋮" abre a folha "Mais ações" com "Encerrar sem jogar" ("A categoria fica encerrada, ninguém joga"; pede confirmação em vermelho) e "Editar categoria" ("Formato, placar, vagas, datas, premiação").
  - Lápis → Nova categoria (08.4) em modo de edição. As outras abas: ver 08.7.
- **Estados capturados:** só este (aba Jogos vazia).
- **Observações:** a aba "Check-in" aparece cortada como "Check-..." porque as cinco abas não cabem na largura.

### 08.9 Categoria com jogos gerados (chave ainda não publicada)
![Categoria com jogos gerados](08-torneios/09-categoria-jogos-gerados.jpg)

- **Rota técnica:** `CategoryDetail` (`tournamentId`, `categoryId`)
- **Como se chega:** torneio "Padel por Fases" → aba "Categorias" → "Livre"; ou logo depois de tocar "Gerar jogos" (08.8).
- **O que aparece (de cima para baixo):** mesma estrutura da Categoria (08.7). O que muda:
  - cabeçalho "Livre" com "Padel por Fases" embaixo;
  - etiqueta laranja clara "Chaves Geradas" e "8 inscritos · 12/15 jogos";
  - abas "Jogos" (marcada) · "Chaves" · "Inscritos" · "Check-..." · "Config";
  - fileira de filtros em pílula, que rola para o lado: "Todos" (marcado, fundo `#E3F5F8` e borda ciano), "Pendentes", "Em quadra", "Finalizados" (cortado na borda);
  - "Grupo A" com "5 de 6 com placar · 1 set" e um card branco com os jogos um embaixo do outro. Cada jogo: "JOGO 1" + data e hora ("19/12, 23:13") ou "Sem horário", etiqueta de situação à direita ("Finalizado" ou "Agendado") e "⋮"; embaixo, as duas duplas em faixas bege, uma sobre a outra, com um "x" num círculo entre elas. A dupla que venceu fica em negrito, com fundo um pouco mais escuro, um traço ciano na borda esquerda e o placar em ciano ("6"); a outra fica com o placar cinza ("3"). Jogo sem placar mostra o botão bege "Lançar placar" (ícone de placar) embaixo das duplas (no JOGO 2: "Davi Ramos / Leo Ramos" x "Elisa Duarte / Fernanda Campos").
  - rolando: "Grupo B" ("6 de 6 com placar · 1 set", JOGOS 7 a 12, todos 6 a 3); "Semi" ("1 de 2 com placar · Melhor de 3") com o JOGO 13 em três sets ("6 3 10" contra "3 6 8") e o JOGO 14 "Agendado"; "Final" ("0 de 1 com placar · Melhor de 3") com o JOGO 15 entre "Venc. jogo 13" e "Venc. jogo 14";
  - no fim, em cinza: "Toque no ⋮ do jogo pra chamar pra quadra, agendar ou dar W.O.";
  - rodapé fixo: botão ciano "Publicar chaves" e o quadrado "⋮".
- **Toques:**
  - "Publicar chaves" pede confirmação: "Publicar as chaves? Os jogadores recebem o aviso e a chave vai pro feed." ("Voltar" / "Publicar chaves").
  - "⋮" do rodapé abre "Mais ações": "Cancelar jogos gerados" ("Apaga a chave; as inscrições ficam"), "Reabrir inscrições" ("Volta a aceitar inscritos"), "Alterar formato dos jogos" ("A partir de uma fase; os jogos lançados não mudam", quando ainda há fase com jogo) e "Editar categoria".
  - "Lançar placar" abre a folha de placar, set a set.
  - "⋮" de um jogo (ou tocar no jogo) abre a folha do jogo: "Lançar placar" (ou "Corrigir placar", que pede o motivo), "Chamar pra quadra" (lista as quadras com o que tem nelas agora), "Agendar" (dia, hora e quadra) e "Dar W.O." ("Quem compareceu leva o jogo", com opção de W.O. duplo).
  - Filtros mostram só os jogos daquela situação; com nenhum, aparece "Nenhum jogo neste filtro".
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/09-categoria-jogos-gerados-inteira.jpg) — Grupo A, Grupo B, Semi e Final inteiros, a frase do ⋮ e o rodapé.
- **Observações:**
  - O "1 set" e o "Melhor de 3" ao lado de cada fase aparecem porque este torneio muda o formato do placar a partir da Semi.
  - No teste, a Semi está estranha: o JOGO 13 está "Finalizado" mas um dos lados ainda aparece como "1º Grupo A" (o Grupo A tem um jogo sem placar, então o 1º ainda não está definido); e no JOGO 14 só um lado tem nome ("Yuri Castro / Arthur Barros") e o outro é "2º Grupo A". É dado do servidor de teste.
  - Na imagem inteira, a bolha do Vel cobre o fim da frase "...agendar ou dar W.O.".

### 08.10 Categoria com consolação (aba Chaves)
![Categoria com consolação](08-torneios/10-categoria-consolacao.jpg)

- **Rota técnica:** `CategoryDetail` (`tournamentId`, `categoryId`, `tab: 'board'`)
- **Como se chega:** torneio "Copa de Verão BT" → "Categorias" → "Livre" → aba "Chaves"; depois as setas do seletor de fases até "Consolação".
- **O que aparece (de cima para baixo):** mesma estrutura da Categoria (08.7), aberta na aba "Chaves". O que muda:
  - cabeçalho "Livre" / "Copa de Verão BT"; etiqueta cinza "Encerrada" e "8 inscritos · 17/18 jogos";
  - título "Chaves" com "17 de 18 jogos" e, à direita, o link ciano "Card";
  - seletor de fases num card branco: seta "<" com "Final" embaixo (a fase anterior), no meio "Consolação" em laranja e "3 jogos · 4/4" (3 jogos nesta fase; é a 4ª de 4 fases), seta ">" à direita;
  - texto cinza: "Quem caiu da chave principal segue jogando aqui. Os resultados não mudam a chave principal.";
  - "SEMI": JOGO 16 ("Diego Martins / Enzo Moura" 6 x 4 "Nicolas Pires / Otavio Prado") e JOGO 17 ("Felipe Martins / Gabriel Rocha" 6 x 4 "Pedro Prado / Rafael Mello"), todos "19/12, 23:09" e "Finalizado";
  - rolando, "FINAL": JOGO 18, "Diego Martins / Enzo Moura" 6 x 3 "Felipe Martins / Gabriel Rocha";
  - rodapé fixo: botão ciano "Ver jogos" e o quadrado "⋮".
- **Toques:**
  - Setas do seletor trocam de fase (grupos → mata-mata → consolação); o nome embaixo da seta diz qual é a vizinha.
  - "Card" abre Criar card (área 11) com a classificação da categoria.
  - "Ver jogos" leva para a aba "Jogos".
  - "⋮" do rodapé: "Publicar pódio" ("Foto dos campeões com o pódio, no feed e no Instagram", abre Nova publicação no momento "pódio"), "Reabrir inscrições" ("Desfaz o encerramento") e "Editar categoria".
  - Categoria encerrada: os jogos são só leitura (tocar não abre nada).
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/10-categoria-consolacao-inteira.jpg) — Semi e Final da consolação inteiras.
- **Observações:**
  - No teste a categoria está "Encerrada" com "17/18 jogos": um jogo da chave principal ficou sem placar.
  - Possível bug: a seta ">" aparece mesmo na última fase (4/4), sem nome embaixo; pelo código ela deveria ficar invisível quando não há fase seguinte.

### 08.11 Categoria por equipes
![Categoria por equipes](08-torneios/11-categoria-equipes.jpg)

- **Rota técnica:** `CategoryDetail` (`tournamentId`, `categoryId`)
- **Como se chega:** torneio "Interclubes por Equipes" → "Categorias" → "Equipes Livre".
- **O que aparece (de cima para baixo):** mesma estrutura da Categoria (08.7), com estas diferenças:
  - cabeçalho "Equipes Livre" / "Interclubes por Equipes"; etiqueta "Encerrada" e "24 inscritos · 5/6 jogos · 1 em quadra";
  - só quatro abas: "Jogos" (marcada) · "Chaves" · "Equipes" · "Config" (a aba "Inscritos" vira "Equipes" e não existe "Check-in");
  - filtros "Todos" (marcado) · "Pendentes" · "Em quadra" · "Finaliza…" (cortado);
  - "Grupo A" com "5 de 6 com placar" e um card com os confrontos: cada um tem "JOGO N", data ("19/12, 23:13") ou "Sem horário", etiqueta de situação, os dois times em faixas bege ("Time A" x "Time B", só o nome, sem placar na faixa) e, embaixo, à esquerda, o placar do confronto em negrito pequeno ("2-1" = partidas ganhas);
  - o JOGO 4 ("Time B" x "Time C", "0-1") tem a etiqueta "Em quadra" ciano clara com bolinha;
  - no fim, "Categoria encerrada: os jogos são só leitura.";
  - rodapé: "Ver jogos" e "⋮".
- **Toques:** com a categoria aberta, tocar no confronto abre "Partidas do confronto" (placar partida a partida, e as duplas de cada partida quando a escalação é por jogo) e o W.O. é dado por partida; encerrada, só leitura. A aba "Equipes" mostra os times e os jogadores de cada um (não capturada). "⋮" e "Ver jogos" como em 08.10.
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/11-categoria-equipes-inteira.jpg) — os seis confrontos (Time A, B, C, D, todos contra todos), quase todos "2-1".
- **Observações:**
  - No teste a categoria está "Encerrada" mas o JOGO 4 continua "Em quadra" com "0-1" (por isso "1 em quadra" no topo). É dado do servidor de teste.
  - Nos confrontos, o time vencedor não fica destacado (sem negrito nem traço ciano), diferente dos jogos de dupla; só o "2-1" embaixo diz quem ganhou.

### 08.12 Categoria Rei da quadra
![Categoria Rei da quadra](08-torneios/12-categoria-rei-da-quadra.jpg)

- **Rota técnica:** `CategoryDetail` (`tournamentId`, `categoryId`)
- **Como se chega:** torneio "Rei da Quadra Pickleball" → "Categorias" → "Livre".
- **O que aparece (de cima para baixo):** mesma estrutura da Categoria (08.7). O que muda:
  - cabeçalho "Livre" / "Rei da Quadra Pickleball"; etiqueta "Encerrada" e "4 inscritos · 6/6 jogos";
  - abas "Jogos" (marcada) · "Chaves" · "Inscritos" · "Check-..." · "Config";
  - logo abaixo das abas, uma faixa bege "Rodada 3 de 3" (é a rodada da vez; aparece só nos formatos de rodada que se monta na hora, Rei da quadra e Mexicano);
  - filtros "Todos" · "Pendentes" · "Em quadra" · "Finaliza…";
  - "Rodada 1", "Rodada 2", "Rodada 3", cada uma com "2 de 2 com placar" e dois jogos. O cabeçalho do jogo traz a quadra: "19/12, 23:10 · Quadra 1", "· Quadra 2". Placar em pontos de pickleball: 11 x 9 (vencedor em ciano, com o traço na borda);
  - no fim, "Categoria encerrada: os jogos são só leitura.";
  - rodapé: "Ver jogos" e "⋮".
- **Toques:** como em 08.10. Com a categoria rodando, a faixa da rodada mostra quem folga ("Folga: …") e o botão "Fechar rodada e gerar próxima" (ou "Fechar a última rodada"), que pede confirmação: "Fechar a rodada? — Jogo sem placar fica como não jogado (sem pontos para ninguém)." Na última, aparece "Todas as rodadas jogadas: encerre a categoria." (não capturado).
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/12-categoria-rei-da-quadra-inteira.jpg) — as três rodadas, seis jogos.
- **Observações:** no Rei da quadra quem vence sobe de quadra e quem perde desce, e a vitória vale mais nas quadras de cima; o campeão sai pela tabela ou pela quadra 1. O "4 inscritos" conta duplas (são 8 jogadores).

### 08.13 Jogo rápido (criar)
![Jogo rápido](08-torneios/13-jogo-rapido.jpg)

- **Rota técnica:** `QuickTournament` (param opcional `sport`)
- **Como se chega:** Novo torneio (08.2) → escolher o esporte → "Jogo rápido" ("Torneio de um dia: nome, data, formato e jogadores em uma tela.").
- **O que aparece (de cima para baixo):**
  - cabeçalho com "X" redondo à esquerda e o título "JOGO RÁPIDO" (caixa alta);
  - capa: retângulo azul-petróleo escuro em degradê com o logo "velloo" branco e a pílula escura "Adicionar capa" no canto de baixo;
  - "Nome do torneio": campo já preenchido com um nome sugerido, "Super 8 segunda à noite" (formato + dia + período; acompanha as escolhas de baixo até a pessoa digitar);
  - "Esporte": pílulas "Beach Tennis" (marcada, fundo `#E3F5F8` com borda ciano), "Padel", "Tênis", "Pickleball";
  - "Data e horário": quadradinho "Outra" (ícone de calendário) e uma fileira que rola para o lado com os dias, "SEG 21 dez" (marcado) até "DOM 10 jan"; pílulas de hora "08:00", "09:00", "10:00", "14:00", "17:00", "18:00", "19:00", "20:00", "21:00" (rolam para o lado) e o campo "Outro horário" com ícone de relógio;
  - rolando (ver tela inteira):
    - "Tipo": dois cartões de escolha, "Individual — dupla nova a cada rodada" (marcado) e "Duplas fixas — a dupla joga junta";
    - "Formato": oito cartões em duas colunas, "Super 8 — 8 jogadores · 7 jogos cada" (marcado), "Super 10 — 10 jogadores · 8 jogos cada", "Super 12 — 12 jogadores · 11 jogos cada", "Super 16 — 16 jogadores · 15 jogos cada", "Super X — Quantos jogadores quiser (par, 4 ou mais)", "Todos contra todos — Cada um enfrenta todos os outros, uma vez", "Fase de grupos — Grupos e depois mata-mata", "Mata-mata — Quem perde está fora";
    - caixa ciano clara "ⓘ Como funciona": "Cada jogador joga com todos os outros em 7 rodadas, 2 jogos ao mesmo tempo. Quem tiver mais vitórias no fim vence.";
    - "Quem lança os resultados": "Qualquer participante — cada um lança o placar do próprio jogo" (marcado) / "Só a arena (organizadora) — ninguém mais mexe na tabela";
    - "Quem vence o torneio": "Vitórias — mais jogos ganhos" (marcado) / "Games — conta cada game"; caixa "Exemplo · vitórias" com "6-2 · 6-4 · 3-6", "2 vitórias" e "Duas vitórias em três jogos. O saldo (+5) só desempata."; "Desempate" com as pílulas "Saldo de games" (marcada) e "Confronto direto";
    - "Placar de cada jogo · beach tennis": "Set até 6 — Set até 6 · tie-break no 6–6" (marcado, com as pílulas "Com vantagem" (marcada) / "Sem vantagem"), "Set curto até 4 — Set curto até 4 · tie-break no 4–4", "Até 6 sem tie-break — sem vantagem; quem chegar a 6 leva, o 6-5 fecha", "Melhor de 7 games — mais rápido, bom para muitas rodadas", "Melhor de 9 games — os 9 games são jogados: 9-0, 7-2, 5-4", "Outro — você escolhe quantos games; o placar soma esse número";
    - "Quando começa" ("Marque com antecedência para ir chamando a galera até o dia."): "Lista fechada — Você já tem todo mundo: cria o torneio e gera a chave." (marcado) / "Marcar para depois — Cria o torneio com quem já está na lista; você adiciona gente e gera a chave quando quiser.";
    - "Jogadores (0 / 8)": busca "Pesquisar jogador"; "Pessoa nova" com os campos "Nome" e "WhatsApp", a nota "Quem ainda não é cliente: com o WhatsApp, vira cliente da arena." e o botão bege "+ Adicionar"; "Clientes recentes": fileira de avatares redondos com o primeiro nome (Thiago, Rodrigo, Igor, Paula, Ana… rola para o lado); "Faltam 8 jogadores para fechar o Super 8";
    - "Selecionados (0)" com "Ninguém ainda. Busque um cliente, escolha dos contatos ou cadastre uma pessoa nova.";
    - "Observações (opcional)" (exemplo "Regras da casa, quadra, o que levar…");
    - dois cards com chave liga/desliga (desligadas): "Reservar quadra — Bloqueia o horário na agenda como evento do torneio." e "Publicar no feed — Sai um card "restam N vagas" no feed dos jogadores. Desligado, o torneio aparece só no perfil da arena.";
  - rodapé fixo: botão ciano largo "Criar torneio" e, embaixo, o resumo cinza "Super 8 · 21/12 às 18:30".
- **Toques:**
  - "X" fecha sem criar. "Adicionar capa" abre a galeria (vira "Trocar capa").
  - Esporte troca os nomes dos formatos: no padel os "Super" viram "Americano"; no tênis e no pickleball, "Duplas rotativas". O título do placar muda para o esporte.
  - "Outra" abre o calendário; dia e hora marcam a data; "Outro horário" aceita hora digitada. Sem escolher, vale a hora sugerida (18:30 na captura).
  - "Duplas fixas" abre a escolha "Eu monto as duplas" / "Sorteio na hora", com a explicação de cada uma.
  - Cada formato troca o texto do "Como funciona" e o número de jogadores pedido.
  - Avatar de cliente recente ou resultado da busca entra em "Selecionados"; "Adicionar" cadastra a pessoa nova como cliente.
  - "Reservar quadra" ligado mostra as quadras para escolher e "Quantidade de horários" (1 a 6). "Publicar no feed" ligado mostra "Permitir inscrição pelo app", "Mostrar quem já está inscrito" e, no Super X, "Limite de vagas".
  - "Marcar para depois" troca o botão para "Agendar torneio".
  - "Criar torneio" cria e abre o torneio (08.14), com o aviso "Torneio criado! Agora é só gerar a chave." (ou "...publicado no feed dos jogadores.", ou "Torneio agendado! Agora é só ir adicionando a galera."). Se a quadra não puder ser reservada: "Torneio criado, mas a quadra não pôde ser reservada. Reserve pela agenda."
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/13-jogo-rapido-inteira.jpg) — o formulário inteiro com as escolhas padrão.
- **Observações:** o nome sugerido aparece em letra escura, como se já tivesse sido digitado (o exemplo de verdade do campo é "Ex.: Super 8 de terça"). Se o esporte escolhido antes não tiver ranking, a tela pula direto para Novo campeonato (08.3). Na fileira de clientes recentes, o avatar de "Igor" sai menor e mais alto que os outros.

### 08.14 Jogo rápido Super 8 (torneio encerrado)
![Super 8 da Tarde](08-torneios/14-jogo-rapido-super-8.jpg)

- **Rota técnica:** `QuickTournamentDetail` (`id`)
- **Como se chega:** Eventos → Torneios (08.1) → card do jogo rápido; também pela Home, pela aba Agora, pela Busca, pela aba Arena, pela liga e pelo ranking. Logo depois de "Criar torneio" (08.13) abre esta tela. Um torneio de campeonato que é jogo rápido também é redirecionado para cá.
- **O que aparece (de cima para baixo):**
  - cabeçalho: voltar, o nome "Super 8 da Tarde" e três botões redondos (lápis "Editar", compartilhar, imagem "Card");
  - capa: retângulo petróleo com o logo "velloo" (sem capa própria);
  - card branco de resumo: etiqueta "Encerrada" + "Super 8 · Individual"; "Hoje · 13:21 · Beach Tennis"; em cinza "Set até 6 · tie-break no 6–6"; "**8** / 8 inscritos" e "**14** / 14 jogos";
  - abas "Jogos" · "Histórico" · "Pódio" · "Inscritos". Torneio encerrado abre direto no "Pódio";
  - card "FINAL" com a etiqueta "encerrado": pódio de degraus, com avatar e nome em cima de cada um: no meio, troféu dourado, "Felipe Martins" no degrau amarelo alto "1º — 7V · +15"; à esquerda "Gabriel Rocha" no degrau cinza "2º — 3V · -1"; à direita "Caio Almeida" no degrau laranja "3º — 3V · -2";
  - texto cinza: "Classificação por vitórias; o desempate é o saldo de games. Cada linha mostra vitórias e saldo.";
  - rolando: do 4º em diante, um card por pessoa com a posição num círculo bege, avatar, nome e uma pílula com vitórias e saldo: "4 Diego Martins 3V · -2", "5 Hugo Costa 3V · -2", "6 Igor Ferreira 3V · -2", "7 Bruno Lima 3V · -3", "8 Enzo Moura 3V · -3".
  Sem barra de abas e sem rodapé (o torneio está encerrado).
- **Toques:**
  - Lápis sobe a folha "Editar torneio" ("Nome, data, capa e observações"): "Nome", data, "Hora", "Observações", "Salvar" e "Apagar torneio" (se for etapa de liga, avisa e oferece abrir a liga).
  - Compartilhar abre a folha do sistema com "Super 8 da Tarde — acompanhe a chave e os resultados:" e o link público do torneio.
  - "Card" abre Criar card (área 11) com o torneio e a classificação.
  - Abas trocam o conteúdo (estados abaixo). Inscrito com conta → perfil do jogador.
  - Com o torneio rodando aparece um rodapé fixo: "Gerar chave" (antes da chave) ou "Encerrar torneio" + "Compartilhar"; em cada jogo, "Chamar pra quadra" e o placar (não capturado).
- **Estados capturados:**
  - [Tela inteira (Pódio)](08-torneios/14-jogo-rapido-super-8-inteira.jpg) — pódio e a lista do 4º ao 8º.
  - [Histórico](08-torneios/14-jogo-rapido-super-8-historico.jpg) — "Rodada 1" ("2 de 2 com placar") com cards "JOGO 1" e "JOGO 2". Cada lado do jogo tem dois avatares encostados e os nomes da dupla da rodada ("Hugo Costa / Caio Almeida"); a dupla que venceu fica em faixa bege com o traço ciano, um check verde num circulinho e o placar em negrito ("6"); a outra fica sem faixa, com o placar cinza ("4").
  - [Histórico rolado até o fim](08-torneios/14-jogo-rapido-super-8-historico-inteira.jpg) — as 7 rodadas, 14 jogos, todos 6-4 (o último 6-3).
  - [Pódio](08-torneios/14-jogo-rapido-super-8-podio.jpg) — igual à tela de abertura.
  - [Pódio rolado até o fim](08-torneios/14-jogo-rapido-super-8-podio-inteira.jpg) — igual à tela inteira.
  - [Inscritos](08-torneios/14-jogo-rapido-super-8-inscritos.jpg) — título "Inscritos" com "Torneio encerrado" e um card branco com uma linha por pessoa: avatar, nome e a situação do pagamento em cinza ("Isento").
  - [Inscritos rolado até o fim](08-torneios/14-jogo-rapido-super-8-inscritos-inteira.jpg) — oito pessoas: Bruno Lima, Caio Almeida, Diego Martins, Enzo Moura, Felipe Martins, Gabriel Rocha ("Isento"), Hugo Costa e Igor Ferreira ("Pagamento pendente").
- **Observações:**
  - A aba "Jogos" não foi capturada (no torneio encerrado ela mostra a rodada escolhida, com setas para trocar de rodada, e a classificação parcial embaixo).
  - No Histórico, nomes longos de dupla saem cortados com "…" ("Diego Martins / Gabriel Ro…", "Felipe Mar…").
  - Na tela de abertura, o card do 4º lugar fica cortado pela barra do iPhone embaixo.

### 08.15 Jogo rápido Mexicano (torneio encerrado)
![Mexicano de Padel](08-torneios/15-jogo-rapido-mexicano.jpg)

- **Rota técnica:** `QuickTournamentDetail` (`id`)
- **Como se chega:** Eventos → Torneios (08.1) → card "Mexicano de Padel".
- **O que aparece (de cima para baixo):** mesma estrutura do Super 8 (08.14). O que muda:
  - título "Mexicano de Padel";
  - card de resumo: "Encerrada" + "Mexicano · Individual"; "Ontem · 23:09 · Padel"; em cinza "Jogo de 24 pontos · o placar soma 24 · empate vale"; as observações do torneio, "Torneio aberto da arena. Premiação para os três primeiros de cada categoria."; "**9** inscritos" (sem limite de vagas) e "**6** / 6 jogos";
  - abre no "Pódio": "FINAL" / "encerrado"; "Felipe Martins" no 1º ("3V · +6"), "Joao Pires" no 2º ("1V · +2"), "Enzo Moura" no 3º ("2V · +2");
  - "Classificação por vitórias; o desempate é o saldo de games. Cada linha mostra vitórias e saldo.";
  - rolando: "4 Hugo Costa 2V · +2", "5 Bruno Lima 1V · 0", "6 Caio Almeida 1V · -2", "7 Gabriel Rocha 1V · -2", "8 Igor Ferreira 1V · -2", "9 Diego Martins 0V · -6".
- **Toques:** os mesmos do Super 8 (08.14).
- **Estados capturados:**
  - [Rolada até o fim](08-torneios/15-jogo-rapido-mexicano-inteira.jpg) — pódio e a lista do 4º ao 9º.
- **Observações:**
  - No Mexicano cada um joga por si e a pontuação monta as duplas de cada rodada; com 9 inscritos, um folga a cada rodada. O Mexicano não aparece entre os formatos da tela Jogo rápido (08.13); no Club ele existe como formato de categoria e de jogo aberto do padel.
  - Possível bug (ou regra mal explicada): o 2º lugar, "Joao Pires", tem "1V · +2", menos vitórias que o 3º ("Enzo Moura", 2V) e o 4º ("Hugo Costa", 2V), apesar do texto "Classificação por vitórias". Ou a ordem segue outra conta (pontos somados) e o texto está errado, ou a ordem está errada.
  - Só as abas "Pódio" foram capturadas neste torneio.

---

## 09 · Ligas

Onde o gestor cuida das ligas: a aba Ligas de Eventos (lista com o resumo de cada liga), a tela da liga com as suas oito abas (Resumo, Etapas, Ranking, Pendências, Atletas, Arenas, Financeiro, Configurações), o passo a passo de Nova liga e a tela em que a arena cola o convite para virar sede de uma liga de outra arena. Liga é um circuito de etapas (cada etapa é um torneio) com ranking acumulado por categoria; pode ser só da arena ou entre arenas.

### 09.1 Eventos › Ligas
![Eventos, aba Ligas](09-ligas/01-eventos-ligas.jpg)

- **Rota técnica:** `Events` (aba `leagues`)
- **Como se chega:** aba **Eventos** da barra de baixo → segmento "Ligas".
- **O que aparece (de cima para baixo):**
  - Cabeçalho da aba: círculo vazio da arena à esquerda, título "Eventos" e "Torneios, ligas e rankings"; à direita três botões redondos: "+", conversa e sino.
  - Seletor de três posições "Torneios · Ligas · Rankings", com "Ligas" marcado (placa branca).
  - Barra recolhida "Filtros  Todas · 2" com seta para baixo.
  - Um card por liga. No topo do card, uma faixa com a cor da liga (aqui, degradê ciano → petróleo) com uma coroa de louros grande e apagada à direita e um selinho branco redondo com louros no canto esquerdo; uma linha fina da mesma cor separa a faixa do corpo branco. No corpo:
    - "Liga Pé na Areia" com o selo verde "Ativa"; "Beach Tennis · 1 etapa · 1ª etapa em andamento"; "Próxima rodada: **Masculino C · seg 21/12**"; link ciano "Ver resumo".
    - "Liga Velloo de Verão" com "Ativa"; "Beach Tennis · 2 etapas · 8 categorias"; "1 arena participando"; "Ver resumo".
  - Texto cinza centralizado: "Liga que começou fora do Velloo? Crie aqui e, na aba Ranking da liga, toque em Importar ranking para colar o ranking do Letzplay ou da planilha."
  - Botão bege em pílula "Recebi um convite para ser sede".
  - Barra de abas com "Eventos" aceso.
- **Toques:**
  - Card da liga → tela da liga (09.2), na aba Resumo.
  - "Ver resumo" abre o card ali mesmo (vira "Fechar resumo"): descrição da liga, "Etapas da temporada" com bolinhas numeradas em linha (concluída, em andamento, próxima), números ("categorias", "arenas sede", "da 1ª etapa"), o quadro "Próxima rodada" com o botão "Ver inscritos" (abre a categoria da rodada) e "Líderes por categoria" com "Ver os N rankings" (abre a liga na aba Ranking). Não capturado.
  - "Filtros" abre a escolha de "Situação": "Todas", "Ativas", "Rascunho", "Encerradas" (só aparecem as que têm liga), cada uma com a contagem.
  - "+" do cabeçalho (rótulo "Nova liga") → escolha do esporte e depois Nova liga (09.3).
  - "Recebi um convite para ser sede" → Convite para ser sede (09.4).
  - Com liga excluída nos últimos 7 dias, aparece no fim o link "1 liga excluída · recuperar", que abre a lixeira.
- **Estados capturados:**
  - [Rolada até o fim](09-ligas/01-eventos-ligas-inteira.jpg) — a lista é curta: depois do segundo card vêm o texto do Letzplay e o botão "Recebi um convite para ser sede"; o resto da imagem é chão bege vazio.
- **Observações:** sem nenhuma liga, a tela mostra "Nenhuma liga" com o texto "Circuito de etapas com ranking acumulado por categoria. Crie aqui e administre tudo: etapas, ranking, calendário e a marca da liga.", o botão "Nova liga" e o "Recebi um convite para ser sede" (não capturado). A bolha do Vel cobre o canto do segundo card.

### 09.2 Liga (Liga Velloo de Verão)
![Liga, aba Resumo](09-ligas/02-liga.jpg)

- **Rota técnica:** `LeagueDetail` (`id`, opcional `tab`: `overview`, `stages`, `ranking`, `pending`, `athletes`, `members`, `finance`, `settings`)
- **Como se chega:** Eventos › Ligas → card da liga; também pelo card de etapa de liga na aba Torneios de Eventos (abre na aba Etapas) e depois de criar uma liga (abre na aba Etapas).
- **O que aparece (de cima para baixo), aba Resumo:**
  - Cabeçalho: voltar redondo, nome "Liga Velloo de Verão" e embaixo "Beach Tennis · etapa 1 de 2"; à direita, dois botões redondos: compartilhar e card (ícone de imagem).
  - Fileira de abas em pílula que rola para o lado: "Resumo" (marcada: fundo `#E3F5F8`, borda e texto ciano), "Etapas", "Ranking", "Pendências", "Atletas", "Arenas", "Financeiro", "Configurações". "Configurações" só aparece para a arena dona da liga.
  - Card da liga: faixa alta em degradê ciano → petróleo com os louros brancos no meio (ou a capa da liga, se tiver), linha ciano fina, e no corpo os selos "Ativa" (verde), "Visível pros jogadores" (ciano) e "Parâmetros travados" (laranja), e o texto "Temporada 15/10 – 19/03 · Masculino B, Masculino C, Masculino D, Masculino E, Feminino B, Feminino C, Feminino D, Feminino E".
  - Cinco quadrinhos bege de números (rótulo em caixa alta, número grande, legenda): "ETAPAS 1/2 com resultado", "ARENAS 1 só a sua", "CATEGORIAS 8 no ranking", "ATLETAS COM PONTO 8 na temporada", "PRÓXIMA ETAPA — sem data marcada".
  - "Linha do tempo da temporada" com o link "Ver etapas": card com uma linha por etapa — "1ª Beira-Mar · 17/10 · Clube Beira-Mar" com selo verde "Concluída"; "2ª Sol Nascente · 17/10 · Arena Sol Nascente" com selo laranja "Sem torneio".
  - (Rolando) "Etapas em detalhe": card "#1 · Etapa 1" com selo verde "Resultados lançados", "sem data · peso 1 · etapa de Arena Pé na Areia" e um quadrinho bege por categoria com vencedor e finalista ("Masculino B — Venc. Felipe Barros / Mateus Costa · Final. Otávio Martins / Gustavo Rocha").
  - Dois botões lado a lado: "Compartilhar liga" (bege) e "Card do ranking" (ciano); na tela os dois nomes saem cortados ("Compartilhar…", "Card do ranki…") e a bolha do Vel cobre a ponta do ciano.
  - Rodapé cinza: "O ranking é individual: numa dupla os dois ganham os mesmos pontos."
- **Toques:**
  - Compartilhar (topo) ou "Compartilhar liga": abre a folha de compartilhar do celular com "Liga Velloo de Verão — ranking e calendário no Velloo: <link público>".
  - Card (topo) ou "Card do ranking": abre Criar card (11.4) com o TOP do ranking da categoria aberta; na sub-aba Calendário, o card sai com as datas.
  - Cada quadrinho de número leva à aba correspondente (Etapas, Arenas, Ranking, Atletas, Etapas). "Ver etapas" → aba Etapas.
  - Quando há etapa em que a arena inscreve, aparece a seção "Inscrever atleta" ("Na rodada da etapa, com o pagamento, como no torneio.") com o botão "Inscrever" por etapa; com pendências, um aviso laranja "N pendências esperando você" com "Ver pendências" e a seção "Precisa de você" com "Ver todas". Nenhum dos dois aparece na captura.
- **Estados capturados:**
  - [Resumo rolado até o fim](09-ligas/02-liga-inteira.jpg) — mostra "Etapas em detalhe", os botões e o rodapé.
  - [Etapas](09-ligas/02-liga-etapas.jpg) — seletor "Etapas | Calendário" (Etapas marcado). Título "Etapas · 2" com o link "Adicionar etapa" e a explicação "Etapa é a data do circuito; rodada é cada dia de jogo dentro dela…" (cortada em uma linha). Aviso laranja: "A liga dizia 6 etapas previstas e a lista tem 2. Adicione as que faltam para o app mostrar o calendário completo e o "Etapa X de 6"." Card da etapa que vem: quadradinho ciano "2ª", "Sol Nascente", selo laranja "Sem torneio", "17/10 · Sede: Arena Sol Nascente · peso 1", "Aguardando a Arena Sol Nascente adicionar a 1ª rodada. Para ela, aparece "Adicionar rodada".", links "Editar etapa" e "Excluir etapa". Em "ETAPAS QUE JÁ PASSARAM", linha bege "1ª Beira-Mar · 17/10 · Clube Beira-Mar · peso 1" com selo verde "Lançada à mão". No fim, "Etapa que já aconteceu fora do Velloo (Letzplay, planilha)?" e o link "Cadastrar e lançar a classificação".
  - [Ranking](09-ligas/02-liga-ranking.jpg) — "2 etapas" em cinza; seletor "Masculino | Feminino" e embaixo "B | C | D | E"; card com 8 linhas: posição numa bolinha (1 amarela, 2 cinza, 3 laranja, depois bege), avatar vazio, nome, "1 etapa" e os pontos grandes: Felipe Barros 100 pts, Mateus Costa 100 pts, Otávio Martins 75 pts, Gustavo Rocha 75 pts, Igor Pires 50 pts, Caio Prado 50 pts, Daniel Rocha 50 pts, Henrique Castro 50 pts. Botão ciano largo "Exportar TOP 10 pro Instagram".
  - [Ranking rolado até o fim](09-ligas/02-liga-ranking-inteira.jpg) — abaixo do botão: quadro bege "Regra em vigor" ("Descarte: 4 melhores de 2", "Mínimo: sem mínimo", "Desempate: Mais etapas vencidas · Confronto direto · Melhor colocação"); "Rankings importados" com o link "Importar ranking" e "A liga já rodava em outro sistema (Letzplay, planilha)? Importe o ranking de cada categoria e continue a temporada por aqui."; "Subidas e descidas" com o link "Aplicar agora" e "Ninguém atingiu o critério de subida ou descida."
  - [Pendências](09-ligas/02-liga-pendencias.jpg) — "Pendências" / "Só o que trava alguma coisa e depende de decisão" e, vazio: círculo ciano claro com check, "Nada esperando você", "Entra aqui o que trava alguma coisa: categoria nova, correção de resultado encerrado, entrada de arena, penalidade pendente e a etapa que está chegando sem torneio ou sem rodada."
  - [Atletas](09-ligas/02-liga-atletas.jpg) — "8 atletas com ponto na temporada", busca "Buscar atleta", chips "Todas as etapas" (marcado) e "1+ etapa"; lista branca com nome, "Masculino B 1º (1 etapa) · 1 etapa" e os pontos à direita (Felipe Barros 100 pts, Mateus Costa 100 pts, Gustavo Rocha 75 pts, Otávio Martins 75 pts, Daniel Rocha 50 pts, Henrique Castro 50 pts, Igor Pires 50 pts, Caio Prado 50 pts).
  - [Arenas](09-ligas/02-liga-arenas.jpg) — card "Link de convite" ("O link só leva ao pedido de entrada. Quem vira sede, e com quais poderes, é você que decide no aceite. sem validade · 0 usos · entrada direta."), o código grande "9B6B4FD5AE" e os botões "Gerar novo" (bege) e "Enviar convite" (ciano, aparece cortado "Enviar conv…"). "1 arena no circuito": card "Arena Pé na Areia · 1 etapa · todas as permissões" com selo "Criadora". "Nenhuma outra arena entrou ainda. Envie o link de convite acima." e, em letra menor, "Arena que sai mantém os pontos já lançados; as etapas futuras dela caem do calendário e voltam pra criadora redistribuir."
  - [Financeiro](09-ligas/02-liga-financeiro.jpg) — quatro quadrinhos: "INSCRIÇÕES PAGAS 0 · 0 pendentes", "MOVIMENTADO R$ 0,00 · nas sedes que você vê", "SEU RECEBIDO R$ 0,00 · só das suas etapas", "INSCRIÇÃO — · cada sede define". Aviso laranja-claro "As anuidades não carregaram." ("Isto não quer dizer que ninguém pagou. Se continuar, fale com o suporte do Velloo.", link "Tentar de novo"). "Por etapa": card "1ª · Etapa 1 · Arena Pé na Areia (sua) · Inscrição a definir" com selo cinza "Sem acesso". Quadro bege "Regra de reembolso da liga": "Reembolso integral até 7 dias antes. Etapa cancelada pela sede devolve 100%. Combinado igual para todas as sedes (Configurações › Financeiro); quem devolve é a sede." e "Extrato, nota fiscal e chargeback são da sede. A liga não movimenta o dinheiro dela." (a bolha do Vel cobre a palavra "sede" no fim da primeira linha)
  - [Configurações](09-ligas/02-liga-configuracoes.jpg) — quadro bege "Parâmetros travados desde o primeiro jogo" ("Mudar categorias, pontuação, descarte ou desempate ainda é possível, mas fica registrado no histórico e recalcula o ranking."), sub-abas em pílula "Básico" (marcada), "Categorias", "Pontuação", "Sedes", "Financeiro". "O básico" / "Nome, temporada e se a liga é só da sua arena ou entre arenas." Card "Tipo de liga" com dois cartões: "Entre arenas" (escolhido: fundo `#E3F5F8`, borda ciano; "Etapas em várias sedes, uma temporada. Você define as regras e convida as arenas.") e "Só da minha arena" ("Todas as etapas na Arena Pé na Areia. Sem convites."). Card com "Nome da liga" (campo "Liga Velloo de Verão") e "Esporte" com as placas "Beach Tennis" (marcada, petróleo), "Padel", "Tênis", "Pickleball".
  - [Configurações rolada até o fim](09-ligas/02-liga-configuracoes-inteira.jpg) — continua com "Início da temporada" ("Sexta, 16/10/2026"), "Fim da temporada" ("Sábado, 20/03/2027"), "Descrição" (exemplo "Como funciona o circuito, em uma linha."), "Premiação" (exemplo "1º R$500 + troféu · 2º R$250…"), "Situação" com "Rascunho", "Ativa" (marcada), "Encerrada", "Cancelada", e o interruptor ligado "Mostrar a liga no app do atleta" ("Ativa e no app: o atleta vê a liga, as etapas e o ranking. Rascunho ou fora do app: o atleta não vê."). Linha que abre "Capa, cor, patrocinadores e regulamento (opcional)". Botão ciano "Salvar alterações" e link "Excluir liga". Cards "Regulamento" ("Escreva o texto no formulário acima. O PDF é anexado pelo painel web.") e "Parâmetros travados" ("Travados desde domingo, 18/10 · 15:16. …"). "Histórico" / "Quem mexeu, no quê e quando" com a linha "Parâmetros travados: primeira etapa com resultado lançado. — Sistema · domingo, 18/10 · 15:16". Card "Fim de temporada" com o botão vermelho "Encerrar temporada", o texto da nova temporada e o botão bege "Nova temporada", e "TRANSFERIR TITULARIDADE PARA" — "Nenhuma outra arena na liga." com o botão apagado "Transferir titularidade".
- **Toques (abas):**
  - **Etapas:** "Adicionar etapa" abre a folha de etapa (nome, datas, sede, peso). "Editar etapa" abre a mesma folha; "Excluir etapa" tira a etapa planejada. Etapa já passada abre o cartão completo ao tocar. Na etapa com torneio aparecem "Gerenciar etapa"/"Ver torneio", "Adicionar rodada", "Inscrever atleta", "Lançar resultados"/"Resultados"; na etapa sem torneio, "Adicionar rodada", "Com o assistente", "Vincular torneio existente" e "Já aconteceu fora do Velloo". "Cadastrar e lançar a classificação" abre a folha de etapa externa. "Calendário" troca para a lista de datas com "Nova data prevista" e "Exportar calendário pro Instagram" (não capturado).
  - **Ranking:** os seletores trocam sexo e nível. Tocar num atleta abre a ficha dele na liga. "Exportar TOP 10 pro Instagram" → Criar card (11.4). "Importar ranking" abre a folha de colar o ranking (Letzplay ou planilha). "Aplicar agora" aplica as subidas e descidas (só aparece com a regra ligada).
  - **Pendências:** cada pendência traz "Aprovar"/"Aceitar", "Recusar", "Ver etapa", "Ver etapas" ou "Abrir ficha do atleta".
  - **Atletas:** busca por nome; chips "Todas as etapas"/"1+ etapa" filtram; com filtro aparece "Compartilhar listas" (manda a lista por categoria). Tocar no atleta abre a "Ficha na liga" ("Pontos", "W.O.", "Advertências", e as ações "Advertência", "Descontar", "Suspender", "Dar pontos", com "Motivo" e "Anotação interna").
  - **Arenas:** "Gerar novo" abre a folha "Novo link de convite" ("O link anterior deixa de valer": validade, "Limite de usos", "Entrada precisa da minha aprovação", "Gerar link"). "Enviar convite" abre a folha de compartilhar com o link. Com outras arenas: "Permissões", "Remover", e para quem é sede, "Sair da liga" (com confirmação).
  - **Financeiro:** "Tentar de novo" recarrega; o card da etapa abre o torneio dela.
  - **Configurações:** as sub-abas trocam o bloco (Categorias, Pontuação, Sedes, Financeiro; não capturadas). "Salvar alterações" grava. "Excluir liga" pergunta "Excluir "Liga Velloo de Verão"?" ("Ranking, etapas e calendário somem agora pra todas as arenas da liga. Fica 7 dias na lixeira…", "Voltar" / "Excluir liga"). "Encerrar temporada" pergunta antes ("O ranking é congelado como está agora, … Não dá para desfazer.", "Voltar" / "Encerrar"). "Nova temporada" abre uma folha para criar a liga seguinte. "Transferir titularidade" passa a liga para outra sede (com confirmação).
- **Observações:**
  - No teste o Financeiro mostra "As anuidades não carregaram." porque o servidor de teste ainda não manda a anuidade; no ar, aparece a seção "Anuidades".
  - Dados que não batem no teste: o Resumo diz "ARENAS 1 só a sua" e a aba Arenas só lista a Arena Pé na Areia, mas as duas etapas da linha do tempo são em "Clube Beira-Mar" e "Arena Sol Nascente"; a linha do tempo dá "17/10" para as duas etapas, e "Etapas em detalhe" mostra "Etapa 1 · sem data · etapa de Arena Pé na Areia"; o cabeçalho diz "etapa 1 de 2" e a aba Etapas avisa "6 etapas previstas".
  - A temporada aparece como "15/10 – 19/03" no Resumo e "Sexta, 16/10/2026" a "Sábado, 20/03/2027" em Configurações: um dia de diferença (provável fuso).
  - Na aba Ranking, "2 etapas" no topo e "1 etapa" em cada atleta (só uma etapa foi lançada).
  - No Financeiro, a única etapa listada é "Etapa 1 · Arena Pé na Areia (sua)" com o selo "Sem acesso", estranho para a etapa da própria arena; a 2ª etapa não aparece.
  - Na aba Atletas, quem empata em pontos sai em ordem diferente da do Ranking (Gustavo Rocha "4º" vem antes de Otávio Martins "3º").
  - "Descarte: 4 melhores de 2" fica estranho quando a liga tem menos etapas que o descarte.
  - "Compartilhar liga" e "Card do ranking" saem cortados ("Compartilhar…", "Card do rank…") e a bolha do Vel cobre o segundo; o mesmo corte acontece com "Enviar convite" na aba Arenas.

### 09.3 Nova liga
![Nova liga](09-ligas/03-nova-liga.jpg)

- **Rota técnica:** `LeagueForm` (`{ sport }`)
- **Como se chega:** Eventos › Ligas → "+" (ou "Nova liga" da lista vazia) → escolha do esporte; também pelo botão "+" de criar torneio da Home/Arena, escolhendo liga.
- **O que aparece (de cima para baixo):**
  - Botão redondo "X" e o título grande "Nova liga"; embaixo, seis tracinhos de progresso (o primeiro ciano) e "Passo 1 de 6 · Tipo e organização".
  - Card ciano-claro com borda ciano "Liga simples da arena" ("Só a sua arena, um ranking e a pontuação padrão do Velloo. Você confere e cria em 1 minuto.") com o botão branco "Criar liga simples".
  - "Como a liga funciona": cartão "Por etapas" (escolhido, check ciano; ícone de troféu; "Torneios ao longo da temporada. Cada etapa soma pontos no ranking.") e cartão "Por rodadas" (ícone de calendário; "Os atletas marcam os jogos entre si, em desafio. Cada placar soma no ranking.").
  - "Que liga é essa?": "Só da minha arena" ("Liga interna ou ranking da casa. Todas as etapas acontecem aqui.") e "Entre arenas" (escolhido; "Etapas em várias sedes, ranking único. Arena Pé na Areia organiza e as arenas entram por convite.").
  - Botão ciano fixo no rodapé "Próximo: Categorias".
- **Toques:**
  - "Criar liga simples" marca "Só da minha arena" e pula direto para o último passo (Revisar).
  - "Por rodadas" não cria liga: abre as Escadas de desafio (área 10).
  - "Próximo: …" avança pelos passos: Tipo e organização → Categorias → Pontuação → Calendário → Valores → Revisar. No último, o botão vira "Criar liga" (só da arena) ou "Criar e convidar sedes" (entre arenas). Se falta algo num passo de trás, volta para ele e mostra a frase do que falta no rodapé.
  - "X" fecha sem criar.
- **Estados capturados:**
  - [Rolada até o fim](09-ligas/03-nova-liga-inteira.jpg) — abaixo vem "Temporada": card com "Nome da liga" (exemplo "Ex.: Liga Sudoeste 2027"), "Esporte" "Beach Tennis" (fixo, vem da escolha anterior), "Início" e "Fim" ("Escolher data" com ícone de calendário); o interruptor ligado "Mostrar a liga e o ranking no app do Velloo" ("O atleta vê a liga, as etapas e o ranking.") e a linha que abre "Capa, cor, patrocinadores e regulamento".
- **Observações:** os passos 2 a 6 não foram capturados. Depois de criar, a liga abre na aba Etapas (09.2).

### 09.4 Convite para ser sede
![Convite para ser sede](09-ligas/04-convite-de-liga.jpg)

- **Rota técnica:** `LeagueInvite` (opcional `code`; link `liga/convite/:code`)
- **Como se chega:** Eventos › Ligas → "Recebi um convite para ser sede"; ou tocando no link do convite que a arena organizadora mandou (abre já com o código).
- **O que aparece (de cima para baixo):** seta de voltar e, no centro, o logo "velloo club" em petróleo. "Convite para ser sede" em ciano, o texto "Cole o link do convite que a organização da liga mandou. O código sozinho também serve.", o rótulo "Link ou código do convite" com o campo (exemplo apagado "velloo.club/leagues/join/…") e o botão largo "Ver o convite", bege apagado até ter algo no campo. Sem barra de abas e sem a bolha do Vel.
- **Toques:** "Ver o convite" busca o convite e troca a tela para o convite aberto (não capturado): "Convite para ser sede", o título "<Liga> quer Arena Pé na Areia como sede", "Organizada por …. Você cria o torneio da etapa e opera os jogos. A liga cuida do ranking.", a lista "Etapas planejadas", "Categorias", "Na liga hoje", "Você recebe — As inscrições da sua etapa", e os botões "Aceitar e ser sede" e "Agora não". Aceitar dá "Você é sede da liga." ou, se a liga pede aprovação, "Pedido enviado. A organização da liga aprova a sua entrada.". Se a liga já é da arena ou a arena já é sede, o botão vira "Abrir a liga". Link vencido: "Não foi possível abrir o convite" com "Tentar de novo".
- **Estados capturados:** só o campo vazio.

---

## 10 · Rankings

Os rankings que a arena mantém: o ranking geral (que nasce sozinho dos placares dos torneios) e os rankings criados pela arena, nos três tipos que o servidor guarda — **Corrida** (pontos dos torneios somando na temporada; até 10/12 se chamava "personalizado"), **Todos contra todos** (os antigos "pontos corridos", por rodadas) e **Escada** (posições, por desafio). A área cobre a aba Rankings de Eventos, as telas de cada ranking, a escolha dos 10 modelos em "Criar ranking", o primeiro passo de cada formulário e a lista "Escadas de desafio". Os títulos de "Criar ranking" e "Escadas de desafio" aparecem em caixa alta no cabeçalho por estilo; os das telas de um ranking (nome do ranking) e dos formulários ficam como escritos.

### 10.1 Eventos › Rankings
![Eventos › Rankings](10-rankings/01-eventos-rankings.jpg)

- **Rota técnica:** `Events` (aba "Rankings")
- **Como se chega:** aba **Eventos** da barra de baixo → seletor "Rankings" (terceira posição). Também pelo Vel e pelas notificações de ranking.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: círculo da arena à esquerda (vazio na captura), título "Eventos" e "Torneios, ligas e rankings"; à direita, três botões redondos: **+** (rótulo "Criar ranking" nesta aba), conversa e sino.
  - Seletor de três posições "Torneios · Ligas · **Rankings**" (Rankings em placa branca).
  - Card fixo **"Ranking geral da arena"**: ícone de troféu ciano num quadrado azul-claro, "32 jogadores · 608 partidas"; duas linhas de líder com avatar: "Masculino — Caio Almeida — 355 pts" e "Feminino — Beatriz Ferreira — 49 pts"; no pé, botão bege "Gerar card" com ícone de compartilhar.
  - Botão largo bege "+ Criar ranking" (fica ciano quando a arena ainda não tem ranking criado).
  - Um card por ranking criado, cada um com: o tipo em ciano com ícone ("Todos contra todos" calendário, "Escada" louros, "Corrida" medalha), o menu "⋮" à direita, o nome em negrito, esporte e tamanho, uma linha de andamento, o líder ("Na frente") e um pé com o estado à esquerda (bolinha colorida) e um botão à direita. Na captura, em ordem:
    - "Todos contra todos" · **"Pontos corridos de verão"** — "Beach Tennis · 8 jogadores", "Rodada 3 de 7 · 24/11/2026 a 11/01/2027", "Na frente Mateus Costa 9 pts"; pé em vermelho "2 jogos para decidir" + botão "Decidir".
    - "Escada" · **"Escada de dezembro"** — "Beach Tennis · 12 jogadores", "2 desafios abertos · Desde 01/12", "Na frente Bruno Lima 1º"; pé vermelho "1 desafio para decidir" + "Decidir".
    - "Corrida" · **"Circuito Feminino B 2026"** — "Beach Tennis · 11 jogadores", "Feminino B · 01/01 a 31/12", "Na frente Bia Ferreira 1.250 pts"; pé verde "Em andamento" + "Gerar card".
    - "Todos contra todos" · **"RANKING DE DUPLAS MISTAS DA ARENA DE VERÃO 2026/2027"** (nome em caixa alta, em duas linhas) — "Padel · 1 dupla", "11 vagas sobrando", "Nenhum jogo ainda"; pé ciano "Inscrição aberta no app".
    - "Escada" · **"Escada de duplas"** — "Pickleball", "Sem data para acabar", "Ninguém na escada ainda"; pé ciano "Começa em 04/01".
    - "Escada" · **"Escada de duplas do padel"** — "Padel · 9 duplas", "Sem desafio aberto", "Na frente Fernanda Costa / Diego Martins 1º" (dois avatares); pé verde "Em andamento" + "Gerar card".
    - "Corrida" · **"Somatório das etapas"** — "Masculino A, Masculino B e mais 2", "Ninguém pontuou ainda"; pé cinza "Rascunho".
    - "Todos contra todos" · **"Pontos corridos de inverno"** — "Tênis · 24 jogadores", "23 rodadas · 01/06 a 31/08", "Terminou na frente Fernanda Costa 12.345,5 pts"; pé cinza "Encerrado" + "Gerar card".
  - Barra de abas embaixo com "Eventos" aceso (ícone de troféu ciano); "Agora" com selo laranja "4".
- **Toques:**
  - Card do ranking geral → Ranking da arena (10.2). Seu "Gerar card" → Criar card (11.4) com o ranking geral.
  - "+" do cabeçalho ou "+ Criar ranking" → Criar ranking (10.4).
  - Card de ranking → a tela dele: Corrida → 10.3; Todos contra todos → 10.9 (ou 10.10 se ainda está montando a lista); Escada → 10.11. "Decidir" abre a mesma tela (onde estão os jogos para decidir). "Gerar card" → Criar card (11.4).
  - "⋮" abre a folha de ações com o nome do ranking e o tipo: "Editar" (abre o formulário do tipo, 10.5/10.6/10.7; não aparece em Todos contra todos ou Escada encerrados), "Gerar card" (só quando o pé está ocupado pelo "Decidir") e "Excluir" (só na Corrida; pergunta "Excluir o ranking "…"?" — "Os torneios e os jogos continuam. Só esta classificação some, aqui e no app." — com "Excluir ranking" / "Manter ranking").
  - Conversa → Conversas; sino → Notificações; círculo da arena → aba Arena.
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/01-eventos-rankings-inteira.jpg) — os oito cards de ranking criados, do "Pontos corridos de verão" ao "Pontos corridos de inverno".
- **Observações:** sem nenhum ranking criado, aparece "Nenhum ranking criado ainda" — "Some os pontos dos torneios da arena numa Corrida ou monte um ranking por jogos, como Todos contra todos e Escada." (não capturado). Se o servidor falha: "Não deu para carregar os rankings que a arena criou." com "Tentar de novo". A bolha do Vel cobre a ponta do botão "Decidir" do primeiro card. Os números de alguns cards não batem com as telas de cada ranking no teste (ver 10.9 e 10.11).

### 10.2 Ranking da arena (ranking geral)
![Ranking da arena](10-rankings/02-ranking-da-arena.jpg)

- **Rota técnica:** `RankingDetail` (`{ kind: 'general' }`)
- **Como se chega:** Eventos › Rankings (10.1) → card "Ranking geral da arena"; também pela aba Arena, sub-aba Ranking (área 11), que abre esta tela já com os filtros que estavam lá.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar redondo, título "Ranking da arena", subtítulo "81 torneios · 608 jogos" e, à direita, botão redondo de compartilhar ("Gerar card").
  - Filtros em pílula com setinha, em duas linhas: "Masculino" (marcado: fundo azul-claro, borda e texto ciano), "Categoria", "Esporte", "Período", "Torneio", "Mín. partidas".
  - Campo "Buscar jogador" (só aparece com mais de 10 jogadores).
  - Pódio com três cartões bege: no meio, mais alto e com borda amarela, avatar com aro amarelo, "1º LUGAR", "Caio Almeida", "355 pts" bem grande, "95V · 70D · 58%"; à esquerda (aro cinza) "2º", "Bruno Lima", "337 pts", "88V · 73D · 55%"; à direita (aro laranja) "3º", "Felipe Martins", "326 pts", "80V · 86D · 48%".
  - Do 4º em diante, um card branco por jogador: número da posição numa bolinha bege, avatar, nome e uma linha cinza com a variação (▲ subiu, ▼ caiu, = igual), vitórias, derrotas, jogos e sequência — ex.: "Enzo Moura — ▲ 2 · 78V · 89D · 167 jogos · 7 seguidas agora — 323 pts" (pontos numa pílula bege à direita). Empatados dividem a posição: "Enzo Moura" e "Diego Martins" são os dois "4", "Yuri Castro" e "Arthur Barros" os dois "20".
  - Rolando: a lista vai até "24 Leo Ramos 58 pts"; depois a regra em cinza "Vitória vale 3 pts, derrota 1. Quem empata em pontos, vitórias e derrotas divide a posição. Ajuste as regras no painel web." e o botão bege "Criar ranking".
  - Rodapé fixo: botão largo ciano "Gerar card" com ícone de compartilhar.
- **Toques:**
  - Cada filtro abre, logo abaixo das pílulas, a lista de opções em linhas (toque de novo fecha). "Período": "Temporada (regras)", "Este ano", "Últimos 90 dias", "Últimos 30 dias", "Desde o início". "Mín. partidas": "Sem mínimo", "3 partidas ou mais", "5…", "10…", "20 partidas ou mais". "Esporte": "Todos os esportes" e os quatro esportes. "Torneio": os torneios da arena (com torneio escolhido, o filtro "Período" some). Com um filtro escolhido, a pílula fica marcada e mostra a escolha (ex.: "Mín. 5 partidas").
  - "Buscar jogador" esconde quem não bate com o nome (o pódio some durante a busca).
  - Cartão do pódio ou linha de jogador → Perfil do jogador (área 07).
  - "Gerar card" (rodapé ou ícone do cabeçalho) → Criar card (11.4) com o recorte da tela (nunca com o resultado da busca). Com o filtro "Torneio", o card vira o de campeões de cada categoria.
  - "Criar ranking" → Criar ranking (10.4).
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/02-ranking-da-arena-inteira.jpg) — lista completa do 4º ao 24º, regra de pontos, "Criar ranking" e "Gerar card".
  - O ranking geral não tem as abas Classificação/Torneios/Regras (só as Corridas têm, ver 10.3).
- **Observações:** a linha de baixo do nome é cortada com "…" quando é longa ("7 seg…", "record…"), então a sequência e o recorde quase nunca aparecem inteiros. Sem placar nenhum, a tela mostra "Ranking vazio" — "Placar lançado em torneio vira ponto aqui."; com filtro sem ninguém, "Ninguém encontrado" (não capturados). "Joao Pires" sem acento é dado de teste. A bolha do Vel cobre a pílula de pontos do 6º colocado.

### 10.3 Corrida "Circuito Feminino B 2026"
![Circuito Feminino B 2026](10-rankings/02-ranking-corrida-circuito.jpg)

- **Rota técnica:** `RankingDetail` (`{ kind: 'custom', id, name }`; opcional `tab`: `standings` | `tournaments` | `rules`)
- **Como se chega:** Eventos › Rankings (10.1) → card "Corrida · Circuito Feminino B 2026". Também logo depois de criar uma Corrida no formulário (10.5) e pela sub-aba Ranking da aba Arena, com a Corrida escolhida.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, título "Circuito Feminino B 2026", subtítulo "Corrida · 2 torneios · 46 jogos"; à direita, lápis ("Editar ranking") e compartilhar ("Gerar card").
  - Seletor de três abas: "**Classificação** · Torneios · Regras".
  - Aba Classificação: campo "Buscar jogador", o mesmo pódio do ranking geral (no meio "1º LUGAR Bia Ferreira 1250 pts 59V · 13D · 82%"; à esquerda "2º Camila Reis 1180 pts 59V · 14D · 81%"; à direita "3º Marina Alves 1110 pts 59V · 15D · 80%") e os cards do 4º em diante, aqui só com "V · D · jogos" (ex.: "4 Fernanda Costa 58V · 16D · 74 jogos 1040 pts"), sem a seta de variação.
  - Rolando: até "11 Helena Cardoso 550 pts", a regra "Vitória vale 3 pts, derrota 1. Quem empata em pontos, vitórias e derrotas divide a posição." e o rodapé ciano fixo "Gerar card". Quando o ranking mistura homens e mulheres, aparece também o filtro "Gênero" em pílula acima da busca.
- **Toques:**
  - Lápis → formulário da Corrida em modo editar (10.5).
  - "Gênero" (quando aparece) abre a lista de opções abaixo da pílula. Jogador → Perfil do jogador (área 07). "Gerar card" → Criar card (11.4).
  - Aba **Torneios**: card de torneio → a tela do torneio (área 08; etapa de liga → tela da liga, área 09). "⋮" do lado do peso abre a folha com "Mudar peso" (folha "Peso de …" com "Salvar peso"), "Mudar etapa" (só na Defesa de pontos) e "Tirar do ranking" (pergunta "Tirar "…" do ranking?"). Rodapé: "Criar torneio neste ranking" → Novo campeonato (área 08) já com o esporte, as categorias e o vínculo ao ranking; na Defesa de pontos, antes pergunta a "Etapa que ele substitui". "Vincular torneio existente" sobe a folha "Vincular torneio" com os torneios da arena e o botão "Vincular" (não capturada).
  - Aba **Regras**: "Editar regras" → formulário da Corrida (10.5).
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/02-ranking-corrida-circuito-inteira.jpg) — classificação completa, do pódio ao 11º.
  - [aba Torneios](10-rankings/02-ranking-corrida-circuito-torneios.jpg) — frase "2 torneios contam para esta classificação. O peso multiplica os pontos do torneio." e dois cards brancos: "CAMPEONATO" com selo verde "Em andamento", "Torneio de Natal BT", "Beach Tennis · 1 categoria", "20/12 → 21/12 · Arena Pé na Areia", pé "8 duplas inscritas" / "Conta no ranking da arena"; embaixo do card, "Peso ×1" e "⋮". O segundo é "Copa de Verão BT", igual, com "Peso ×2". Rodapé com dois botões: ciano "+ Criar torneio neste ranking" e bege "Vincular torneio existente" (a bolha do Vel cobre a ponta do botão ciano).
  - [aba Regras](10-rankings/02-ranking-corrida-circuito-regras.jpg) e [aba Regras rolada](10-rankings/02-ranking-corrida-circuito-regras-inteira.jpg) — quatro cards de "rótulo cinza + valor":
    - "O que entra": "Esporte — Beach Tennis", "Categorias — 1 classificação, uma por categoria", "Formato — Duplas e simples", "Período — Contínuo, sem data de fim" e a etiqueta ciano "Feminino B".
    - "Torneios": "Como entram — Escolhidos a dedo: entra o torneio criado pelo ranking ou vinculado em Torneios", "Peso — Todos os torneios valem igual (peso ×1)".
    - "Como pontua": "Modelo — Corrida: os pontos de cada torneio vão somando", "Tipo — Por partida nos torneios", "Pontuação — Partida a partida: vitória e derrota valem pontos".
    - "Quem vê": "Onde aparece — No app dos atletas, no perfil da arena", "Quem pontua — Todo atleta que jogar os torneios".
    - Rodapé ciano "Editar regras" com lápis.
- **Observações (dados do teste que não batem):**
  - Os pontos não seguem a regra escrita embaixo: com "vitória 3, derrota 1", 59V · 13D dariam 190 pts, e a tela mostra 1250. E cada jogadora tem uns 70 jogos, mas o subtítulo diz "46 jogos" no ranking todo.
  - A aba Torneios mostra "Copa de Verão BT" com "Peso ×2", mas a Regras diz "Todos os torneios valem igual (peso ×1)" — possível bug no resumo das regras.
  - "Torneio de Natal BT" aparece "Em andamento" aqui, mas é o torneio encerrado da área 08.

### 10.4 Criar ranking (escolha do modelo)
![Criar ranking](10-rankings/03-criar-ranking.jpg)

- **Rota técnica:** `NewRanking` (opcional `{ old: true }`)
- **Como se chega:** "+" do cabeçalho em Eventos › Rankings, "+ Criar ranking" da lista (10.1), "Criar ranking" no fim do ranking geral (10.2), "Criar ranking" na sub-aba Ranking da aba Arena e o link "Criar ranking" ao vincular um torneio a ranking na criação de campeonato (área 08).
- **O que aparece (de cima para baixo):**
  - Cabeçalho com X redondo e o título "CRIAR RANKING".
  - "Escolha como os jogadores ganham pontos ou posições." e a linha de passos "**1 Modelo** · 2 Regras · 3 Categorias".
  - Os 10 modelos em três grupos, cada um com título e frase cinza; cada modelo é um cartão branco com nome, frase curta e um círculo de marcar à direita:
    - **"Por torneios"** — "Pontos pela colocação em torneios.": "Corrida" ("Os pontos de cada torneio vão somando na temporada.") e "Defesa de pontos" ("Como na ATP: no ano seguinte, defende os pontos de cada etapa.").
    - **"Por jogos · pontos"** — "Cada jogo dá pontos a quem vence e a quem perde.": "Desafio", "Sorteio", "Todos contra todos", "Super 4", "Rei / Rainha da quadra".
    - **"Por jogos · posição"** — "Quem vence sobe de lugar; não há pontos.": "Escada", "Troca de posição", "Pirâmide".
  - O modelo escolhido (na captura, "Corrida", que já vem marcado) fica com fundo azul-claro, borda ciano e check ciano, e abre dentro do cartão: o texto longo ("Os jogadores disputam torneios que valem pontos. Ao encerrar cada torneio, a classificação é atualizada com os pontos da colocação."), uma caixa bege "Exemplo — Campeão na etapa 1 (+200) e vice na etapa 2 (+120) = 320 pontos." e três linhas: "Jogos valem por — torneios", "Classificação muda — ao encerrar cada torneio", "Bom para — circuitos e ligas".
  - Rodapé fixo: botão ciano "Continuar com Corrida" (o nome muda com o modelo marcado).
- **Toques:** tocar num cartão marca o modelo e abre o detalhe dele. "Continuar com …" troca esta tela pelo formulário do tipo (fechar o formulário volta para onde você estava, não para esta escolha): Corrida e Defesa de pontos → formulário da Corrida (10.5); Sorteio, Todos contra todos, Super 4 e Rei / Rainha da quadra → formulário Todos contra todos (10.6); Escada, Troca de posição, Pirâmide e Desafio → formulário da Escada (10.7). X fecha.
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/03-criar-ranking-inteira.jpg) — os três grupos inteiros, até "Pirâmide — Desafia quem está à esquerda ou na fileira de cima."
- **Observações:** com o servidor antigo (`old`), os modelos por rodadas (Sorteio, Todos contra todos, Super 4, Rei / Rainha) somem. O detalhe dos outros nove modelos (texto, exemplo, as três linhas) não foi capturado. A linha "1 Modelo · 2 Regras · 3 Categorias" não bate com os formulários, que dizem "Passo 1 de 4".

### 10.5 Corrida (formulário, passo 1: O que entra)
![Corrida](10-rankings/04-ranking-corrida.jpg)

- **Rota técnica:** `CustomRankingForm` (sem params = nova Corrida; `{ model: 'defense' }` = Defesa de pontos; `{ id }` = editar)
- **Como se chega:** Criar ranking (10.4) → "Continuar com Corrida" (ou "Defesa de pontos"); para editar, lápis ou "Editar regras" da Corrida (10.3) ou "Editar" no "⋮" do card (10.1).
- **O que aparece (de cima para baixo):**
  - Cabeçalho com X redondo e o título "Corrida". Barra de progresso em quatro traços (o primeiro ciano) e "Passo 1 de 4 · O que entra".
  - Faixa de três etapas com bolinhas numeradas ligadas por uma linha: "1 Configure" (bolinha ciano), "2 Crie ou vincule torneios", "3 Pontos entram sozinhos" (só na criação).
  - Card "O que entra": campo "Nome" (exemplo "Ex.: Circuito Masculino 2026"); "Esporte" com botões "Beach Tennis" (marcado, placa petróleo), "Padel", "Tênis", "Pickleball"; "Categorias que valem" com a explicação "O mesmo montador da criação de torneio: o nome sai igual ao do torneio, e é por ele que os pontos entram. Sem nenhuma, valem todas as categorias." e, em cinza, "Todas as categorias, numa classificação só por categoria jogada".
  - Rolando — card "Montar categoria": "Escolha uma opção em cada linha. O nome sai padronizado: é por ele que os pontos de cada torneio entram na categoria certa." e três linhas numeradas: "1 Tipo" ("Simples", "Duplas", "Equipes"), "2 Gênero" ("Masculino", "Feminino", "Misto", "Livre"), "3 Classificação" ("Nenhuma", "Nível", "Open", "Idade", "Sub"); depois "Vai se chamar — Escolha acima" e o botão apagado "Falta escolher: Tipo".
  - Card seguinte: "Gêneros" ("Um ranking por gênero" marcado; "Somar num ranking só" apagado, com a nota "Monte categorias de 2 gêneros ou mais para poder somar (ex.: Masculino B e Misto B)."); "Formato" ("Duplas" marcado, "Simples"; "Os jogos que pontuam, em todas as categorias do ranking. Nenhum marcado: os dois."); "Período" ("Contínuo", "Temporada" marcado, "Datas específicas"; "Temporada 2026 · 01/01 a 31/12. Na virada, o ranking fecha e uma nova temporada começa zerada.").
  - Rodapé fixo: cartão "Prévia · ninguém pontua ainda — 0 torneios entram com essas escolhas" com seta, e o botão ciano "Próximo: Torneios".
- **Toques:**
  - Botões de escolha marcam (placa petróleo). Com Tipo, Gênero e Classificação escolhidos, "Vai se chamar" mostra o nome da categoria e o botão a adiciona à lista "Categorias que valem".
  - "Próximo: Torneios" confere o nome ("Dê um nome ao ranking.") e o período, e avança. Os quatro passos são "O que entra", "Torneios" (automático — "Todo torneio de … da arena, nas categorias e no período escolhidos" — ou "Escolher a dedo"; pesos ×1, ×1,5, ×2 ou outro), "Pontuação" e "Quem vê e prévia" ("No app dos atletas" ou "Só no painel e no Club"). No último, o botão vira "Publicar ranking" (ou "Salvar alterações" ao editar). A partir do passo 2 aparece "Salvar rascunho" no cabeçalho.
  - O cartão "Prévia" pula para o último passo e rola até a prévia (os 5 primeiros que pontuariam com essas regras; vira "Prévia · 1º …" quando alguém pontua).
  - Ao publicar, abre a tela da Corrida (10.3). X fecha sem salvar.
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/04-ranking-corrida-inteira.jpg) — "Montar categoria", Gêneros, Formato e Período.
- **Observações:** os passos 2, 3 e 4 não foram capturados. A tela mostra três contagens de passos diferentes ("Passo 1 de 4", a faixa com 3 etapas e o "1 Modelo · 2 Regras · 3 Categorias" de 10.4), o que pode confundir.

### 10.6 Todos contra todos (formulário, passo 1: Ranking)
![Todos contra todos](10-rankings/05-todos-contra-todos.jpg)

- **Rota técnica:** `RoundRobinForm` (opcional `{ model }`: `draw` Sorteio, `super4` Super 4, `king` Rei / Rainha; `{ id }` = editar)
- **Como se chega:** Criar ranking (10.4) → marcar "Todos contra todos" (ou Sorteio, Super 4, Rei / Rainha da quadra) → "Continuar com …"; para editar, "Editar" no menu do ranking (10.1 ou 10.9).
- **O que aparece (de cima para baixo):** X redondo e título "Todos contra todos" (o nome do modelo escolhido). Barra em quatro traços e "Passo 1 de 4 · Ranking". Card "Ranking": campo "Nome" ("Ex.: Todos contra todos de verão"), a nota "Modelo: Todos contra todos. Cada um joga contra todos, rodada a rodada.", "Esporte" ("Beach Tennis" marcado, "Padel", "Tênis", "Pickleball") e "Quem joga" ("Individual" marcado, "Duplas fixas"). Rodapé fixo: cartão "Ninguém na lista ainda — A conta das rodadas sai da lista" e botão ciano "Próximo: Participantes".
- **Toques:** os passos são "Ranking", "Participantes" (lista de jogadores, com "Puxar do ranking da arena"), "Período e rodadas" e "Jogos e pontos" ("Pontos por vitória", "Pontos por derrota", "Pontos por W.O."). O cartão do rodapé vira a conta ("7 rodadas · 28 jogos" e quando termina). No último passo o botão vira "Criar ranking" e abre a tela do ranking (10.9/10.10). X fecha.
- **Estados capturados:** só o passo 1.
- **Observações:** no Sorteio e no Super 4 o rodapé diz "Você abre cada rodada"; no Rei / Rainha, "A conta sai quando a lista tiver um tamanho do Rei". Depois que o ranking começa, editar só mostra o passo 1 (nome e quem lança).

### 10.7 Escada (formulário, passo 1: Ranking)
![Escada](10-rankings/06-escada.jpg)

- **Rota técnica:** `LadderForm` (opcional `{ model }`: `swap` Troca de posição, `pyramid` Pirâmide, `points` Desafio; `{ id }` = editar)
- **Como se chega:** Criar ranking (10.4) → "Escada" (ou Troca de posição, Pirâmide, Desafio) → "Continuar com …"; "+ Nova escada" em Escadas de desafio (10.8); "Editar" no menu da escada (10.1 ou 10.11).
- **O que aparece (de cima para baixo):** X e título "Escada". Barra em quatro traços e "Passo 1 de 4 · Ranking". Card "Ranking": "Nome" ("Ex.: Escada de dezembro"); "Modelo" com quatro botões — "Escada" (marcado), "Troca de posição", "Pirâmide", "Desafio" — e a explicação do modelo marcado ("Quem desafia e vence assume a posição; o desafiado e quem estava entre os dois descem uma."); "Esporte" ("Beach Tennis" marcado…); "Quem joga" ("Individual" marcado, "Duplas fixas"). Rodapé: cartão "Ninguém na escada ainda — Escada · Jogos de 1 set" e botão ciano "Próximo: Participantes".
- **Toques:** trocar o modelo troca a explicação. Os passos são "Ranking", "Participantes", "Desafio" e "Resultado e período"; no último, "Criar ranking" abre a escada criada (10.11). X fecha.
- **Estados capturados:** só o passo 1.
- **Observações:** diferente do formulário Todos contra todos (10.6), aqui dá para trocar de modelo dentro do próprio formulário.

### 10.8 Escadas de desafio
![Escadas de desafio](10-rankings/07-escadas-de-desafio.jpg)

- **Rota técnica:** `Ladders`
- **Como se chega:** aba Arena, sub-aba Ranking → botão "Escadas de desafio"; e na criação de liga, cartão "Por rodadas" (área 09).
- **O que aparece (de cima para baixo):** voltar redondo e título "ESCADAS DE DESAFIO". Texto cinza: "A lista em ordem é o próprio ranking: o jogador desafia quem está acima, e quem desafia e vence assume a posição. Recusar ou não jogar no prazo vale W.O." Botão bege "+ Nova escada". Um card por escada, igual ao da lista de Eventos: "Escada" em ciano com louros, "Escada de dezembro", "Beach Tennis · 12 jogadores", "2 desafios abertos" e o pé vermelho "1 desafio para decidir" com o botão "Decidir". O resto da tela fica vazio.
- **Toques:** "+ Nova escada" → formulário da Escada (10.7). Card ou "Decidir" → Escada de dezembro (10.11).
- **Estados capturados:** só este.
- **Observações:** sem escada, aparece "Nenhuma escada ainda — Crie uma e coloque os jogadores da arena em ordem." e o botão fica ciano (não capturado). No teste, esta lista mostra só a "Escada de dezembro", enquanto Eventos (10.1) mostra três escadas; o card daqui também não traz "Desde 01/12" nem o líder.

### 10.9 Todos contra todos em andamento ("Pontos corridos de verão")
![Pontos corridos de verão](10-rankings/08-pontos-corridos.jpg)

- **Rota técnica:** `RoundRobinDetail` (`{ id, name }`)
- **Como se chega:** Eventos › Rankings (10.1) → card "Pontos corridos de verão" ou o "Decidir" dele; notificação de ranking; logo depois de criar no formulário (10.6).
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, título "Pontos corridos de verão", botão "⋮" à direita.
  - Estado com bolinha verde "Rodada 3 de 7"; "Todos contra todos · Beach Tennis · 8 jogadores · 24/11/2026 a 11/01/2027"; regras em cinza "Só ida · Jogos de 1 set · 3 por vitória · 1 por derrota · 0 por W.O. · Os jogadores lançam o resultado".
  - Botão largo bege "Gerar card".
  - Card **"Para decidir · 2"**: "Mateus Costa x Fernanda Costa" com "● Prazo vencido" em vermelho e "O prazo acabou em seg, 07 de dez sem placar."; "Diego Martins x Marina Alves" com "● Placar contestado" e "Os jogadores não concordam com o placar."; cada um com o botão bege "Decidir".
  - Seletor "**Tabela** · Rodadas · Jogadores".
  - Card "Tabela" (com "Pontos" à direita): 1º a 8º com avatar, nome, "V · D · W.O. · saldo" e os pontos — "1º Gustavo Rocha 2V · 0D · saldo +6 — 6", "2º Bruno Lima — 6", "3º Camila Reis 1V · 1D · 1 W.O. · saldo -1 — 4", "4º Bia Ferreira — 4", "5º Mateus Costa — 3", "6º Fernanda Costa — 2", "7º Diego Martins — 1", "8º Marina Alves 0V · 0D · 1 W.O. · saldo 0 — 0".
- **Toques:**
  - "⋮" → folha "Mais ações": "Editar" (formulário, 10.6), "Encerrar ranking" (pergunta "Encerrar "…"?" — avisa quantos jogos ficam sem resultado; "Encerrar ranking" / "Continuar jogando") e "Excluir ranking" (só sem nenhum placar; senão aparece apagado com "Já tem jogo com placar. Encerre em vez de excluir.").
  - "Decidir" → folha "Resultado do jogo" (com a rodada), com as opções "Placar", "W.O." e "Não jogado" e o botão "Salvar resultado"; mostra o motivo (prazo vencido, placar contestado).
  - "Gerar card" → Criar card (11.4).
  - Aba "Rodadas": setas "Rodada anterior"/"Próxima rodada" e o nome "Rodada 3 (atual)" no meio (tocar abre a lista de rodadas), com "Jogar até …" e quem folga; cada jogo com o botão "Lançar", "Conferir", "Corrigir" ou "Decidir". Aba "Jogadores" (ou "Duplas"): a lista de participantes. Jogador na tabela → Perfil do jogador (área 07).
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/08-pontos-corridos-inteira.jpg) — a tabela inteira, do 1º ao 8º.
- **Observações:** nos modelos Sorteio e Super 4 aparece também o botão ciano "Abrir próxima rodada". As abas Rodadas e Jogadores não foram capturadas. No teste, o card em Eventos diz "Na frente Mateus Costa 9 pts", mas aqui Mateus é o 5º com 3 pts e quem lidera é Gustavo Rocha com 6. A bolha do Vel cobre os pontos do 1º colocado na primeira tela.

### 10.10 Todos contra todos montando a lista ("Pontos corridos de janeiro")
![Pontos corridos de janeiro](10-rankings/09-pontos-corridos-montando.jpg)

- **Rota técnica:** `RoundRobinDetail` (`{ id, name }`, ranking com inscrição aberta)
- **Como se chega:** igual a 10.9, num ranking que ainda não começou (logo depois de criar, por exemplo).
- **O que aparece (de cima para baixo):** voltar, título "Pontos corridos de janeiro", "⋮". Estado com bolinha ciano "Montando a lista"; "Todos contra todos · Beach Tennis · 6 jogadores"; as regras em cinza ("Só ida · Jogos de 1 set · 3 por vitória · 1 por derrota · 0 por W.O. · Os jogadores lançam o resultado"). Caixa bege "5 rodadas · 15 jogos, até 12/01/2027. Depois de começar, a lista fecha." Botão largo ciano "Começar". Card **"Participantes · 6"**: "A arena escolhe quem entra.", "Adicionar jogador" com o campo de busca "Busque pelo nome ou @usuário" e as linhas "Mateus Costa", "Bruno Lima", "Gustavo Rocha", "Bia Ferreira", "Camila Reis", "Marina Alves", cada uma com um X à direita.
- **Toques:** "Começar" fecha a lista e abre a 1ª rodada (aviso "Ranking começou. A 1ª rodada está aberta."); a tela passa a ser como 10.9. Busca → escolher alguém com conta no Velloo o coloca na lista ("Entrou no ranking."). X → pergunta "Tirar … do ranking?" ("O ranking ainda não começou: até lá, dá para colocar de volta."; "Tirar do ranking" / "Manter"). "⋮" → "Mais ações" como em 10.9.
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/09-pontos-corridos-montando-inteira.jpg) — a lista inteira dos 6 participantes.
- **Observações:** no teste, este ranking não aparece na lista de Eventos (10.1).

### 10.11 Escada ("Escada de dezembro")
![Escada de dezembro](10-rankings/10-escada.jpg)

- **Rota técnica:** `LadderDetail` (`{ id, name }`)
- **Como se chega:** Eventos › Rankings (10.1) → card "Escada de dezembro" ou o "Decidir" dele; Escadas de desafio (10.8); notificação de desafio; logo depois de criar no formulário (10.7).
- **O que aparece (de cima para baixo):**
  - Cabeçalho: voltar, título "Escada de dezembro", "⋮".
  - "● Em andamento" em verde; "Escada · Beach Tennis · 12 jogadores · Desde 01/12"; as regras em cinza: "Desafio até 3 posições acima; quem vence assume a posição · 7 dias para jogar (recusar ou não jogar = W.O.) · 3 dias de proteção depois de jogar · o mesmo par só depois de 14 dias · os jogadores lançam o resultado".
  - Botão bege "Gerar card".
  - Card **"Desafios abertos · 2"**: "Fernanda (7º) desafiou Marina (6º)" com "● Placar contestado" e "Os jogadores não concordam com o placar." + botão "Decidir"; "Gabriela (5º) desafiou Marina (4º)" com "● Jogar até sáb, 12 dez" em ciano + botão "Lançar".
  - Card **"A escada · 12"**: "A arena escolhe quem entra. Quem entra vai para o fim.", "Adicionar jogador" com o campo "Busque pelo nome ou @usuário" e as posições 1º a 12º com avatar, nome e situação: "1º Mateus Costa 5V · 0D", "2º Bruno Lima 4V · 1D", "3º Gustavo Rocha Protegido até 10/12 · 3V · 2D", "4º Bia Ferreira Em desafio · 2V · 3D", "5º Camila Reis Em desafio · 1V · 4D", "6º Marina Alves Em desafio", "7º Fernanda Costa Em desafio", "8º Diego Martins", "9º Paula Nunes", "10º Rafael Mello", "11º Carla Duarte", "12º Larissa Moura". Quem não está em desafio tem um X à direita.
  - Card **"Últimos resultados"**: "07/12 Rodrigo venceu Marina e assumiu a posição", "05/12 Bruno venceu Mateus por W.O. e assumiu a posição", "02/12 Henrique venceu Carla (decidido pela arena) e segurou a posição".
- **Toques:**
  - "⋮" → "Mais ações": "Editar" (formulário, 10.7) e "Encerrar escada" (pergunta "Encerrar "…"?" — "A ordem de agora vira a final…"; "Encerrar …" / "Continuar").
  - "Decidir" e "Lançar" → folha "Resultado do desafio" (placar, W.O. etc.).
  - "Gerar card" → Criar card (11.4).
  - Busca → põe o jogador no fim da escada. X → "Tirar … da escada?" ("Quem está embaixo sobe uma posição."; "Tirar da escada" / "Manter").
  - Antes do primeiro desafio aparece o botão "Mudar a ordem" ao lado do título da escada ("A ordem só muda antes do primeiro desafio.", "Cancelar" / "Salvar ordem") — não capturado.
- **Estados capturados:**
  - [Rolada até o fim](10-rankings/10-escada-inteira.jpg) — escada completa e "Últimos resultados".
- **Observações (dados do teste que não batem):** o card em Eventos diz "Na frente Bruno Lima 1º", aqui o 1º é Mateus Costa. "Bruno venceu Mateus por W.O. e assumiu a posição", mas Mateus continua acima de Bruno. "Gabriela (5º) desafiou Marina (4º)": o 4º é Bia, o 5º é Camila, Marina é a 6ª e não há Gabriela na escada; Rodrigo e Henrique dos resultados também não estão na lista. Bia e Camila aparecem "Em desafio" sem desafio listado. "Protegido até 10/12" e "Jogar até sáb, 12 dez" já passaram na data simulada (21/12).

---

## 11 · Arena e social

A vitrine da arena e o lado "rede social" do Club: a aba **Arena** (o perfil da própria arena, em modo de edição, com o feed de quem joga ali, a comunidade, os eventos e o ranking), o **perfil público** como os jogadores veem a arena, a tela **Nova publicação** (o post que a arena manda para o feed do Velloo), **Criar card** (a imagem pronta para o Instagram) e a **Publicação** aberta sozinha. Os títulos das telas aparecem no cabeçalho em caixa alta ("NOVA PUBLICAÇÃO", "CRIAR CARD", "PUBLICAÇÃO").

### 11.1 Arena (a vitrine da arena)
![Arena](11-arena-e-social/01-arena.jpg)

- **Rota técnica:** `Arena` (params opcionais `tab`, `scope`)
- **Como se chega:** aba **Arena** da barra de baixo (último ícone, duas metades de quadra). Também pelo "Ver tudo" do bloco "Feed dos atletas" no Agora (abre já no Feed › Quem joga aqui) e tocando no nome da própria arena no topo de um post dela.
- **O que aparece (de cima para baixo):**
  - Capa em faixa petróleo que escurece para baixo (no teste sem foto). No canto de cima à direita, dois botões redondos escuros: lápis ("Editar arena") e engrenagem ("Configurações").
  - Logo redondo grande sobreposto à capa (no teste, círculo vazio bege), o nome "Arena Pé na Areia" com o selo de verificada ciano, e o endereço "Rua das Areias, 123 — São Paulo, SP" em cinza.
  - Três quadros bege lado a lado com número grande e rótulo em caixa alta: "200 POSTS", "1 SEGUIDORES", "31 TORNEIOS".
  - Card branco de informações: relógio verde "Aberto agora · 07:00 às 23:00"; ícone de quadra "5 quadras ativas · 1 em manutenção" com o link ciano "Ver quadras"; ícone de WhatsApp "+5511900000000"; etiquetas bege "Estacionamento", "Bar", "Vestiário", "Wi-Fi"; linha separadora; cinco estrelas laranja "4.6 · 5 avaliações" com o link "Ver avaliações"; e uma faixa azul-clarinha (`#E3F5F8`) com ícone redondo ciano: "Planos e mensalidades", "2 planos ativos · 2 assinantes · R…" (cortado) e "Ver planos".
  - Seletor de quatro abas em pílula: "Feed" (marcada, placa branca), "Comunid…" (cortado), "Eventos", "Rank…" (a bolha do Vel cobre o fim de "Ranking").
  - Na aba **Feed**, um segundo seletor: "Quem joga aqui" (marcado) e "Arena". Abaixo, título "Quem joga aqui" e "O que a galera está postando no Velloo". No teste a lista está vazia: ícone de pessoas num círculo ciano-claro, "Nada por aqui ainda" e "Os jogos e fotos dos jogadores aparecem aqui."
  - Barra de abas embaixo com "Arena" aceso.
- **Toques:**
  - Lápis → Editar arena (área 12). Engrenagem → Configurações (área 12).
  - "Ver quadras" → o quadro das quadras. Número de WhatsApp → abre o WhatsApp da arena. "Ver avaliações" → Avaliações (área 07). "Planos e mensalidades"/"Ver planos" → Planos (área 06).
  - Abas Feed / Comunidade / Eventos / Ranking trocam o conteúdo abaixo (estados abaixo).
  - Feed › Quem joga aqui: cada post da galera pode receber reação e comentário em nome da arena; post que marca a arena ganha em cima uma faixa para destacar ou ocultar do perfil da arena. "Carregar mais" (embaixo, quando há mais) traz a página seguinte.
  - Puxar a tela para baixo recarrega tudo.
- **Estados capturados:**
  - [Rolada até o fim](11-arena-e-social/01-arena-inteira.jpg) — Feed › Quem joga aqui vazio; abaixo do aviso "Nada por aqui ainda" só sobra espaço bege até a barra de abas.
  - [Feed › Arena](11-arena-e-social/01-arena-arena.jpg) — o segundo seletor com "Arena" marcado (placa branca). O topo da tela não muda.
  - [Feed › Arena, rolada](11-arena-e-social/01-arena-arena-inteira.jpg) — título "Feed da arena", "O que a arena publicou pros jogadores" e o link ciano "Publicar"; seletor "Posts" (marcado) | "Fotos"; depois os posts da própria arena, um card branco por post, todos assinados "Arena Pé na Areia" com data ("sex, 27 nov · 13:22") e os três pontinhos à direita. Tipos de post que aparecem:
    - **chamada de torneio**: faixa escura com degradê petróleo e selo ciano ("INSCRIÇÕES ENCERRADAS", "TORNEIO ENCERRADO", "TORNEIO ROLANDO"), nome grande ("Open de Padel", "Super 8 Padel duplas sorteadas", "Mexicano de Beach Tennis", "Etapa 1 · Liga Pé na Areia") e "28/11 · Arena Pé na Areia"; três quadros bege ("1 categoria", "8 vagas livres", "28/11 data" ou "28/28 jogos feitos"); o quadro da categoria ("Masculino Livre (mata-mata)", "Duplas", "Restam 8 vagas" em verde, botão bege "Encerradas"; ou "Super 8 · Duplas", barra de progresso, "Encerrada", "28 de 28 jogos" e o botão ciano "Ver jogos"); o link "Ver torneio ›" e a etiqueta ciano-clara com troféu e o nome do torneio. Alguns trazem uma legenda em cima ("Inscrições abertas: Super 8 Padel duplas sorteadas — lotado, entre na fila.");
    - **pódio**: "PÓDIO" (ou "PÓDIO · LIVRE", "PÓDIO · EQUIPES LIVRE") com medalha laranja, o nome do torneio, o pódio desenhado (degrau 1 creme com borda amarela e troféu dourado, degrau 2 cinza), os nomes dos campeões e vices, a linha "Super 8 da Tarde — campeões e vices" com "Ver torneio" e "com Felipe e Gabriel" com os avatares;
    - **jogos publicados**: ícone de calendário, "JOGOS PUBLICADOS", nome do torneio, quadro "Categoria"/"Livre" com "Duplas · jogos até 28 de nov · 28 jogos" e "Chaves", e o botão branco contornado "Ver chave".
    - Embaixo de cada post: coração (reagir), balão com "0" (comentários) e compartilhar à direita.
  - [Comunidade](11-arena-e-social/01-arena-comunidade.jpg) — aba "Comunid…" marcada; aparece o começo de "Comunidade" e "Ver todos".
  - [Comunidade, rolada](11-arena-e-social/01-arena-comunidade-inteira.jpg) — "Comunidade", "16 jogadores com o app · 24 no total" e "Ver todos" em ciano; um card branco com 12 pessoas (avatar vazio, nome e "Usa o Velloo"), cada uma com a etiqueta ciano-clara "No app": Lucas Almeida, Bia Ferreira, Camila Reis, Marina Alves, Diego Martins, Rafael Mello, Paula Nunes, Thiago Ramos, Henrique Castro, Larissa Moura, Ana Teixeira, Rodrigo Freitas; no fim, "Ver todos os 24". Quem tem o app vem primeiro; quem não tem mostra o telefone no lugar de "Usa o Velloo".
  - [Eventos](11-arena-e-social/01-arena-eventos.jpg) — aba "Eventos" marcada, começo da lista.
  - [Eventos, rolada](11-arena-e-social/01-arena-eventos-inteira.jpg) — "Abertos e em andamento" com o link "Novo"; cards brancos com ícone de troféu verde num quadrado verde-claro, nome (cortado com "…" quando é longo), "Campeonato · Hoje 13…" ou "Campeonato · Onte…", número de categorias e a etiqueta verde "● Em andamento" (ou ciano "Próximo"). Na ordem: Open de Padel, Mexicano de Padel, Open de Padel Du…, Etapa 1 · Liga Pé n… (este com a etiqueta "Liga Pé na Areia", borda e faixa ciano à esquerda), Copa Convidados…, Padel Classic, Copa Verão BT, Padel por Fases, Copa Pé na Areia, Interclubes por Eq…, Rainha da Quadra…, Padel Pro Set, Rei da Quadra Pic…, Rei da Quadra BT, Copa Padel de De…, Copa de Verão BT, Mata-mata de Tên…, Encontro de Pickl…, Torneio de Natal BT, Mata-mata Femin…, Super 8 Padel ("Campeonato · quarta, 23/12 19…", "Próximo"), Open de Verão ("Campeonato · terça, 29/12 08:…", "2 categorias", "Próximo"). Depois "Encerrados", "5 torneios encerrados" e "Ver todos": cards com ícone de raio (jogo rápido) e a etiqueta bege "Encerrado": "Super 8 Padel duplas so…" (Super 8 · Hoje 13:21 · 16 inscritos), "Super 8 da Tarde" (8 inscritos), "Todos contra todos Tênis" (Grupo único · Ontem 23:11 · 5 inscritos), "Super 12 Tênis" (12 inscritos), "Americano de Padel" (Super 10 · 10 inscritos).
  - [Ranking](11-arena-e-social/01-arena-ranking.jpg) — aba "Ranking" marcada; aparece "Ranking da arena" e "Compartilhar".
  - [Ranking, rolada](11-arena-e-social/01-arena-ranking-inteira.jpg) — seletor "Ranking da arena" (marcado) | "Liga da semana"; título "Ranking da arena", "81 torneios · 608 jogos" e "Compartilhar"; filtros em pílula com setinha: "Gênero", "Categoria", "Período", "Torneio", "Mín. partidas"; dez linhas em cards brancos: posição numa pílula (1º amarela, 2º cinza, 3º laranja, com medalhinha; do 4º em diante só o número), avatar, nome, "= · 95V · 70D · 165 jogos" (o "=" ou "▲ 2"/"▼ 1" é a variação de posição) e os pontos numa pílula bege ("355 pts"). Caio Almeida 355, Bruno Lima 337, Felipe Martins 326, Enzo Moura 323 e Diego Martins 323 (os dois em 4º), Hugo Costa 317, Gabriel Rocha 312, Igor Ferreira 303, Kaique Ramos 193, Joao Pires 193. Embaixo, três links ciano: "Ver todos os 32", "Criar ranking", "Escadas de desafio".
- **Toques das abas:**
  - Feed › Arena: "Publicar" → Nova publicação (11.3). "Fotos" troca a lista por uma grade de fotos, três por linha (tocar numa foto abre a Publicação, 11.5). Segurar um post (ou os três pontinhos) abre "Editar" / "Apagar"; apagar pede confirmação "Apagar post?" — "Sai do feed e do perfil da arena." "Ver torneio", "Ver jogos" e "Ver chave" → o torneio ou a categoria (área 08).
  - Comunidade: pessoa → perfil do jogador (área 07); "Ver todos" / "Ver todos os 24" → Clientes (área 07).
  - Eventos: card → o torneio (08) ou o jogo rápido (08); "Novo" → Novo torneio (08.2); "Ver todos" → Eventos (08.1).
  - Ranking: cada filtro abre, logo abaixo, a lista de opções (Período: "Temporada (regras)", "Este ano", "Últimos 90 dias", "Últimos 30 dias", "Desde o início"); linha → perfil do jogador; "Compartilhar" → Criar card do ranking (11.4); "Ver todos os 32" → Ranking da arena (10.2); "Criar ranking" → Criar ranking (10.3) (num ranking personalizado vira "Editar ranking"); "Escadas de desafio" → 10.7. "Liga da semana" troca para a liga semanal de XP (não capturada).
- **Estados não capturados (texto do código):** Feed › Arena vazio: "Nada publicado ainda" — "Chaves, resultados e pódios dos seus torneios viram posts automáticos. Foto e aviso da arena saem pelo botão Publicar." e botão "Publicar no feed"; Fotos vazio: "Nenhuma foto ainda" e "Publicar foto". Comunidade vazia: "Ninguém ainda". Eventos sem nada: "Nenhum evento aberto." / "Nenhum torneio encerrado". Ranking vazio: "Ranking vazio" — "Assim que um torneio tiver placar lançado, o ranking nasce sozinho." Arena sem selo: aviso "Arena verificada ganha o selo azul no app dos jogadores. Fale com o suporte Velloo em Configurações." Pessoa da equipe vê só as abas da função dela. O cartão "Lenda da arena" (quem mais jogou ali em 90 dias) aparece no topo da aba Ranking quando o serviço responde.
- **Observações:**
  - As duas imagens "-inteira" muito longas (Feed › Arena) chegaram ao limite da captura (18 000 px): o fim da imagem corta no meio de um post e emenda de novo o topo da tela. O feed continua no app; a dica "Segure um post pra editar ou apagar." do fim da lista não aparece por isso.
  - Na primeira tela a bolha do Vel cobre o "Ranking" do seletor; "Comunidade" sai cortada como "Comunid…" e a linha dos planos perde o valor ("R…" no lugar de "R$ 940,00/mês").
  - "1 SEGUIDORES" — o rótulo não vai para o singular.
  - No teste, a contagem "31 TORNEIOS" não bate com "81 torneios · 608 jogos" do Ranking da arena; os torneios "Hoje 13:21" são os mesmos dos posts de "sex, 27 nov" (as datas foram deslocadas para dezembro só na lista); e o "Torneio de Natal BT", que na área 08 é o torneio encerrado, aparece aqui "Em andamento".

### 11.2 Perfil público da arena
![Perfil público da arena](11-arena-e-social/02-perfil-publico-da-arena.jpg)

- **Rota técnica:** `ArenaProfile` (`gymId`, opcional `preview`)
- **Como se chega:** Buscar (Home → "Buscar jogador, cliente ou torneio") → seção "Arenas" → uma arena; tocar no nome de outra arena num post ou numa lista. É a mesma vitrine que o jogador vê no app, só para ler. A captura abriu a própria "Arena Pé na Areia" nesta tela, para mostrar como os jogadores a veem (pelo post, a própria arena abre a aba Arena, 11.1).
- **O que aparece (de cima para baixo):** a mesma capa petróleo, agora com um botão redondo escuro de voltar à esquerda (sem lápis nem engrenagem). Logo vazio, "Arena Pé na Areia" com selo ciano e o endereço. Sem os quadros de números. Card branco: "Aberto agora · 07:00 às 23:00" em verde, "5 quadras ativas" (sem o link), "+5511900000000", etiquetas "Estacionamento", "Bar", "Vestiário", "Wi-Fi", e "4.6 · 5 avaliações" com as estrelas (sem "Ver avaliações" e sem a faixa de planos). Seletor "Feed" (marcado) · "Quadras" · "Eventos" · "Ranking". Na aba Feed, os posts da arena, iguais ao Feed › Arena da 11.1 (começa por "Open de Padel", "INSCRIÇÕES ENCERRADAS"). Sem barra de abas.
- **Toques:** voltar → tela anterior. Número de WhatsApp → WhatsApp da arena. Abas trocam o conteúdo. Nos posts: reagir, comentar, compartilhar, "Ver torneio" / "Ver jogos" / "Ver chave".
- **Estados capturados:**
  - [Rolada até o fim](11-arena-e-social/02-perfil-publico-da-arena-inteira.jpg) — o feed com os posts da arena (chamadas de torneio, pódios de "Super 8 Padel duplas sorteadas" e "Super 8 da Tarde", jogos publicados, "Mexicano de Beach Tennis", "Etapa 1 · Liga Pé na Areia" com "Inscrições encerradas · 4 duplas inscritas").
  - [Quadras](11-arena-e-social/02-perfil-publico-da-arena-quadras.jpg) — grade de duas colunas de cards de quadra.
  - [Quadras, rolada](11-arena-e-social/02-perfil-publico-da-arena-quadras-inteira.jpg) — cinco cards: foto da quadra com o preço numa pílula marrom ("R$ 80/h", "R$ 100/h"), nome ("Quadra 1 - Areia", "Quadra 2 - Areia cob…", "Quadra 4 - Padel · Co…", "Quadra 5 - Tênis · Co…", "Quadra 6 - Pickleball ·…"), "07:00 às 23:00" em verde e etiquetas ("Areia", "LED", "Coberta", "Sintético", "Saibro", "Cimento"). A quadra em manutenção não aparece. Os cards não têm toque (reservar é pelo app do jogador).
  - [Eventos](11-arena-e-social/02-perfil-publico-da-arena-eventos.jpg) — começo da lista.
  - [Eventos, rolada](11-arena-e-social/02-perfil-publico-da-arena-eventos-inteira.jpg) — "Abertos e em andamento" (sem o link "Novo") com os mesmos cards da 11.1 até "Super 8 Padel" ("Próximo"); "Encerrados", "5 torneios encerrados" (sem "Ver todos"); no fim, o título "Ligas e circuitos" (a lista das ligas fica abaixo do corte da imagem). Aqui os cards não abrem nada: o torneio é de outra arena.
  - [Ranking](11-arena-e-social/02-perfil-publico-da-arena-ranking.jpg) — barra "Filtros" com ícone de funil e setinha; card com as linhas do ranking.
  - [Ranking, rolada](11-arena-e-social/02-perfil-publico-da-arena-ranking-inteira.jpg) — um card branco com as 32 linhas: posição numa bolinha (1 amarela, 2 cinza, 3 laranja), avatar, nome, "95V · 70D" e os pontos em número grande à direita ("355"). De Caio Almeida (355) a Daniela Prado (24).
- **Toques das abas:** "Filtros" abre os grupos "Ranking" (qual ranking, quando a arena publica mais de um), "Sexo" ("Masculino", "Feminino") e "Categoria". Linha do ranking → perfil do jogador.
- **Estados não capturados (texto do código):** erro: "A arena não carregou" — "Tente de novo em instantes." com "Tentar de novo". Feed vazio: "Nada publicado ainda" — "Os posts desta arena aparecem aqui." Sem quadras: "Nenhuma quadra cadastrada". Ranking que a arena não publica: "Ranking fechado" — "Esta arena não publica o ranking para os jogadores."
- **Observações:**
  - A "-inteira" do Feed também bateu no limite de 18 000 px: termina no meio de um post e repete o topo da tela.
  - No Ranking a bolha do Vel cobre os pontos de quem está à direita (na primeira tela, o "337" de Bruno Lima).
  - Diferenças com a aba Arena (11.1), no teste: aqui Enzo Moura e Diego Martins, empatados com 323, aparecem como 4º e 5º (na 11.1 os dois são 4º); a lista de Eventos não traz o "Open de Verão" ("Próximo") que aparece na 11.1; "5 quadras ativas" sem contar a da manutenção.

### 11.3 Nova publicação
![Nova publicação](11-arena-e-social/03-nova-publicacao.jpg)

- **Rota técnica:** `CreatePost` (params opcionais: `topic`, `moment`, `tournament`/`tournamentId`, `categoryId`, `slots`, `images`, `content`, `editPost`)
- **Como se chega:** botão **+** → "Publicar no feed"; "Publicar" no Feed › Arena (11.1); "Livres" no Agora (abre em Horário livre com os horários marcados); botão de publicar de um torneio ou "Publicar pódio" numa categoria (área 08); "Publicar" no Criar card (11.4). Editar um post abre a mesma tela como "Editar post".
- **O que aparece (de cima para baixo):** cabeçalho com X redondo e o título "NOVA PUBLICAÇÃO". Passos numerados:
  - "1 · Sobre o quê?" — seis cartões brancos com ícone, em duas fileiras: "Horário livre", "Torneio" (marcado: fundo `#E3F5F8`, borda e texto ciano), "Ranking", "Aula / turma", "Aviso geral", "Fotos".
  - "2 · Qual torneio e que momento" — fileira de pílulas que desliza para o lado: "Open de Verão", "Super 8 Padel", "Open de Padel"…; abaixo, os momentos em pílulas bege apagadas: "Inscrições abertas", "Últimas vagas", "Chaves publicadas", "Cronograma", "Pódio"; dica "Momentos já passados ou ainda indisponíveis ficam apagados. O card é gerado a partir do torneio."
  - "3 · Legenda e fotos (opcional)" — caixa de texto "Escreva o aviso da arena… Use @ pra marcar alguém" e um quadrado tracejado "+ Fotos".
  - Botão largo "Publicar agora", apagado (bege), preso no rodapé.
  Sem barra de abas e sem a bolha do Vel.
- **Toques:**
  - Cartão de assunto troca os passos de baixo. Pílula de torneio escolhe o torneio e acende os momentos possíveis; o momento monta o card.
  - Digitar "@" na legenda mostra pessoas para marcar ("Ninguém com essa tag." quando não acha). "+ Fotos" abre a galeria (até 5 fotos; tocar numa foto a faz capa).
  - "Feed do Velloo" liga/desliga a ida ao feed; "Agendar" mostra os campos "Dia" e "Hora" e troca o botão para "Agendar publicação".
  - "Publicar agora" publica e volta, com o aviso "Publicado no feed do Velloo." (ou "Publicado no perfil da arena." com o feed desligado; "Publicação agendada." ao agendar).
  - Com um torneio escolhido aparece um segundo botão, "Exportar card pro Instagram" → Criar card (11.4).
  - X fecha sem publicar.
- **Estados capturados:**
  - [Rolada até o fim](11-arena-e-social/03-nova-publicacao-inteira.jpg) — abaixo da legenda: "Até 5 fotos. Toque numa foto pra fazer dela a capa."; "4 · Quem recebe" com dois cards: "Feed do Velloo" — "Seguidores da Arena Pé na Areia e atletas da região." (chave ligada, ciano) e "Agendar" — "Desligado, publica agora." (chave desligada); "Como aparece no app" com o quadro "Complete o passo 2 pra ver o card." e a nota "O card vem primeiro e as fotos entram ao lado dele, como nos posts dos atletas."
  - [Torneio](11-arena-e-social/03-nova-publicacao-torneio.jpg) e [rolada](11-arena-e-social/03-nova-publicacao-torneio-inteira.jpg) — iguais à abertura: "Torneio" já é o assunto que vem marcado.
  - [Aviso geral](11-arena-e-social/03-nova-publicacao-aviso-geral.jpg) e [rolada](11-arena-e-social/03-nova-publicacao-aviso-geral-inteira.jpg) — "Aviso geral" marcado; some o passo do torneio. "2 · Legenda e fotos" (sem "opcional"), caixa de texto e "+ Fotos"; "3 · Quem recebe" com os mesmos dois cards; "Como aparece no app" — "Escreva o aviso ou escolha uma foto pra ver o post."; no rodapé, acima do botão, "Vínculo: **Aviso geral**".
- **Estados não capturados (texto do código):**
  - **Horário livre:** grade dos horários livres do dia, com atalhos "A partir das 18h · N" e "Todos · N"/"Desmarcar todos"; dica "Toque nos horários que quer divulgar. No app, cada horário abre a reserva já marcada." Sem horário: "Nenhum horário livre no resto do dia. Libere um horário na agenda ou volte amanhã."
  - **Ranking:** passo "2 · Ranking" com o ranking da arena (vazio: "O ranking da arena ainda não tem jogadores.").
  - **Aula / turma:** "2 · Qual turma" (sem turmas: "Nenhuma turma cadastrada. Crie uma em Minha agenda › Turmas.").
  - **Fotos:** "2 · Fotos e legenda", só fotos em carrossel, legenda "Legenda (opcional)… Use @ pra marcar alguém".
  - **Pódio:** "3 · Qual pódio" (cada chave com campeão e vice; "Nenhuma categoria com a final decidida ainda."), "4 · Fotos do pódio" com "Foto dos campeões" e "Foto dos vices" ("Escolher foto"/"Trocar foto"/"Tirar"), estilo e formato do card.
  - Com um momento escolhido, a prévia mostra o post como sai no app, e o "Vínculo" vira "nome do torneio · momento".
  - **Editar post:** título "Editar post", só o passo "1 · Legenda e fotos" e o botão "Salvar alterações" (aviso "Post atualizado.").
- **Observações:** a caixa de legenda do assunto Torneio diz "Escreva o aviso da arena…", o mesmo texto do Aviso geral (quando o momento está escolhido, o texto sugerido do card toma o lugar).

### 11.4 Criar card (imagem para o Instagram)
![Criar card](11-arena-e-social/04-criar-card.jpg)

- **Rota técnica:** `ShareCard` (`kind`: `ranking`, `standings`, `tournament`, `league`, `plan`, `calendar`, `weekly`, `leagueAthlete`, mais os dados do card)
- **Como se chega:** "Compartilhar" do Ranking (aba Arena e Ranking da arena, área 10); "Exportar card pro Instagram" na Nova publicação (11.3); botões de card no torneio, na categoria, no jogo rápido, na liga e no atleta da liga (áreas 08 e 09); "Compartilhar" de um plano (área 06).
- **O que aparece (de cima para baixo):** cabeçalho com X e o título "CRIAR CARD". Fileira de tema em pílulas: "Velloo" (marcado, fundo `#E3F5F8` e borda ciano), "Escuro", "Claro". Fileira de formato: "Story 9:16" (marcado), "Feed 4:5". A prévia do card ocupa o resto: retângulo petróleo escuro com cantos arredondados em cima; no alto, ícone de quadra num quadrado translúcido, "Arena Pé na Areia" em branco e o endereço em cinza claro; selo ciano com letras espaçadas "INSCRIÇÕES ABERTAS"; o resto do card fica vazio. Botão ciano largo "Compartilhar imagem" preso no rodapé. Sem barra de abas e sem a bolha do Vel.
- **Toques:** tema e formato redesenham o card na hora. "Compartilhar imagem" tira a foto do card e abre a folha de compartilhar do celular (Instagram, WhatsApp, salvar).
- **Estados capturados:** só este, aberto sem dados (sem torneio, sem ranking), por isso o card sai quase vazio. Abaixo da dobra (sem imagem), o card fecha com a faixa da marca: logo "velloo" + "Club" à esquerda e "velloo-dashboard.vercel.app" à direita.
- **Estados não capturados (texto do código):**
  - **Ranking:** sem a fileira de tema (sempre o campo escuro do Club); formatos "Story 9:16", "Feed 4:5" e "1:1"; tipo do card "Top N", "Atleta", "Campeões"; "Top 3", "Top 5", "Top 10". Embaixo: "Postar no Instagram" com "Story" e "Feed", e "Baixar" e "Publicar" (leva a imagem para a Nova publicação com a legenda pronta).
  - **Plano:** botões "Instagram" e "Publicar"; o card diz "Assine pelo app Velloo" e mostra "Link do plano: …".
  - **Torneio/liga:** "Inscreva-se pelo app Velloo" na faixa e "Link do torneio: …" embaixo do card; com banner cadastrado aparece o tema "Banner".
- **Observações:** a faixa do card mostra o endereço técnico do site ("velloo-dashboard.vercel.app"), que vai parar no Instagram da arena quando o card não é de torneio nem de plano.

### 11.5 Publicação (um post aberto)
![Publicação](11-arena-e-social/05-post.jpg)

- **Rota técnica:** `PostDetail` (`id`, opcionais `post`, `openComments`)
- **Como se chega:** notificação de curtida, comentário ou marcação; um post enviado na conversa; uma foto da grade Feed › Arena › Fotos (11.1); o aviso de "repost" em cima de um post.
- **O que aparece (de cima para baixo):** cabeçalho com voltar redondo e o título "PUBLICAÇÃO". Um único card branco: avatar vazio, "Arena Pé na Areia", "sex, 27 nov · 13:21" e os três pontinhos; medalha laranja e "PÓDIO" em letras espaçadas; título "Super 8 da Tarde"; o pódio — à direita, troféu dourado, avatar e "Felipe Martins" em negrito sobre o degrau "1" (creme com borda amarela); à esquerda, avatar menor e "Gabriel Rocha" sobre o degrau "2" (cinza); linha separadora; medalha, "Super 8 da Tarde", "campeões e vices" e o link ciano "Ver torneio"; etiqueta ciano-clara com troféu "Super 8 da Tarde"; dois avatares e "com Felipe e Gabriel"; embaixo, coração numa pílula bege, balão "0" e compartilhar à direita. Resto da tela bege, com a bolha do Vel embaixo à direita. Sem barra de abas.
- **Toques:**
  - Três pontinhos (só em post da arena): "Editar publicação" → Nova publicação em modo edição; "Compartilhar post"; "Excluir publicação" (pede "Apagar post?" — "Sai do feed e do perfil da arena.", "Cancelar"/"Apagar", e a tela fecha).
  - Coração abre a bandeja de reações; o número abre quem reagiu. Balão abre os comentários (folha que sobe). Compartilhar abre a folha do celular.
  - "Ver torneio" e a etiqueta do torneio → o torneio (área 08). Nome ou avatar da arena → aba Arena (11.1); nome de jogador marcado → perfil dele.
  - Puxar para baixo recarrega.
- **Estados capturados:** só este.
- **Estados não capturados (texto do código):** post apagado ou fora do ar: "Publicação indisponível" — "Esse post pode ter sido apagado." com "Tentar de novo". Vindo da notificação de comentário, a tela já abre com os comentários.

---

## 12 · Configurações e equipe

O que mexe no cadastro da arena e no acesso ao Club: a lista de Configurações, o perfil da arena (capa, logo, endereço, pino no mapa, WhatsApp, comodidades, horário de funcionamento), a localização, os dados da empresa que recebe os pagamentos, a senha, a conta e segurança (WhatsApp de acesso, verificação em duas etapas) e a equipe (quem mais entra no Club e no painel, e o que cada um vê), com o aviso "Sem acesso" que a pessoa da equipe vê fora das seções dela. Os títulos aparecem em caixa alta no cabeçalho (ex.: "CONFIGURAÇÕES").

### 12.1 Configurações
![Configurações](12-configuracoes/01-configuracoes.jpg)

- **Rota técnica:** `Settings`
- **Como se chega:** aba Arena → botão redondo da engrenagem no canto de cima, à direita (ao lado do lápis "Editar arena"). Notificações de cobrança/plano também abrem aqui.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "CONFIGURAÇÕES". Um card branco grande com uma linha por item, separadas por um fio: ícone cinza fino à esquerda, nome, uma linha cinza e uma seta ">" à direita:
  - "Perfil da arena — Arena Pé na Areia";
  - "Equipe — Quem mais entra no Club e o que cada um vê";
  - "Financeiro — Saques e contas bancárias";
  - "Turmas — Aulas, alunos, chamada e reposições";
  - "Professores — Repasse e link de chamada";
  - "Cobranças das aulas — Fatura mensal de cada aluno";
  - "Horários fixos — Mensalistas com horário toda semana";
  - "Conta e segurança — contato@arenapenaareia.com.br";
  - "Relatórios — Receita, ocupação e clientes do mês";
  - "Taxa do Velloo — Grátis para a arena · R$ 0,47 por pagamento";
  - "Planos da arena — Mensalidades que seus clientes assinam".
- **Toques:** cada linha abre a sua tela: Perfil da arena → Editar arena (12.2); Equipe → 12.7; Conta e segurança → 12.6; Financeiro, Turmas, Professores, Cobranças das aulas, Horários fixos, Relatórios, Taxa do Velloo e Planos da arena abrem as telas dessas áreas.
- **Estados capturados:**
  - [Rolada até o fim](12-configuracoes/01-configuracoes-inteira.jpg) — depois de "Planos da arena", um segundo card com "Painel completo — Quadras, planos, financeiro e relatórios ficam no painel web" (ícone "i") e "Suporte Velloo — WhatsApp do time Velloo" (ícone do WhatsApp). Embaixo, botão largo bege em pílula "Sair" e, centralizado em cinza, "Velloo Club 2.0".
- **Toques (abaixo da dobra):** "Painel completo" abre o painel web no navegador. "Suporte Velloo" abre o WhatsApp do time Velloo com a mensagem "Olá, preciso de ajuda com o Velloo Club." já escrita. "Sair" pergunta "Sair da conta — Você vai precisar entrar de novo." com "Voltar" e "Sair"; saindo, volta para a tela de entrar (01.1).
- **Observações:** a pessoa da equipe vê, no topo, um card com o nome e a função dela ("Você entrou com o seu WhatsApp na equipe de …. O dono da arena escolhe o que você vê.") e só as linhas das seções liberadas; Equipe, Conta e segurança e Taxa do Velloo são só do dono. A bolha do Vel cobre a seta da linha "Relatórios" e a ponta direita do botão "Sair". Senha, Localização e Dados da empresa não têm linha própria aqui (ver 12.3, 12.4 e 12.5).

### 12.2 Editar arena
![Editar arena](12-configuracoes/02-editar-arena.jpg)

- **Rota técnica:** `EditArena`
- **Como se chega:** Configurações → "Perfil da arena"; aba Arena → botão redondo do lápis ("Editar arena") no canto de cima; banner do cadastro da arena (itens de horário e de fotos).
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "EDITAR ARENA".
  - Capa: um retângulo petróleo de cantos arredondados (sem foto na captura) com a etiqueta escura em pílula "Trocar capa" no meio.
  - Logo da arena: círculo grande bege (vazio) que sobe sobre a capa, à esquerda, com um botãozinho ciano de câmera no canto.
  - "Nome da arena": campo com "Arena Pé na Areia".
  - "Endereço": campo alto com "Rua das Areias, 123 — São Paulo, SP".
  - "Localização no mapa": texto cinza "É por este ponto que o app mostra a distância e as arenas perto do jogador. Arraste o mapa até o pino ficar na entrada." e o mapa (bege liso na captura) com o pino ciano no centro e os botões redondos "+" e "−" de zoom à direita.
  - Botão largo ciano "Salvar" fixo no rodapé, por cima do resto da tela. A bolha do Vel fica sobre o canto do mapa.
- **Toques:**
  - "Trocar capa" e o botão de câmera abrem a galeria do celular para escolher a foto da capa e do logo.
  - No mapa: arrastar move o ponto (o pino fica parado no centro); "+" e "−" dão zoom. "Usar o GPS" lê a localização do celular e leva o pino até lá. "Buscar pelo endereço" procura o endereço escrito e leva o pino até ele (fica apagado com o endereço vazio). Depois de mover o pino pode aparecer "Endereço deste ponto" com o botão "Usar", que troca o endereço pelo do ponto.
  - Comodidades: tocar marca ou desmarca. "Adicionar" põe a comodidade escrita em "Outra comodidade".
  - Dia da semana: tocar liga ou desliga o dia (desligado mostra "Fechado"). Horário: abre uma folha para escolher a hora, de 15 em 15 min ("Seg: abre às", "Seg: fecha às (pode passar da meia-noite)").
  - "Salvar" grava, mostra "Arena atualizada." e volta.
- **Estados capturados:**
  - [Rolada até o fim](12-configuracoes/02-editar-arena-inteira.jpg) — abaixo do mapa (com "© OpenStreetMap" no canto):
    - os botões "Usar o GPS" (bege, ícone de alfinete) e "Buscar pelo endereço" (texto ciano);
    - "WhatsApp": campo com "+5511900000000";
    - "Comodidades": chips em pílula — marcados (fundo ciano claro, borda e texto ciano): "Estacionamento", "Vestiário", "Bar", "Wi-Fi"; desmarcados (brancos, texto escuro): "Ducha", "Lanchonete", "Loja", "Aluguel de raquete", "Área kids", "Churrasqueira", "Pet friendly", "Acessível", "Playground". Depois, campo "Outra comodidade" e o botão bege "Adicionar";
    - "Horário de funcionamento": texto cinza "Período em que a arena está aberta. Não cria horários de reserva (a grade é de cada quadra, em Home › Quadras › Editar), mas horário de quadra que passa do fechamento não aparece para reserva. Pode fechar depois da meia-noite (18:00 às 02:00)." e uma linha por dia: chip do dia marcado em ciano claro ("Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"), dois campos com relógio e "às" no meio — Seg a Sex "07:00 às 23:00", Sáb "08:00 às 20:00", Dom "08:00 às 18:00";
    - o botão "Salvar" no rodapé.
- **Observações:** se o GPS falhar, aparece embaixo dos botões do mapa, em vermelho, "Não deu pra ler o GPS agora. Tente de novo ao ar livre ou ajuste o pino no mapa." (sem permissão: "Sem permissão de localização. Libere nos Ajustes do celular ou ajuste o pino no mapa."; endereço não achado: "Não achamos esse endereço. Arraste o mapa até a arena."). No teste o mapa aparece bege, sem ruas. O WhatsApp sai cru, sem formatação ("+5511900000000"; o exemplo do campo vazio é "(11) 91234-5678").

### 12.3 Localização
![Localização](12-configuracoes/03-localizacao.jpg)

- **Rota técnica:** `ArenaLocation` (param `mode`: `gps` ou `address`)
- **Como se chega:** pelo card de borda ciano "Atualize a localização da arena", que aparece na Agora e na Home enquanto a arena não confirmou endereço e pino. "Atualizar" abre a folha "Atualizar localização — Como você quer marcar a Arena Pé na Areia no mapa?" com "Usar minha localização atual — Melhor opção se você está na arena agora", "Digitar o endereço — Rua, número e cidade" e "Agora não". A primeira abre esta tela já lendo o GPS; a segunda abre com o cursor no endereço. Depois de confirmada, a localização se ajusta em Editar arena (12.2).
- **O que aparece (de cima para baixo):** cabeçalho com voltar, "LOCALIZAÇÃO" e, embaixo do título, "Arena Pé na Areia" em cinza.
  - "Endereço": campo alto com "Rua das Areias, 123 — São Paulo, SP".
  - "Localização no mapa": texto cinza "Confira o pino (arraste o mapa até a entrada) e salve: é por ele que o app mostra a distância até a sua arena." e o mapa bege com o pino ciano no centro, "+" e "−" à direita e "© OpenStreetMap" no canto.
  - Botões "Usar o GPS" (bege, alfinete) e "Buscar pelo endereço" (texto ciano).
  - Caixa bege: "Endereço que os jogadores vão ver" (cinza, negrito) e "Rua das Areias, 123 — São Paulo, SP".
  - Botão largo ciano "Salvar localização" no rodapé. A bolha do Vel fica no canto de baixo à direita, logo acima do botão.
- **Toques:** os mesmos do mapa de 12.2 (arrastar, zoom, "Usar o GPS", "Buscar pelo endereço"). "Salvar localização" grava, mostra "Localização salva. A arena aparece na busca do app." e volta. Sem endereço ou sem ponto, avisa "Escreva o endereço que os jogadores vão ver." ou "Marque o ponto no mapa: use a localização atual ou busque o endereço."
- **Estados capturados:** só este.
- **Observações:** se o GPS falhar (no modo "localização atual" ele é lido ao abrir), aparece embaixo dos botões, em vermelho, "Não deu pra ler o GPS agora. Tente de novo ao ar livre ou ajuste o pino no mapa." Com o endereço apagado, a caixa bege mostra "Escreva o endereço acima".

### 12.4 Dados da empresa
![Dados da empresa](12-configuracoes/04-dados-da-empresa.jpg)

- **Rota técnica:** `CompanyData`
- **Como se chega:** pelo banner do cadastro da arena (Home e Agora), item "Dados da empresa". Não tem linha em Configurações.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "DADOS DA EMPRESA". Texto cinza: "Quem recebe os pagamentos da arena. O titular da conta de recebimento tem que ser o mesmo." Seletor de duas posições numa faixa bege: "Empresa (CNPJ)" (escolhido, placa branca) e "Pessoa física (CPF)". "CNPJ": campo com o exemplo apagado "00.000.000/0000-00". "Razão social": campo com o exemplo "Como está no CNPJ". Botão largo ciano "Salvar" no rodapé.
- **Toques:** "Pessoa física (CPF)" troca os campos para "CPF" ("000.000.000-00") e "Nome completo" ("Como está no CPF"). "Salvar" confere o número (erro aparece em vermelho), grava, mostra "Dados da empresa salvos." e volta.
- **Estados capturados:** só este (vazio, Empresa).
- **Observações:** o CPF nunca volta preenchido do servidor (por segurança). É só do dono.

### 12.5 Senha de acesso
![Senha de acesso](12-configuracoes/05-senha-de-acesso.jpg)

- **Rota técnica:** `AccessPassword`
- **Como se chega:** Conta e segurança (12.6) → "Senha de acesso".
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "SENHA DE ACESSO". Texto cinza: "O login contato@arenapenaareia.com.br vale no app do Velloo Club e no painel web." Três campos de senha vazios: "Senha atual", "Nova senha", "Repetir nova senha". Botão largo ciano "Trocar senha" no rodapé.
- **Toques:** "Trocar senha" confere ("Informe a senha atual.", "A senha precisa de pelo menos 8 caracteres.", "Use letras e números na nova senha.", "As senhas não são iguais."), troca, mostra "Senha alterada. As outras sessões foram encerradas." e volta.
- **Estados capturados:** só este.

### 12.6 Conta e segurança
![Conta e segurança](12-configuracoes/06-conta-e-seguranca.jpg)

- **Rota técnica:** `AccountSecurity`
- **Como se chega:** Configurações → "Conta e segurança" (só o dono).
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "CONTA E SEGURANÇA". Texto cinza: "Quem acessa o Velloo Club e o painel da Arena Pé na Areia e como."
  - Card "Conta": "E-mail de acesso" com "contato@arenapenaareia.com.br"; "WhatsApp de acesso" com "Não informado" e a etiqueta laranja "Não confirmado".
  - Card "Login e verificação": dentro, uma caixa laranja clara de borda laranja "Falta confirmar o WhatsApp de acesso — As duas opções abaixo usam o WhatsApp de acesso: o código de entrada e o aviso vão para ele. Confirme o número para poder ligar.", com o campo "WhatsApp de acesso" (exemplo "(46) 9 0000-0000") e o botão largo bege apagado "Confirmar WhatsApp". Abaixo, "Verificação em duas etapas — Liga depois de confirmar o WhatsApp de acesso: o código vai para ele." com uma chave cinza desligada, e "Aviso de novo acesso — Liga depois de confirmar o WhatsApp de acesso: o aviso vai para ele." com outra chave desligada (as duas apagadas).
  - Card de baixo (ver tela inteira).
- **Toques:**
  - "Confirmar WhatsApp" (acende ao digitar o número) manda um código no WhatsApp; a caixa passa a pedir "Código do WhatsApp" (e "Sua senha", quando precisa), com "Confirmar código", "Mandar de novo" e "Trocar o número" (não capturado).
  - Com o WhatsApp confirmado, as chaves ligam: "Verificação em duas etapas" (o texto vira "Ao entrar de um celular ou computador novo, pede um código no WhatsApp.") e "Aviso de novo acesso" ("Mensagem no WhatsApp sempre que alguém entrar na conta de um lugar novo."). Desligar a verificação pede "Sua senha" com "Cancelar" / "Desligar".
  - "Senha de acesso" → 12.5. "Sessões, acesso do suporte e desativar" abre a página da conta no painel web.
- **Estados capturados:**
  - [Rolada até o fim](12-configuracoes/06-conta-e-seguranca-inteira.jpg) — o último card com "Senha de acesso — Trocar encerra as outras sessões" (seta ">") e "Sessões, acesso do suporte e desativar — No painel web".
- **Observações:** a bolha do Vel cobre a seta da linha "Sessões, acesso do suporte e desativar". No teste o WhatsApp de acesso está "Não informado", mas a tela de entrar diz que o login aceita WhatsApp e a captura 01.2 mostra um código mandado para "(60) 9••••-1300" (aquela captura foi montada à parte).

### 12.7 Equipe
![Equipe](12-configuracoes/07-equipe.jpg)

- **Rota técnica:** `Team`
- **Como se chega:** Configurações → "Equipe" (só o dono).
- **O que aparece (de cima para baixo):** cabeçalho com voltar, "EQUIPE" e "4 pessoas" embaixo. Texto cinza: "Cada pessoa entra com o próprio login e vê só o que você liberar." Botão largo ciano "Convidar pessoa". Um card branco com uma linha por pessoa (avatar vazio, nome, e-mail, função e seções, último acesso):
  - "Marcelo Duarte · você — Dono · Tudo — Último acesso: agora" (sem botão);
  - "Carla Duarte — carla@arenapenaareia.com.br — Gestor · Todas as seções — Último acesso: hoje, 17:55", link ciano "Editar";
  - "Henrique Castro — recepcao@arenapenaareia.com.br — Recepção · Agenda e balcão, Competições, Pessoas — Último acesso: hoje, 18:10", link "Editar";
  - "Larissa Moura — larissa.moura@email.com — Personalizado · Aulas, Social", etiqueta laranja "Convite enviado há 2 dias" e o botão bege em pílula "Reenviar".
  Embaixo do card, em cinza: "Professores e operadores de mesa também continuam podendo entrar pelo link sem login (presença com PIN e mesa de resultados). A equipe é para quem precisa usar o painel ou o app do gestor."
- **Toques:** "Convidar pessoa" → 12.8. "Editar" (ou tocar na linha) abre o mesmo formulário com o nome da pessoa no título, a função escolhida e os botões "Salvar", "Desativar acesso" e "Remover da equipe" (pede confirmação "Remover …? — Ela sai do Club e do painel na hora e não entra mais. Dá pra convidar de novo depois."). "Reenviar" manda o convite de novo. Pessoa desativada mostra "Reativar".
- **Estados capturados:** só este (a tela cabe inteira).
- **Observações:** a bolha do Vel cobre o fim das linhas do texto de rodapé ("podend…", "result…").

### 12.8 Convidar pessoa
![Convidar pessoa](12-configuracoes/08-convidar-pessoa.jpg)

- **Rota técnica:** `TeamMemberForm` (sem params = convite novo)
- **Como se chega:** Equipe (12.7) → "Convidar pessoa".
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "CONVIDAR PESSOA". "Nome" (exemplo "Nome da pessoa") e "E-mail" (exemplo "nome@email.com"). Título "Função" (em caixa alta, "FUNÇÃO") e o texto "Gestor vê tudo; Recepção, a agenda, os clientes e as inscrições. Ajuste marcando ou desmarcando." Três chips: "Gestor", "Recepção" (escolhido: fundo ciano claro, borda e texto ciano) e "Personalizado". Depois, uma lista de seções em cards largos:
  - "Início — Sempre liberado, mostra só os blocos das seções abaixo" (bege, com check, não dá para desmarcar);
  - marcadas (fundo ciano claro, borda ciano, check e texto ciano): "Agenda e balcão — Reservas, horários fixos, day use e receber no balcão", "Competições — Torneios, ligas, rankings e mesa de resultados", "Pessoas — Clientes, avaliações e conversas";
  - desmarcada (branca, sem check): "Aulas — Turmas, presença e reposições".
- **Toques:** escolher uma função marca as seções dela. Marcar ou desmarcar uma seção muda a função para "Personalizado". "Enviar convite" manda o convite por e-mail ("Convite enviado para …") e volta para a Equipe. "Cancelar" volta sem salvar.
- **Estados capturados:**
  - [Rolada até o fim](12-configuracoes/08-convidar-pessoa-inteira.jpg) — abaixo de Pessoas, as seções desmarcadas "Social — Feed e publicações da arena", "Financeiro — Recebimentos, saques e relatórios" e "Configurações — Quadras, preços e perfil da arena". Depois, o card de resumo "O que essa pessoa vai ver" com etiquetas bege "Início", "Agenda", "Competições", "Pessoas"; "Não aparece pra ela — Aulas, Social, Financeiro, Configurações"; "Só você, o dono, vê — Equipe e acessos, Conta e segurança, Taxas do Velloo, Dados da empresa e contas de recebimento". Texto cinza: "Ela recebe o convite por e-mail, cria a própria senha e entra no painel e no app do gestor com o e-mail dela. Dá pra mudar, desativar ou tirar o acesso a qualquer hora." Botão largo ciano "Enviar convite" e o link ciano "Cancelar".
- **Observações:** a bolha do Vel cobre a ponta direita do card "Competições" e do botão "Enviar convite". O resumo diz "Taxas do Velloo" (no plural), enquanto Configurações chama o item de "Taxa do Velloo".

### 12.9 Sem acesso (pessoa da equipe)
![Sem acesso](12-configuracoes/09-sem-acesso.jpg)

- **Rota técnica:** quem barra é o `TeamGate` (em `navigations/Authed`), que mostra `commons/NoAccess` no lugar da tela pedida (na captura, `Financial`).
- **Como se chega:** a pessoa da equipe tenta abrir uma tela fora das seções que o dono liberou, por exemplo por um link, uma notificação ou o Vel. Os atalhos dessas seções já somem da Home e de Configurações. Na captura é Henrique Castro (Recepção) abrindo o Financeiro.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "SEM ACESSO". O resto do chão bege fica vazio até o meio da tela, onde aparecem um círculo cinza claro com um cadeado, o título "Sem acesso", o texto cinza "Seu acesso não inclui Financeiro. Fale com o dono da arena." e um botão ciano em pílula, pequeno, "Voltar". Sem a bolha do Vel, que é só do dono.
- **Toques:** "Voltar" e o voltar do cabeçalho voltam para a tela anterior (ou para a Home).
- **Estados capturados:**
  - [Home da Recepção](12-configuracoes/09-sem-acesso-home-da-recepcao.jpg) — a mesma Home do dono (03.1), com faixa petróleo, "Arena Pé na Areia", os atalhos "Agenda", "Torneio" e "Convocar" e a busca. Muda a grade "Gestão da arena": só "Agendamentos", "Horário fixo", "Diárias"; "Inatividades", "Clientes", "Quadras"; e "Planos" sozinho num card largo na última fileira. Somem "Turmas" e "Professores". Embaixo continuam "Aprovar 4 reservas pendentes" e o começo de "QUEM JOGA AQUI". Não tem a bolha do Vel.
  - [Home da Recepção rolada](12-configuracoes/09-sem-acesso-home-da-recepcao-inteira.jpg) — depois de "Quem joga aqui" ("12 jogadores com o app do Velloo": Lucas, Bia, Camila…) e de "Planos e mensalidades" (Mensal 4x R$ 320,00, Mensal ilimitado R$ 690,00, "Adicionar pes…", "Compartilhar"), vem direto "Eventos" (Mexicano …, Desafio de …, Super 6 Pic…, todos "Aguardando encerramento"). Não tem o bloco "Financeiro".
- **Observações:** numa aba (Eventos, Arena), o aviso aparece sem cabeçalho e o botão vira "Ir para o Início". A mensagem diz o nome da seção que falta. Na Agora da Recepção some também o "Feed dos atletas" (a seção Social não está liberada).
