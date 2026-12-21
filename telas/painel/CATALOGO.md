Atualizado em 21/12/2026

# Catálogo de telas do painel web do Velloo (gestor de arena, páginas públicas e /admin)

Este catálogo mostra e descreve as telas do **painel web** do Velloo como estão na `main` publicada na Vercel em **21/12/2026** (o merge 91743fd). Serve para fazer vídeo e para pedir mudança sem abrir o código: como é cada tela no computador e no celular, o que tem nela de cima para baixo, como se chega e o que cada clique faz.

- **Imagens**: cada tela tem duas imagens, na pasta da área (`03-agenda/…`):
  - `<tela>-desktop.jpg`: computador, janela de 1440 × 900 a 2x (2880 × 1800 px). É a principal, a que entra em vídeo do Club ("o painel no computador").
  - `<tela>-mobile.jpg`: celular, 402 × 874 a 2x (804 × 1748 px), o painel aberto no navegador do celular.
  - `<tela>-<estado>-desktop.jpg` / `-mobile.jpg`: a mesma tela num estado diferente (aba trocada, menu ou modal aberto, formulário preenchido, erro).
  - `<tela>-escuro-…`: tema escuro (menu da arena › "Tema escuro"), só nas telas principais de cada área.
  - `<tela>-inteira-…`: a página rolada até o fim numa imagem alta, em meia resolução (1440 px de largura no computador, 402 no celular) e cortada em 3.000 px (computador) e 5.000 px (celular) de altura. Página que cabe em menos de 1,4 tela não tem "-inteira".
- **Dados**: todos fictícios.
  - A arena é a "Arena Pé na Areia" (Rua das Areias, 123, São Paulo), com 6 quadras (2 de areia, 2 de padel, tênis e pickleball), e o dono logado é Marcelo Duarte. Lucas Almeida, Bia Ferreira, Camila Reis, Diego Martins, Rafael Mello, os professores André Souza e Renata Lima e os outros são inventados, assim como as arenas "Clube Beira-Mar", "Arena Sol Nascente" e "Arena Maré Alta".
  - A data simulada é **segunda-feira, 21/12/2026, 18:30**, a mesma do catálogo do Club. A agenda, as aulas, os clientes, o financeiro, o feed e o Início são o mesmo "mundo" do catálogo do Club, então as duas peças contam a mesma história.
  - Torneios, ligas, rankings, quadras e relatórios vêm do servidor de teste (sandbox), com os nomes de teste trocados por nomes de gente e as datas dos torneios empurradas para perto de 21/12. Páginas públicas e /admin são 100% inventadas para a captura.
  - Avatares são círculos com iniciais e as fotos são só de quadras, sem pessoas.
- **Nada foi gravado**: salvar, criar, excluir e pagar foram respondidos de mentira pela captura, sem tocar em servidor nenhum. Por isso quase não há imagem de "depois de salvar".
- **Peças repetidas** (barra de cima, menus, mesa do dia, botões, abas, tabelas, chaves, mesa ao vivo, telão), com cores, fontes e medidas: `../../componentes/painel/COMPONENTES.md`.
- **Rota**: cada entrada traz o endereço da tela no navegador (ex.: `/agenda`). Ajuda a pedir mudança para o Claude que tem o código.
- **Club e App**: têm catálogos próprios em `../club/CATALOGO.md` e `../app/CATALOGO.md`. O Club tem o mesmo visual do painel (chão bege, card branco, ciano e petróleo); o App do jogador é outro (o "Vidro" escuro).

## Como o painel se organiza

- **Computador**: barra de cima com o logo "velloo club", a ilha petróleo com as abas **Início · Agenda · Aulas · Competições · Pessoas · Social · Financeiro**, e à direita o sino ("Avisos"), o botão ciano **+ Criar** (Reserva, Turma, Torneio, Liga, Ranking, Cliente, Ativação relâmpago, Publicação no feed) e o **menu da arena** (Configurações, Taxa do Velloo, Copiar link de reserva, Mapa do painel, Baixar o app Velloo Club, Tema escuro, Ajuda e suporte, Sair). **⌘K** abre a busca rápida em qualquer tela.
- **Celular**: cabeçalho petróleo (logo, lupa, "+", sino, avatar da arena) e barra de baixo **Início · Agenda · Aulas · Competições · Menu** (o Menu abre o "Mapa do painel", 02.2, com o resto). Tabelas viram cartões.
- **Abas de cada seção** (embaixo do título da página):
  - Agenda: Agenda · Horários fixos · Day use e diárias · Jogos da casa (03).
  - Aulas: Turmas · Aulas avulsas · Reposições · Presença · Professores (04).
  - Competições: Torneios · Ligas · Rankings (05, 06, 07).
  - Pessoas: Clientes · Planos · Conversas · Avaliações · Cupons e campanhas (08).
  - Social: o feed da arena (09).
  - Financeiro: Resumo · Cobranças · Recebimentos · Repasses · Saques · Relatórios (10).
  - Configurações (pelo menu da arena): Perfil da arena · Quadras · Equipe e acessos · Taxa do Velloo · Ajuda e suporte (11).
- **Início** (02) é a primeira tela depois do login: faixa do dia, números, "Precisa de você", a **mesa do dia** (quadras × horas, com a linha vermelha do agora), torneios do dia, jogos abertos e o feed.
- **Torneio** (05): cada torneio tem 4 abas no endereço (`?tab=overview|subscribes|competition|config`), cada categoria tem as dela, e há a **mesa ao vivo** (`/live-scoring`) e o **telão** (`/painel`).
- **Páginas públicas** (12) são o que o jogador abre por link, sem login: a página da arena para reservar, o torneio, a inscrição, os convites, a mesa do operador, o link do professor.
- **/admin** (13) é a ferramenta interna da equipe do Velloo (moderação, suporte, números, custos). Não é do gestor de arena e não entra em vídeo.
- **Vel**: a bolinha com rostinho no canto de baixo à direita, em toda tela logada, é o assistente. Clicar abre a conversa.
- **Visual "areia e água"**: chão bege claro `#FAF6F2`, cards brancos com borda areia `#E9E2D9`, botão de ação ciano `#16B0C4` com texto petróleo escuro, marca em petróleo `#0D5C6D`; títulos e números em Creato Display, o resto em DM Sans. O tema escuro é petróleo `#07141C`.

## O que não tem imagem (e por quê)

| Tela / momento | Motivo |
|---|---|
| Depois de salvar, criar, excluir ou pagar (toasts "Salvo.", "Publicado.", telas de sucesso dos formulários internos) | A captura não grava nada. Os textos estão em "Cliques" de cada tela |
| Passos 2 em diante da maioria dos formulários (nova turma, novo campeonato, nova liga, nova quadra, horário fixo) | Só avançam com escolhas e gravações que a captura não faz. Os rótulos de cada passo estão descritos pelo código |
| Conversa com o Vel (assistente de cadastro, de campeonato, de liga e a bolha) | Depende da IA ao vivo, que a captura não chama. Só a abertura tem imagem (01.8) |
| Telas vazias e de erro da área logada ("Nenhum … ainda", "Não foi possível carregar…") | A arena de teste tem dados em quase tudo. O texto exato de cada vazio e erro está em Observações. Há imagens de vazio em Aulas avulsas, Rascunhos, Cupons e alguns outros |
| Pagamento com cartão (Stripe) na página da arena e na inscrição | O Stripe não carrega fora do ar. O PIX tem imagem (12.1) e o retorno do cartão também (12.2) |
| Inscrição pelo link depois do pagamento ("pronto") | A cadeia de respostas é longa demais para inventar com segurança. O passo do código e o de WhatsApp confirmado têm imagem (12.7, 12.8) |
| Torneio público e convite no celular abrindo o app | No iPhone essas páginas mandam para o app ou para a loja depois de 1,6 s, e a captura bloqueia a saída. Há uma imagem do torneio no iPhone com inscrição pela web (12.5) |
| Telão (painel da TV) na visão "Quadras" | Não capturado; descrito em 05.28 |
| Versão de celular dos estados do /admin | A área é feita para computador; no celular só a tela base de cada página tem imagem |
| Tema escuro das telas que não são a principal da área | Para caber no tamanho; o escuro é o mesmo desenho com outras cores (ver as telas principais) |
| Visão de uma sede convidada numa liga (06.11 mostra a arena como organizadora) | Os dados de teste dão a Arena Pé na Areia como dona das duas ligas |
| Seletores do navegador e do sistema (calendário nativo, escolher arquivo, imprimir PDF, compartilhar, WhatsApp) | São do navegador ou do celular |

## Limites desta captura (para não estranhar)

- **Números que não batem entre telas**: parte dos dados vem do servidor de teste e parte foi inventada para a captura. Exemplos: o Início diz "19 reservas" e a lista de agendamentos 18; o recebido de dezembro é R$ 15.810 nos cartões do Financeiro e R$ 15.360 somando o dia a dia; cada relatório mostra uma receita diferente; o Open de Verão tem inscrição de R$ 70 em um lugar e "Sem valor definido" em outro; a Copa Pé na Areia tem "4 categorias · 5 inscrições" na lista e uma categoria com 3 duplas na mesa. Cada caso está em Observações da tela. Num vídeo, não mostre lado a lado duas telas cujos números o público possa comparar.
- **O servidor de teste está atrás da `main`** em algumas rotas: o financeiro da liga mostra "As anuidades não carregaram." (06.9) e os torneios encerrados não têm o resumo de dinheiro. Onde a tela mostra aviso de erro por isso, está anotado.
- **Jogo em quadra na mesa ao vivo** (05.26), no telão (05.28) e na mesa do operador (12.20 a 12.22) foi colocado para a captura: a Quadra 1 recebeu o jogo 1 da Copa Pé na Areia às 18:16.
- **Datas de torneio** do servidor de teste foram empurradas para perto de 21/12, então quase todos dizem "20 a 21 dez" e alguns que já passaram ainda aparecem como "Em breve".
- **Imagens "-inteira"** param em 3.000 px (computador) e 5.000 px (celular) de altura; as páginas mais longas ficam cortadas embaixo. No celular, a barra de baixo às vezes aparece no meio da imagem inteira (é emenda da captura, não da tela).
- **Mapas** e o QR code de alguns cartões são de mentira.
- **Possíveis erros do próprio painel** vistos durante a captura estão nas Observações de cada tela, marcados como "possível bug".

## Índice

| Área | Telas (entradas) | Imagens de tela e estado (computador + celular) | Tema escuro | Inteiras | Imagens no total |
|---|---|---|---|---|---|
| [01 · Entrada](#01--entrada) | 14 | 58 | 2 | 4 | 64 |
| [02 · Início](#02--início) | 3 | 14 | 2 | 3 | 19 |
| [03 · Agenda](#03--agenda) | 12 | 40 | 2 | 11 | 53 |
| [04 · Aulas](#04--aulas) | 13 | 37 | 2 | 9 | 48 |
| [05 · Competições · Torneios](#05--competições--torneios) | 32 | 73 | 8 | 38 | 119 |
| [06 · Competições · Ligas](#06--competições--ligas) | 12 | 26 | 2 | 7 | 35 |
| [07 · Competições · Rankings](#07--competições--rankings) | 10 | 22 | 2 | 17 | 41 |
| [08 · Pessoas](#08--pessoas) | 7 | 24 | 2 | 8 | 34 |
| [09 · Social](#09--social) | 1 | 4 | 2 | 2 | 8 |
| [10 · Financeiro](#10--financeiro) | 13 | 32 | 2 | 16 | 50 |
| [11 · Configurações](#11--configurações) | 14 | 30 | 2 | 22 | 54 |
| [12 · Páginas públicas](#12--páginas-públicas) | 31 | 142 | 6 | 15 | 163 |
| [13 · /admin · área da equipe Velloo](#13--admin--área-da-equipe-velloo) | 21 | 63 | 1 | 14 | 78 |
| **Total** | **183** | **565** | **35** | **166** | **766** |

---

## 01 · Entrada

Tudo o que aparece antes de o gestor estar dentro do painel: a página de vendas que abre no endereço principal (`/`), o login com os seus estados (senha errada, confirmação pelo WhatsApp quando o aparelho é novo, escolha de arena, arena desativada), o "Esqueci minha senha", o cadastro de arena em 5 passos (com o atalho de cadastrar conversando com o Vel), os termos, a privacidade, a página de endereço errado (404) e o aviso que o celular mostra no lugar do painel ("No celular, use o app Velloo Club"). As telas de entrada usam o chão bege claro do painel com um card branco no centro; a landing é toda em petróleo escuro.

### 01.1 Login
![Login (computador)](01-entrada/01-login-desktop.jpg)
![Login (celular)](01-entrada/01-login-mobile.jpg)

- **Rota:** `/login`
- **Como se chega:** pelo "Entrar" da landing (01.12), pelo "Já tem conta? Entrar" do cadastro, pelo "Voltar para entrar" do Esqueci minha senha, pelo botão "Ir para o login" da página 404 e pelo "Sair" do Menu da arena (02.1). Quem já está logado e abre `/login` cai direto no Início.
- **O que aparece (de cima para baixo):**
  - Chão bege claro. No centro, um card branco de cantos arredondados.
  - No alto do card, o logo "velloo club" em ciano e, embaixo, "Painel de gestão da arena".
  - Campo "E-mail ou WhatsApp", com o texto de exemplo "voce@suaarena.com ou (46) 99999-0000".
  - Campo "Senha", com o exemplo "Sua senha" e um olho à direita ("Mostrar senha") que deixa ver o que foi digitado.
  - Link ciano "Esqueci minha senha".
  - Botão largo ciano "Entrar".
  - Embaixo: "Ainda não tem conta?" e o link "Cadastre sua arena".
- **No celular:** o mesmo card ocupa a largura toda e fica no alto da tela. O texto de exemplo do primeiro campo aparece cortado no fim ("…99999-000"), porque não cabe.
- **Cliques:**
  - "Entrar" manda o login; enquanto espera, o botão vira "Entrando…". Deu certo: abre o Início (`/dashboard`, 02.1).
  - "Esqueci minha senha" abre 01.5 já com o login que estava digitado.
  - "Cadastre sua arena" abre o cadastro (01.8).
  - O olho mostra e esconde a senha.
- **Estados capturados:**
  - [preenchido](01-entrada/01-login-preenchido-desktop.jpg) · [celular](01-entrada/01-login-preenchido-mobile.jpg) — o login "contato@arenapenaareia.com.br" digitado e a senha em bolinhas.
  - [senha errada](01-entrada/01-login-senha-errada-desktop.jpg) · [celular](01-entrada/01-login-senha-errada-mobile.jpg) — caixa rosada de erro dentro do card: "E-mail/WhatsApp ou senha incorretos." O que foi digitado continua nos campos.
  - Tema escuro: [computador](01-entrada/01-login-escuro-desktop.jpg) · [celular](01-entrada/01-login-escuro-mobile.jpg). Fundo petróleo, card petróleo mais escuro, letras claras e o ciano mais vivo.
- **Observações:**
  - Quando a sessão é encerrada de outro aparelho, o login abre com um aviso amarelo explicando isso. Depois de criar senha nova pelo "Esqueci minha senha" sem entrar direto, abre com o aviso verde "Senha nova criada. Entre com ela." Nenhum dos dois avisos tem imagem.
  - No celular de verdade (iPhone ou Android), quem abre `/login` vê antes o aviso de 01.14.

### 01.2 Login: Confirme que é você
![Confirme que é você (computador)](01-entrada/02-login-confirme-que-e-voce-desktop.jpg)
![Confirme que é você (celular)](01-entrada/02-login-confirme-que-e-voce-mobile.jpg)

- **Rota:** `/login` (o mesmo card muda de conteúdo)
- **Como se chega:** login e senha certos, mas o aparelho (navegador) nunca entrou nessa conta. O servidor pede um código mandado no WhatsApp de acesso.
- **O que aparece (de cima para baixo):**
  - Logo e "Painel de gestão da arena", como no login.
  - Título "Confirme que é você".
  - Texto: "Este aparelho é novo para a conta. Mandamos um código no WhatsApp de acesso (60) 9••••-1000." (o número vem escondido no meio).
  - Campo "Código", com o exemplo "000000".
  - Botão ciano "Entrar".
  - Dois links: "Mandar outro código" e "Voltar".
- **No celular:** igual, com o card na largura toda.
- **Cliques:**
  - "Entrar" confere o código; enquanto espera, vira "Conferindo…". Certo: abre o Início. Com menos de 6 números aparece "Digite o código que chegou no WhatsApp."
  - "Mandar outro código" refaz o login por trás e manda um código novo.
  - "Voltar" volta ao card de login com e-mail e senha.
- **Estados capturados:**
  - [código errado](01-entrada/02-login-confirme-que-e-voce-codigo-errado-desktop.jpg) · [celular](01-entrada/02-login-confirme-que-e-voce-codigo-errado-mobile.jpg) — "123456" digitado e a caixa rosada "Código errado. Confira e tente de novo."
- **Observações:** o código vale 10 minutos. Se passar disso, o card volta sozinho para o login com senha e uma mensagem de que o código venceu (sem imagem).

### 01.3 Login: Escolha a arena
![Escolha a arena (computador)](01-entrada/03-login-escolher-arena-desktop.jpg)
![Escolha a arena (celular)](01-entrada/03-login-escolher-arena-mobile.jpg)

- **Rota:** `/login`
- **Como se chega:** o login (aqui o WhatsApp "(60) 99000-1300") entra em mais de uma arena.
- **O que aparece (de cima para baixo):**
  - Logo e "Painel de gestão da arena".
  - Título "Escolha a arena" e o texto "Seu login entra em mais de uma arena. Escolha qual abrir."
  - Um botão largo por arena: "Arena Pé na Areia" e "Clube Beira-Mar".
  - Link "Voltar".
- **No celular:** igual, botões na largura toda.
- **Cliques:** cada botão entra naquela arena e abre o Início. "Voltar" volta ao login.
- **Estados capturados:** só o estado base.

### 01.4 Login: arena desativada
![Arena desativada (computador)](01-entrada/04-login-arena-desativada-desktop.jpg)
![Arena desativada (celular)](01-entrada/04-login-arena-desativada-mobile.jpg)

- **Rota:** `/login`
- **Como se chega:** login certo de uma arena que o dono desativou e que ainda está no prazo de voltar.
- **O que aparece (de cima para baixo):** o card de login preenchido e, dentro dele, a caixa rosada "Esta arena está desativada. Você pode reativar até 15/01/2027." Logo abaixo, um botão de contorno "Reativar a arena".
- **No celular:** igual.
- **Cliques:** "Reativar a arena" entra de novo pedindo a reativação. Deu certo: aviso "Arena reativada. Ela volta a aparecer no app." e abre o Início.
- **Estados capturados:** só o estado base.
- **Observações:** depois do prazo, a arena não pode mais ser reativada e o botão não aparece (sem imagem).

### 01.5 Esqueci minha senha
![Esqueci minha senha (computador)](01-entrada/05-esqueci-senha-desktop.jpg)
![Esqueci minha senha (celular)](01-entrada/05-esqueci-senha-mobile.jpg)

- **Rota:** `/esqueci-senha`
- **Como se chega:** link "Esqueci minha senha" do login (01.1). O app Velloo Club também abre esta página no navegador do celular, por isso ela não mostra o aviso de 01.14.
- **O que aparece (de cima para baixo):**
  - Card branco com o logo.
  - Título "Esqueci minha senha" e o texto "Digite o e-mail ou WhatsApp com que você entra. Mandamos um código para criar uma senha nova."
  - Campo com o exemplo "voce@suaarena.com ou (46) 99999-0000".
  - Botão ciano "Mandar código".
  - Link "Lembrou? Voltar para entrar".
- **No celular:** o card na largura toda, no alto.
- **Cliques:**
  - "Mandar código" vira "Mandando…" e, se deu certo, troca o card pelo passo 2 ("Crie a senha nova"). Campo vazio: "Informe o e-mail ou WhatsApp com que você entra."
  - "Lembrou? Voltar para entrar" volta ao login.
  - No passo 2: "Criar senha e entrar" vira "Salvando…" e, se deu certo, já entra e abre o Início. "Mandar outro código" mostra "Mandamos outro código." "Voltar" volta ao passo 1.
- **Estados capturados:**
  - [preenchido](01-entrada/05-esqueci-senha-preenchido-desktop.jpg) · [celular](01-entrada/05-esqueci-senha-preenchido-mobile.jpg) — "contato@arenapenaareia.com.br" digitado no campo.
  - [código e senha nova](01-entrada/05-esqueci-senha-codigo-e-senha-nova-desktop.jpg) · [celular](01-entrada/05-esqueci-senha-codigo-e-senha-nova-mobile.jpg) — o passo 2: título "Crie a senha nova", texto "Mandamos um código no seu WhatsApp (60) 9••••-1000. Ele vale 15 minutos.", campos "Código" (exemplo "000000"), "Senha nova" (exemplo "8 ou mais, com letras e números") e "Repita a senha nova" (exemplo "A mesma senha"), botão ciano "Criar senha e entrar" e os links "Mandar outro código" e "Voltar".
  - [senhas diferentes](01-entrada/05-esqueci-senha-senhas-diferentes-desktop.jpg) · [celular](01-entrada/05-esqueci-senha-senhas-diferentes-mobile.jpg) — código "482913", "areia2026" numa senha e "areia2027" na outra: erro "As duas senhas não são iguais."
  - [código errado](01-entrada/05-esqueci-senha-codigo-errado-desktop.jpg) · [celular](01-entrada/05-esqueci-senha-codigo-errado-mobile.jpg) — as duas senhas iguais, mas o servidor recusa o código: "Código errado. Confira e tente de novo."
- **Observações:** as outras regras da senha nova, sem imagem: "A senha precisa de pelo menos 8 caracteres.", "A senha pode ter no máximo 64 caracteres.", "A senha precisa ter letras e números." Falha do servidor ao trocar: "Não deu para trocar a senha agora. Tente de novo."

### 01.6 Esqueci minha senha: login sem como receber o código
![Sem canal (computador)](01-entrada/06-esqueci-senha-sem-canal-desktop.jpg)
![Sem canal (celular)](01-entrada/06-esqueci-senha-sem-canal-mobile.jpg)

- **Rota:** `/esqueci-senha`
- **Como se chega:** o login digitado ("henrique.castro@email.com") existe, mas não tem WhatsApp nem e-mail por onde mandar o código.
- **O que aparece:** o passo 1 com o login digitado e a caixa rosada "Não achamos como mandar o código para esse login. Fale com o dono da arena ou com o suporte do Velloo." O card não avança.
- **No celular:** igual.
- **Cliques:** os mesmos do passo 1.
- **Estados capturados:** só o estado base.

### 01.7 Esqueci minha senha: código pelo e-mail
![Por e-mail (computador)](01-entrada/07-esqueci-senha-por-email-desktop.jpg)
![Por e-mail (celular)](01-entrada/07-esqueci-senha-por-email-mobile.jpg)

- **Rota:** `/esqueci-senha`
- **Como se chega:** login "carla@arenapenaareia.com.br", de uma pessoa da equipe sem WhatsApp cadastrado. O código vai por e-mail.
- **O que aparece:** o passo 2 ("Crie a senha nova") com o texto "Mandamos um código no seu e-mail c•••@arenapenaareia.com.br. Ele vale 15 minutos." e os mesmos campos e botões de 01.5.
- **No celular:** igual.
- **Cliques:** como em 01.5. Código curto aqui avisa "Digite o código que chegou no e-mail."
- **Estados capturados:** só o estado base.

### 01.8 Cadastro de arena
![Cadastro (computador)](01-entrada/08-cadastro-desktop.jpg)
![Cadastro (celular)](01-entrada/08-cadastro-mobile.jpg)

- **Rota:** `/cadastro` (com `?veio=torneio` quando chega do app; com `?assistente=1` abre direto a conversa com o Vel)
- **Como se chega:** "Cadastrar minha arena" da landing (01.12), "Cadastre sua arena" do login, rodapé dos termos e da privacidade. O app Velloo Club manda para cá no navegador (o app não cadastra arena).
- **O que aparece (de cima para baixo), passo 1:**
  - Logo "velloo club" no alto, centralizado, e embaixo uma barra de progresso de 5 tracinhos (o primeiro em ciano).
  - Título "Como você vai usar o Velloo Club?" e a frase "Cadastre sua arena no Velloo: grátis, sem mensalidade."
  - Três opções em cards, uma embaixo da outra: "Agendamentos e aulas", "Torneios e ligas" e "Agenda, aulas e torneios" (esta vem marcada, com borda ciano).
  - Nota: "Isso só muda a tela que abre primeiro. Todo o resto fica liberado."
  - Botão ciano largo "Começar com Agenda, aulas e torneios" (o nome muda com a opção) e embaixo "Já tem conta? Entrar".
- **Os 5 passos:** 1 "Como você vai usar o Velloo Club?", 2 "Quem responde pela arena?", 3 "Sua arena", 4 "Quadras e horário", 5 "Faturamento". A partir do passo 2 aparece uma seta "<" no canto de cima, à esquerda, para voltar um passo. A conta só é criada no fim; o que foi preenchido fica guardado no navegador (sem a senha), e quem fecha a aba volta de onde parou.
- **No celular:** os mesmos cards na largura toda. O botão principal fica preso no rodapé da tela, por cima do conteúdo.
- **Cliques:**
  - Escolher uma opção troca o texto do botão. "Começar com…" vai ao passo 2.
  - "Já tem conta? Entrar" abre o login.
  - No passo 2: "Cadastrar com o Vel" abre a conversa com o assistente. "Enviar código" manda um código pelo WhatsApp; depois aparecem "Código de 6 dígitos", "Confirmar" (vira "Confirmando…") e "Reenviar em Ns", que vira "Reenviar código". "Continuar" confere os campos e vai ao passo 3.
- **Estados capturados:**
  - [veio do app](01-entrada/08-cadastro-veio-do-app-desktop.jpg) · [celular](01-entrada/08-cadastro-veio-do-app-mobile.jpg) — aberto com `?veio=torneio`: no alto aparece "Você veio do app tocando em Criar torneio.", a opção "Torneios e ligas" já vem marcada e ganha a etiqueta "Veio do app".
  - [responsável](01-entrada/08-cadastro-responsavel-desktop.jpg) · [celular](01-entrada/08-cadastro-responsavel-mobile.jpg) — o passo 2, "Quem responde pela arena?". Em cima, um quadro verde-água "O Velloo configura sua arena pra você" com o texto "Cole o link da sua página de reservas (Agendei, WebQuadras, Matchpoint), o Instagram ou mande o PDF. O Vel, nosso assistente, monta quadras, horários e preços, e você só confere." e o botão branco "Cadastrar com o Vel". Depois os campos "Nome completo" (exemplo "Como está no documento"), "CPF" ("000.000.000-00"), "Papel na arena" (lista "Selecione", com "Proprietário(a)", "Sócio(a)", "Gerente", "Professor(a) responsável"), o quadro "Celular / WhatsApp" com "Número com DDD" ("(11) 99999-0000"), o botão "Enviar código" e a dica "Enviamos um código pelo WhatsApp para confirmar que o número é seu.", e no fim a caixinha "Li e aceito os termos de uso e a política de privacidade." com a linha "A arena é controladora dos dados dos seus atletas e o Velloo é o operador, nos termos da LGPD." Página inteira no celular: .
  - [campos que faltam](01-entrada/08-cadastro-campos-que-faltam-desktop.jpg) · [celular](01-entrada/08-cadastro-campos-que-faltam-mobile.jpg) — "Continuar" com tudo vazio: cada campo fica com borda vermelha e a frase embaixo: "Informe o nome completo.", "CPF inválido. Confira os dígitos.", "Escolha o seu papel na arena.", "Informe um celular com DDD." e "É preciso aceitar os termos de uso e a política de privacidade."
  - [assistente](01-entrada/08-cadastro-assistente-desktop.jpg) · [celular](01-entrada/08-cadastro-assistente-mobile.jpg) — aberto com `?assistente=1`: título "Cadastro com o Vel", a frase "Cadastre sua arena no Velloo: grátis, sem mensalidade.", uma caixa de conversa com o avatar do Vel, embaixo o campo "Escreva sua resposta" com um clipe (mandar PDF) e o botão de enviar, e os links "Preencher pelo formulário" e "Já tem conta? Entrar".
- **Observações:**
  - Na conversa, o Vel pergunta o que precisa e monta as quadras sozinho a partir do link ou do PDF. Celular, CPF e senha são pedidos num cartãozinho à parte que o assistente não lê ("Fica só neste navegador até o cadastro. O assistente não vê."); conferidos, viram "Celular confirmado ✓", "CPF informado ✓", "Senha definida ✓". No fim aparecem "Confira os dados da arena" e o botão "Continuar para o pagamento", que pula para o passo 5. PDF errado: "Mande um arquivo PDF." ou "PDF grande demais (até 10 MB)."
  - Na captura do assistente o primeiro balão do Vel aparece vazio (ver notas).

### 01.9 Cadastro de arena com convite (celular confirmado e passos 3 a 5)
![Celular confirmado (computador)](01-entrada/09-cadastro-celular-confirmado-desktop.jpg)
![Celular confirmado (celular)](01-entrada/09-cadastro-celular-confirmado-mobile.jpg)

- **Rota:** `/cadastro?convite=PILOTO`
- **Como se chega:** link de convite da equipe do Velloo para uma arena piloto. As capturas seguem um cadastro já começado: responsável "Marcelo Duarte", CPF "123.456.789-09", celular "(60) 99000-1000", papel "Proprietário(a)", arena "Arena Sol Nascente".
- **O que aparece (de cima para baixo), no estado base:** o passo 2 todo preenchido, com o celular já confirmado: no quadro "Celular / WhatsApp" aparece a pílula verde "Celular confirmado" e a linha "Número confirmado. Usar outro número". Termos marcados. Botão "Continuar".
- **No celular:** igual, com o "Continuar" preso no rodapé.
- **Cliques:** "Usar outro número" desfaz a confirmação. "Continuar" vai ao passo seguinte. A seta "<" volta.
- **Estados capturados:**
  - [passo 3, Sua arena](01-entrada/09-cadastro-celular-confirmado-arena-desktop.jpg) · [celular](01-entrada/09-cadastro-celular-confirmado-arena-mobile.jpg) — título "Sua arena": "Nome fantasia" ("Arena Sol Nascente"), "Email da arena" ("marcelo.duarte@email.com", com a dica "Este será o email de login no Velloo Club."), "Senha" e "Confirmar senha" (em bolinhas), o quadro "Endereço" com CEP "01310-100", Número "123", Complemento (exemplo "Sala, bloco, referência"), Logradouro "Rua das Areias", Bairro "Centro", Cidade "São Paulo", UF "SP" e a dica "A localização exata no mapa você ajusta depois pelo Velloo Club.", "Instagram (opcional)" ("arenasolnascente", dica "Sem o @."), "WhatsApp público" (dica "É o número que os atletas veem na página da arena.") e o quadro "Esportes" ("Definem as categorias e rankings da arena e as quadras do próximo passo.") com as pílulas "Beach Tennis", "Padel", "Tênis", "Pickleball" (as duas primeiras marcadas).
  - [passo 4, Quadras e horário](01-entrada/09-cadastro-celular-confirmado-quadras-e-horarios-desktop.jpg) · [celular](01-entrada/09-cadastro-celular-confirmado-quadras-e-horarios-mobile.jpg) — título "Quadras e horário": quadro "Logo da arena" ("PNG, JPG ou SVG até 5 MB, no mínimo 400×400. Fica quadrada: aparece no app do atleta e no painel de quadras.", "Nenhum arquivo escolhido", botão "Escolher arquivo"); quadro "Quadras" com uma quadra ("Esporte" Beach Tennis, "Nome ou número" "Quadra 1", caixinhas "Coberta" e "Com iluminação" marcada, link "Duplicar") e o botão de contorno "+ Adicionar quadra"; quadro "Horário de funcionamento" ("Um dia pode ter mais de uma faixa (manhã e noite, por exemplo). As quadras nascem com esta grade; os preços você define depois.") com uma linha por dia: Segunda a Sábado marcados, "08:00 até 22:00", links "Copiar para os outros dias" e "+ Adicionar faixa"; Domingo desmarcado, "Fechado"; quadro "Duração padrão da reserva" com "60 min" (marcado) e "90 min" e a dica "Vale para todas as quadras. Dá para mudar por quadra depois."
  - [passo 5, Faturamento](01-entrada/09-cadastro-celular-confirmado-dados-da-empresa-desktop.jpg) · [celular](01-entrada/09-cadastro-celular-confirmado-dados-da-empresa-mobile.jpg) — os 5 tracinhos em ciano, título "Faturamento"; quadro "Dados de faturamento" com a chave "Pessoa jurídica" (marcada) / "Pessoa física" e os campos "CNPJ" ("00.000.000/0000-00") e "Razão social"; quadro "Código de convite" com "Código" "PILOTO" e a dica "O código que veio no seu convite."; quadro verde-água "O Velloo Club é grátis para a sua arena." com "O Velloo ganha R$ 0,47 por pagamento: o atleta paga junto quando paga pelo app ou pelo link, e o que você recebe no balcão entra na fatura do mês."; botão largo "Criar a conta".
- **Observações:**
  - "Criar a conta" vira "Criando a conta…" e, se deu certo, abre o Início com a mensagem de boas-vindas (`/dashboard?boasvindas=1`).
  - Em "Pessoa física" os campos viram "CPF" e "Nome completo". Sem convite na rota, o quadro "Código de convite" não aparece.
  - No passo 3, "Continuar" confere se o e-mail já tem conta ("Este email já tem conta no Velloo Club. Entre ou use outro.") e se já existe arena com o mesmo nome na mesma cidade. Nesse caso aparece "Já existe uma arena chamada … em …. Se é a sua, peça acesso em vez de criar outra." com o botão "Solicitar acesso" e o botão principal vira "Editar dados". Sem imagem.
  - No passo 3 capturado, abaixo do CEP, aparece "Buscando endereço…" mesmo com o endereço já preenchido (ver notas).

### 01.10 Termos de uso
![Termos (computador)](01-entrada/10-termos-desktop.jpg)
![Termos (celular)](01-entrada/10-termos-mobile.jpg)

- **Rota:** `/termos`
- **Como se chega:** link "termos de uso" do passo 2 do cadastro e rodapé da privacidade. Abre sem login.
- **O que aparece (de cima para baixo):** card branco largo sobre o bege, com o logo; título "Termos de uso do Velloo Club"; uma nota de que é a versão resumida; as seções "O serviço", "Taxa por pagamento" e "Conta e acesso", em texto corrido; no rodapé os links "Termos de uso · Privacidade · Cadastrar arena".
- **No celular:** o mesmo texto em coluna única.
- **Cliques:** links do rodapé levam a 01.11 e 01.8.
- **Estados capturados:** só o estado base.

### 01.11 Política de privacidade
![Privacidade (computador)](01-entrada/11-privacidade-desktop.jpg)
![Privacidade (celular)](01-entrada/11-privacidade-mobile.jpg)

- **Rota:** `/privacidade`
- **Como se chega:** link "política de privacidade" do cadastro e rodapé dos termos. Abre sem login.
- **O que aparece (de cima para baixo):** o mesmo card dos termos, com o título "Política de privacidade" e as seções "Papéis na LGPD", "Dados da arena e do responsável", "Fotos e inteligência artificial", "O assistente Vel", "Marcação em jogos e convite pelo número", "Mensagens do chat", "Conta privada", "Vrating (beta)", "Uso do app" e "Seus direitos". Rodapé com os mesmos três links.
- **No celular:** coluna única, texto longo.
- **Cliques:** links do rodapé.
- **Estados capturados:**
  - Página inteira: [computador](01-entrada/11-privacidade-inteira-desktop.jpg) · [celular](01-entrada/11-privacidade-inteira-mobile.jpg).

### 01.12 Landing (página de vendas)
![Landing (computador)](01-entrada/12-landing-desktop.jpg)
![Landing (celular)](01-entrada/12-landing-mobile.jpg)

- **Rota:** `/`
- **Como se chega:** é o endereço principal do painel para quem não está logado. Logado, `/` pula direto para o Início.
- **O que aparece (de cima para baixo):**
  - Página toda em petróleo escuro. Barra de cima com o logo "velloo club" e os links "Cadastro único", "Módulos", "Apps", "Quanto custa", "Fale conosco"; à direita, "Entrar".
  - Topo: linha ciano "Gestão de arenas · Beach tennis, padel e tênis", título grande branco "Mais atleta na quadra, menos trabalho no balcão.", a frase "Torneio com inscrição e placar pelo celular. E cada atleta chega com um cadastro só.", os botões "Cadastrar minha arena" (ciano) e "Falar no WhatsApp" (contorno, com o ícone do WhatsApp), a linha "Grátis, sem mensalidade. O Velloo ganha R$ 0,47 por pagamento." e os números "400+ atletas" e "100+ torneios criados".
  - Uma janela de navegador desenhada ("vellooclub.com/tournaments/painel") com a mesa do torneio "Open Pé na Areia de Primavera" "AO VIVO", os números "3 Categorias", "36 Inscrições", "31 Jogos", "2 Fila de espera", a coluna vermelha "EM QUADRA" e a chave "Fase eliminatória"; ao lado, um celular com a tela "Misto C" do app e os placares; na frente, o cartão branco "Inscrições do torneio R$ 4.320 36 duplas × R$ 120" com a pílula verde "+R$ 120 · nova dupla pagou pelo app".
  - Outra janela, "Monte uma categoria", mostrando como se cria uma categoria (esporte, gênero, formato, nível).
  - Quadro "Novo · Assistente de cadastro" com "O Velloo configura sua arena pra você", o mesmo texto do cadastro sobre Agendei, WebQuadras e Matchpoint, e o botão "Configurar minha arena".
  - "Um atleta, um cadastro": texto à esquerda e, à direita, o perfil desenhado da atleta "Júlia Castro" e o card "Circuito Litoral Sul".
  - "Por dentro dos módulos" ("O que a arena usa no dia a dia, do primeiro horário ao último."), com as abas "Agendamento", "Turmas", "Torneios". Em Agendamento: "A agenda que divulga os próprios horários livres", lista com checks e a tela "Minha Agenda" no computador e no celular.
  - "Dois apps, o mesmo cadastro": o Velloo Club (gestor) e o Velloo App (atleta), com botões de loja e telas.
  - "Como funciona" em 3 passos: "Cadastre sua arena.", "Crie seu primeiro torneio ou abra a agenda.", "Convide seus atletas."
  - "Grátis para a sua arena, sem mensalidade" ("O Velloo só ganha quando a sua arena recebe: R$ 0,47 por pagamento."), com dois cards: "Tudo liberado" (lista do que vem incluído e o botão "Cadastrar minha arena") e "R$ 0,47 por pagamento" (o que conta como pagamento e o botão "Falar no WhatsApp").
  - "Perguntas frequentes", em sanfona: "Quanto custa o Velloo Club?", "Preciso cadastrar cartão ou assinar alguma coisa?", "Meus atletas precisam baixar o app?", "Já tenho os clientes cadastrados em outro lugar.", "Como funciona o suporte?"
  - Fechamento: "Comece a usar o Velloo Club na sua arena", "Crie o primeiro torneio ainda hoje e veja os atletas se inscrevendo pelo app." e os dois botões.
  - Rodapé: logo, "Gestão de arenas de beach tennis, padel, tênis e pickleball.", links "Entrar", "Cadastrar minha arena", "Fale com a gente pelo WhatsApp", "Baixar o app do Club" e "Velloo, 2026."
- **No celular:** barra de cima só com o logo, "Entrar" e um botão redondo de menu (três traços). O botão "Cadastrar minha arena" ocupa a largura toda e "Falar no WhatsApp" vira link sublinhado. A janela do torneio fica cortada nas laterais, com o celular desenhado no meio. A criação de categoria vira o botão "Ver como cria um torneio" e os dois apps viram abas "Club" e "App". Rolando a página, um botão "Cadastrar minha arena" fica preso no rodapé.
- **Cliques:**
  - Links da barra rolam até a seção ("Fale conosco" abre o WhatsApp do suporte). "Entrar" abre o login.
  - "Cadastrar minha arena" abre `/cadastro`. "Configurar minha arena" abre a conversa com o Vel (`/cadastro?assistente=1`). "Falar no WhatsApp" abre o WhatsApp do Velloo com a mensagem "Olá, quero saber mais sobre o Velloo Club para a minha arena." já escrita.
  - Abas de "Por dentro dos módulos" trocam o texto e a tela. Cada pergunta abre a resposta.
  - "Baixar o app do Club" abre a página `/baixar`.
- **Estados capturados:**
  - [módulo Torneios](01-entrada/12-landing-modulo-torneios-desktop.jpg) · [celular](01-entrada/12-landing-modulo-torneios-mobile.jpg) — aba "Torneios" acesa: "Do cadastro da categoria ao pódio", checks "Categorias, grupos e chaves gerados na hora.", "Inscrição pelo app, com a cobrança de cada atleta lançada.", "Mesa de resultados por link, sem login, pra quem estiver na quadra…"; à direita a tela de categorias ("Misto C" "Chaves publicadas", "Feminino B" "Chaves geradas", "Masculino B" "Inscrições Abertas") e o celular com a mesa das quadras do torneio.
  - [menu aberto](01-entrada/12-landing-menu-mobile.jpg) (só celular) — o menu cobre o topo da página com "Cadastro único", "Módulos", "Apps", "Quanto custa" e "Fale conosco", separados por linhas; o botão de menu vira um X.
  - A landing já é escura; fica igual. Página inteira: [computador](01-entrada/12-landing-inteira-desktop.jpg) · [celular](01-entrada/12-landing-inteira-mobile.jpg).
- **Observações:** no celular de verdade, a landing também mostra o aviso de 01.14 no lugar da página.

### 01.13 Página não encontrada (404)
![404 (computador)](01-entrada/13-pagina-que-nao-existe-desktop.jpg)
![404 (celular)](01-entrada/13-pagina-que-nao-existe-mobile.jpg)

- **Rota:** qualquer endereço que não existe (a captura usa `/pagina-que-nao-existe`)
- **Como se chega:** link quebrado ou endereço digitado errado.
- **O que aparece (de cima para baixo):** card branco no centro do bege, com um ícone de alerta num círculo bege, o número "404", o título "Página não encontrada", o texto "O endereço que você abriu não existe ou foi movido. Confira o link e tente de novo." e o botão ciano "Ir para o login".
- **No celular:** o mesmo card, mais estreito.
- **Cliques:** "Ir para o login" abre o login. Para quem está logado o botão diz "Voltar ao painel" e abre o Início (sem imagem).
- **Estados capturados:** só o estado base.

### 01.14 No celular, use o app Velloo Club
![No celular, use o app (celular)](01-entrada/14-celular-use-o-app-mobile.jpg)

- **Rota:** `/login` (e também `/` e as telas do painel) aberta num iPhone ou Android
- **Como se chega:** o gestor abre o painel no navegador do celular. Na primeira vez da visita, o painel manda direto para a loja (App Store no iPhone, Google Play no Android). Voltando da loja, aparece esta tela.
- **O que aparece (de cima para baixo):** chão bege, card branco com o logo grande, o título "No celular, use o app Velloo Club", o texto "Agenda do dia, reservas, clientes e torneio ao vivo, tudo no app. Entre com o mesmo email e senha do painel.", o botão ciano "Baixar na App Store" (no Android, "Baixar na Google Play") e o link "Continuar no navegador".
- **No celular:** só existe no celular.
- **Cliques:** o botão abre a loja. "Continuar no navegador" libera o painel até fechar a aba.
- **Estados capturados:** só o estado base (captura com aparência de iPhone).
- **Observações:** não aparece no tablet, dentro do app nativo, nas páginas públicas (`/p/…`) nem no cadastro e no Esqueci minha senha. Na captura, o botão "Baixar na App Store" sai achatado (ver notas).

## 02 · Início

A primeira tela depois do login: o resumo do dia da arena. Tem a saudação e o dia, os quatro números do dia, o que precisa do gestor, a **mesa do dia** (todas as quadras numa grade de horários, com a linha vermelha do agora), os torneios, os jogos abertos, o feed dos atletas, quem está em quadra e as quadras que mais rendem no mês. Também entram aqui os três botões do canto de cima (o menu "+ Criar", o sino de Avisos e o Menu da arena), a busca rápida que abre com ⌘K, o mapa de telas do celular (`/home`) e a página de busca (`/busca`). Tudo na data simulada: segunda, 21/12/2026, 18:30, na "Arena Pé na Areia".

### 02.1 Início (Hoje)
![Início (computador)](02-inicio/01-inicio-desktop.jpg)
![Início (celular)](02-inicio/01-inicio-mobile.jpg)

- **Rota:** `/dashboard`
- **Como se chega:** abre sozinho depois do login e do cadastro. No topo, o primeiro item da barra, "Início". No celular, o primeiro ícone da barra de baixo.
- **O que aparece (de cima para baixo):**
  - **Barra do topo:** uma ilha petróleo arredondada com os itens do menu e "Início" aceso em branco. À direita: o sino com a bolinha laranja "3", o botão ciano "+ Criar" e o botão da arena (logo, "Arena Pé na Areia" e uma setinha).
  - **Faixa do dia:** "Boa noite, Arena." (a saudação muda com a hora: "Bom dia" até 12h, "Boa tarde" até 18h, "Boa noite" depois; e usa a primeira palavra do nome da arena). Embaixo, "Hoje" e a data grande "21 dez" com as setas "<" e ">". À direita, a barra de busca "Buscar cliente, jogador ou torneio" com a marca "⌘K", e os botões de contorno "Novo cliente" e "Bloquear horário".
  - **Cartão "Leve o Velloo Club no bolso":** um QR code à esquerda, o texto "Aprove reservas, receba pagamentos e veja quem está em quadra pelo celular. Aponte a câmera para o código e baixe o app.", os botões "App Store" e "Google Play" e um X para fechar.
  - **Os quatro números do dia**, cada um num card branco:
    - "Ocupação hoje" "33%", com uma barrinha e "26 de 78 horas reservadas".
    - "Receita prevista hoje" "R$ 2.215", com "R$ 1.295 já recebidos · R$ 560 a receber na arena" e "Mês: R$ 15.810".
    - "Reservas hoje" "19", com "16 confirmadas · 2 pendentes" (o "2 pendentes" em laranja) e "1 horário fixo".
    - "Em quadra agora" "5/6", com "Próximo: Diego Martins · Quadra 1 - Areia · 19:00".
  - **"Precisa de você":** pílulas lado a lado, cada uma com uma bolinha de cor: "2 reservas para aprovar", "1 pendente em outro dia", "5 pagamentos na arena hoje" (bolinha cinza) e "4 torneios aguardando encerramento".
  - **Card "6 horários livres hoje após 19h":** "Quadra 1 - Areia, Quadra 2 - Areia coberta, Quadra 5 - Tênis e Quadra 6 - Pickleball · 21:00 às 23:00" e o botão "Divulgar".
  - **A mesa do dia** (explicada em detalhe logo abaixo).
  - **"Torneios"** com "Ver todos →": quatro cards escuros lado a lado. "Padel por Fases" "20 a 21 dez" "1 categoria" "8 duplas" "Acontecendo hoje" "Abrir a mesa"; "Copa Pé na Areia" "20 a 21 dez" "4 categorias" "5 inscrições" "Acontecendo hoje" "Abrir a mesa"; "Torneio do Dia BT" "19 a 20 dez" "1 categoria" "4 duplas" "Aguardando encerramento" "Abrir"; "Mexicano de Beach Tennis" "20 a 21 dez" "1 categoria" "8 inscritos" "Aguardando encerramento" "Abrir".
  - **"Jogos abertos"** ("Nenhum jogo hoje · 2 nos próximos dias"), com "Ver todos" e "+ Abrir jogo da casa". Duas linhas: "amanhã · 19:00" "Dupla · C" "Beach Tennis · Aberto por Lucas", três bolinhas cheias e uma vazia, "3/4 · falta 1"; "qua, 23/12 · 20:00" "Dupla · Intermediário" "Padel · Aberto por Felipe", "2/4 · faltam 2".
  - **"Na arena"** ("Os últimos posts dos atletas que marcaram a Arena Pé na Areia"), com "Ver tudo" e "+ Nova publicação". Três posts lado a lado, no visual do app:
    - Rafael Nunes, "ontem, 11:40 · Clube Beira-Mar", etiquetas "JOGO" "TÊNIS", "Domingo no saibro", "O Bruno não deu um ponto de graça.", card laranja "Vitória" com "Sets 2–0" "7-6⁵ · 6-4", Rafael × Gustavo, "1h52 em quadra · Moderado-alto", "Gustavo no jogo"; 9 reações, 2 comentários, "2 sem resposta".
    - Bruno Lima, "ontem, 10:12", "CAMPEÕES", "Circuito Litoral · etapa 6", "Masculino B · sáb, 19 dez", foto de quadra de saibro, "dupla Bruno e Marina", "Primeiro título da temporada.", botão "Ver torneio"; 64 reações, 12 comentários, "12 sem resposta".
    - Diego Rocha, "sáb, 19 dez · 18:10 · Arena Sol Nascente", "JOGO" "PADEL", "Revanche no vidro", "Fechamos no tie-break do terceiro.", card azul "Vitória em dupla" "PADEL · Relógio" "2–1" "6-3 · 4-6 · 7-6⁴", "Diego e Lucas" × "Pedro e Gabriel", "1h41 em quadra · 688 kcal · 143 bpm", "Lucas no jogo · Pedro e Gabriel marcados"; 18 reações, 4 comentários, "4 sem resposta".
    - Embaixo de cada post: "Repostar", "Destacar", "Ocultar".
    - Ao lado, "Para publicar agora": "Chaves do Torneio do Dia BT prontas · sáb, 19 de dez" e "Ranking da arena · Caio Almeida lidera · 32 jogadores", cada um com "Publicar".
  - **"Horários em andamento"** com "Ver todas →": "até 19:00" "Bia Ferreira" "Quadra 1 - Areia · R$ 120" "App · A receber"; "até 19:30" "Felipe Barros" "Quadra 4 - Padel · R$ 240" "App · A receber"; "até 20:00" "Clínica de saque" "Quadra 2 - Areia coberta" "Balcão · A receber"; "até 20:00" "Jogo da casa" "Quadra 6 - Pickleball" "Balcão · Bloqueio"; "até 23:00" "Troca do vidro" "Quadra 3 - Padel" "Balcão · Manutenção".
  - **"Top quadras do mês"** com "Ver quadras →": foto, nome, barra e números. "Quadra 1 - Areia" 52 reservas, R$ 5.240 recebidos; "Quadra 2 - Areia coberta" 41, R$ 4.380; "Quadra 4 - Padel" 33, R$ 6.140; "Quadra 5 - Tênis" 28, R$ 2.830; "Quadra 6 - Pickleball" 14, R$ 980.
  - A bolha do Vel fica no canto de baixo, à direita.
- **No celular:** a barra de cima vira um cabeçalho petróleo com o logo, o "+" ciano, o sino com "3" e o círculo da arena (sem lupa, porque a página já tem busca). Saudação e data em cima; "Novo cliente" e "Bloquear horário" lado a lado; a busca sem o "⌘K"; o cartão do QR empilhado; os quatro números em 2 por 2; as pílulas de "Precisa de você" uma embaixo da outra; os torneios e posts em coluna. Barra de baixo fixa com "Início", "Agenda", "Aulas", "Competições" e "Menu". A mesa do dia rola para o lado (ver abaixo).
- **Cliques:**
  - Setas "<" ">" da data trocam o dia de toda a página (números, mesa, pendências). Em outro dia o card "Em quadra agora" mostra o primeiro horário do dia.
  - Barra de busca ou ⌘K abre a busca rápida (estado "busca aberta").
  - "Novo cliente" abre um formulário rápido de nome e telefone; salvo, aparece "Cliente cadastrado: <nome>. Já aparece na hora de reservar." "Bloquear horário" abre a tela de bloqueios já com o dia (ou bloqueia os horários marcados na mesa).
  - X do cartão do QR esconde o cartão para sempre nesta arena. "App Store" e "Google Play" abrem as lojas.
  - "Ocupação hoje" abre a agenda do dia; "Receita prevista hoje", o financeiro; "Reservas hoje", a lista de reservas do dia; "Em quadra agora", a reserva do próximo horário.
  - Pílulas de "Precisa de você": "2 reservas para aprovar" abre um painel "Reservas para aprovar" ("Abra a reserva para aprovar ou recusar."; com uma só, abre direto a reserva). "1 pendente em outro dia" abre as reservas pendentes. "5 pagamentos na arena hoje" abre "Pagamentos na arena" com a lista e o botão "Receber" em cada um. "4 torneios aguardando encerramento" abre "Aguardando encerramento" ("O pódio, os pontos de ranking e o card de campeões só saem depois de encerrar.").
  - "Divulgar" abre "Nova publicação" já com os horários livres.
  - Card de torneio: "Abrir a mesa" ou "Abrir" leva ao torneio. "Ver todos →" abre a lista de torneios.
  - "Ver todos" e cada jogo aberto levam a Jogos abertos; "+ Abrir jogo da casa" abre o formulário.
  - "Ver tudo" abre o feed da arena (`/social`); "+ Nova publicação" e "Publicar" abrem a publicação. "Repostar", "Destacar" e "Ocultar" agem no post ali mesmo.
  - Linha de "Horários em andamento" abre "Fechar horário (pagamento e observação)". "Ver todas →" abre as reservas.
  - "Ver quadras →" abre as quadras.
- **A mesa do dia (DayBoard), em detalhe:**
  - **O que é:** um card branco largo com todas as quadras da arena, uma por linha, e as horas do dia nas colunas. Cada reserva, aula, evento ou bloqueio é um retângulo colorido que ocupa exatamente o tempo dele. É o retrato da arena num olhar: o que está cheio, o que está livre, quem está jogando agora e o que falta receber.
  - **Cabeçalho das horas:** "12:00", "13:00" … "22:00", da esquerda para a direita, com linhas verticais finas marcando cada hora. No canto esquerdo, o botão "‹ Manhã": de tarde, ou quando não há nada de manhã, as horas da manhã ficam dobradas para a mesa caber. Clicando, a manhã aparece e o botão vira "Tarde ›".
  - **Coluna das quadras (à esquerda):** nome e esporte de cada quadra, um embaixo do outro: "Quadra 1 - Areia" / "Beach Tennis"; "Quadra 2 - Areia…" / "Beach Tennis"; "Quadra 3 - Padel" / "Padel"; "Quadra 4 - Padel" / "Padel"; "Quadra 5 - Tênis" / "Tênis"; "Quadra 6 - Pickl…" / "Pickleball". Nome comprido é cortado com "…".
  - **A linha do agora:** uma linha vertical vermelha que corta todas as quadras na hora atual, com a etiqueta vermelha "18:30" no alto. Só aparece quando o dia mostrado é hoje e anda sozinha (atualiza a cada 30 segundos).
  - **Cor do bloco = tipo:** "Avulsa" ciano claro; "Horário fixo" petróleo claro; "Turma" bege; "Day use" verde; "Evento" laranja claro; "Bloqueio" bege com listras inclinadas e o símbolo ⊘.
  - **Marca no canto do bloco = pagamento:** check = "Paga"; bolinha laranja cheia = "A receber"; anel laranja (bolinha vazia) = "Pendente de confirmação". **Borda escura grossa** = "Em quadra agora" (quem está jogando neste minuto).
  - **Texto do bloco:** primeira linha com o nome curto (primeiro nome e a inicial do sobrenome, ex.: "Bia F."); eventos e turmas mostram o nome deles. Segunda linha com a situação ("Confirmada", "Pendente", "A receber", "Paga", "Em quadra", "Horário fixo", "Bloqueio") ou, na turma, o professor ("Prof. Renata"). Bloco estreito corta o texto ("F…", "G… Pen…").
  - **O que está na captura, quadra por quadra:**
    - Quadra 1 - Areia: "Gustavo…" "A receber" (17h, bolinha), "Bia F." "Em quadra" (18h, check e borda grossa), "Diego M." "Confirmada" (19h), "Rafael M." "Pendente" (20h, anel), "Fernand…" "Paga" (21h); 22h livre.
    - Quadra 2 - Areia coberta: "Larissa M." "A receber" (17h), "Clínica de saque" "Em quadra" (evento de 18h às 20h, borda grossa), "Pedro V." "Paga" (20h), "Rodrigo (." "Confirmada" (21h).
    - Quadra 3 - Padel: um bloqueio listrado de ponta a ponta, "Troca do vidro" "⊘ Bloqueio".
    - Quadra 4 - Padel: "Sofia C." "Paga" (até 18h), um bloco estreito "F…" "Paga" (19:00 às 19:30) e "G…" "Pen…" (anel, mais tarde).
    - Quadra 5 - Tênis: "Caio P." "A receber" (17h), "Tênis inter…" "Prof. Renata" (turma bege das 18h, borda grossa), "Julia M." "Paga" (19h), "Rafael M." "Horário fixo" (20h).
    - Quadra 6 - Pickleball: "Jogo da casa" (18h às 20h, borda grossa) e "Troca da re…" "⊘ Bloqueio" (20h).
  - **Horário livre:** fica sem bloco, só o chão do card. Passando o mouse aparece "+ Reservar".
  - **Legenda** embaixo da grade, em duas linhas: "Avulsa · Horário fixo · Turma · Day use · Evento · Bloqueio" e "Paga · A receber · Pendente de confirmação · Em quadra agora", cada item com a sua amostra de cor ou marca. Fora do card: "Shift + clique marca vários horários livres para bloquear ou divulgar no feed."
  - **Cliques na mesa:**
    - Bloco → abre a reserva num painel (aprovar, recusar, receber, fechar horário).
    - Horário livre → abre "Agendar horário" já com a quadra e a hora.
    - Shift, Ctrl ou ⌘ + clique em horários livres → marca vários (o bloco marcado mostra "Marcado"). Embaixo aparece uma barra "<n> horários livres selecionados" com as quadras e "hoje", e os botões "Limpar", "Bloquear", "Alugar" (só com um marcado) e "Divulgar no feed".
    - Nome da quadra → abre a agenda daquele dia.
  - **No celular:** a mesa não encolhe; ela rola para o lado dentro do card. Abre mostrando o começo da tarde (12:00 a 14:00), então a linha vermelha das 18:30 e as reservas da noite ficam fora da tela, à direita. Na captura só se vê o bloqueio "Troca do vidro" e o começo das linhas. Para vídeo, a mesa do computador é a que mostra tudo.
  - **Estados que não têm imagem:** carregando ("Carregando a mesa do dia…"); falha ("Não foi possível carregar a mesa do dia", "A agenda não respondeu. Confira a conexão e tente de novo.", botão "Tentar de novo"); dia sem quadra aberta ("Nenhuma quadra com horário neste dia", "Confira o horário de funcionamento das quadras ou escolha outra data."); quadra fechada no dia ("fechada neste dia"); mais de 6 quadras ("Mostrar todas as N quadras (+X)" / "Mostrar só as primeiras 6"); arena nova sem nenhuma reserva, em que a mesa dá lugar a "Nenhuma reserva ainda" com "As reservas do app, do link e do balcão aparecem aqui, quadra por quadra. O jeito mais rápido de receber a primeira é mandar o link para os seus clientes." e o botão de copiar o link de reserva.
- **Estados capturados:**
  - [menu Criar aberto](02-inicio/01-inicio-criar-aberto-desktop.jpg) · [celular](02-inicio/01-inicio-criar-aberto-mobile.jpg) — o "+ Criar" abre uma lista branca: "Reserva" ("Balcão ou cliente do app"), "Turma" ("Dias, horário, quadra e preço"), "Torneio" ("Jogo rápido ou campeonato"), "Liga" ("Etapas, ranking e sedes"), "Ranking" ("Corrida, Defesa de pontos, Escada e mais"), uma linha separando, "Cliente" ("Nome e telefone, sem sair desta tela"), "Ativação relâmpago" ("Cupom com prazo para lotar horários") e "Publicação no feed" ("Horário livre, ranking, aviso, fotos"). Cada item tem um ícone à esquerda e leva à criação daquela coisa (Cliente abre o formulário rápido ali mesmo).
  - [Avisos abertos](02-inicio/01-inicio-avisos-abertos-desktop.jpg) · [celular](02-inicio/01-inicio-avisos-abertos-mobile.jpg) — o sino abre o painel "Avisos" com o link "Marcar todas como lidas". Os não lidos vêm com fundo azul-claro e um pontinho: "Nova reserva" "Rafael Mello — Quadra 1 - Areia hoje, 20:00. Aguardando sua confirmação." "6 min"; "Nova reserva" "Gabriela Lopes — Quadra 4 - Padel hoje, 19:30. Aguardando sua confirmação." "25 min"; "Inscrição no torneio" "Diego Martins se inscreveu em Open de Verão — Masculino Open." "52 min". Depois os lidos, em branco: "Mensalidade paga" "Pedro Vieira pagou R$ 240,00." "3 h"; "Chamada feita" "Prof. André Souza marcou 5/5 presentes em Beach tennis iniciante (21/12, 07:00)." "10 h"; "Reserva cancelada" "Ana Teixeira — Quadra 2 - Areia coberta 20/12, 18:00." "20/12/2026"; "Novo comentário" "Camila Reis comentou no seu post."; "Placar contestado" "Lucas Almeida / Bruno Lima x Diego Martins / Rafael Mello (Masculino Open): 6/4 ou 4/6? Decida na mesa."; "Entrou no day use" "Sofia Campos entrou em Day Use de Natal (Quadra 1 - Areia) qui., 24/12 às 08:00–12:00." "19/12/2026"; "Nova curtida" "Marina Alves curtiu seu post." "19/12/2026". Abrir o painel zera o número do sino; clicar num aviso marca como lido e leva à tela dele. Sem nenhum: "Nenhum aviso por enquanto." (sem imagem).
  - [Menu da arena](02-inicio/01-inicio-menu-da-arena-desktop.jpg) · [celular](02-inicio/01-inicio-menu-da-arena-mobile.jpg) — o botão da arena abre uma lista com o título "Arena Pé na Areia": "Configurações" ("Perfil da arena, quadras, equipe e acessos"), "Taxa do Velloo" ("A fatura do mês e quem paga a taxa"), "Copiar link de reserva" ("A página onde o cliente escolhe o horário"; clicado, vira "Link de reserva copiado"), linha, "Mapa do painel" ("Todas as telas num lugar só", abre 02.2), "Baixar o app Velloo Club" ("Abre o QR code para o celular"), "Tema escuro" (liga e desliga; no escuro diz "Tema claro"), "Ajuda e suporte", linha, "Sair" (volta ao login). A página fica com um véu claro por trás.
  - [busca ⌘K aberta](02-inicio/01-inicio-busca-aberta-desktop.jpg) (só computador) — a página escurece e aparece no centro uma caixa branca com o campo "Clientes, jogadores, torneios, ligas…", a marca "Esc fecha" e a dica "Digite pelo menos 2 letras. Nome, @usuário ou telefone acham jogadores; nome ou cidade acham arenas." Digitando, aparecem grupos "Ir para", "Fazer", "Turmas" e os resultados, com o rodapé "Setas para escolher", "Enter abre" e "Ver todos os resultados" (abre 02.3). Sem resultado: "Nada encontrado para “…”." Falha: "Não foi possível buscar agora. Confira a conexão e tente de novo."
  - Tema escuro: [computador](02-inicio/01-inicio-escuro-desktop.jpg) · [celular](02-inicio/01-inicio-escuro-mobile.jpg). Fundo petróleo, cards petróleo mais escuro, a mesa com os blocos em tons fechados e a linha do agora vermelha. Página inteira: [computador](02-inicio/01-inicio-inteira-desktop.jpg) · [celular](02-inicio/01-inicio-inteira-mobile.jpg).
- **Observações:**
  - O cartão do QR não aparece no celular de verdade nem dentro do app nativo; nas capturas de celular ele aparece porque a captura usa o navegador.
  - Plano só de torneios abre outra versão do Início (focada em torneios), e quem é da equipe (não dono) vê uma versão reduzida. Nenhuma das duas tem imagem aqui.
  - Na página inteira do celular, a barra de baixo aparece no meio da imagem, por cima do conteúdo (efeito da captura da página inteira).

### 02.2 Menu do celular (Mapa do painel)
![Menu do celular (celular)](02-inicio/02-menu-do-celular-mobile.jpg)

- **Rota:** `/home`
- **Como se chega:** no celular, o último ícone da barra de baixo, "Menu". No computador, pelo "Mapa do painel" do Menu da arena.
- **O que aparece (de cima para baixo):**
  - Cabeçalho petróleo com o logo, a lupa, o "+" ciano, o sino com "3" e o círculo da arena.
  - Faixa ciano com "Olá," e "Arena Pé na Areia".
  - Grupos de cards com ícone, cada grupo com o seu título:
    - "Geral": "Início".
    - "Agenda": "Agenda", "Horários fixos", "Day use e diárias", "Jogos da casa".
    - "Aulas": "Turmas", "Aulas avulsas", "Reposições", "Presença", "Professores".
    - "Competições": "Torneios", "Ligas", "Rankings".
    - "Pessoas": "Clientes", "Planos", "Conversas", "Avaliações", "Cupons e campanhas".
    - "Social": "Feed".
    - "Financeiro": "Resumo", "Cobranças", "Recebimentos", "Repasses", "Saques", "Relatórios".
    - "Configurações": "Perfil da arena", "Quadras", "Equipe e acessos", "Taxa do Velloo", "Ajuda e suporte".
  - Barra de baixo com "Menu" aceso.
- **No celular:** é uma tela feita para o celular; só tem captura de celular.
- **Cliques:** cada card abre a tela dele. A lupa abre a busca; "+", sino e círculo da arena abrem os mesmos menus do Início.
- **Estados capturados:**
  - Página inteira: [celular](02-inicio/02-menu-do-celular-inteira-mobile.jpg). A barra de baixo aparece por cima dos cards de "Competições" (efeito da captura da página inteira).

### 02.3 Busca
![Busca (computador)](02-inicio/03-busca-desktop.jpg)
![Busca (celular)](02-inicio/03-busca-mobile.jpg)

- **Rota:** `/busca` (com `?q=` quando vem da busca rápida)
- **Como se chega:** "Ver todos os resultados" da busca rápida (⌘K); no celular, a lupa do cabeçalho.
- **O que aparece (de cima para baixo):**
  - Título "Busca", sublinhado em ciano, e a frase "Clientes da arena e jogadores, arenas, torneios e ligas do Velloo".
  - Campo de busca com o exemplo "Nome, @usuário, telefone, cidade…".
  - Pílulas de filtro: "Tudo", "Clientes", "Jogadores", "Arenas", "Torneios", "Ligas", cada uma com a contagem.
  - Sem nada digitado: "O que você procura?" e "Digite pelo menos 2 letras."
- **No celular:** as pílulas rolam para o lado. Nenhum item do topo fica aceso nesta tela.
- **Cliques:** cada pílula filtra a lista. Cliente abre a lista de clientes já buscando o nome; jogador abre o perfil dele; torneio abre o torneio; arena e liga abrem as suas telas.
- **Estados capturados:**
  - [com resultado](02-inicio/03-busca-com-resultado-desktop.jpg) · [celular](02-inicio/03-busca-com-resultado-mobile.jpg) — "Lu" digitado. No computador: "Tudo 3" (Clientes 1, Jogadores 1, Arenas 0, Torneios 1, Ligas 0), com os grupos "CLIENTES" ("Lucas Almeida" "+5560990001100"), "JOGADORES" ("Lucas Almeida" "@lucas.almeida · São Paulo, SP") e "TORNEIOS" ("Interclubes por Equipes" "Sua arena · 20 de dez. de 2026 · Em breve"). No celular: "Tudo 4", com um segundo torneio, "Super 8 Padel" "Sua arena · 30 de nov. de 2026 · Em breve".
- **Observações:** sem resultado: "Nada encontrado para “…”." e "Tente outro nome, a cidade ou o @ da pessoa." Falha: "Não foi possível buscar agora." e "Confira a conexão e tente de novo." Nenhum dos dois tem imagem.

## 03 · Agenda

A seção **Agenda** é o planejamento das quadras. Abre pela aba "Agenda" da barra de cima (no celular, pelo ícone de calendário da barra de baixo). Embaixo do título "Agenda" ficam as abas da seção: **Agenda · Horários fixos · Day use e diárias · Jogos da casa**. A aba Agenda tem três visões que se alternam pelo seletor "Dia · Semana · Lista": o Dia é a grade de um dia (`/agenda`), a Semana é quadra × dia (`/agenda?visao=semana`) e a Lista é a tabela de reservas (`/appointments`). O botão ciano "+ Novo" do Dia, da Semana e da Lista abre um menu com Reserva avulsa, Horário fixo, Day use e Bloqueio: os dois primeiros e o último abrem modais na própria página (Nova reserva e Bloquear horário); Horário fixo e Day use levam aos formulários deles. A aba "Day use e diárias" alterna, por um seletor, entre Day use (`/day-use`) e Diárias (`/daily-rates`). Em cada aba o botão principal do topo muda ("Novo horário fixo", "Novo day use", "Nova diária", "Novo jogo da casa").

### 03.1 Agenda · Dia
![Agenda · Dia (computador)](03-agenda/01-agenda-dia-desktop.jpg)
![Agenda · Dia (celular)](03-agenda/01-agenda-dia-mobile.jpg)

- **Rota:** `/agenda` (também `/my-schedule`; `?date=AAAA-MM-DD` abre direto num dia; `?nova=1` abre a Nova reserva; `?bloquear=1` abre o Bloquear horário; `?cliente=:id` abre a Nova reserva já com o cliente)
- **Como se chega:** aba "Agenda" da barra de cima ou de baixo. Também pelos números do Início e pelo botão "Reservar" da página do cliente.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da seção: título "Agenda" com traço ciano embaixo, busca "Buscar cliente, jogador ou torneio" (com a tecla "⌘K"), botão ciano "+ Novo". Abas da seção: "Agenda" (acesa, ícone de calendário), "Horários fixos", "Day use e diárias", "Jogos da casa".
  - Linha do dia: seta "<", título grande "Hoje" com "segunda, 21 de dezembro" embaixo, seta ">". Quatro números separados por linhas finas: "19 reservas", "33% ocupação", "R$ 560 a receber hoje", "5 em quadra agora". À direita, o link ciano "Selecionar horários" (ícone de grade) e o seletor "Dia · Semana · Lista" com "Dia" marcado.
  - Dois avisos lado a lado em cards brancos: relógio laranja com "**2 reservas** esperam aprovação" e botão "Revisar"; ícone de dinheiro vermelho com "**3 reservas** ainda não pagaram" e botão "Receber".
  - A **mesa do dia**, num card branco: horas no topo (12:00 a 22:00) com o link "< Manhã" à esquerda (a manhã vem recolhida); uma linha por quadra com nome e esporte ("Quadra 1 - Areia / Beach Tennis", "Quadra 2 - Areia coberta / Beach Tennis", "Quadra 3 - Padel / Padel", "Quadra 4 - Padel / Padel", "Quadra 5 - Tênis / Tênis", "Quadra 6 - Pickleball / Pickleball"). Linha vermelha vertical do agora com a etiqueta vermelha "18:30".
  - Blocos coloridos com nome curto e situação: Quadra 1 com "Gustavo R. / A receber", "Bia F. / Em quadra" (borda petróleo grossa e check), "Diego M. / Confirmada", "Rafael M. / Pendente", "Fernanda C. / Paga"; Quadra 2 com "Larissa M. / A receber", "Clínica de saque / Em quadra" (bege, evento), "Pedro V. / Paga", "Rodrigo (. / Confirmada"; Quadra 3 com uma faixa listrada "Troca do vidro / Bloqueio" de 12:00 a 22:00; Quadra 4 com "Sofia C. / Paga" e dois blocos estreitos "F… P…" e "G… P…"; Quadra 5 com "Caio P. / A receber", a turma "Tênis intermediário / Prof. Renata" (em quadra), "Julia M. / Paga", "Rafael M. / Horário fixo" (petróleo claro); Quadra 6 com "Jogo da casa" (bege, em quadra) e "Troca da rede / Bloqueio". Horário livre aparece vazio; ao passar o mouse mostra "Reservar".
  - Legenda embaixo da mesa: tipos "Avulsa", "Horário fixo", "Turma", "Day use", "Evento", "Bloqueio"; marcas "Paga" (check), "A receber" (bolinha laranja), "Pendente de confirmação" (anel laranja), "Em quadra agora" (quadrado de borda grossa).
  - Coluna da direita, card "Livres pra divulgar" ("hoje, daqui para frente"): "Quadra 1 - Areia 22:00–23:00", "Quadra 2 - Areia coberta 22:00–23:00", "Quadra 5 - Tênis 21:00–23:00", "Quadra 6 - Pickleball 21:00–23:00"; botão "Copiar link de reserva" e link ciano "Divulgar no feed".
  - Rolando até o fim: faixa petróleo com troféu "Super 8 Padel duplas sorteadas acontece hoje", "1 categoria · Padel" e o botão bege "Abrir a mesa do torneio".
  - Bolha do Vel no canto de baixo à direita.
- **No celular:** cabeçalho petróleo com logo, "+", sino com "3" e avatar da arena. A busca ocupa a largura e o "+ Novo" fica embaixo dela. As abas da seção rolam para o lado (aparecem "Agenda", "Horários fixos", "Day u…"). O dia fica centrado entre as setas e os quatro números viram uma grade 2 × 2. "Selecionar horários" e "Dia · Semana · Lista" ficam em linhas próprias. Os avisos ficam um embaixo do outro. A mesa rola para o lado; "Livres pra divulgar" e a faixa do torneio vêm depois dela. Barra de baixo com "Agenda" aceso.
- **Cliques:**
  - Setas trocam o dia; clicar no título abre o calendário do navegador ("Escolher o dia").
  - "19 reservas" leva à Lista daquele dia (`/appointments?from=…&to=…`). "R$ 560 a receber hoje" leva ao Financeiro. "em quadra agora" não é link. Em outro dia, o quarto número vira "pendentes" e leva à Lista filtrada.
  - "Revisar": com uma reserva pendente, abre a reserva; com mais, vai para a Lista em "Pendentes". "Receber" abre a primeira reserva que não pagou.
  - Bloco da mesa: abre a gaveta da reserva (03.1, estados). Horário livre: abre a Nova reserva já com a quadra, o dia e a hora (estado "horário livre").
  - "< Manhã" mostra as horas antes do meio-dia (vira "Tarde" para recolher).
  - "Selecionar horários" liga a seleção: os livres viram "Marcar" e aparece embaixo da mesa a barra "Toque nos horários livres para selecionar" com "Cancelar", "Bloquear" e "Divulgar no feed" (estes dois só acendem com horário marcado; com seleção, o texto vira "N horários livres selecionados"). O link vira "Parar de selecionar".
  - "Copiar link de reserva" copia o link público da arena. "Divulgar no feed" abre a publicação com os horários livres do dia.
  - "Abrir a mesa do torneio" leva ao torneio do dia.
- **Estados capturados:**
  - [Reserva aberta (confirmada)](03-agenda/01-agenda-dia-reserva-aberta-desktop.jpg) · [celular](03-agenda/01-agenda-dia-reserva-aberta-mobile.jpg): gaveta branca à direita (no celular, a tela toda) com "● Confirmada" em ciano, "Diego Martins" grande, X para fechar. Pares "Quadra: Quadra 1 - Areia", "Horário: Hoje, 19:00 às 20:00", "Valor: R$ 120,00 · no local", "Origem: Balcão". "Quem joga" com avatar "DM", "Diego Martins" e "● Reservou". "Histórico: sex 18/12, 10:00 · reserva criada no balcão". No pé: botão ciano largo "Receber R$ 120,00", "Reagendar" (calendário), "WhatsApp" apagado (cinza) e o link vermelho "× Cancelar reserva".
  - [Reserva pendente](03-agenda/01-agenda-dia-reserva-pendente-desktop.jpg) · [celular](03-agenda/01-agenda-dia-reserva-pendente-mobile.jpg): mesma gaveta para "Rafael Mello", com "● Pendente" em laranja, "Hoje, 20:00 às 21:00", "R$ 120,00 · no local", "Origem: App", "sex 18/12, 10:00 · reserva criada pelo app". No pé: "✓ Aprovar reserva" (ciano), "Reagendar", "WhatsApp" apagado e "× Recusar reserva" em vermelho.
  - [Menu do + Novo](03-agenda/01-agenda-dia-botao-novo-desktop.jpg) · [celular](03-agenda/01-agenda-dia-botao-novo-mobile.jpg): menu branco sob o botão com quatro itens, cada um com ícone e frase: "Reserva avulsa / Um horário para um cliente", "Horário fixo / Toda semana, no mesmo horário", "Day use / Quadra aberta por vaga", "Bloqueio / O horário some do app e do link".
  - [Selecionar horários ligado](03-agenda/01-agenda-dia-selecionar-horarios-desktop.jpg) · [celular](03-agenda/01-agenda-dia-selecionar-horarios-mobile.jpg): o link vira "Parar de selecionar" (sublinhado). A barra "Toque nos horários livres para selecionar" com "Cancelar", "Bloquear" e "Divulgar no feed" fica abaixo da mesa (na imagem do computador só aparece a borda escura dela no pé; no celular está fora da tela).
  - [Horário livre clicado (Nova reserva)](03-agenda/01-agenda-dia-horario-livre-desktop.jpg) · [celular](03-agenda/01-agenda-dia-horario-livre-mobile.jpg): modal "Nova reserva" com "Quadra 1 - Areia está livre nesse horário.", já com Quadra 1, "Hoje, segunda 21/12", início 12:00 e duração "1h". Descrição completa na 03.4. No celular o modal sobe de baixo e ocupa quase a tela.
  - Tema escuro: [computador](03-agenda/01-agenda-dia-escuro-desktop.jpg) · [celular](03-agenda/01-agenda-dia-escuro-mobile.jpg). Página inteira: [celular](03-agenda/01-agenda-dia-inteira-mobile.jpg).
- **Observações:**
  - Carregando, a mesa mostra "Carregando a mesa do dia…" e os números viram "—". Se a agenda não responde: "Não foi possível carregar a mesa do dia" / "A agenda não respondeu. Confira a conexão e tente de novo." com "Tentar de novo". Sem quadra com horário: "Nenhuma quadra com horário neste dia" / "Confira o horário de funcionamento das quadras ou escolha outra data." (`pages/dashboard/DayBoard.jsx`)
  - Dia sem nada: os números somem e aparece "**Nenhuma reserva hoje.** Divulgue os horários livres com o link de reserva." (em dia passado: "Escolha outro dia nas setas."). Arena sem nenhuma reserva ainda: "Nenhuma reserva ainda" / "As reservas do app, do link e do balcão aparecem aqui, quadra por quadra. O jeito mais rápido de receber a primeira é mandar o link para os seus clientes." com o botão de copiar o link, e o bloco de configurar a mesa. Nenhum desses tem imagem.
  - Com só uma reserva sem pagar, o aviso vira "**<Nome>** ainda não pagou às HH:MM".
  - A coluna da direita também pode mostrar "Fixos que vencem" ("nos próximos 30 dias") e "Day use de hoje"; não aparecem na captura.
  - Na Quadra 4, os blocos de Felipe (18:00) e Gabriela (19:30) aparecem estreitos e cortados ("F… P…", "G… P…"), fora da posição que a Lista indica.
  - O botão "WhatsApp" da gaveta fica apagado porque as reservas fictícias não têm telefone ("A reserva não tem WhatsApp").
  - Na captura do celular página inteira, a barra de baixo aparece no meio da imagem, por cima da mesa (efeito da captura).

### 03.2 Agenda · Semana
![Agenda · Semana (computador)](03-agenda/02-agenda-semana-desktop.jpg)
![Agenda · Semana (celular)](03-agenda/02-agenda-semana-mobile.jpg)

- **Rota:** `/agenda?visao=semana`
- **Como se chega:** "Semana" no seletor "Dia · Semana · Lista" da Agenda.
- **O que aparece (de cima para baixo):**
  - Mesmo cabeçalho da seção. Linha da semana: setas e o título "Esta semana" com "segunda a domingo · 21 a 27/12". À direita, "Dia · Semana · Lista" com "Semana" marcado. Não há números nem avisos.
  - Um card com a tabela quadra × dia. Colunas "Seg 21/12" (em ciano, com traço ciano embaixo: hoje), "Ter 22/12", "Qua 23/12", "Qui 24/12", "Sex 25/12", "Sáb 26/12", "Dom 27/12"; embaixo de cada dia a ocupação do dia ("33% no dia", "8% no dia", "4% no dia", "8% no dia").
  - Cada célula mostra a ocupação da quadra e as reservas, em ciano mais forte quanto mais cheia: Quadra 1 "44% / 7 reservas", "6% / 2 reservas", "6% / 1 reserva", "17% / sem reserva"; Quadra 3 "Bloqueada" (listrada) nos dias com bloqueio; células vazias dizem "Livre". Qui, Sex e Dom mostram só "…" (não carregaram).
  - Rodapé do card: "Ocupação de cada quadra no dia (reserva, horário fixo, aula, day use e evento; bloqueio não conta). Clique para abrir o dia."
- **No celular:** a tabela rola para o lado; cabem a coluna das quadras e dois dias. O seletor fica embaixo do título.
- **Cliques:** setas trocam a semana (o título vira "Próxima semana", "Semana passada" ou "07 a 13/12"). Clicar numa célula abre aquele dia na visão Dia. "+ Novo" funciona como no Dia.
- **Estados capturados:**
- **Observações:**
  - Quadra fechada no dia mostra "Fechada".
  - Qui 24, Sex 25 e Dom 27 ficaram em "…" na captura: os dados desses dias não chegaram (o servidor de teste não respondeu a tempo). A Diária de Dom 27/12 (03.11) não aparece por isso.
  - "Sáb 26/12" na Quadra 1 mostra "17% / sem reserva": ocupação sem reserva avulsa (turma Clínica de saque às 09:00).

### 03.3 Agenda · Lista
![Agenda · Lista (computador)](03-agenda/03-agenda-lista-desktop.jpg)
![Agenda · Lista (celular)](03-agenda/03-agenda-lista-mobile.jpg)

- **Rota:** `/appointments` (aceita `?status=Pending`, `?from=AAAA-MM-DD&to=AAAA-MM-DD`)
- **Como se chega:** "Lista" no seletor da Agenda; "Revisar" do aviso de pendentes; o número "reservas" do Dia.
- **O que aparece (de cima para baixo):**
  - Mesmo cabeçalho da seção (aba "Agenda" acesa).
  - Linha de filtros: "Dia · Semana · Lista" (com "Lista" marcado), busca "Nome, WhatsApp ou quadra", "Todas as quadras" (lista de quadras), "Todos os status" (opções "Pendentes · 4", "Aguardando pagamento · 0", "Confirmadas · 18", "Pagas · 7", "Canceladas · 0") e o período "Daqui pra frente" (opções "Só hoje", "Últimos 7 dias", "Últimos 30 dias", "Todas as datas", "Escolher datas…").
  - Um card por dia. "Hoje, segunda 21/12" com "18 reservas" em cinza. Tabela "Hora · Quadra · Cliente · Origem · Valor · Status": cada linha com avatar de iniciais, nome, origem ("Balcão", "App", "Site"), valor em negrito, status com bolinha ("Paga" verde, "A receber" vermelho, "Em quadra", "Confirmada", "Pendente") e o link ciano "Abrir >". Primeiras linhas: "07:00 Quadra 1 - Areia Lucas Almeida Balcão R$ 80,00 Paga", "07:00 Quadra 5 - Tênis Helena Cardoso Balcão R$ 90,00 Paga", "08:00 Quadra 1 - Areia Marina Alves App R$ 80,00 Paga", "09:00 … Henrique Castro … R$ 100,00 Paga", "16:30 Quadra 4 - Padel Sofia Campos App R$ 195,00 Paga", "17:00 … Gustavo Rocha … A receber", "17:00 … Larissa Moura … A receber".
  - Rolando: o resto de hoje (até "21:00 Quadra 2 - Areia coberta Rodrigo (WhatsApp) Balcão R$ 140,00 Confirmada"), depois "Amanhã, terça 22/12 · 3 reservas" (Ana Teixeira Pendente, Paula Nunes Paga, Igor Pires Confirmada), "Quarta 23/12 · 2 reservas" (Rodrigo Freitas, Thiago Ramos Pendente) e "Domingo 27/12 · 1 reserva" ("Confraternização Empresa Sol", Balcão, R$ 1.800,00, Confirmada).
  - Rodapé: "Todas as reservas, da próxima para a última. Role para ver os próximos dias; as passadas ficam no filtro de período."
- **No celular:** filtros um embaixo do outro, em largura total. Cada reserva vira um bloco: hora grande à esquerda, avatar e nome, quadra embaixo, "Abrir >" e o status à direita.
- **Cliques:** "Abrir" (ou a linha) abre a mesma gaveta da reserva do Dia. Os filtros refazem a lista na hora. "+ Novo" abre o mesmo menu.
- **Estados capturados:**
  - Página inteira: [computador](03-agenda/03-agenda-lista-inteira-desktop.jpg) · [celular](03-agenda/03-agenda-lista-inteira-mobile.jpg).
- **Observações:**
  - Carregando: "Carregando…". Sem resultado: "Nenhuma reserva com esses filtros" / "Limpe a busca ou mude a quadra, o status ou o período." Com período passado, o rodapé diz "As próximas ficam em "Daqui pra frente"." Sem imagem.
  - Bloqueios não entram na Lista; canceladas só aparecem filtrando por elas ou em período passado.
  - O Dia diz "19 reservas" hoje e a Lista diz "18 reservas" no mesmo dia.
  - No celular, a aba "Agenda" da barra de baixo fica apagada nesta tela (ver notas).

### 03.4 Nova reserva e Bloquear horário
![Nova reserva (computador)](03-agenda/04-nova-reserva-desktop.jpg)
![Nova reserva (celular)](03-agenda/04-nova-reserva-mobile.jpg)

- **Rota:** modal sobre `/agenda` (sem rota própria; `/agenda?nova=1` e `/agenda?bloquear=1` abrem direto)
- **Como se chega:** "+ Novo" › "Reserva avulsa" (ou "Bloqueio") na Agenda; clique num horário livre da mesa do Dia; "Reservar" na página do cliente; "Bloquear" da barra de seleção.
- **O que aparece (de cima para baixo), Nova reserva:**
  - Título "Nova reserva" e X. Frase embaixo que muda: "Escolha a quadra e o horário." (aberto pelo "+ Novo", sem quadra), "Escolha o início na <quadra>.", "<quadra> está livre nesse horário." ou, se já houver reserva, "<quadra> já tem reserva nesse horário (<nome>)." (o modal ganha marca de conflito).
  - "Cliente": busca "Nome, WhatsApp ou @ do app" e o link ciano "Cliente sem cadastro" (abre "Nome e sobrenome", "(46) 99999-0000" e "E-mail (opcional)", e o link volta como "Buscar cliente cadastrado"). Cliente com conta no app ganha a marca "No app".
  - "Quadra" (lista com as 6 quadras) e "Dia" (ex.: "Hoje, segunda 21/12"), lado a lado.
  - "Início" (horários de 07:00 a 22:00) e "Duração" em botões "1h · 2h · 3h · Outra" ("Outra" mostra o campo "Fim").
  - "Cupom (opcional)" com estrela e exemplo "Ex.: AREIA10". Respostas: "Cupom válido: o desconto entra ao confirmar.", "Cupom não encontrado ou desativado.", "Este cupom já venceu."
  - "Pagamento" em dois botões "No local · Pelo app", com a explicação "Dinheiro, Pix ou maquininha, no balcão." e "Pelo app: escolha um cliente com conta no app do Velloo." (com cliente do app: "<Nome> paga Pix ou cartão pelo app e o valor cai direto na sua conta.").
  - Caixa bege com o resumo: "12:00 às 13:00 … R$ 80,00" (com " · horário nobre" quando for), linha do cupom se houver, "Total R$ 80,00".
  - Link "Pessoas e observação": abre "Quantas pessoas vão jogar" ("Usado para dividir a parte do mensalista.") e "Observação" ("Só a equipe vê.", exemplo "Ex.: precisa de raquete emprestada"; no sábado, "Ex.: leva as bolas").
  - Pé fixo: "Voltar" e o botão ciano "Confirmar reserva · R$ 80,00" (sem valor, só "Confirmar reserva"; salvando, "Confirmando…"). Com cliente do app, nota com balão "<Nome> recebe a confirmação no app." (ou "… a cobrança no app.").
- **O que aparece, Bloquear horário (estado `bloqueio`):**
  - Título "Bloquear horário" e frase "O horário some do app e do link de reserva."
  - "Quadras": botões com check, um por quadra (dá para marcar várias). "Dia", "Das" e "Até" lado a lado.
  - "Motivo" em botões "Manutenção · Evento · Chuva · Outro". "Observação" ("Só a equipe vê.", exemplo "Ex.: troca da rede").
  - Se já houver reserva no período, aviso laranja "1 reserva nesse horário" (ou "N reservas…") com "<Nome> tem reserva às HH:MM na <quadra>." e "A reserva continua marcada: avise <Nome> ou cancele na Agenda."
  - Pé: "Voltar" e "Bloquear horário" (com quadra e horas escolhidas: "Bloquear <quadras> · 08:00 às 10:00"; salvando, "Bloqueando…").
- **No celular:** o modal sobe de baixo e ocupa quase a tela; campos um embaixo do outro; o pé com os botões fica fixo.
- **Cliques:** "Confirmar reserva" cria e mostra "Reserva confirmada · <quadra>, <hora>" (pelo app: "… Cobrança enviada para <Nome> no app."). "Bloquear horário" mostra "Horário bloqueado · <quadras>, <das> às <até>". "Voltar" ou X fecham.
- **Estados capturados:**
  - [Bloqueio](03-agenda/04-nova-reserva-bloqueio-desktop.jpg) · [celular](03-agenda/04-nova-reserva-bloqueio-mobile.jpg): o modal "Bloquear horário" aberto pelo "+ Novo" › "Bloqueio".
  - O mesmo modal de Nova reserva, aberto por um horário livre, está em [Horário livre (03.1)](03-agenda/01-agenda-dia-horario-livre-desktop.jpg) · [celular](03-agenda/01-agenda-dia-horario-livre-mobile.jpg).
- **Observações:**
  - O modal é o mesmo que abre ao clicar num horário livre da mesa (03.1, estado "horário livre"), só que lá a quadra e o início já vêm escolhidos.
  - Erros: "Não foi possível criar a reserva. Tente de novo.", "A reserva foi feita, mas a cobrança não saiu. Mande pela reserva, em Receber.", "Não foi possível bloquear o horário. Tente de novo." Sem quadra marcada no bloqueio: "Escolha pelo menos uma quadra."; sem cliente: "Escolha o cliente".
  - No estado "horário livre", a captura clicou no primeiro livre (12:00), que já tinha passado às 18:30, e o modal aceitou como "livre".

### 03.5 Horários fixos
![Horários fixos (computador)](03-agenda/05-horarios-fixos-desktop.jpg)
![Horários fixos (celular)](03-agenda/05-horarios-fixos-mobile.jpg)

- **Rota:** `/fixed-schedule`
- **Como se chega:** aba "Horários fixos" da seção Agenda.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da seção com dois botões no lugar do "+ Novo": "+ Diária" (branco) e "+ Novo horário fixo" (ciano). Aba "Horários fixos" acesa.
  - Três números: "4 horários fixos", "4 horas por semana", "R$ 9.533 por mês".
  - Card com uma linha por cliente: avatar de iniciais, nome e "dia · hora · quadra" embaixo, valor e vencimento, fim, status e botão "Abrir". "Igor Pires / Sáb · 09:00 · Quadra 4 - Padel / R$ 2.773 · todo dia 5 / Sem data de fim / ● Ativo"; "Paula Nunes / Qui · 20:00 · Quadra 2 - Areia coberta / R$ 2.427 · todo dia 5"; "Rafael Mello / Seg · 20:00 · Quadra 5 - Tênis / R$ 2.253 · todo dia 5"; "Thiago Ramos / Ter · 19:00 · Quadra 1 - Areia / R$ 2.080 · todo dia 5".
  - Link ciano "Mostrar os encerrados".
- **No celular:** os dois botões ficam embaixo da busca. Números em 2 + 1. Cada horário vira um bloco com nome em cima, valor, fim e status numa linha, e "Abrir" embaixo à direita.
- **Cliques:** a linha ou "Abrir" levam ao cadastro do horário (03.7). Quando o fixo vence em até 30 dias, o status vira "Vence em N dias" (laranja) e o botão vira "Estender", que abre o modal "Estender o horário de <cliente>" (1, 3, 6 ou 12 meses, ou "Dia que fica livre"). "+ Diária" abre o modal Diária (03.11). "Mostrar os encerrados" vira "Esconder os encerrados".
- **Estados capturados:**
  - Página inteira: [celular](03-agenda/05-horarios-fixos-inteira-mobile.jpg).
- **Observações:**
  - Vazio: "Nenhum horário fixo ainda" / "O cliente que joga toda semana no mesmo horário ganha a quadra reservada e a cobrança sai sozinha." com "Novo horário fixo". Erro: "Não foi possível carregar os horários fixos. Recarregue a página." Com mais de 8 horários aparece a busca "Buscar por cliente, quadra ou dia" ("Nenhum horário fixo com "…"."). Sem imagem.
  - Os valores mensais são altos para 1 hora por semana (R$ 520 por horário no fixo do Rafael, contra R$ 120 a hora avulsa): dado inventado.
  - Status possíveis: "Ativo", "Vence em N dias", "Vence amanhã", "Encerrado", "Pausado".

### 03.6 Novo horário fixo
![Novo horário fixo (computador)](03-agenda/06-novo-horario-fixo-desktop.jpg)
![Novo horário fixo (celular)](03-agenda/06-novo-horario-fixo-mobile.jpg)

- **Rota:** `/fixed-schedule/novo`
- **Como se chega:** "+ Novo horário fixo" na aba Horários fixos, ou "+ Novo" › "Horário fixo".
- **O que aparece (de cima para baixo):** página de formulário, sem as abas da seção, com o link "< Horários fixos" e o título "Novo horário fixo".
  - Card "Cliente": "Quem", busca "Nome ou WhatsApp do cliente".
  - Card "Dias e horários": "Dia" (Segunda a Domingo, começa em "Segunda"), "Quadra" ("Escolha a quadra", com as 6 quadras e "Mais de uma quadra…"), "Início" e "Fim" ("--:--", apagados até escolher a quadra). Link "+ Adicionar dia".
  - Card "Vigência": "Duração" em botões "1 mês · 3 meses · 6 meses · 12 meses · Sem fim" ("Sem fim" marcado em ciano claro). "Começa 21/12/2026" e "Termina" travado em "Sem data de fim" (cadeado). "Dias liberados (opcional)" com "Escolha o dia" e a dica "Feriados e dias em que o cliente não vem. Não cobram e liberam a quadra."
  - Card "Cobrança": botões "Dia fixo do mês · A cada N dias"; "Vence todo dia" ("Sem cobrança automática" ou 1 a 28); "Valor por horário" com "R$ Ex.: 80" e "Deixe 0 para combinar depois"; frase "Sem cobrança automática: o horário só bloqueia a agenda."
  - Pé: à esquerda "Falta escolher a quadra e o horário."; à direita "Cancelar" e o botão ciano "✓ Criar horário fixo".
- **No celular:** cabeçalho com lupa, "+", sino e avatar. Os campos ficam em duas colunas estreitas (Dia/Quadra, Início/Fim); botões de duração quebram em duas linhas.
- **Cliques:** "Criar horário fixo" salva e mostra "Horário fixo criado." (com vários dias: "Horário fixo criado com N dias."). "Cancelar" e "< Horários fixos" voltam à lista. Com mais de um dia, aparece "Cada dia com o seu valor".
- **Estados capturados:**
  - Página inteira: [computador](03-agenda/06-novo-horario-fixo-inteira-desktop.jpg) · [celular](03-agenda/06-novo-horario-fixo-inteira-mobile.jpg).
- **Observações:** com um dia incompleto, o pé diz "Falta a quadra ou o horário de <dia>." Com quadra escolhida, o valor sugere o preço da tabela ("R$ X (tabela da quadra)").

### 03.7 Horário fixo de um cliente (editar)
![Horário fixo de Rafael Mello (computador)](03-agenda/06b-editar-horario-fixo-desktop.jpg)
![Horário fixo de Rafael Mello (celular)](03-agenda/06b-editar-horario-fixo-mobile.jpg)

- **Rota:** `/fixed-schedule/:id`
- **Como se chega:** "Abrir" (ou a linha) na lista de Horários fixos.
- **O que aparece (de cima para baixo):** o mesmo formulário da 03.6, preenchido, com o título "Horário fixo de Rafael Mello" e um botão "…" à direita do título.
  - "Quem": "Rafael Mello" com um x para trocar.
  - "Segunda · Quadra 5 - Tênis · 20:00 · 21:00".
  - "Sem fim" não vem marcado; "Começa 01/09/2026" travado (bege); "Termina: Sem data de fim".
  - "Cobrança": "Dia fixo do mês", "Vence todo dia 5", "Valor por horário R$ 520" com "R$ 2.253 por mês." embaixo. Frase "**Próxima cobrança: R$ 2.080,00** · 05/01/2027 a 04/02/2027 · vence 05/01/2027" e "Depois, todo dia 5."
  - Pé: "1 horário por semana · R$ 2.253 por mês · desde 01/09", "Cancelar" e "✓ Salvar alterações".
- **No celular:** igual à 03.6, preenchido.
- **Cliques:** "…" abre "Estender a vigência", "Pausar" (ou "Reativar") e "Excluir horário fixo" (em vermelho; confirma com "Excluir o horário fixo de <cliente>? A quadra fica livre e a cobrança para."). "Salvar alterações" mostra "Horário fixo atualizado.".
- **Estados capturados:**
  - Página inteira: [computador](03-agenda/06b-editar-horario-fixo-inteira-desktop.jpg) · [celular](03-agenda/06b-editar-horario-fixo-inteira-mobile.jpg).
- **Observações:**
  - Carregando: "Carregando…". Falha: aviso "Não deu para carregar este horário fixo." com "Tentar de novo". Apagado: "Este horário fixo não existe mais." Sem imagem.
  - "R$ 2.253 por mês" é a média (52 semanas ÷ 12); a "Próxima cobrança" de R$ 2.080,00 são as 4 segundas do período. Não é erro, mas confunde quem lê.

### 03.8 Day use
![Day use (computador)](03-agenda/07-day-use-desktop.jpg)
![Day use (celular)](03-agenda/07-day-use-mobile.jpg)

- **Rota:** `/day-use`
- **Como se chega:** aba "Day use e diárias" da seção Agenda (abre em Day use); "+ Novo" › "Day use" leva ao formulário (03.10).
- **O que aparece (de cima para baixo):**
  - Cabeçalho da seção com o botão ciano "+ Novo day use". Aba "Day use e diárias" acesa.
  - Seletor "Day use · Diárias" (Day use marcado) e a frase "Quadra aberta por vaga: cada jogador paga a sua."
  - Linha com chave ligada (ciano): "Day use no link de reserva e no app" / "Os day uses divulgados aparecem para os atletas."
  - Card com uma linha por day use: "Day Use de Natal / Qui 24/12 · 08:00 às 12:00 · Quadras 1 - Areia e 2 - Areia coberta", "Todos os níveis", "7 de 24 jogadores" com barrinha ciano, "R$ 60" e "Abrir".
- **No celular:** a frase do seletor vai para baixo dele; as abas da seção rolam (aparecem "Horários fixos" e "Day use e diárias"). A linha do day use vira um bloco.
- **Cliques:** "Abrir" (ou a linha) abre o day use (03.9). A chave liga e desliga o day use no link ("Day use ligado no link de reserva." / "Day use desligado no link de reserva."). "Diárias" leva a `/daily-rates` (03.11). Day use ainda não divulgado mostra "Divulgar" no lugar de "Abrir".
- **Estados capturados:**
- **Observações:** vazio: "Nenhum day use marcado" / "Quadra aberta por vaga: cada jogador paga a sua parte e entra pelo app ou pelo link." Chave desligada: "Desligado: os atletas não veem os day uses, nem os divulgados." Day use grátis mostra "Grátis". Sem imagem.

### 03.9 Day use aberto
![Day Use de Natal (computador)](03-agenda/07b-day-use-detalhe-desktop.jpg)
![Day Use de Natal (celular)](03-agenda/07b-day-use-detalhe-mobile.jpg)

- **Rota:** `/day-use/:id`
- **Como se chega:** "Abrir" na lista de Day use; bloco de day use na mesa do Dia.
- **O que aparece (de cima para baixo):**
  - Link "< Day use", título "Day Use de Natal" e "Qui 24/12 · 08:00 às 12:00 · Quadras 1 - Areia e 2 - Areia coberta · todos os níveis". À direita, "Compartilhar" (branco) e "+ Adicionar jogador" (ciano).
  - A descrição: "Manhã de jogos livres com rodízio de duplas. Água e frutas inclusas."
  - Coluna da esquerda, "Jogadores 7 de 24": uma linha por jogador com avatar, nome, "pelo balcão" ou "adicionado por você", telefone, quadra e horário, situação e "…". Sofia Campos, Ana Teixeira, Pedro Vieira, Larissa Moura e Felipe Barros com "● Pago" (verde); Gabriela Lopes e Igor Pires com "● Pagar no local" (cinza).
  - Coluna da direita: "7 de 24" e "R$ 300 recebido". "Horário" (lista "Quadra 1 - Areia · 08:00–12:00 · 5 vagas", também "Quadra 2 - Areia coberta · 08:00–12:00 · 12 vagas"). "Adicionar" com busca "Cliente ou @ do app" e o link "Sem cadastro? Adicionar por nome e WhatsApp". Aviso bege "17 vagas. Quem é do nível vê no app e entra sozinho." Link vermelho "Excluir day use" com lixeira.
- **No celular:** tudo em uma coluna: título, botões, descrição, números, "Horário", "Adicionar", aviso, "Excluir day use" e depois a lista de jogadores.
- **Cliques:**
  - "Compartilhar" manda o link da página pública do day use. "+ Adicionar jogador" leva o cursor para a busca "Adicionar" (fica apagado sem vaga).
  - Escolher um cliente põe no day use ("<Nome> entrou no day use."). "Sem cadastro?…" abre "Nome e sobrenome", "(46) 99999-0000" e "Já pagou".
  - "…" do jogador: "Marcar como pago" (ou "Voltar para pagar no local") e "Tirar do day use" (confirma "Tirar <Nome> do day use? A vaga volta a ficar livre.").
  - "Excluir day use" confirma "Excluir este day use? Quem já entrou perde a vaga."
- **Estados capturados:**
  - Página inteira: [celular](03-agenda/07b-day-use-detalhe-inteira-mobile.jpg).
- **Observações:**
  - Ainda não divulgado: no lugar dos dois botões fica "Divulgar no app", e o aviso diz "Divulgue no app para quem é do nível ver e entrar." Sem jogadores: "Ninguém entrou ainda" / "Divulgue no app ou mande o link: as vagas aparecem para quem é do nível." Apagado: "Este day use não existe mais" / "Ele pode ter sido excluído. Volte para a lista." Sem vaga, a busca diz "Sem vagas". Sem imagem.
  - Os 7 jogadores estão todos na Quadra 1, que mostra "5 vagas"; a Quadra 2 tem "12 vagas". Somando dá 17 livres de 24, então a Quadra 1 teria 12 vagas no total e a Quadra 2 também: confere.

### 03.10 Novo day use
![Novo day use (computador)](03-agenda/08-novo-day-use-desktop.jpg)
![Novo day use (celular)](03-agenda/08-novo-day-use-mobile.jpg)

- **Rota:** `/day-use/novo`
- **Como se chega:** "+ Novo day use" na lista; "+ Novo" › "Day use" na Agenda.
- **O que aparece (de cima para baixo):** link "< Day use" e o título "Novo day use".
  - Card "O que é": "Nome (opcional)" ("Ex.: Day use de sábado"); "Nível" ("Todos os níveis", "Iniciante", "Intermediário", "Avançado") e "Categoria" ("Todas as categorias", "Misto", "Masculino", "Feminino"); "Descrição (opcional)" ("Ex.: bolas por conta da casa, traga a sua raquete.") com "Aparece para os jogadores no app".
  - Card "Quando e onde": "Dia" ("Escolha o dia"), "Repetir" ("Não repete", "Toda semana, por 4 semanas", "… por 8 semanas", "… por 12 semanas"); "Quadra" ("Quadra 1 - Areia"), "Início" e "Fim" (de 15 em 15 minutos). Links "+ Adicionar quadra ou horário" e "+ Adicionar outro dia".
  - Card "Vagas e valor": "Vagas" ("4 jogadores") e "Valor por jogador (opcional)" ("R$ Ex.: 35", "Deixe vazio para day use grátis.").
  - Card "Divulgação": chaves desligadas "Mostrar no app" e "Avisar os clientes da arena".
  - Pé: "Cancelar" e "✓ Criar day use".
- **No celular:** campos em uma coluna; os botões do pé ficam no fim.
- **Cliques:** "Criar day use" salva e volta à lista. "Cancelar" e "< Day use" voltam sem salvar.
- **Estados capturados:**
  - Página inteira: [computador](03-agenda/08-novo-day-use-inteira-desktop.jpg) · [celular](03-agenda/08-novo-day-use-inteira-mobile.jpg).
- **Observações:** erros de validação e o estado salvo não têm imagem.

### 03.11 Diárias
![Diárias (computador)](03-agenda/09-diarias-desktop.jpg)
![Diárias (celular)](03-agenda/09-diarias-mobile.jpg)

- **Rota:** `/daily-rates`
- **Como se chega:** "Diárias" no seletor da aba "Day use e diárias"; "+ Diária" da aba Horários fixos abre só o modal.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da seção com o botão ciano "+ Nova diária". Aba "Day use e diárias" acesa.
  - Seletor "Day use · Diárias" (Diárias marcado) e "A quadra inteira com uma pessoa, o dia todo."
  - Card com uma linha: avatar "CS", "Confraternização Empresa Sol / Dom 27/12 · a partir das 07:00 · Quadra 1 - Areia", "R$ 1.800", "● Pagar no local" e o botão "…".
  - Link ciano "Mostrar as passadas".
- **No celular:** mesma ordem, em uma coluna; a linha vira bloco.
- **Cliques:** "…" abre "Editar diária" (mesmo modal, preenchido) e "Excluir diária" (confirma "Excluir a diária de <nome>? A quadra fica livre no dia."). "Mostrar as passadas" vira "Só as próximas".
- **Estados capturados:**
  - [Nova diária](03-agenda/09-diarias-nova-diaria-desktop.jpg) · [celular](03-agenda/09-diarias-nova-diaria-mobile.jpg): modal "Diária" com "A quadra fica com a pessoa o dia todo, até 23:59.". Botões "Cliente cadastrado · Avulso"; "Quem vai jogar" ("Nome do cliente"); "Dia 21/12", "A partir de 08:00", "Quadra 1 - …" (com "Mais de uma quadra…"). Aviso laranja com triângulo: "A Quadra 1 - Areia tem 6 reservas nesse dia (08:00, 17:00, 18:00 e mais 3). Elas precisam ser movidas antes." "Valor" ("R$ 0", "Vazio = a tabela da quadra.") e "Pagamento" ("Pagar no local" ou "Pago"). Pé: "Cancelar" e "Ver as 6 reservas" (no lugar de criar, porque há conflito).
- **Observações:**
  - "Ver as 6 reservas" leva ao Dia daquela data (`/agenda?date=…`). Sem conflito, o botão cria e mostra "Diária criada · <quadra>, <dd/mm> a partir das <hora>".
  - Vazio: "Nenhuma diária pela frente" (ou "Nenhuma diária registrada" nas passadas) / "Evento, escola ou aniversário: a quadra fica com a pessoa o dia todo." Sem imagem.
  - Sem valor, a lista mostra "Tabela da quadra"; diária paga mostra "Paga"; cancelada, "Cancelada".

### 03.12 Jogos da casa
![Jogos da casa (computador)](03-agenda/10-jogos-da-casa-desktop.jpg)
![Jogos da casa (celular)](03-agenda/10-jogos-da-casa-mobile.jpg)

- **Rota:** `/jogos-abertos`
- **Como se chega:** aba "Jogos da casa" da seção Agenda.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da seção com o botão ciano "+ Novo jogo da casa". Aba "Jogos da casa" acesa.
  - Linha em negrito "Nenhum jogo hoje · 2 nos próximos dias" e, à direita, filtros de esporte "Todos" (preto), "Pickleball", "Beach Tennis", "Padel".
  - Grupos por dia, com cards na metade esquerda da página:
    - "Hoje · 1 jogo": card de borda ciano, hora "18:00" em cinza com a etiqueta "Não fechou"; "Dupla · Pickleball"; etiqueta ciano "Jogo da casa"; "Nível Iniciante+Intermediário · Quadra 6 - Pickleball · R$ 30 por pessoa"; bolinhas de vaga (6 cheias, 2 vazias) "6/8 · faltam 2"; avatares "H L P A +2" e "Henrique, Larissa, Pedro e mais 3"; recado em itálico "“Jogo da casa: rodízio a cada 15 min”".
    - "Amanhã · 1 jogo": "19:00" com etiqueta "Aberto"; "Dupla · Beach Tennis", "Aberto por Lucas"; "Categoria C · Quadra 1 - Areia · R$ 30 por pessoa"; "3/4 · falta 1"; "Lucas, Bruno e Gustavo".
    - "Quarta, 23 de dezembro · 1 jogo": "20:00 Aberto"; "Dupla · Padel", "Aberto por Felipe"; "Categoria Intermediário · Quadra 4 - Padel · R$ 60 por pessoa"; "2/4 · faltam 2"; "Felipe e Gabriela".
- **No celular:** os filtros vão para baixo da frase; os cards ocupam a largura.
- **Cliques:** filtros trocam o esporte. Avatar abre o perfil do jogador. Jogo da casa que ainda pode ser cancelado mostra "Cancelar jogo", que abre "Cancelar jogo da casa" ("N jogadores entraram e recebem o aviso no app." ou "Ninguém entrou ainda. O jogo sai do app.").
- **Estados capturados:**
  - [Novo jogo da casa](03-agenda/10-jogos-da-casa-novo-jogo-da-casa-desktop.jpg) · [celular](03-agenda/10-jogos-da-casa-novo-jogo-da-casa-mobile.jpg): modal "Jogo da casa" com "Um jogo aberto da arena. Aparece no app para quem é do nível e cada um paga a sua parte." Campos "Esporte" ("Beach Tennis"), "Quadra" ("Quadra 1 - Areia"), "Dia" ("Seg 21/12"), "Horário" ("Escolha"; na captura só "22:00 às 23:30"), "Categorias" em botões "Iniciante · D · C · B · A · Pro" ("Só entra quem tem uma delas no perfil."), "Vagas" ("4 jogadores · Dupla", "2 jogadores · Simples", "8 jogadores · Super 8"), "Valor por pessoa" ("R$ 0") e "Recado" ("Ex.: falta 1 para fechar o jogo. Bolas por conta da casa."). Pé: "Cancelar" e "Abrir o jogo no app" (avião de papel).
- **Observações:**
  - Vazio: "Nenhum jogo aberto na sua arena" / "Os jogadores podem abrir jogos na sua arena pelo app. Você também pode abrir um jogo da casa." Esporte sem jogo: "Nenhum jogo deste esporte" / "Troque o esporte para ver os outros jogos." Erro: "Não foi possível carregar os jogos abertos. Verifique a conexão e tente de novo." No modal, arena sem quadra dos 4 esportes: "Cadastre uma quadra de beach tennis, padel, tênis ou pickleball para abrir um jogo da casa." Sem imagem.
  - Ao abrir: "Jogo da casa aberto. Os jogadores já podem entrar pelo app."
  - A frase de cima diz "Nenhum jogo hoje" e logo embaixo vem "Hoje · 1 jogo" (o jogo que "Não fechou" não conta na frase).
  - Na Agenda · Dia, o mesmo jogo das 18:00 na Quadra 6 aparece como "Jogo da casa" em quadra; aqui aparece como "Não fechou" (6/8).

## 04 · Aulas

A seção **Aulas** cuida das turmas e de tudo que gira em volta delas. Abre pela aba "Aulas" da barra de cima (no celular, pelo ícone de pessoa da barra de baixo) em `/classes`. Embaixo do título "Aulas" ficam as abas da seção, com contadores: **Turmas 4 · Aulas avulsas · Reposições 2 · Presença · Professores 2**. Cada aba troca o botão principal do topo ("Nova turma", "Nova aula avulsa", "Agendar reposição", "Fazer chamada", "Novo professor"). Da lista de Turmas se abre uma turma (com abas Presença, Alunos, Financeiro e Aulas), o formulário de turma em 3 passos e as Regras de aula por esporte (engrenagem). De Professores se abre o cadastro do professor e o Fechamento (repasse do mês). A chamada é o mesmo modal em todo lugar (Turmas, Presença e a página da turma).

### 04.1 Turmas
![Turmas (computador)](04-aulas/01-turmas-desktop.jpg)
![Turmas (celular)](04-aulas/01-turmas-mobile.jpg)

- **Rota:** `/classes`
- **Como se chega:** aba "Aulas" da barra de cima ou de baixo; "< Aulas" das páginas de turma.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: título "Aulas", busca "Buscar cliente, jogador ou torneio", botão quadrado com engrenagem ("Regras das aulas por esporte"), "+ Aula avulsa" (branco) e "+ Nova turma" (ciano). Abas da seção com "Turmas 4" aceso.
  - Quatro números: "4 turmas", "17 alunos", "2 reposições a agendar", "R$ 600 vencido".
  - Seletor "Ativas · Pausadas · Arquivadas" (Ativas marcado) à esquerda e "Hoje · Semana · Todas" (Todas marcado) à direita.
  - Cards de turma em 3 colunas. Cada um tem o esporte em caixa alta ciano, o nome grande, relógio com dias e horas, quadra, professor, "Vagas" com barra e "5/6", linha fina e, embaixo, a situação de pagamento e um botão:
    - "BEACH TENNIS / Beach tennis iniciante / seg 07:00 · qua 18:00 / Quadra 2 - Areia coberta / Prof. André Souza / Vagas 5/6 / ● Em atraso: Larissa Moura (laranja) / Chamada".
    - "BEACH TENNIS / Clínica de saque / sábado · 09:00 às 10:30 / Quadra 1 - Areia / Prof. André Souza / Vagas 6/8 / ● Em dia (verde) / Abrir".
    - "TÊNIS / Tênis intermediário / seg e qui · 18:00 às 19:00 / Quadra 5 - Tênis / Prof. Renata Lima / Turma lotada 4/4 (barra petróleo cheia) / ● Em atraso: Helena Cardoso / Chamada".
    - "TÊNIS / Tênis kids / terça · 08:00 às 09:00 / Quadra 5 - Tênis / Prof. Renata Lima / Vagas 2/4 / ● Em dia / Abrir".
- **No celular:** a engrenagem e os dois botões ficam numa linha embaixo da busca. Números em 2 × 2. Os dois seletores ficam um embaixo do outro. Cards em uma coluna. "Aulas" aceso na barra de baixo.
- **Cliques:** o nome ou "Abrir" levam à turma (04.2). "Chamada" (turma com aula hoje) abre o modal da chamada (ver 04.9). Engrenagem leva às Regras de aula (04.6). "+ Aula avulsa" abre o modal Aula avulsa (04.7). "+ Nova turma" leva a `/classes/new` (04.4). Os seletores filtram na hora.
- **Estados capturados:**
  - [Hoje](04-aulas/01-turmas-hoje-desktop.jpg) · [celular](04-aulas/01-turmas-hoje-mobile.jpg): só as turmas com aula hoje (segunda): "Beach tennis iniciante" e "Tênis intermediário".
  - [Semana](04-aulas/01-turmas-semana-desktop.jpg) · [celular](04-aulas/01-turmas-semana-mobile.jpg): as quatro turmas, igual a "Todas" (todas têm aula nesta semana).
  - Tema escuro: [computador](04-aulas/01-turmas-escuro-desktop.jpg) · [celular](04-aulas/01-turmas-escuro-mobile.jpg). Página inteira: [celular](04-aulas/01-turmas-inteira-mobile.jpg).
- **Observações:**
  - Arena sem turma ou sem aluno: no lugar dos números aparecem os passos "Nenhuma turma ainda" / "As aulas começam em 3 passos." (ou "Nenhum aluno nas turmas ainda" / "Falta o último passo: matricular os alunos na turma.") com "Cadastrar professor", "Criar turma" e "Matricular alunos". Sem imagem.
  - Outros vazios: "Nenhuma turma ativa" / "Crie uma turma nova ou reative uma das pausadas." ("Ver as pausadas"); "Nenhuma turma pausada" ou "Nenhuma turma arquivada" ("Ver as turmas ativas"); "Nenhuma turma com aula hoje" / "Nenhuma turma com aula nesta semana" ("Ver todas as turmas"); erro "Não deu para carregar as turmas" / "Confira a internet e tente de novo." Com muitas turmas aparece a busca "Buscar turma, professor ou esporte". Sem imagem.
  - A "Clínica de saque" aqui é turma de sábado na Quadra 1; na Agenda · Dia aparece um evento "Clínica de saque" hoje às 18:00 na Quadra 2.

### 04.2 Turma (Beach tennis iniciante)
![Turma Beach tennis iniciante (computador)](04-aulas/02-turma-desktop.jpg)
![Turma Beach tennis iniciante (celular)](04-aulas/02-turma-mobile.jpg)

- **Rota:** `/classes/:id` (`?tab=lessons` abre na aba Aulas; `?matricular=1` abre a matrícula)
- **Como se chega:** nome ou "Abrir" de um card de turma; bloco de turma na Agenda.
- **O que aparece (de cima para baixo):**
  - Link "< Aulas" e título "Beach tennis iniciante". À direita: "…", "+ Matricular aluno" (branco) e "✓ Fazer a chamada de hoje" (ciano).
  - Linha de resumo: "● Ativa" (verde) e "Prof. André Souza · seg 07:00 · qua 18:00 · Quadra 2 - Areia coberta · 5 de 6 alunos · desde 01/09/2026".
  - Abas da turma: "Presença" (acesa), "Alunos", "Financeiro", "Aulas".
  - Aba Presença: setas em volta de "Dezembro de 2026" e a legenda em quadradinhos coloridos "P presente", "F falta", "J justificada", "R reposição".
  - Tabela "Aluno · 21 · 23 · Presença": Ana Teixeira (sem valor), Bia Ferreira, Camila Reis, Larissa Moura, Marina Alves e Sofia Campos (todos com "R$ 280"), cada um com quadrados vazios nas datas 21 e 23 e um traço na coluna Presença. Sofia Campos não tem quadrados.
  - Rodapé: "Clique num quadrado para trocar P, F e J. Falta justificada vira reposição. Para dar reposição a quem faltou, use a chamada da aula."
- **No celular:** "…" e "+ Matricular aluno" numa linha e "Fazer a chamada de hoje" embaixo; o resumo quebra em três linhas; a legenda quebra em duas; a tabela rola para o lado (a coluna "Presença" fica cortada como "Pre").
- **Cliques:**
  - Quadrado de aula passada: alterna P, F e J (aula futura não muda: "Aula ainda não aconteceu").
  - "Fazer a chamada de hoje" abre o modal da chamada (se a última aula não for hoje: "Fazer a chamada de dd/mm").
  - "+ Matricular aluno" abre o modal de matrícula.
  - "…": "Editar turma" (04.5), "Pausar turma" (ou "Reativar turma") e "Arquivar turma" (vermelho).
  - Aba "Alunos": lista com "desde dd/mm · vence dia N" e "…" com "Editar matrícula" e "Remover da turma" (confirma "Remover <nome> da turma?" com "Não aparece mais na chamada a partir de hoje" e "As faturas dos próximos meses não são geradas"); link "Ver matrículas encerradas (N)".
  - Aba "Financeiro": números "recebido", "a vencer", "em aberto", "vencido" e as cobranças do mês ("Paga dd/mm", "Vence hoje", "Vence dd/mm", "Vencida há N dias", "Isenta"), com "Ver a cobrança", "Cobrar no WhatsApp" e "Marcar como pago".
  - Aba "Aulas": aulas do período com "Reagendar" e "Cancelar a aula".
- **Estados capturados:**
- **Observações:**
  - As abas Alunos, Financeiro e Aulas e o modal de matrícula não têm imagem.
  - Vazios: "Nenhuma aula em <mês>" / "Troque o mês acima para ver a presença."; "Nenhum aluno na turma" / "Matricule alunos para acompanhar a presença."; "Nenhum aluno matriculado" / "Matricule o primeiro aluno: ele recebe a confirmação e a cobrança no app."; "Nenhuma cobrança desta turma em <mês>"; "Nenhuma aula neste período" / "Use Anteriores e Próximas para ver outras datas."; turma apagada: "Turma não encontrada" / "Ela pode ter sido apagada. Volte para a lista de turmas." ("Ver turmas").
  - O resumo diz "5 de 6 alunos" e a tabela lista 6 nomes (Sofia Campos sem quadrados).
  - A turma é de segunda e quarta, mas dezembro só mostra as aulas dos dias 21 e 23.

### 04.3 Turma (Tênis intermediário)
![Turma Tênis intermediário (computador)](04-aulas/03-turma-tenis-desktop.jpg)
![Turma Tênis intermediário (celular)](04-aulas/03-turma-tenis-mobile.jpg)

- **Rota:** `/classes/:id`
- **Como se chega:** card "Tênis intermediário" na lista de Turmas.
- **O que aparece (de cima para baixo):** a mesma página da 04.2, para outra turma. Título "Tênis intermediário"; "● Ativa · Prof. Renata Lima · seg e qui 18:00 · Quadra 5 - Tênis · 4 de 4 alunos · desde 01/09/2026". Aba Presença de "Dezembro de 2026" com as colunas "17 · 21 · 24" e os alunos Caio Prado, Helena Cardoso, Igor Pires e Julia Moura, todos com "R$ 320", quadrados vazios e traço na Presença.
- **No celular:** igual à 04.2.
- **Cliques:** os mesmos da 04.2.
- **Estados capturados:**
- **Observações:** as Reposições (04.8) dizem que Helena faltou em 17/12 e Igor em 10/12, mas a presença de 17/12 está vazia aqui.

### 04.4 Nova turma
![Nova turma (computador)](04-aulas/04-nova-turma-desktop.jpg)
![Nova turma (celular)](04-aulas/04-nova-turma-mobile.jpg)

- **Rota:** `/classes/new`
- **Como se chega:** "+ Nova turma" na lista de Turmas, ou "Criar turma" nos passos iniciais.
- **O que aparece (de cima para baixo):** link "< Aulas", título "Nova turma" e a régua de passos "1 Turma" (ciano) · "2 Preço e regras" · "3 Alunos".
  - Card "A turma": "Quando tem aula" em dois botões "Toda semana · Dias marcados (clínica)"; "Nome" ("Ex.: Iniciante · ter e qui"); "Esporte" ("Beach Tennis", e também Padel, Tênis, Pickleball, Vôlei de praia, Futevôlei, Badminton, Tênis de mesa, Outro), "Nível" ("Todos os níveis", "Iniciante", "Intermediário", "Avançado") e "Professor" ("Escolha", "Prof. André Souza", "Prof. Renata Lima").
  - Card "Quando e onde": "Dias" em botões "Seg Ter Qua Qui Sex Sáb Dom"; "Horário" ("19:00"), "Duração" ("1 h", de 15 min a 4 h) e "Quadra" ("Escolha a quadra"); "Começa 21/12/2026" e "Termina" ("Sem data · contínua" ou "Numa data"). Aviso azul claro "Os horários já ficam bloqueados na agenda das quadras. Ninguém reserva por cima."
  - Card "Vagas": "Capacidade 4 alunos".
  - Barra recolhida "Mais opções: faixa do professor, dias sem aula, observações" com "+".
  - Pé: "Cancelar" e "Próximo: Preço e regras →".
- **No celular:** campos em uma coluna; os dias quebram em duas linhas.
- **Cliques:** "Dias marcados (clínica)" troca para datas avulsas (o título vira "Nova clínica", o nome sugere "Ex.: Clínica de saque"). "Próximo" vai ao passo 2 (cards "Preço", "Cobrança" com "Vencimento" e "Regras" com "Reposição vale por"), cujo botão é "Próximo: Alunos". "Cancelar" volta.
- **Estados capturados:**
  - Página inteira: [computador](04-aulas/04-nova-turma-inteira-desktop.jpg) · [celular](04-aulas/04-nova-turma-inteira-mobile.jpg).
- **Observações:** os passos 2 e 3 não têm imagem. Ao criar: "Turma criada. As aulas já estão na agenda." (clínica: "Clínica criada. Os dias já estão na agenda."). Erro: "Não foi possível salvar a turma. Tente de novo."

### 04.5 Editar turma
![Editar turma (computador)](04-aulas/05-editar-turma-desktop.jpg)

- **Rota:** `/classes/:id/edit`
- **Como se chega:** "…" › "Editar turma" na página da turma.
- **O que aparece (de cima para baixo):** link "< Beach tennis iniciante", título "Editar turma" e a mesma régua de 3 passos.
  - Card "A turma": "Nome" "Beach tennis iniciante", "Beach Tennis", "Todos os níveis", "Prof. André Souza" (sem o seletor "Quando tem aula").
  - Card "Quando e onde": "Seg" e "Qua" marcados em ciano. Chave ligada "Horário diferente em cada dia" / "Para mudar a hora de um dia ou dar duas aulas no mesmo dia." Uma linha por dia: "Seg" com "07:00", "1 h" e "Quadra 2 - Arei…" (com miniatura da foto da quadra) e o link "+ Outro horário neste dia"; "Qua" com "18:00", "1 h", "Quadra 2 - Arei…". "Começa 01/09/2026", "Termina: Sem data · contínua" e o aviso azul.
  - "Vagas": "Capacidade 6 alunos". "Mais opções…". Pé: "Cancelar" e "Próximo: Preço e regras →".
- **No celular:** não foi capturado.
- **Cliques:** como na 04.4; no último passo o botão vira "Salvar alterações" ("Turma salva.").
- **Estados capturados:**
  - Página inteira: [computador](04-aulas/05-editar-turma-inteira-desktop.jpg).
- **Observações:** turma inexistente: "Turma não encontrada" com "Ver turmas". Sem imagem.

### 04.6 Regras de aula
![Regras de aula (computador)](04-aulas/06-regras-de-aula-desktop.jpg)
![Regras de aula (celular)](04-aulas/06-regras-de-aula-mobile.jpg)

- **Rota:** `/classes/rules`
- **Como se chega:** botão de engrenagem na lista de Turmas.
- **O que aparece (de cima para baixo):** link "< Aulas", título "Regras de aula · beach tennis" e o botão "Salvar" (apagado até mudar algo). Sem as abas da seção.
  - Abas de esporte: "Beach Tennis" (acesa), "Padel", "Tênis", "Pickleball", "Vôlei de Praia", "Futevôlei", "Badminton", "Tênis de mesa".
  - "Padrão de turma nova": "Capacidade 4 alunos", "Duração 1 h", "Valor" ("Por composição" ou "Mensal único"). Com "Por composição": "Individual (por mês)", "Dupla (por mês)", "Trio (por mês)" e "Grupo (por mês)", todos "R$ 0".
  - "Reposição": "Validade" ("Regra geral da arena", "7 dias" a "90 dias") com "Regra geral da arena: 30 dias."
  - "Observações" ("Ex.: reposição só em turma do mesmo nível, avisar com 24h") com "Aparece como sugestão nas observações da turma nova."
- **No celular:** as abas de esporte rolam para o lado; campos em uma coluna.
- **Cliques:** cada aba troca o esporte (o título acompanha). "Salvar" grava as regras do esporte aberto.
- **Estados capturados:**
  - Página inteira: [celular](04-aulas/06-regras-de-aula-inteira-mobile.jpg).
- **Observações:** os valores de Beach Tennis estão zerados, embora as turmas de beach tennis cobrem R$ 280.

### 04.7 Aulas avulsas
![Aulas avulsas (computador)](04-aulas/07-aulas-avulsas-desktop.jpg)
![Aulas avulsas (celular)](04-aulas/07-aulas-avulsas-mobile.jpg)

- **Rota:** `/classes/single`
- **Como se chega:** aba "Aulas avulsas" da seção Aulas.
- **O que aparece (de cima para baixo):** cabeçalho da seção com o botão ciano "+ Nova aula avulsa"; aba "Aulas avulsas" acesa. Seletor "Próximas · Anteriores" (Próximas marcado). Card vazio com ilustração de quadra ciano, "Nenhuma aula avulsa marcada" e "Particular ou aula extra, fora de uma turma: entra na próxima fatura do aluno."
- **No celular:** mesma ordem; o botão fica embaixo da busca.
- **Cliques:** "+ Nova aula avulsa" abre o modal. "Anteriores" mostra as passadas.
- **Estados capturados:**
  - [Nova aula avulsa](04-aulas/07-aulas-avulsas-nova-desktop.jpg) · [celular](04-aulas/07-aulas-avulsas-nova-mobile.jpg): modal "Aula avulsa" com "Particular ou aula extra, fora de uma turma.". "Aluno" ("Nome, telefone ou @") e "Professor" ("Escolha"); "Dia 21/12/2026", "Horário 19:00" e "Quadra" ("Escolha"); "Valor" ("R$ 0", "Entra na próxima fatura do aluno.") e "Duração" ("1 h", "Termina às 20:00."). Pé: "Cancelar" e "+ Criar aula".
- **Observações:** a lista com aulas marcadas não tem imagem (na captura não há nenhuma). A aba Professores diz "3 particulares" para o André e "4 particulares" para a Renata, e aqui não há nenhuma próxima.

### 04.8 Reposições
![Reposições (computador)](04-aulas/08-reposicoes-desktop.jpg)
![Reposições (celular)](04-aulas/08-reposicoes-mobile.jpg)

- **Rota:** `/classes/makeups`
- **Como se chega:** aba "Reposições 2" da seção Aulas; número "reposições a agendar" da lista de Turmas.
- **O que aparece (de cima para baixo):** cabeçalho com o botão ciano "Agendar reposição" (calendário); aba "Reposições 2" acesa. Seletor "A agendar · Agendadas · Usadas · Expiradas" (A agendar marcado). Card com duas linhas: avatar "HC", "Helena Cardoso · Tênis intermediário", "Faltou em 17/12", "Vale até 16/01", botão "Agendar"; avatar "IP", "Igor Pires · Tênis intermediário", "Faltou em 10/12", "Vale até 16/01", "Agendar".
- **No celular:** o seletor ocupa a largura; cada reposição vira um bloco.
- **Cliques:** "Agendar" abre o modal da reposição daquele aluno. O botão do topo abre "De quem é a reposição?" ("Quem vence primeiro aparece em cima.") para escolher o aluno; sem nenhuma, avisa "Nenhuma reposição a agendar. A falta justificada na chamada vira reposição." "Desmarcar" (em Agendadas) confirma "Desmarcar a reposição de <nome>?" ("O crédito volta para A agendar, com a mesma validade", "A vaga na aula fica livre") e oferece "Desfazer" no aviso.
- **Estados capturados:**
  - [Agendadas](04-aulas/08-reposicoes-agendadas-desktop.jpg) · [celular](04-aulas/08-reposicoes-agendadas-mobile.jpg): uma linha, "Larissa Moura · Beach tennis iniciante", "Faltou em 14/12", "Agendada: Qua 23/12 · 18:00" e o link vermelho "Desmarcar".
  - [Agendar (modal)](04-aulas/08-reposicoes-agendar-desktop.jpg) · [celular](04-aulas/08-reposicoes-agendar-mobile.jpg): "Agendar reposição · Helena Cardoso", "Faltou em 17/12 · vale até 16/01". Botões "Numa aula que já existe · Numa aula nova". Três opções em cards: "Ter 22/12 · 08:00 · Tênis kids / Quadra 5 - Tênis · 2 de 4 vagas" (marcada, ciano com check), "Qua 23/12 · 18:00 · Beach tennis iniciante / Quadra 2 - Areia coberta · 5 de 6 vagas", "Sáb 26/12 · 09:00 · Clínica de saque / Quadra 1 - Areia · 6 de 8 vagas". Chave "Cobrar esta reposição" ("Use quando a reposição é cobrada à parte. Diga o valor abaixo."). Pé com "Helena recebe o aviso no app.", "Cancelar" e "✓ Agendar para terça".
- **Observações:**
  - Vazios: "Nenhuma reposição a agendar" (com "A falta justificada na chamada vira reposição e aparece aqui."), "Nenhuma reposição agendada", "Nenhuma reposição usada", "Nenhuma reposição expirada". Sem aula com vaga: "Nenhuma aula com vaga nos próximos 30 dias. Marque numa aula nova." Erros no modal: "A aula lotou ou a quadra está ocupada nesse horário. Escolha outra.", "Esta reposição venceu ou já foi usada." Sem imagem.
  - Perto de vencer, aparece "· vence em N dias" ao lado da validade.
  - Igor faltou em 10/12 e Helena em 17/12, mas as duas valem "até 16/01" (com a regra de 30 dias, a do Igor iria até 09/01).
  - A reposição de Larissa está agendada na própria turma dela (Beach tennis iniciante, onde ela já é aluna).
  - O modal sugere turmas de outro esporte para uma aluna de tênis (beach tennis); outro nível aparece marcado como "nível diferente".

### 04.9 Presença
![Presença (computador)](04-aulas/09-presenca-desktop.jpg)
![Presença (celular)](04-aulas/09-presenca-mobile.jpg)

- **Rota:** `/classes/checkin`
- **Como se chega:** aba "Presença" da seção Aulas.
- **O que aparece (de cima para baixo):** cabeçalho com o botão ciano "✓ Fazer chamada"; aba "Presença" acesa. Data grande "Hoje / 21 dez" com setas "<" e ">". Card com as aulas do dia: "Beach tennis iniciante / 07:00 às 08:00 · Quadra 2 - Areia coberta · Prof. André Souza / 5 alunos / ● Chamada feita · 0 de 5 (verde) / Chamada"; "Tênis intermediário / 18:00 às 19:00 · Quadra 5 - Tênis · Prof. Renata Lima / 4 alunos / ● Sem chamada (laranja) / Chamada".
- **No celular:** as abas rolam (aparecem "Aulas avulsas", "Reposições 2", "Pr…"); cada aula vira um bloco com alunos, situação e "Chamada" embaixo.
- **Cliques:** setas trocam o dia. A linha leva à turma. "Chamada" abre o modal. "Fazer chamada" abre a única aula sem chamada ou a lista "Qual aula?" ("Aulas de <dia> sem chamada.").
- **Estados capturados:**
  - [Chamada (modal)](04-aulas/09-presenca-chamada-desktop.jpg) · [celular](04-aulas/09-presenca-chamada-mobile.jpg): "Chamada · segunda, 21/12", "Tênis intermediário · 18:00 · Quadra 5 - Tênis". Números "0 presentes", "0 avisou", "4 sem marcar" e o link "✓ Todos presentes". Uma linha por aluno (Caio Prado, Julia Moura, Helena Cardoso, Igor Pires) com avatar e três botões "Presente · Faltou · Avisou". Link "+ Adicionar reposição". Pé: "Fechar" e "✓ Salvar a chamada".
- **Observações:**
  - Dia sem aula: "Nenhuma aula hoje" (ou "Nenhuma aula em <dia>") / "As aulas das turmas aparecem aqui no dia em que acontecem." com "Ver turmas". Aula futura mostra "Agendada". Erro: "Não deu para carregar as aulas do dia. Tente de novo." Sem imagem.
  - Ao salvar: "Chamada salva. N presentes." Sem marcar ninguém: "Marque pelo menos um aluno." Aula sem aluno: "Nenhum aluno nesta aula" / "Matricule alunos na turma para fazer a chamada."
  - "Beach tennis iniciante" aparece com "Chamada feita · 0 de 5", mas a presença do dia 21 na página da turma (04.2) está toda vazia. A turma lá tem 6 nomes; aqui, "5 alunos".

### 04.10 Professores
![Professores (computador)](04-aulas/10-professores-desktop.jpg)
![Professores (celular)](04-aulas/10-professores-mobile.jpg)

- **Rota:** `/teachers`
- **Como se chega:** aba "Professores 2" da seção Aulas; "Ver professores" nos passos iniciais.
- **O que aparece (de cima para baixo):** cabeçalho com o botão ciano "+ Novo professor"; aba "Professores 2" acesa. Card com uma linha por professor: avatar de iniciais, nome, esporte e telefone, regra de repasse, quantas turmas e particulares, valor do mês em negrito, "● Link ativo" (verde), botão "Fechamento" e botão quadrado de link.
  - "Prof. André Souza / Beach tennis · (60) 99000-1201 / 50% do que entra / 2 turmas + 3 particulares / R$ 996".
  - "Prof. Renata Lima / Tênis · (60) 99000-1202 / Regra personalizada / 2 turmas + 4 particulares / R$ 300".
  - Rodapé: "Valores de dezembro. O fechamento é no dia 5." e o link "Professores inativos".
- **No celular:** as abas rolam (aparecem "Reposições 2", "Presença", "Profe…"). Cada professor vira um bloco com o valor, o status do link, "Fechamento" e o botão de link embaixo.
- **Cliques:** a linha abre o cadastro (04.12). "Fechamento" abre o repasse do mês (04.13). O botão de link abre o modal "Link do …" com o link de chamada do professor (só aparece inteiro quando é gerado), "Pedir PIN para abrir", mandar pelo WhatsApp, gerar de novo ou desligar. "Professores inativos" mostra os inativos.
- **Estados capturados:**
- **Observações:**
  - Vazio: "Nenhum professor ainda" / "Cadastre quem dá as aulas e quanto recebe por elas. A turma precisa de um professor." Inativos vazio: "Nenhum professor inativo". Busca (com muitos professores) "Buscar por nome ou telefone"; sem resultado: "Nenhum professor encontrado". Professor sem link mostra "Sem link". Sem imagem.
  - O modal do link não tem imagem.

### 04.11 Novo professor
![Novo professor (computador)](04-aulas/11-novo-professor-desktop.jpg)
![Novo professor (celular)](04-aulas/11-novo-professor-mobile.jpg)

- **Rota:** `/teachers/new`
- **Como se chega:** "+ Novo professor" na aba Professores; "Cadastrar professor" nos passos iniciais.
- **O que aparece (de cima para baixo):** link "< Professores" e título "Novo professor".
  - Card "Dados": "Nome" ("Ex.: Marina Lopes"), "WhatsApp (opcional)" ("(46) 99999-0000"), "Email (opcional)" ("Ex.: marina@email.com"). "Esportes" em botões (Beach Tennis, Padel, Tênis, Pickleball, Vôlei de praia, Futevôlei, Badminton, Tênis de mesa, Outro) com "Na turma, só os esportes marcados aqui aparecem para este professor."
  - Card "Repasse": quatro cartões de escolha "Percentual / Do que entra" (marcado), "Fixo por aula / Por aula dada", "Por hora / Pela duração", "Misto / % com mín. e máx.". "Percentual 50 %" e "Mês da regra dezembro de 2026" com "Só para registro. A regra nova recalcula também os meses anteriores; nos já pagos, a diferença entra no próximo repasse."
  - Card "Fechamento": "Dia do fechamento" ("Último dia do mês" ou 1 a 28) com "Dia 25: o repasse cobre as aulas de 26 do mês anterior até 25."
  - Card "Acesso": chave desligada "Professor faz a chamada pelo link" / "Sem login. Só vê as turmas dele."
  - Pé: "Cancelar" e "✓ Cadastrar professor".
- **No celular:** campos em uma coluna; os cartões de repasse ficam 2 × 2.
- **Cliques:** cada cartão de repasse troca os campos de valor. "Cadastrar professor" salva e volta à lista.
- **Estados capturados:**
  - Página inteira: [computador](04-aulas/11-novo-professor-inteira-desktop.jpg) · [celular](04-aulas/11-novo-professor-inteira-mobile.jpg).
- **Observações:** a dica do fechamento é sempre o exemplo do dia 25, qualquer que seja o dia escolhido.

### 04.12 Professor (editar)
![Prof. André Souza (computador)](04-aulas/12-professor-desktop.jpg)
![Prof. André Souza (celular)](04-aulas/12-professor-mobile.jpg)

- **Rota:** `/teachers/:id`
- **Como se chega:** clique na linha do professor na aba Professores.
- **O que aparece (de cima para baixo):** o formulário da 04.11 preenchido, com o título "Prof. André Souza": "(60) 99000-1201", "Beach Tennis" marcado em ciano, "Percentual 50 %", "Mês da regra setembro de 2026", "Dia do fechamento 5". Em "Acesso", as duas chaves ligadas: "Professor faz a chamada pelo link" e "Professor ativo" ("Inativo não aparece para turma nova."), e o link vermelho "Excluir professor". Pé: "Cancelar" e "✓ Salvar alterações".
- **No celular:** igual à 04.11, preenchido.
- **Cliques:** "Salvar alterações" grava. Desligar "Professor ativo" tira o professor das turmas novas. "Excluir professor" apaga (com confirmação).
- **Estados capturados:**
  - Página inteira: [computador](04-aulas/12-professor-inteira-desktop.jpg) · [celular](04-aulas/12-professor-inteira-mobile.jpg).
- **Observações:** "Dia do fechamento 5" convive com a dica "Dia 25: …" logo embaixo.

### 04.13 Fechamento do professor
![Fechamento do professor (computador)](04-aulas/13-fechamento-do-professor-desktop.jpg)
![Fechamento do professor (celular)](04-aulas/13-fechamento-do-professor-mobile.jpg)

- **Rota:** `/teachers/:id/repasse` (`?period=AAAA-MM`)
- **Como se chega:** botão "Fechamento" na aba Professores.
- **O que aparece (de cima para baixo):**
  - Link "< Professores", título "Fechamento · Prof. André Souza" e "Competência dezembro de 2026 · 01/12 a 31/12" com setas para trocar o mês. À direita: "…", "Baixar planilha" e o botão ciano "✓ Registrar pagamento de R$ 996".
  - Três números: "R$ 1.992 bruto das turmas", "R$ 996 repasse 50%", "R$ 996 fica na arena".
  - Card "Por turma": tabela "Turma · Aulas dadas · Recebido · Repasse" com "Beach tennis iniciante 6 R$ 1.392 R$ 696" e "Clínica de saque 2 R$ 600 R$ 300". Aviso bege "Só entra o que foi recebido. Faturas vencidas entram no mês em que forem pagas."
- **No celular:** "…" e "Baixar planilha" numa linha, "Registrar pagamento" embaixo; números 2 + 1; tabela estreita com nomes quebrados.
- **Cliques:**
  - "Registrar pagamento" abre "Registrar pagamento de R$ 996?" ("Repasse de <mês> para <professor> (<regra>). Os valores ficam congelados.") e grava ("Pagamento de R$ 996 registrado para Prof. André Souza.").
  - "Baixar planilha" baixa um CSV com aula, turma, composição, alunos, recebido, repasse e arena.
  - "…": "Ver pelo mês do pagamento" (ou "Ver pelo mês da aula"), "Ver aula por aula" (abre a tabela aula a aula) e "Fechar sem pagar" (ou "Atualizar o fechamento").
- **Estados capturados:**
- **Observações:**
  - Fechado ou pago, aparece "● Fechado, falta pagar" ou "● Pago em dd/mm". Mês sem aula: "Sem aulas de <mês>" / "Troque o mês para ver outro fechamento."; sem pagamento: "Nenhuma aula com pagamento neste mês". Ajuste de meses pagos: "Ajuste de meses já pagos: …". Sem imagem.
  - O fechamento do André é no dia 5, mas a competência mostrada vai de 01/12 a 31/12.
  - "Beach tennis iniciante" tem "6 aulas dadas" em dezembro; a presença da turma (04.2) mostra só 2 aulas no mês. A lista de Professores fala em "3 particulares", que não aparecem aqui como linha de aulas avulsas.

## 05 · Competições · Torneios

A aba **Competições** do menu de cima abre aqui, na lista de torneios (Ligas e Rankings são as outras duas abas da seção e têm área própria). Daqui o gestor cria um torneio (escolhe o esporte e depois o formato: jogo rápido, campeonato ou liga), abre um torneio e trabalha nas quatro abas dele: **Visão geral** (fase, números, próximos passos e dinheiro), **Inscrições** (sub-abas Duplas, Aprovações, Fila de espera, Pendências, Convites), **Competição** (sub-abas Categorias, Chaves, Jogos, Pódio, Impressões, Mesa e operadores) e **Configurações**. Cada categoria tem página própria com as abas Sobre, Inscrições, Check-in (ou Equipes), Jogos, Chaves e Configuração. No dia do torneio, o botão **"Abrir a mesa"** leva à **mesa ao vivo** (quadras, fila de jogos, chamar e lançar placar); a mesa tem a sua tela de regras (**Configurar a mesa**) e existe um **painel da TV** em tela cheia, escuro, para projetar na arena. O jogo rápido (Super 8 e parecidos) tem uma tela só, sem abas. Quase todas as telas de torneio mostram o mesmo cabeçalho: "‹ Torneios", o nome grande sublinhado em ciano, o status com bolinha colorida e um resumo em cinza, e à direita "…", "Abrir a mesa" e um botão ciano que muda com a fase (Divulgar, Gerar jogos, Abrir a mesa, Encerrar ou, no torneio encerrado, "Duplicar com novas datas").

Torneios usados nas capturas (todos fictícios): **Open de Verão** (Beach Tennis, 29 e 30/12, inscrições abertas, categorias Feminino B e Masculino Open), **Copa de Verão BT** e **Torneio de Natal BT** (encerrados), **Copa Pé na Areia** (acontecendo hoje, categoria Masculino C), **Padel por Fases** (acontecendo hoje, jogos gerados), **Interclubes por Equipes** (equipes), **Super 8 da Tarde** (jogo rápido encerrado), **Mexicano de Padel** e **Rei da Quadra Pickleball** (encerrados).

### 05.1 Torneios (lista)
![Torneios (computador)](05-torneios/01-torneios-desktop.jpg)
![Torneios (celular)](05-torneios/01-torneios-mobile.jpg)

- **Rota:** `/tournaments`
- **Como se chega:** aba "Competições" do menu de cima (ou da barra de baixo no celular); "‹ Torneios" no topo de qualquer torneio.
- **O que aparece (de cima para baixo):**
  - Título "Competições" com o traço ciano embaixo; no meio a busca geral "Buscar cliente, jogador ou torneio" com a etiqueta "⌘K"; à direita o botão branco "+ Novo torneio" (fica branco porque há torneio rolando hoje; sem isso ele é ciano).
  - Abas da seção: troféu "Torneios" com a contagem "31" em pastilha ciano clara (aba ativa, sublinhada), "Ligas 5", "Rankings 8".
  - Filtro em pílulas bege: "Próximos 11" (marcado, fundo branco), "Acontecendo 2", "Encerrados 16", "Rascunhos" (sem número quando é zero). À direita, a caixa "Buscar torneio" (só aparece quando a aba tem 8 torneios ou mais).
  - Aviso bege-alaranjado com triângulo: "4 torneios aguardando encerramento." e o botão "Ver".
  - Faixa "Acontecendo hoje": cartões largos petróleo escuro, um por torneio do dia, com bolinha ciano e "Acontecendo hoje", o nome grande em branco e o resumo ("Padel por Fases" · "20 a 21 dez · 1 categoria · 8 duplas"; "Copa Pé na Areia" · "20 a 21 dez · 4 categorias · 5 inscrições"). À direita, o botão ciano com raio "Abrir a mesa".
  - Grade de cartões em 3 colunas. Cada cartão tem a parte de cima petróleo escuro com o nome e a data em branco, e embaixo, em branco: número de categorias, inscritos (ou "0 de 8 duplas" com barra de progresso quando há limite), o status com bolinha ("Inscrições abertas" em verde, "Inscrições fechadas" em cinza) e o botão "Abrir". A etapa de liga tem cartão rosado com o selo "LP", "Liga Pé na Areia / Etapa de liga", "Etapa 1 · Liga Pé na Areia" e o botão "Abrir na liga". Na captura: Etapa 1 · Liga Pé na Areia, Copa Convidados de Tênis, Padel Classic, Copa Verão BT, Padel Pro Set, Open de Padel ("Começa hoje · 21 a 22 dez", "0 de 8 duplas"), Open de Padel Duplas ("Sem categorias ainda", "Inscrições fechadas"), Super 8 Padel ("23 dez", "0 duplas") e Open de Verão ("29 a 30 dez", "2 categorias", barra "16 de 32 duplas").
  - Bolha do Vel no canto de baixo à direita.
- **No celular:** a busca geral fica em linha própria e o "+ Novo torneio" embaixo dela; as abas da seção cortam no "Rankin…"; o filtro vira 2 × 2 ("Próximos 11 / Acontecendo 2 / Encerrados 16 / Rascunhos"); o aviso tem o "Ver" embaixo do texto; os cartões "Acontecendo hoje" têm o "Abrir a mesa" em largura inteira; a grade vira uma coluna.
- **Cliques:**
  - "+ Novo torneio" abre um menu com "Torneio rápido" ("Super 8 ou rei da quadra de hoje: jogadores, quadras e pronto.", vai a 05.3) e "Campeonato" ("Inscrição pelo app, categorias e chaves.", vai a 05.4).
  - "Ver" abre embaixo a lista dos que esperam encerramento, cada um com o seu "Encerrar" (o botão vira "Esconder"). Com um só, o aviso diz o nome e mostra "Encerrar" direto.
  - "Abrir a mesa" → mesa ao vivo (05.26); no jogo rápido, a tela dele (05.29).
  - "Abrir" → o torneio (05.5); no jogo rápido → 05.29. "Abrir na liga" → a liga, aba Etapas. Rascunho → "Continuar".
  - No pé da página aparece um link discreto para a lixeira ("Torneios excluídos", guardados 7 dias) quando há algo excluído.
- **Estados capturados:**
  - [Acontecendo](05-torneios/01-torneios-acontecendo-desktop.jpg) · [celular](05-torneios/01-torneios-acontecendo-mobile.jpg): só a faixa com os 2 torneios de hoje, sem grade embaixo.
  - [Encerrados](05-torneios/01-torneios-encerrados-desktop.jpg) · [celular](05-torneios/01-torneios-encerrados-mobile.jpg): a faixa de hoje continua no topo; a grade traz os 16 encerrados com status cinza "Encerrado" e "Abrir": Super 8 Padel duplas sorteadas ("16 jogadores · Super 8"), Super 8 da Tarde, Mexicano de Padel, Interclubes por Equipes, Rainha da Quadra BT, Todos contra todos Tênis, Super 12 Tênis, Americano de Padel, Rei da Quadra Pickleball, Rei da Quadra BT, Copa Padel de Dezembro, Copa de Verão BT, Mata-mata de Tênis, Encontro de Pickleball, Torneio de Natal BT ("8 de 8 duplas · lotado"), Mata-mata Feminino BT.
  - [Rascunhos](05-torneios/01-torneios-rascunhos-desktop.jpg) · [celular](05-torneios/01-torneios-rascunhos-mobile.jpg): vazio: "Nenhum rascunho" / "Rascunho é o torneio criado que ainda não foi publicado."
  - Tema escuro: [computador](05-torneios/01-torneios-escuro-desktop.jpg) · [celular](05-torneios/01-torneios-escuro-mobile.jpg). Página inteira: [computador](05-torneios/01-torneios-inteira-desktop.jpg) · [celular](05-torneios/01-torneios-inteira-mobile.jpg).
- **Observações:**
  - Vazios do código: Próximos "Nenhum torneio marcado" / "Crie um campeonato ou um torneio rápido em "Novo torneio"." (com torneio hoje: "Nenhum outro torneio marcado"); Acontecendo "Nenhum torneio acontecendo hoje"; Encerrados "Nenhum torneio encerrado ainda" / "Os torneios encerrados ficam aqui com o pódio e os números."; busca sem resultado "Nenhum torneio com esse nome" / "Confira a busca ou troque o filtro.". Arena sem nenhum torneio mostra o quadro de primeiro torneio (FirstTournament). Erro: "Não foi possível carregar os torneios." com "Tentar de novo".
  - A conta fecha: 11 próximos (9 cartões + os 2 de hoje) + 16 encerrados + 4 aguardando encerramento = 31. Os 4 que esperam encerramento não aparecem em nenhum filtro, só no aviso.
  - Quase todos os torneios dizem "20 a 21 dez": as datas do servidor de teste foram empurradas para perto de 21/12.

### 05.2 Novo torneio: escolha o esporte e o formato
![Escolha o esporte (computador)](05-torneios/02-novo-torneio-esporte-desktop.jpg)
![Escolha o esporte (celular)](05-torneios/02-novo-torneio-esporte-mobile.jpg)

- **Rota:** `/tournaments/new`
- **Como se chega:** botão ciano "+ Criar" do topo → "Torneio" ("Jogo rápido ou campeonato"); busca ⌘K → "Novo torneio"; o Início (bloco de torneios) → "+"; "Trocar esporte" e "Voltar" das telas 05.3 e 05.4.
- **O que aparece (de cima para baixo):**
  - Título "Escolha o esporte" e a frase "O esporte define as categorias disponíveis. O formato (campeonato, jogo rápido ou liga) vem no próximo passo."
  - Caixa de borda tracejada ciano: "Prefere conversar?" / "O assistente faz as perguntas uma de cada vez e cria no fim. Você confere antes." com dois botões de contorno ciano: "Liga com o assistente" e "Campeonato com o assistente".
  - Quatro cartões grandes brancos (2 × 2), cada um com troféu ciano numa pastilha: "Beach Tennis" ("Duplas ou simples. Categorias por nível, Open, idade ou Sub."), "Padel" ("Só duplas. Categorias por nível, idade ou Sub."), "Tênis" ("Simples ou duplas. Categorias por classe, veteranos ou Sub."), "Pickleball" ("Simples ou duplas. Categorias por rating, idade ou Sub.").
  - Linha divisória e "Fora do ranking": "Só campeonato. Não entram no app nem no ranking; a divulgação é pela página pública." Quatro cartões menores: "Vôlei de praia" ("Duplas. Nível, master ou Sub. Sets de 21, decisivo de 15."), "Futevôlei" ("Duplas. Nível, master ou Sub. Sets de 18, decisivo de 15."), "Badminton" ("Simples ou duplas. Nível A a D, sênior ou Sub. 3x21 (3x15 a partir de 2027)."), "Tênis de mesa" ("Simples ou duplas. Rating A a E, veteranos ou Sub. Sets de 11.").
- **No celular:** tela de "foco": sem a barra de baixo; no topo só a seta de voltar e o logo "velloo club" no centro, em fundo bege. Os cartões ficam um embaixo do outro.
- **Cliques:**
  - Um dos 4 esportes do app → a mesma tela troca para "Como você quer criar?" (estado abaixo).
  - Um esporte "Fora do ranking" → vai direto ao Novo campeonato (05.4) com o esporte marcado.
  - "Liga com o assistente" / "Campeonato com o assistente" → abre o assistente de criação (perguntas uma por vez).
- **Estados capturados:**
  - [Formato (depois de escolher Beach Tennis)](05-torneios/02-novo-torneio-esporte-formato-desktop.jpg) · [celular](05-torneios/02-novo-torneio-esporte-formato-mobile.jpg): botão "‹ Trocar esporte", título "Como você quer criar?", "Beach Tennis. Escolha o formato da competição." e três cartões grandes: "Jogo rápido" (ícone de calendário; "Torneio de um dia: nome, data, formato e jogadores em uma tela. Super 8, Super 10, Super 12, eliminatória ou todos contra todos." → 05.3), "Campeonato" (troféu; "Inscrições, valores, categorias, premiação e automações. Edição única ou série recorrente." → 05.4) e "Liga" (barras; "Circuito de etapas com ranking acumulado por categoria." → Nova liga). Embaixo, de novo o "Prefere conversar?".
  - Página inteira: [celular](05-torneios/02-novo-torneio-esporte-inteira-mobile.jpg).
- **Observações:** não há tema escuro capturado desta tela.

### 05.3 Jogo rápido (criar)
![Jogo rápido (computador)](05-torneios/03-jogo-rapido-desktop.jpg)
![Jogo rápido (celular)](05-torneios/03-jogo-rapido-mobile.jpg)

- **Rota:** `/tournaments/new/quick` (com `?sport=` quando vem da escolha de esporte)
- **Como se chega:** 05.2 → esporte → "Jogo rápido"; "+ Novo torneio" → "Torneio rápido".
- **O que aparece (de cima para baixo):**
  - Título "Jogo rápido" e "Beach Tennis. O torneio casual do app, com os clientes da arena: formato, regras e jogadores em uma tela." (Quando veio da escolha de esporte, aparece antes o botão "‹ Trocar esporte".)
  - Card 1: "Nome do torneio" (vazio: "Em branco: o formato e o dia (ex.: Super 8 sábado à tarde)"), "Data*" "21/12/2026" e "Horário" "07:00 PM".
  - Card "Tipo": opções em caixas com bolinha: "Individual" / "Dupla nova a cada rodada" (marcada, fundo ciano claro) e "Duplas fixas" / "A dupla joga junta o torneio todo".
  - Card "Formato": 8 opções em grade 3 colunas: "Super 8" (8 jogadores · 7 jogos cada, marcado), "Super 10" (10 jogadores · 8 jogos cada), "Super 12" (12 jogadores · 11 jogos cada), "Super 16" (16 jogadores · 15 jogos cada), "Super X" ("Quantos jogadores quiser (par, 4 ou mais)"), "Todos contra todos" ("Cada um enfrenta todos os outros, uma vez"), "Fase de grupos" ("Grupos e depois mata-mata"), "Mata-mata" ("Quem perde está fora"). Embaixo, caixa bege "Como funciona": "Cada jogador joga com todos os outros em 7 rodadas, 2 jogos ao mesmo tempo. Quem tiver mais vitórias no fim vence."
  - Card de regras: "Quem lança os resultados" ("Qualquer participante" / "Cada um lança o placar do próprio jogo pelo app.", marcado; "Só a arena (organizador)" / "Ninguém mais consegue mexer na tabela."); "Quem vence o torneio" ("Vitórias" / "mais jogos ganhos", marcado; "Games" / "conta cada game"); caixa "Exemplo · vitórias": "6-2 · 6-4 · 3-6 · 2 vitórias" e "Duas vitórias em três jogos. O saldo (+5) só desempata."; "Desempate" em pílulas ("Saldo de games" marcado em ciano, "Confronto direto"); "Placar de cada jogo · beach tennis" / "Vale para todos os jogos do torneio." com 6 opções: "Set até 6" ("Set até 6 · tie-break no 6–6", marcado, com a pílula "Com vantagem" / "Sem vantagem"), "Set curto até 4", "Até 6 sem tie-break" ("Quem chegar a 6 leva, sem abrir 2: o 6-5 já fecha o jogo."), "Melhor de 7 games" ("Os 7 games são jogados: valem 7-0, 5-2, 4-3 — e não 6-4."), "Melhor de 9 games", "Outro" ("Escolha quantos games tem cada jogo. O placar tem que somar esse número.").
  - Card "Jogadores (0 / 8)" com etiqueta laranja "Faltam 8" e "Faltam 8 jogadores para fechar o Super 8."; busca "Buscar cliente ou jogador do app" ("Nome, @usuário ou telefone"); "Pessoa nova" com "Nome", "WhatsApp" e "+ Adicionar"; dica "Quem ainda não é cliente: com o WhatsApp, vira cliente da arena."
  - Card "Valor da inscrição (R$)" ("Deixe em branco para gratuito").
  - Rodapé: "Voltar" (contorno) e "Criar torneio" (ciano).
- **No celular:** tela de foco (seta + logo, sem barra de baixo); data e horário em linhas separadas; as opções viram uma coluna.
- **Cliques:**
  - Cada formato troca o "Como funciona" e o número de jogadores. Cada placar troca o exemplo.
  - Buscar e escolher um cliente põe o nome na lista (repetido: aviso "<nome> já está na lista."). "Adicionar" cria a pessoa nova.
  - "Criar torneio" confere e avisa no canto: "Informe a data.", "Games por jogo: escolha um número entre 1 e …", "Defina a dupla de N jogadores antes de criar." ou a falta de jogadores do formato. Deu certo: abre o jogo rápido criado (05.29). Falhou: "Falha ao criar torneio".
  - "Voltar" → 05.2.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/03-jogo-rapido-inteira-desktop.jpg) · [celular](05-torneios/03-jogo-rapido-inteira-mobile.jpg).
- **Observações:** o horário aparece como "07:00 PM" (relógio de 12 horas): é o idioma do navegador usado na captura, não do painel.

### 05.4 Novo campeonato
![Novo campeonato (computador)](05-torneios/04-novo-campeonato-desktop.jpg)
![Novo campeonato (celular)](05-torneios/04-novo-campeonato-mobile.jpg)

- **Rota:** `/tournaments/new/championship` (com `?sport=` quando vem da escolha de esporte)
- **Como se chega:** 05.2 → esporte → "Campeonato"; esporte "Fora do ranking"; "+ Novo torneio" → "Campeonato".
- **O que aparece (de cima para baixo):**
  - "‹ Torneios", título "Novo campeonato".
  - Trilha de 5 passos numerados ligados por linha: "1 Sobre" (aceso em ciano), "2 Categorias", "3 Inscrições e valores", "4 Premiação e equipe", "5 Revisar".
  - Coluna da esquerda, card "O torneio": "Nome*" ("Ex.: Open de Verão"), "Esporte" (lista com os 8 esportes; na captura "Padel"), "Onde (opcional)" (já com "Rua das Areias, 123 — São Paulo, SP", o endereço da arena), "Começa*" e "Termina (opcional)" ("Escolha o dia"; "Vazio: termina no mesmo dia."), "Quadras: todas (6) · Escolher".
  - Card "Inscrições": "Abrem*" e "Fecham*" com dia e hora ("às"); "Sem hora, abrem no começo do dia e fecham às 23:59."; chave "Abrir as inscrições sozinho na data" / "Até lá a página fica no ar com o aviso de quando abre."
  - (Rolando) Card "Cara do torneio": "Cartaz e avatar" com a arte padrão (nome da arena e "Nome do torneio"), "Enviar imagem", "Avatar" e "Sem imagem, o torneio usa a arte padrão. Proporção 16:9, no mínimo 1280×720 px (ideal 1920×1080)."; "Descrição (opcional)", "Regulamento (opcional)".
  - "Vale pra algum ranking ou liga?" ("Na liga, o torneio vira etapa e o pódio entra no ranking dela. No ranking, os pontos de cada categoria entram sozinhos.") com as escolhas "Não", "Liga", "Ranking".
  - Rodapé: "Salvar rascunho" e "Próximo: Categorias".
  - Coluna da direita, com as abas "Resumo" e "Prévia": lista "Torneio / Nome do torneio" (destacada em ciano claro), "Jogos / Dias dos jogos", "Inscrições / Quando abrem e fecham", "Categorias / Nenhuma categoria ainda", "Valor / Valor da inscrição", "Premiação e equipe / Nada ainda (opcional)" e "Estimativa": "Escolha as datas e as quadras para ver quanto cabe. Com as categorias você vê quantos jogos o torneio vai ter e se cabe nas suas quadras."
- **No celular:** tela de foco (seta + logo). Os passos viram 5 tracinhos com "Passo 1 de 5 · Sobre". O resumo sai da lateral: no rodapé fixo fica "Ver prévia" e o botão ciano largo "Próximo: Categorias".
- **Cliques:**
  - "Próximo: …" confere o passo: "Dê um nome ao torneio.", "Escolha o esporte.", "Informe quando os jogos começam.", "Informe quando as inscrições abrem.", "Informe quando as inscrições fecham."; no passo 2 "Adicione pelo menos uma categoria."; no 3 "Informe o valor ou escolha Gratuito." (ou "Informe o valor do 1º lote."); série recorrente: "Informe até quando o torneio se repete.".
  - "Salvar rascunho" (precisa de nome: "Dê um nome ao torneio para salvar o rascunho.") → "Rascunho salvo. Só você vê o torneio até publicar." e abre o torneio.
  - No passo 5, o botão vira "Publicar o torneio" ("Publicar a série" na série) → "Torneio publicado." e abre o torneio (05.5). Série: "Série criada: N edições." e volta à lista.
  - "Escolher" (quadras) abre a escolha das quadras. Clicar num passo da trilha volta a ele.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/04-novo-campeonato-inteira-desktop.jpg) · [celular](05-torneios/04-novo-campeonato-inteira-mobile.jpg).
- **Observações:** os passos 2 a 5 (categorias, valores, premiação, revisar) não foram capturados. O esporte vem como "Padel" sem ninguém escolher (a captura entrou sem `?sport=`).

### 05.5 Torneio · Visão geral
![Visão geral (computador)](05-torneios/05-torneio-visao-geral-desktop.jpg)
![Visão geral (celular)](05-torneios/05-torneio-visao-geral-mobile.jpg)

- **Rota:** `/tournaments/:id` (aba padrão; `?tab=` escolhe outra)
- **Como se chega:** "Abrir" no cartão da lista (05.1); notificações e Início; "Open de Verão" no caminho de uma categoria (05.18).
- **O que aparece (de cima para baixo):**
  - Cabeçalho: "‹ Torneios", "Open de Verão" grande, bolinha verde "Inscrições abertas" e "29 e 30 de dezembro · Arena Pé na Areia · 16 duplas". À direita: "…", "Abrir a mesa" (raio, branco) e "Divulgar" (ciano, com seta de envio).
  - Abas: "Visão geral" (ativa), "Inscrições", "Competição", "Configurações".
  - Trilha da fase num card branco: "Inscrições" (bolinha ciano cheia), "Jogos gerados", "Em andamento", "Encerrado".
  - Quatro números: "Inscrições" "16 duplas" ("32 atletas · 2 categorias"); "Jogos" "42" ("jogos se lotar"); "Recebido" "R$ 1.120" ("de R$ 2.240 previstos"); "A receber" "R$ 1.120" em vermelho ("16 atletas pendentes").
  - "Próximos passos 1 de 4": "Publicar o torneio" riscado com check verde; "Divulgar as inscrições" / "Link, QR e card para os grupos de WhatsApp" com botão "Divulgar"; "Gerar os jogos"; "Criar o link do operador"; "Imprimir as súmulas · opcional".
  - À direita, "Recebido por forma de pagamento": barra em três cores (petróleo, ciano, laranja) e as linhas "Pix pelo app" "10 inscrições · 63%" "R$ 700", "Cartão pelo app" "4 inscrições · 25%" "R$ 280", "Balcão" "2 inscrições · 12%" "R$ 140" e, em vermelho, "Pendente" "R$ 1.120" com o botão "Cobrar 16 pelo WhatsApp".
  - (Rolando) "Precisa de você 1": bolinha laranja "8 inscrições sem pagamento" / "Cobre pelo WhatsApp na aba Pendências" e "Ver".
  - "Categorias" com o link "Ver categorias →": "Feminino B" e "Masculino Open", cada uma com "8 de 16 duplas", barra ciano pela metade e "Inscrições abertas".
  - "Onde está o dinheiro": "Na conta do Velloo (Pix + cartão)" "R$ 980" com "Ver saques ›"; "No caixa (balcão)" "R$ 140"; "Taxa Velloo na sua fatura" "R$ 0,94" ("2 inscrições no balcão × R$ 0,47"); nota "A taxa das inscrições pagas pelo app fica com o atleta e não entra aqui."
  - "Por categoria": tabela Categoria / Duplas / Pix / Cartão / Balcão / Pendente (vermelho) / Recebido, com Feminino B e Masculino Open (8 · R$ 350 · R$ 140 · R$ 70 · R$ 560 · R$ 560) e a linha "Total" em ciano claro (16 · R$ 700 · R$ 280 · R$ 140 · R$ 1.120 · R$ 1.120).
- **No celular:** os botões do cabeçalho ficam embaixo do título ("…", "Abrir a mesa", "Divulgar"), o status e o resumo em duas linhas; as abas rolam para o lado (Configurações fica fora da tela); a trilha da fase vira 2 × 2; os números ficam um por linha.
- **Cliques:**
  - "Divulgar" (topo ou no passo) → modal de divulgar (estado abaixo) e o passo "Divulgar as inscrições" fica marcado neste aparelho.
  - "Abrir a mesa" → 05.26. "…" → "Histórico de alterações" (gaveta lateral), "Duplicar com novas datas" (modal "Duplicar torneio"), "Excluir torneio" (vermelho).
  - O botão ciano muda com a fase: "Criar categorias" (sem categoria), "Divulgar" (inscrições abertas), "Gerar jogos" (categoria lotada ou inscrições fechadas; "Gerar confrontos" em equipes), "Abrir a mesa" (jogos gerados), "Encerrar" (último jogo lançado). Encerrado: some, e entra "Duplicar com novas datas".
  - Passos: "Gerar os jogos" → Categorias; "Criar o link do operador" → Mesa e operadores; "Imprimir as súmulas" → Impressões.
  - "Ver" (Precisa de você) → Inscrições › Pendências. Outros avisos possíveis do código: "N inscrições esperam aprovação" ("Aprovar"), "N duplas sem parceiro" ("Resolver"), "N na fila de espera" ("Ver fila"), "N jogos sem placar" ("Ver jogos"), "N categorias lotadas" ("Ver categorias"), "<categoria> espera encerrar" ("Encerrar").
  - "Cobrar 16 pelo WhatsApp" → Pendências. "Ver saques" → Financeiro. "Ver categorias" e cada categoria → 05.11 / 05.18.
- **Estados capturados:**
  - [Divulgar](05-torneios/05-torneio-visao-geral-divulgar-desktop.jpg) · [celular](05-torneios/05-torneio-visao-geral-divulgar-mobile.jpg): modal largo "Divulgar o Open de Verão". À esquerda, o card do torneio pronto para os grupos (nome da arena, "Open de Verão", o resumo "29 e 30 de dezembro · 2 categorias · inscrições no app" e a faixa "Inscreva-se") com "Baixar card" embaixo. À direita, três linhas: "Página do torneio" com o endereço `/t/<id>` e "Copiar" ("Link copiado."); "Inscrição direto na categoria" com o endereço `/t/<id>/inscricao?categoria=…`, a escolha da categoria (pílulas Feminino B / Masculino Open) e "Copiar" ("Link da categoria copiado."); "QR para o balcão" / "Cartaz A4 com o QR da página" com "Imprimir" e "Copiar" ("QR copiado."). No pé, o botão ciano "Mandar no WhatsApp" (abre o WhatsApp com "Open de Verão (resumo). Inscrições: <link>"). Descrito pelo código (`pages/tournaments/detail/ShareModal.jsx`); a imagem está sendo refeita.
  - Página inteira: [computador](05-torneios/05-torneio-visao-geral-inteira-desktop.jpg) · [celular](05-torneios/05-torneio-visao-geral-inteira-mobile.jpg).
- **Observações:**
  - Os números de dinheiro não batem com as Inscrições: aqui 16 atletas pagaram (10 Pix + 4 cartão + 2 balcão) e 16 estão pendentes; nas Duplas (05.6) há 4 duplas "Cortesia", 4 "Pago 2/2", 2 "Parcial 1/2" e 6 "No balcão 0/2"; nas Pendências (05.9) faltam 14 atletas, não 16. A tabela diz "Balcão 2 inscrições", mas quase todas as duplas aparecem "pelo balcão".
  - "Valor por atleta" está vazio em Configurações (05.17) e as categorias dizem "Sem valor definido" (05.11), mas aqui e na página da categoria a inscrição vale R$ 70 por atleta (R$ 140 a dupla).
  - Na primeira captura o clique em "Divulgar" estourou o tempo (`locator.click: Timeout`); por isso o estado está sendo refeito.

### 05.6 Inscrições · Duplas
![Inscrições, Duplas (computador)](05-torneios/06-torneio-inscritos-desktop.jpg)
![Inscrições, Duplas (celular)](05-torneios/06-torneio-inscritos-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=subscribes&sub=enrolled`
- **Como se chega:** aba "Inscrições" do torneio (abre em Duplas).
- **O que aparece (de cima para baixo):**
  - Cabeçalho do torneio (igual a 05.5) e a aba "Inscrições" sublinhada.
  - Sub-abas com ícone: "Duplas 16" (ativa), "Aprovações", "Fila de espera", "Pendências 8", "Convites".
  - "Buscar" ("Atleta ou dupla"), pílulas de categoria "Todas as categorias" / "Feminino B" / "Masculino Open" e a lista "Pagamento" ("Todos", "Pagos", "Cortesia").
  - Dica "Para mudar de categoria, arraste o nome ou use o "…" da linha." e o total "16 duplas · 32 atletas".
  - Tabela "Atletas" / "Pagamento", agrupada: "Feminino B · 8 duplas", depois "Masculino Open · 8 duplas". Cada linha tem os dois atletas com bolinha de iniciais (ex.: "AB Ana Beatriz Ramos" / "GL Gabriela Lima"), embaixo "pelo app · 19/12" ou "pelo balcão · 19/12"; na coluna Pagamento, bolinha e texto: "Parcial 1/2" (laranja, com o link "Cobrar"), "No balcão 0/2" (cinza), "Cortesia", "Pago 2/2"; e o "…" da linha.
  - No pé: "+ Nova inscrição", "Convidar atleta", "Imprimir lista".
- **No celular:** as sub-abas rolam para o lado (cortam em "Fila de e…"); a categoria vira uma lista "Categoria" e o pagamento outra; a dica vira "Para mudar de categoria, use o "…" da linha." (no celular não dá para arrastar).
- **Cliques:**
  - "Cobrar" → WhatsApp do atleta com a cobrança.
  - "…" da linha: "Ver pagamento" (folha com a forma "Dinheiro", "Pix", "Cartão", "Cobrar no WhatsApp" e "Desfazer"), "Marcar como pago", "Só <nome> pagou" (um para cada atleta), "Marcar como não pago", "Marcar como cortesia", "Trocar um jogador", "Mudar de categoria", "Excluir inscrição" (vermelho).
  - Arrastar o nome para outra categoria muda a dupla de categoria.
  - "+ Nova inscrição" → modal "Inscrever dupla" (ou "Inscrever atleta"). "Convidar atleta" → sub-aba Convites. "Imprimir lista" → lista para imprimir.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/06-torneio-inscritos-inteira-desktop.jpg) · [celular](05-torneios/06-torneio-inscritos-inteira-mobile.jpg).
- **Observações:** "Ana Beatriz Ramos + Gabriela Lima" aparece "Parcial 1/2" aqui e "Pendente" na página da categoria (05.19).

### 05.7 Inscrições · Aprovações
![Aprovações (computador)](05-torneios/07-torneio-aprovacoes-desktop.jpg)
![Aprovações (celular)](05-torneios/07-torneio-aprovacoes-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=subscribes&sub=approvals`
- **Como se chega:** sub-aba "Aprovações"; aviso "N inscrições esperam aprovação" → "Aprovar".
- **O que aparece:** mesma busca e pílulas de categoria (sem o filtro de pagamento) e o vazio com o desenho de quadra ciano: "Nada esperando aprovação" / "Quem já usa o app com o mesmo WhatsApp entra na hora. Sem cadastro, a inscrição cai aqui para você aprovar." No pé, "+ Nova inscrição", "Convidar atleta", "Imprimir lista".
- **No celular:** categoria como lista; o vazio fica centralizado.
- **Cliques:** com inscrições, cada linha mostra "Esperando aprovação" (ou "Recusada") e os botões de aprovar e recusar.
- **Estados capturados:** só o vazio.
- **Observações:** a lista com inscrições esperando não foi capturada.

### 05.8 Inscrições · Fila de espera
![Fila de espera (computador)](05-torneios/08-torneio-fila-de-espera-desktop.jpg)
![Fila de espera (celular)](05-torneios/08-torneio-fila-de-espera-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=subscribes&sub=waiting`
- **Como se chega:** sub-aba "Fila de espera"; aviso "N na fila de espera" → "Ver fila".
- **O que aparece:** busca, pílulas de categoria e o vazio "Ninguém na fila de espera" / "Quando uma categoria lotar, quem chegar depois entra na fila." No pé, os três botões de sempre.
- **No celular:** igual, em uma coluna.
- **Estados capturados:** só o vazio.
- **Observações:** a fila precisa estar ligada em Configurações › "Fila de espera quando a categoria lotar" (desligada neste torneio).

### 05.9 Inscrições · Pendências
![Pendências (computador)](05-torneios/09-torneio-pendencias-desktop.jpg)
![Pendências (celular)](05-torneios/09-torneio-pendencias-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=subscribes&sub=pending`
- **Como se chega:** sub-aba "Pendências 8"; "Ver" em "Precisa de você"; "Cobrar 16 pelo WhatsApp" na Visão geral.
- **O que aparece:** busca e pílulas de categoria; "8 duplas · 16 atletas"; tabela "Atletas" / "O que falta", agrupada ("Feminino B · 4 duplas", "Masculino Open · 4 duplas"). Cada linha: os dois atletas e a origem; em negrito "Falta pagar · Gabriela Lima" e embaixo "R$ 70 a receber · Ana Beatriz Ramos já pagou" (ou "Falta pagar · Carla Menezes e Elisa Prado" / "R$ 140 a receber"); à direita o link "Cobrar no WhatsApp" (balão), o botão "Marcar como pago" e o "…".
- **No celular:** cartões em uma coluna, com os botões embaixo do texto.
- **Cliques:** "Cobrar no WhatsApp" abre o WhatsApp com a cobrança (só aparece se houver telefone). "Marcar como pago" marca quem falta (um atleta só, quando o outro já pagou). "…" igual ao das Duplas.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/09-torneio-pendencias-inteira-desktop.jpg) · [celular](05-torneios/09-torneio-pendencias-inteira-mobile.jpg).
- **Observações:** o rótulo diz "8 duplas · 16 atletas", mas em duas duplas só um atleta deve: são 14 atletas devendo.

### 05.10 Inscrições · Convites
![Convites (computador)](05-torneios/10-torneio-convites-desktop.jpg)
![Convites (celular)](05-torneios/10-torneio-convites-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=subscribes&sub=invites`
- **Como se chega:** sub-aba "Convites"; "Convidar atleta" no pé das outras sub-abas.
- **O que aparece:** card "Convites" / "Nenhum convite criado." com o botão ciano "+ Novo convite"; faixa laranja: "Este torneio não está como "Apenas por convite". Os convites continuam valendo como atalho de inscrição, mas não impedem ninguém de entrar. Mude em Configurações para que só convidados se inscrevam."; caixa tracejada "Crie um convite para cada jogador que você quer no torneio. Cada convite vale uma inscrição e você acompanha aqui quem já usou."
- **No celular:** o botão fica embaixo do título.
- **Cliques:** "+ Novo convite" → modal "Novo convite" com "Para quem é o convite" ("Nome do jogador"), "WhatsApp (opcional)" ("(00) 90000-0000") e "Categoria" ("Qualquer categoria" ou uma delas); salvo: "Convite criado.". Cada convite na lista tem copiar link, "Enviar pelo WhatsApp" e "Cancelar convite" ("Convite de <nome> cancelado.").
- **Estados capturados:** só o vazio.
- **Observações:** aqui não há busca nem os botões do pé.

### 05.11 Competição · Categorias
![Categorias (computador)](05-torneios/11-torneio-categorias-desktop.jpg)
![Categorias (celular)](05-torneios/11-torneio-categorias-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=competition&sub=categories`
- **Como se chega:** aba "Competição" (abre em Categorias); "Ver categorias" da Visão geral.
- **O que aparece:** sub-abas com ícone "Categorias 2" (ativa), "Chaves", "Jogos", "Pódio", "Impressões", "Mesa e operadores"; à direita o botão branco "+ Adicionar categorias"; uma linha por categoria: nome e formato ("Feminino B" / "Grupos e mata-mata"; "Masculino Open" / "Mata-mata"), "8 de 16 duplas" com barra ciano, "Sem valor definido", o botão "Inscrever" e o "…".
- **No celular:** cada categoria vira um bloco com os dados um embaixo do outro.
- **Cliques:**
  - Nome da categoria → página da categoria (05.18).
  - O botão da linha muda com a fase: "Inscrever" (ou "Inscrever equipe"), "Reabrir inscrições", "Publicar chave", "Lançar resultados", "Encerrar categoria".
  - "…": "Mudar formato", "Ver chave", "Ver jogos", "Encerrar sem jogar" (vermelho).
  - "+ Adicionar categorias" → o assistente de nova categoria.
- **Estados capturados:**
- **Observações:** "Sem valor definido" contradiz a página da categoria (R$ 140,00 por dupla, 05.19). Sem categoria: "Nenhuma categoria ainda" / "Crie as categorias para ver os grupos e as chaves.".

### 05.12 Competição · Chaves
![Chaves (computador)](05-torneios/12-torneio-chaves-desktop.jpg)
![Chaves (celular)](05-torneios/12-torneio-chaves-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=competition&sub=brackets` (torneio Copa de Verão BT, encerrado)
- **Como se chega:** sub-aba "Chaves".
- **O que aparece (de cima para baixo):**
  - Cabeçalho do torneio encerrado: etiqueta verde "Encerrado", "21/12 · pontos no ranking da arena", "…" e o botão ciano "Duplicar com novas datas". Sub-abas "Categorias 1", "Chaves" (ativa), "Jogos 18", "Pódio", "Impressões", "Mesa e operadores".
  - Escolha da categoria em pílula ("Livre", a única) e "…" à direita.
  - Faixa bege com "i": "Categoria encerrada. A chave fica como terminou."
  - Três colunas: "Grupo A" e "Grupo B" (tabelas "Dupla", "J", "V", "Saldo"; ex.: "Bruno Lima / Caio Almeida 2 2 +4", "Hugo Costa / Igor Ferreira 3 3 +6") e "Mata-mata" com cartões brancos de jogo: a dupla vencedora em negrito em cima, a perdedora em cinza embaixo e o placar ("Bruno Lima / Caio Almeida" × "Joao Pires / Kaique Ramos" "6/4"; "Hugo Costa / Igor Ferreira" × "Lucas Almeida / Mateus Costa" "6/4"; final "Bruno Lima / Caio Almeida" × "Hugo Costa / Igor Ferreira" "6/4").
  - "Consolação": mais três cartões (final "Diego Martins / Enzo Moura" × "Felipe Martins / Gabriel Rocha" "6/3").
- **No celular:** cabeçalho com "…" e "Duplicar com novas datas" embaixo do título; "Livre" e "…" lado a lado; grupos e cartões em uma coluna.
- **Cliques:**
  - "…" da chave: "Imprimir guia da categoria", "Como funciona o formato" (explicação em janela). ("Abrir o painel da TV" só aparece com o painel da TV ligado; hoje está desligado.)
  - Antes de publicar (jogos gerados): "Gerar de novo", "Cancelar jogos gerados" (vermelho) e "Publicar a chave" ("Chave publicada. Os atletas já veem no app."), com a faixa "Rascunho: só você está vendo. Gere de novo quantas vezes quiser; os atletas só veem quando você publicar." e "Ver jogos". Publicada: faixa verde "Chave publicada: os atletas veem os grupos e os jogos no app.".
  - Sem jogos: "Jogos ainda não gerados" / "Gere os jogos desta categoria para ver os grupos e o mata-mata." com o botão "Gerar jogos".
- **Estados capturados:**
  - Tema escuro: [computador](05-torneios/12-torneio-chaves-escuro-desktop.jpg) · [celular](05-torneios/12-torneio-chaves-escuro-mobile.jpg). Página inteira: [celular](05-torneios/12-torneio-chaves-inteira-mobile.jpg).
- **Observações:** no Grupo A duas duplas têm 2 jogos e as outras 3: o jogo entre elas foi cancelado (ver 05.21). A versão completa e mais bonita das chaves é a da categoria (05.22). O servidor de teste respondeu 404 para o dinheiro deste torneio encerrado (`/finance`).

### 05.13 Competição · Jogos
![Jogos (computador)](05-torneios/13-torneio-jogos-desktop.jpg)
![Jogos (celular)](05-torneios/13-torneio-jogos-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=competition&sub=matches` (Copa de Verão BT, encerrado)
- **Como se chega:** sub-aba "Jogos"; aviso "N jogos sem placar" → "Ver jogos".
- **O que aparece:** à direita "0 de 17 jogos com horário" e o link "Todos os placares"; faixa bege "Nenhum jogo tem horário marcado. A mesa chama os jogos pela fila; para marcar o horário de um jogo, use Escolher horário em Sem horário."; coluna "Sem horário 0" com "Todos os jogos abertos têm horário."
- **No celular:** a coluna "Sem horário" desce para baixo da faixa.
- **Cliques:**
  - Com horários marcados, a área vira uma grade: quadras nas colunas, horários nas linhas, um cartão por jogo (com pílulas de dia quando há mais de um). Clicar num jogo abre o placar.
  - Cada jogo em "Sem horário" tem "Escolher horário" (modal com dia, hora e quadra).
  - "Todos os placares" → mesa, aba "Todos os jogos" (`/tournaments/:id/live-scoring?aba=jogos`).
- **Estados capturados:** só este.
- **Observações:** a sub-aba conta "Jogos 18" e o texto "0 de 17" (um jogo cancelado). Num torneio encerrado a tela parece vazia: os 17 jogos jogados não aparecem aqui, só em "Todos os placares" e na categoria (05.21). Servidor de teste: 404 em `/finance`.

### 05.14 Competição · Pódio
![Pódio (computador)](05-torneios/14-torneio-podio-desktop.jpg)
![Pódio (celular)](05-torneios/14-torneio-podio-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=competition&sub=podium` (Torneio de Natal BT, encerrado)
- **Como se chega:** sub-aba "Pódio".
- **O que aparece:** card "Pódio" com "1 de 1 categoria com resultado" à direita; um quadro por categoria ("Masculino B") com medalhas: ouro "Lucas Almeida / Mateus Costa" (negrito), prata "Diego Martins / Enzo Moura", bronze "Felipe Martins / Gabriel Rocha · Bruno Lima / Caio Almeida" (as duas perdedoras das semis dividem o 3º).
- **No celular:** o quadro ocupa a largura toda.
- **Estados capturados:** só este.
- **Observações:** servidor de teste: 404 em `/finance`.

### 05.15 Competição · Impressões
![Impressões (computador)](05-torneios/15-torneio-impressoes-desktop.jpg)
![Impressões (celular)](05-torneios/15-torneio-impressoes-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=competition&sub=prints`
- **Como se chega:** sub-aba "Impressões"; passo "Imprimir as súmulas" da Visão geral.
- **O que aparece:** lista com ícone de impressora, título, frase e o botão "Baixar PDF" em cada linha: "Lista de inscritos" (Por categoria, com valor e pagamento), "Financeiro detalhado" (Um atleta por linha: se pagou, quanto e a forma de pagamento), "Chaves e grupos" (Uma folha por categoria, para o mural), "Jogos do dia" (Horário, quadra e duplas, em ordem), "Súmulas" (Uma por jogo, para anotar o placar na quadra), "Quando não podem jogar" (Os períodos que cada dupla marcou), "Guia do gestor" (Passo a passo do dia, para quem fica na mesa), "Pódio e premiação" (Disponível depois que a categoria encerrar), "Lista resumida" (Para os árbitros e o controle de presença), "Pagamentos em aberto" (Inscrições que ainda não pagaram), "Por ordem de inscrição" (Inscritos pela data em que se inscreveram), "Lista de atletas" (Cada atleta com nome e telefone, em ordem alfabética), "Todos os jogos" (A lista completa em tabela).
- **No celular:** o botão fica embaixo do texto.
- **Cliques:** cada "Baixar PDF" gera e baixa o PDF daquela folha.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/15-torneio-impressoes-inteira-desktop.jpg) · [celular](05-torneios/15-torneio-impressoes-inteira-mobile.jpg).

### 05.16 Competição · Mesa e operadores
![Mesa e operadores (computador)](05-torneios/16-torneio-mesa-e-operadores-desktop.jpg)
![Mesa e operadores (celular)](05-torneios/16-torneio-mesa-e-operadores-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=competition&sub=operators`
- **Como se chega:** sub-aba "Mesa e operadores"; passo "Criar o link do operador"; botão "Mesa e operadores" da mesa ao vivo (05.26).
- **O que aparece:**
  - Card "Configurações da mesa" / "Ainda não conferidas. Confira antes de criar o primeiro link de operador." com o botão "Configurar a mesa" (engrenagem); embaixo, cinco valores: "Aquecimento" "Sem aquecimento", "Descanso entre jogos" "10 minutos", "Jogadores chamados" "Recebem aviso no app", "Depois do placar" "A quadra libera sozinha", "Fila de jogos" "Quem ganhou descansa".
  - Frase "Quem tem o link lança placar e chama jogos pelo celular, sem login. Você revoga quando quiser." e o botão ciano "Criar link de operador".
  - Vazio com desenho de quadra: "Nenhum link de operador ainda" / "Crie um link para quem fica na quadra ou na mesa lançar placar e chamar jogos pelo celular." e outro "Criar link de operador".
- **No celular:** os cinco valores ficam em lista; botões em largura inteira.
- **Cliques:**
  - "Configurar a mesa" → 05.27.
  - "Criar link de operador": se a mesa ainda não foi conferida, primeiro a janela "Confira a mesa antes do primeiro link" ("Todo operador segue estas regras ao chamar jogos. Confira uma vez; depois dá para mudar em Configurar a mesa, nesta aba."). Depois, modal "Criar link de operador" com "Nome do operador" ("Ex.: Quadra 4, Diego da mesa central"), "Pode operar" (Categorias e Quadras), "Válido até", "Pode corrigir placar já lançado" e "Master: vê e opera tudo, inclusive as regras da mesa". Criado: janela "Link criado" com o endereço e "Concluir"; aviso "Link de <nome> criado e copiado.".
  - Cada link da lista tem "Copiar link" e o "…" ("Editar link", "Enviar no WhatsApp", "Revogar link"; ao revogar: "Revogar o link de <nome>?" / "O link para de funcionar na hora, em qualquer celular.").
- **Estados capturados:**
  - Página inteira: [celular](05-torneios/16-torneio-mesa-e-operadores-inteira-mobile.jpg).
- **Observações:** a lista com links e as janelas não foram capturadas. Conferidas, a frase vira "Valem para a mesa e para todos os links de operador.".

### 05.17 Torneio · Configurações
![Configurações (computador)](05-torneios/17-torneio-configuracoes-desktop.jpg)
![Configurações (celular)](05-torneios/17-torneio-configuracoes-mobile.jpg)

- **Rota:** `/tournaments/:id?tab=config`
- **Como se chega:** aba "Configurações" do torneio; atalhos da Visão geral (datas, valor).
- **O que aparece:**
  - Índice à esquerda em quatro grupos: "Evento" (Datas, Local e quadras, Cartaz e banners, Página e divulgação, Regulamento e descrição, Liga), "Inscrição" (Valores e taxa, Quem pode se inscrever, Inscrição pelo app, Dados pedidos, Fila de espera), "Premiação" (Premiação, Patrocinadores), "Operação" (Equipe, Mensagens). O item da vez fica em branco.
  - Cards à direita, um por item:
    - "Datas": "Jogos começam" 29/12/2026, "Jogos terminam" 30/12/2026, "Inscrições abrem" 09/12/2026 às 12:00 AM, "Inscrições fecham" 27/12/2026 às 11:59 PM, com o check verde "2 dias antes dos jogos: dá tempo de montar as chaves."; chave "Abrir as inscrições sozinho na data" ("Ligado, as categorias abrem e fecham nas datas. Desligado, você abre e fecha cada uma na mão.").
    - "Local e quadras" ("Herdado da arena"): "Onde" "Arena Pé na Areia"; "Quadras" "2 de 6 quadras" com "Escolher".
    - "Cartaz e banners": "Avatar" ("Quadrado 1:1, no mínimo 400×400 px (ideal 800×800).", "Adicionar avatar") e "Cartaz" ("Sem cartaz, o app usa a arte padrão com a cor da arena…", "Adicionar cartaz").
    - "Página e divulgação": chave ligada "Mostrar na listagem pública do Velloo" ("Desligado, só quem tem o link encontra o torneio.").
    - "Regulamento e descrição" ("O atleta lê antes de se inscrever."): "Descrição" com "Duas categorias no fim de semana, chaves sorteadas na véspera. Premiação para os três primeiros." e "Regulamento" vazio.
    - "Liga": "Etapa de liga" / "Não é etapa" com "Mudar".
    - "Valores e taxa" ("Mudar aqui vale só para este torneio."): "Tipo" (Valor fixo / Por lote / Gratuito), "Cobrança" (Por dupla / Por pessoa), "Valor por atleta (R$)" vazio ("Ex.: 40"), "Formas de pagamento" em pílulas ("PIX" e "Dinheiro" marcadas em petróleo, "Cartão de crédito" desmarcada).
    - "Quem pode se inscrever": "Quem" (Qualquer atleta / Só a arena inscreve / Só quem recebe convite), "Categorias por jogador" ("Até 2").
    - "Inscrição pelo app": três chaves desligadas ("Aprovar cada inscrição feita pelo app", "Permitir troca de parceiro", "Esconder a lista de inscritos").
    - "Dados pedidos": "Documento de identificação", "Perguntar quando não podem jogar".
    - "Fila de espera": "Fila de espera quando a categoria lotar" (desligada) e "Inscrição sem pagamento libera a vaga em" ("Fica até você tirar", "24 horas"…).
    - "Premiação": "Premiação total" ("Ex.: R$ 2.400 em prêmios") e "Editar por categoria". "Patrocinadores": "Adicionar".
    - "Equipe": "Organizador" / "Ninguém da equipe cadastrado." / "Adicionar"; chave "Mostrar o contato da equipe na página".
    - "Mensagens": "Ao se inscrever" ("Ex.: chegue 20 minutos antes. Estacionamento pela rua de trás.").
  - No fim, o botão cinza "✓ Tudo salvo".
- **No celular:** as abas do torneio rolam (aparece "…nscrições / Competição / Configurações"); o índice vira uma fileira de pílulas que rola para o lado ("Evento", "Datas", "Local e quadras", "Cartaz e banner…"); campos de data e hora em linhas separadas.
- **Cliques:** clicar no índice rola até o card. Mexer num campo muda o rodapé para o botão de salvar (o ciano do cabeçalho fica contornado enquanto há mudança). "Mudar" (Liga) vincula a uma liga.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/17-torneio-configuracoes-inteira-desktop.jpg) · [celular](05-torneios/17-torneio-configuracoes-inteira-mobile.jpg).
- **Observações:** "Quadras 2 de 6" aqui e "Quadras: todas (6)" no Editar torneio (05.32). Horas em "12:00 AM / 11:59 PM" por causa do idioma do navegador da captura. "Valor por atleta" vazio contradiz os R$ 70 das outras telas.

### 05.18 Categoria · Sobre
![Categoria, Sobre (computador)](05-torneios/18-categoria-sobre-desktop.jpg)
![Categoria, Sobre (celular)](05-torneios/18-categoria-sobre-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId` (Open de Verão › Feminino B)
- **Como se chega:** nome da categoria em Competição › Categorias (05.11) ou na Visão geral; "Ver a categoria" no torneio encerrado.
- **O que aparece (de cima para baixo):**
  - Caminho "Open de Verão › Competição › Feminino B", título "Feminino B" e, à direita, o botão ciano "Fechar inscrições e gerar jogos" (ícone de grade).
  - "Inscrições abertas" (verde) "8 de 16 duplas · fecha em 27/12 às 23:59" e a observação "Sorteio às 8h".
  - Cinco cards de resumo: "Formato" "Grupos e mata-mata", "Disputa" "Melhor de 3 (desempate em super tie-break)", "Limite" "16 duplas", "Datas" "29/12", "Premiação" "R$ 1.200".
  - Abas: "Sobre" (ativa), "Inscrições", "Check-in", "Jogos", "Chaves", "Configuração".
  - Card "Informações": Tipo "Duplas", Categoria "Feminino", Classificação "B", Faixa etária "—", Grupos "4", Classificados/grupo "2", Início inscrições "09/12/2026", Fim inscrições "27/12/2026", Observação "Sorteio às 8h".
  - À direita, "Ações da categoria": "Trocar um jogador", "Imprimir guia do gestor", "Imprimir chaves desta categoria" e, em vermelho, "Encerrar sem jogar" e "Excluir categoria".
- **No celular:** o botão ciano fica embaixo do título; os cards de resumo ficam 2 por linha; as abas rolam.
- **Cliques:**
  - "Fechar inscrições e gerar jogos" → modal "Gerar jogos · Feminino B" (o botão muda com a fase: "Publicar chave", "Ver jogos", "Encerrar categoria"…).
  - "Open de Verão" e "Competição" no caminho voltam ao torneio.
  - "Trocar um jogador" → modal de troca. "Encerrar sem jogar" e "Excluir categoria" pedem confirmação ("Confirmar ação").
- **Estados capturados:**
  - Página inteira: [celular](05-torneios/18-categoria-sobre-inteira-mobile.jpg).

### 05.19 Categoria · Inscrições
![Categoria, Inscrições (computador)](05-torneios/19-categoria-inscricoes-desktop.jpg)
![Categoria, Inscrições (celular)](05-torneios/19-categoria-inscricoes-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=inscricoes`
- **Como se chega:** aba "Inscrições" da categoria.
- **O que aparece:** card "Inscrições (8)" / "8/16 duplas · 8 vagas" com o botão ciano "+ Nova inscrição"; caixa de filtros bege com "Pagamento" (Todos / Pagos / Não pagos / Isentos), "Status" (Todos / Realizada / Fila de espera) e o botão "Filtrar"; dica "Para mudar de categoria, arraste o nome ou use o botão da linha."; tabela "JOGADOR", "PAGAMENTO", "VALOR", "STATUS", "DATA": avatar com o logo "velloo", "Ana Beatriz Ramos + Gabriela Lima", uma lista colorida de pagamento ("Pendente" em vermelho claro, "Isento" em ciano claro, "Pago"), "R$ 140,00", "Realizada", "—", e os ícones de mudar de categoria (setas) e excluir (lixeira).
- **No celular:** a tabela vira cartões.
- **Cliques:** a lista de pagamento muda na hora. Setas → mudar de categoria. Lixeira → excluir com confirmação. "+ Nova inscrição" → modal "Inscrever dupla".
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/19-categoria-inscricoes-inteira-desktop.jpg) · [celular](05-torneios/19-categoria-inscricoes-inteira-mobile.jpg).
- **Observações:** estes pagamentos não batem com os da aba Inscrições do torneio (05.6): lá "Parcial 1/2", "Cortesia", "No balcão"; aqui "Pendente" ou "Isento". A coluna DATA vem vazia ("—").

### 05.20 Categoria · Check-in
![Categoria, Check-in (computador)](05-torneios/20-categoria-check-in-desktop.jpg)
![Categoria, Check-in (celular)](05-torneios/20-categoria-check-in-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=checkin`
- **Como se chega:** aba "Check-in" da categoria.
- **O que aparece:** card "Check-in (0/16)" / "Lista de presença do dia. Em duplas, cada jogador confirma separado. Se um faltar, a dupla perde por W.O." e o botão cinza apagado "Aplicar W.O. (0)"; um cartão por atleta em ordem alfabética, com avatar, nome (o parceiro tem embaixo "Dupla de Bruna Antunes") e dois botões quadrados "✓" e "✕".
- **No celular:** lista igual, ocupando a largura.
- **Cliques:** "✓" marca presente, "✕" marca ausente (clicar de novo desmarca). Com ausentes, aparece "N ausentes. "Aplicar W.O." fecha os jogos pendentes de quem faltou com derrota. Jogos que já têm placar não são tocados." e o botão acende; ele pede "Aplicar W.O. a N jogador(es) ausente(s)? Os jogos pendentes deles serão fechados com derrota."
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/20-categoria-check-in-inteira-desktop.jpg) · [celular](05-torneios/20-categoria-check-in-inteira-mobile.jpg).

### 05.21 Categoria · Jogos
![Categoria, Jogos (computador)](05-torneios/21-categoria-jogos-desktop.jpg)
![Categoria, Jogos (celular)](05-torneios/21-categoria-jogos-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=jogos` (Copa de Verão BT › Livre, encerrada)
- **Como se chega:** aba "Jogos" da categoria; "Ver jogos"; "Ver histórico no torneio" no card do campeão (05.30).
- **O que aparece:** caminho "Copa de Verão BT › Competição › Livre", título "Livre", botão ciano "Ver jogos"; "Encerrada" (bolinha cinza) "8 duplas"; cards "Formato" "Mata-mata com consolação", "Disputa" "1 set", "Limite" "Sem limite", "Datas" "21/12", "Premiação" "Sem premiação". Card "Jogos (18)" com "Imprimir guia" (ciano, troféu) e "Imprimir jogos" (contorno). Tabela "JOGADOR 1", "PLACAR", "JOGADOR 2", "DATA", "STATUS": cada lado com dois avatares e os dois nomes, placar no meio ("6/4", ou "—" no cancelado), "19/12 · Não antes das 23:09", "Finalizado" ou "Cancelado", e os botões "Editar placar" (ciano) e "Editar" (relógio).
- **No celular:** o botão "Ver jogos" sob o título, cards 2 por linha, os dois botões de imprimir empilhados; a tabela continua com colunas (não vira cartão).
- **Cliques:** "Editar placar" → janela de placar ("Lançar placar" / "Corrigir placar"; salvo: "Jogo atualizado."). "Editar" → "Editar jogo" (data, hora e quadra). "Imprimir guia" / "Imprimir jogos" → folhas para imprimir. No Mexicano aparece em cima a rodada da vez, quem folga e "Fechar rodada e gerar próxima".
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/21-categoria-jogos-inteira-desktop.jpg) · [celular](05-torneios/21-categoria-jogos-inteira-mobile.jpg).
- **Observações:** "Ver jogos" aparece como ação principal estando já na aba Jogos. O formato diz "Mata-mata com consolação", mas a chave tem fase de grupos (05.22). Os jogos dizem 19/12 e a categoria 21/12 (datas empurradas no servidor de teste).

### 05.22 Categoria · Chaves
![Categoria, Chaves (computador)](05-torneios/22-categoria-chaves-desktop.jpg)
![Categoria, Chaves (celular)](05-torneios/22-categoria-chaves-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=chaves` (Copa de Verão BT › Livre, encerrada)
- **Como se chega:** aba "Chaves" da categoria.
- **O que aparece (a tela mais visual do torneio; boa para vídeo):**
  - Mesmo topo da 05.21 (caminho, "Livre", "Ver jogos", "Encerrada · 8 duplas", cinco cards) e a aba "Chaves" sublinhada.
  - Dois cards lado a lado, "Grupo A" e "Grupo B". Tabela com "#", "DUPLA / JOGADOR", "J", "V", "D", "SETS", "SALDO". As duas primeiras linhas têm fundo verde claro e a posição em verde ("1º", "2º": quem avança); saldo positivo em verde e negativo em vermelho. Grupo A: 1º Bruno Lima / Caio Almeida (2 2 0 2/0 +4), 2º Lucas Almeida / Mateus Costa (2 2 0 2/0 +4), 3º Diego Martins / Enzo Moura (3 1 2 1/2 −2), 4º Pedro Prado / Rafael Mello (3 0 3 0/3 −6). Grupo B: 1º Hugo Costa / Igor Ferreira (3 3 0 3/0 +6), 2º Joao Pires / Kaique Ramos (+2), 3º Felipe Martins / Gabriel Rocha (−2), 4º Nicolas Pires / Otavio Prado (−6). Embaixo de cada tabela, em letra pequena: "Os 2 primeiros avançam. Empate de duas em vitórias é decidido no confronto direto. Com três ou mais, decide o saldo de sets e de games no grupo; se sobrarem duas empatadas, o confronto direto entre elas."
  - "Fase eliminatória": duas colunas com cabeçalho, "Semi" (preto) e "Final" (ciano, com troféu, linha ciano embaixo). Cartões de jogo com "Jogo 13", "Jogo 14", "Jogo 15" no canto: dupla vencedora em negrito em cima, a outra em cinza embaixo, linha pontilhada entre elas e o placar à direita ("6/4"). A final tem borda ciano e fica na altura do meio das duas semis, como uma chave de verdade.
  - "Consolação": mesmo desenho (Semi com Jogos 16 e 17; Final com o Jogo 18, "Diego Martins / Enzo Moura" × "Felipe Martins / Gabriel Rocha" "6/3").
- **No celular:** grupos um embaixo do outro, os nomes quebram em várias linhas; as fases ficam empilhadas (Semi, depois Final).
- **Cliques:** "Ver jogos" → aba Jogos. Antes do mata-mata começar, cada dupla do grupo tem um botão para mudar de grupo.
- **Estados capturados:**
  - No tema escuro (sem imagem nesta tela): fundo petróleo, cards petróleo um pouco mais claro, linhas de quem avança em verde escuro. Página inteira: [computador](05-torneios/22-categoria-chaves-inteira-desktop.jpg) · [celular](05-torneios/22-categoria-chaves-inteira-mobile.jpg).
- **Observações:** no celular (principalmente no escuro) a coluna de nomes fica estreita e cada nome quebra em até quatro linhas ("Bruno / Lima / / Caio / Almeida"). Grupo ainda rolando ganha no fim da regra a frase " Grupo ainda em andamento.".

### 05.23 Categoria · Configuração
![Categoria, Configuração (computador)](05-torneios/23-categoria-configuracao-desktop.jpg)
![Categoria, Configuração (celular)](05-torneios/23-categoria-configuracao-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=configuracao` (Open de Verão › Feminino B)
- **Como se chega:** aba "Configuração" da categoria.
- **O que aparece:** card "Configuração da categoria" com o botão de contorno "Editar configurações" (lápis) e quatro sanfonas: "Informações da categoria" aberta (Modelo de disputa "Grupo + Chaves", Pontuação "Sets e Games", Sets "Melhor de 3 (desempate em super tie-break)", Set "Padrão (6 games, tie-break no 6/6)"), e fechadas "Cronograma", "Premiação e valores", "Público".
- **No celular:** igual, uma coluna.
- **Cliques:** cada título abre ou fecha a sanfona. "Editar configurações" abre a edição da categoria ("Categoria atualizada" ao salvar).
- **Estados capturados:**
  - Página inteira: [celular](05-torneios/23-categoria-configuracao-inteira-mobile.jpg).

### 05.24 Categoria · Equipes
![Categoria, Equipes (computador)](05-torneios/24-categoria-equipes-desktop.jpg)
![Categoria, Equipes (celular)](05-torneios/24-categoria-equipes-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=equipes` (Interclubes por Equipes › Equipes Livre, encerrada)
- **Como se chega:** em categoria por equipes, a aba "Check-in" dá lugar a "Equipes".
- **O que aparece:** caminho "Interclubes por Equipes › Competição › Equipes Livre", título "Equipes Livre", "Ver jogos"; "Encerrada" "4 equipes" e a etiqueta petróleo "Equipes"; cards Formato "Equipes", Disputa "1 set", Limite "Sem limite", Datas "21/12", Premiação "Sem premiação"; abas Sobre, Inscrições, Equipes (ativa), Jogos, Chaves, Configuração. Card "Equipes (4)" com o botão ciano "+ Nova equipe". Um quadro por time ("Time A" / "Capitão: Bruno Lima · joga"), com o botão "Opções ⌄" e uma faixa bege por jogador: nome, etiqueta "Masculino", selo verde "Pago" e a lista "Marcar…" (Marcar pendente / Marcar isento). Embaixo: "6 de 8 jogadores", selo "Pago" e "6 de 6 pagos". Times A, B, C e D.
- **No celular:** os jogadores ficam em cartões; "Opções" sob o nome do time.
- **Cliques:** "Opções": "Editar elenco", "Substituir jogador", "Trocar capitão", "Histórico" (cada um abre uma janela; ex.: "Elenco · Time A", "Trocar capitão · Time A"). "+ Nova equipe" → modal "Nova equipe" (com "Capitão"). "Marcar…" muda o pagamento do jogador.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/24-categoria-equipes-inteira-desktop.jpg) · [celular](05-torneios/24-categoria-equipes-inteira-mobile.jpg).
- **Observações:** vazio do código: "Nenhuma equipe ainda". Na lista de torneios (05.1) este torneio aparece com "24 duplas", mas são 4 equipes de 6 jogadores (24 pessoas).

### 05.25 Categoria · Chaves com fases (grupos e mata-mata em andamento)
![Categoria com fases (computador)](05-torneios/25-categoria-fases-desktop.jpg)
![Categoria com fases (celular)](05-torneios/25-categoria-fases-mobile.jpg)

- **Rota:** `/tournaments/:tourneyId/categories/:categoryId?tab=chaves` (Padel por Fases › Livre)
- **Como se chega:** aba "Chaves" de uma categoria com jogos gerados.
- **O que aparece:** caminho "Padel por Fases › Competição › Livre", título "Livre", botão ciano "Publicar chaves"; "Jogos gerados" (bolinha ciano) "8 duplas · chave ainda não publicada"; cards Formato "Grupos e mata-mata", Disputa "1 set", Limite "Sem limite", Datas "21/12", Premiação "Sem premiação". Frase "O mata-mata já começou: as duplas não mudam mais de grupo." Grupo A (1º Davi Ramos / Leo Ramos +6, 2º Ana Moura / Beatriz Ferreira +3, 3º Elisa Duarte / Fernanda Campos 0, 4º Samuel Lopes / Tiago Almeida −9, com " Grupo ainda em andamento.") e Grupo B (1º Yuri Castro / Arthur Barros +9, 2º Gabriela Freitas / Helena Teixeira +3, 3º Vitor Moura / Wesley Pires −3, 4º Camila Reis / Daniela Prado −9). "Fase eliminatória": "Semi · Melhor de 3" e "Final · Melhor de 3" (a fase tem formato próprio). Jogo 13: "1º Grupo A" em itálico (vaga ainda sem dono) × "Gabriela Freitas / Helena Teixeira", placar "6/3 3/6 10/8". Jogo 14: "Yuri Castro / Arthur Barros" × "2º Grupo A", "—". Final Jogo 15: "Venc. jogo 13" × "Venc. jogo 14", "—".
- **No celular:** tudo empilhado.
- **Cliques:** "Publicar chaves" publica a chave para os atletas.
- **Estados capturados:**
  - Página inteira: [celular](05-torneios/25-categoria-fases-inteira-mobile.jpg).
- **Observações:** os dados se contradizem: a chave "ainda não publicada" mas o mata-mata "já começou"; a semi tem placar com uma vaga ainda em aberto ("1º Grupo A"); "Disputa 1 set" e a fase "Melhor de 3". É o estado montado no servidor de teste; vale checar se o painel deveria impedir placar com vaga sem dupla. O botão aqui é "Publicar chaves" e na aba Chaves do torneio "Publicar a chave".

### 05.26 Mesa ao vivo
![Mesa ao vivo (computador)](05-torneios/26-mesa-ao-vivo-desktop.jpg)
![Mesa ao vivo (celular)](05-torneios/26-mesa-ao-vivo-mobile.jpg)

- **Rota:** `/tournaments/:id/live-scoring` (Copa Pé na Areia, acontecendo hoje; `?aba=jogos` abre "Todos os jogos")
- **Como se chega:** "Abrir a mesa" nos cartões "Acontecendo hoje" da lista (05.1), no cabeçalho de qualquer torneio, ou "Todos os placares" (05.13).
- **O que aparece (de cima para baixo):**
  - "‹ Copa Pé na Areia", título grande "Mesa · Copa Pé na Areia" e "Segunda, 21/12 · 0 de 4 jogos · atualiza sozinha" (0 de 4 = jogos com placar). À direita, o botão branco "Mesa e operadores" (engrenagem).
  - Abas: "Mesa" (ativa), "Check-in", "Placares dos jogadores", "Todos os jogos".
  - Duas colunas:
    - **"Quadras 6"** (card grande à esquerda): uma linha por quadra, com o nome em negrito à esquerda e o estado ao lado. Na captura há **um jogo rolando** na "Quadra 1 - Areia": as duas duplas em negrito ("Bruno Lima / Caio Almeida" e "Diego Martins / Enzo Moura"), embaixo "Masc. C · Grupo A · 14 min" (o tempo desde que o jogo foi chamado) e, à direita, o botão branco "Lançar placar". As outras: "Quadra 2 - Areia coberta", "Quadra 4 - Padel", "Quadra 5 - Tênis", "Quadra 6 - Pickleball", cada uma "Livre agora" / "Nenhum jogo pronto na fila". Por último, apagada em cinza, "Quadra 3 - Padel" "Fora de uso".
    - **"Fila de jogos 3"** (card à direita): tudo em "Ainda não dá", com o motivo em laranja à direita: "1º Grupo A × 2º Grupo A" / "Masc. C · final" ("Grupo A tem 3 jogos abertos"); "Felipe Martins / Gabriel Rocha × Bruno Lima / Caio Almeida" / "Masc. C · Grupo A" ("Bruno Lima está na Quadra 1 - Areia"); "Felipe Martins / Gabriel Rocha × Diego Martins / Enzo Moura" ("Diego Martins está na Quadra 1 - Areia"). Os dois jogos esperam porque um jogador deles está em quadra.
  - Bolha do Vel no canto.
- **Outros estados da quadra (pelo código):** antes de o jogo começar aparece "aquecendo"; "placar enviado pelos jogadores" quando o atleta lançou pelo app), em jogo de equipes o botão é "Escolher duplas". Quadra livre com jogo pronto na fila mostra "Livre agora", "Sugerido: <duplas>" e o botão ciano "Chamar". Depois do placar, se a quadra não libera sozinha, fica "placar lançado". Quadra esperando a regra de descanso: "A fila espera: …" e "Chamar assim mesmo". Quando jogadores mandam placar pelo app, aparece no topo a faixa "N placares enviados pelos jogadores esperam a sua confirmação." com "Revisar placares".
- **No celular:** "Mesa e operadores" sob o título; abas rolam; a coluna "Quadras" vem primeiro e a "Fila de jogos" embaixo.
- **Cliques:**
  - "Chamar" numa quadra → chama na hora aquele jogo para aquela quadra: os jogadores com app recebem o aviso e o jogo passa para "em quadra". Aviso "Jogo chamado para a quadra." ou, se alguém não tem app, "Jogo chamado. Sem aviso no app (chame no microfone): <nomes>.".
  - "Chamar" na fila → janela "Chamar jogo" (subtítulo com as duas duplas): "Os jogadores com o app recebem o aviso e o jogo aparece na quadra, na mesa. Informar a quadra é opcional.", a lista "Quadra (opcional)" com cada quadra marcada "Livre", "Em jogo" ou "Fora de uso", e os botões "Cancelar" e "Chamar para a quadra". Quadra ocupada: aviso "Essa quadra já tem jogo em andamento:" e "Confirmar e liberar a quadra" / "Chamar mesmo assim".
  - Se um jogador do jogo ainda está em outra quadra, abre a janela de conflito antes de chamar.
  - "Lançar placar" → janela "Placar · <quadra>" ("Lançar W.O." também). Erro: "Não foi possível salvar o placar. Tente de novo."; placar vazio: "Informe o placar antes de salvar.".
  - "Mesa e operadores" → 05.16. "‹ Copa Pé na Areia" → torneio.
  - Aba "Check-in": busca e tabela "Atleta" / "Primeiro jogo" com "Fazer check-in" (vira "Chegou HH:MM"), "Marcar que faltou" (vira "Faltou"), "Desfazer". Aba "Placares dos jogadores": placares lançados pelo app com "Enviado", "Confirmado" ou "Contestado" e "Confirmar"; vazio "Nenhum placar esperando você" / "Quando um jogador lançar o placar pelo app e ele precisar da mesa, aparece aqui.". Aba "Todos os jogos": "Cartões" / "Lançamento em massa" e filtro "Aguardando" / "Todos" / "Finalizados".
- **Estados capturados:**
  - Tema escuro: [computador](05-torneios/26-mesa-ao-vivo-escuro-desktop.jpg) · [celular](05-torneios/26-mesa-ao-vivo-escuro-mobile.jpg). Página inteira: [celular](05-torneios/26-mesa-ao-vivo-inteira-mobile.jpg).
- **Observações:**
  - Sem jogos gerados: "Nenhum jogo gerado ainda" / "Gere os jogos de uma categoria para a mesa mostrar as quadras e a fila." com "Ir para as categorias".
  - A mesa lista todas as quadras da arena (Padel, Tênis, Pickleball) para um torneio de Beach Tennis.
  - Na lista (05.1) a Copa Pé na Areia tem "4 categorias · 5 inscrições"; a mesa e o painel mostram só a categoria Masculino C com 3 duplas.
  - Na página inteira do celular a barra de baixo aparece no meio da imagem (emenda da captura, não da tela).
  - O jogo em quadra foi colocado só para a captura (o servidor de teste não tinha jogo chamado): a Quadra 1 recebeu o jogo 1 às 18:16. A mesma situação aparece no painel da TV (05.28) e na mesa do operador (12.20 a 12.22).
  - A janela "Chamar jogo" aberta está na mesa do operador (12.20).

### 05.27 Configurar a mesa (regras da mesa)
![Configurar a mesa (computador)](05-torneios/27-regras-da-mesa-desktop.jpg)
![Configurar a mesa (celular)](05-torneios/27-regras-da-mesa-mobile.jpg)

- **Rota:** `/tournaments/:id/mesa/regras`
- **Como se chega:** "Configurar a mesa" em Mesa e operadores (05.16).
- **O que aparece:** "‹ Mesa e operadores", título "Configurar a mesa"; faixa bege "Regras padrão da mesa. Confira e salve antes de gerar o link do operador."
  - Card "Chamadas": chave ligada "Avisar os jogadores no app quando forem chamados"; chave ligada "Liberar a quadra ao lançar o placar" ("A próxima partida já aparece como sugerida."); "Aquecimento" ("Tempo entre a chamada e o começo do jogo.") com a lista "Sem aquecimento" (opções 3, 5, 8, 10, 15 minutos).
  - Card "Fila de jogos" ("As regras que a fila segue para sugerir o próximo jogo. É sugestão: a mesa pode chamar qualquer jogo pronto."): "Descanso entre jogos" "10 minutos" (Sem descanso / 5 minutos / 10 minutos; "Quem acabou de jogar só volta a ser sugerido depois desse tempo. Quem fica na quadra em "Quem perdeu fica na quadra" não espera."); "Depois do jogo" "Quem ganhou descansa" (ou "Quem perdeu fica na quadra" / "Sem regra"; "A dupla que venceu vai para o fim da fila do grupo; a que perdeu é chamada antes. Vale só na fase de grupos."); "Fim do grupo" "Sem regra" ("Última rodada em paralelo" / "Jogo que decide sai por último"; "Os últimos jogos do grupo saem como os outros, conforme as quadras liberam."); "Entre categorias" "Sem regra" ("Fecha o grupo antes de alternar" / "Quem joga duas categorias entra primeiro"; "A fila mistura as categorias pela ordem de espera.").
  - Caixa bege "Vale sempre": "Nenhuma quadra fica parada mais de 5 min com jogo pronto: passou disso, a fila ignora a regra naquela quadra e avisa a mesa."
  - Botão ciano "✓ Salvar regras da mesa".
- **No celular:** as listas descem para baixo de cada explicação.
- **Cliques:** cada escolha troca a explicação embaixo do título. "Salvar regras da mesa" → "Regras da mesa salvas." (erro: "Não foi possível salvar as regras da mesa. Tente de novo.").
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/27-regras-da-mesa-inteira-desktop.jpg) · [celular](05-torneios/27-regras-da-mesa-inteira-mobile.jpg).

### 05.28 Painel da TV
![Painel da TV (computador)](05-torneios/28-painel-da-tv-desktop.jpg)
![Painel da TV (celular)](05-torneios/28-painel-da-tv-mobile.jpg)

- **Rota:** `/tournaments/:id/painel` (tela cheia, sem o menu do painel; há uma versão pública sem login em `/p/painel/:id`)
- **Como se chega:** hoje só pelo endereço. Os botões "Painel da arena (TV)" (cabeçalho do torneio e mesa) e "Abrir o painel da TV" (chaves) estão escondidos no código (`TV_BOARD_ENABLED = false`).
- **O que aparece (feito para projetar na arena; sempre escuro, azul-marinho):**
  - Barra de cima: "‹ Voltar" e "Mesa" (seta de gráfico), o nome "Copa Pé na Areia" em branco grande e "Arena Pé na Areia" embaixo. À direita, as pílulas "Chaves e grupos" (azul, marcada) e "Quadras"; a bolinha vermelha "AO VIVO · 18:30:00" (hora da última atualização) e o botão de atualizar.
  - Coluna da esquerda, três painéis empilhados com faixa de cor no topo, título em caixa alta, contador e "×":
    - **"EM QUADRA"** (faixa rosa-avermelhada) "1": um cartão grande para leitura de longe, com barra vermelha à esquerda: "Masculino C" · "Grupo A", a quadra "Quadra 1 - Areia" em rosa à direita, e "Bruno Lima / Caio Almeida" / "vs" / "Diego Martins / Enzo Moura". Sem jogo: "Nenhum jogo em andamento.".
    - **"A SEGUIR"** (faixa amarelo-ouro) "3": "—×—" / "Masculino C"; "Felipe Martins / Gabriel Rocha×Bruno Lima / Caio Almeida"; "Felipe Martins / Gabriel Rocha×Diego Martins / Enzo Moura".
    - **"ÚLTIMOS RESULTADOS"** (faixa verde) "0": "Nenhum jogo finalizado ainda."
  - Área da direita: pílula azul da categoria ("Masculino C"); à direita "Tudo" (azul) / "Grupos" / "Chaves" e o zoom "− 100% +". Embaixo, o "Grupo A" com a mesma tabela das chaves (#, DUPLA / JOGADOR, J, V, D, SETS, SALDO; 1º e 2º em verde escuro; todos zerados) e a regra " Grupo ainda em andamento."; "Fase eliminatória" com "Final" (troféu, ciano) e o cartão "Jogo 2": "1º Grupo A" × "2º Grupo A", "—".
- **No celular:** a barra de cima quebra em três linhas; os três painéis da esquerda viram três traços finos coloridos sem conteúdo; a área das chaves ocupa a tela, com os nomes quebrando em várias linhas e a pílula da categoria cortada.
- **Cliques:**
  - "Voltar" → o torneio. "Mesa" → mesa ao vivo (05.26).
  - "Quadras" troca para a visão por quadra (um cartão por quadra com o jogo em quadra ou o próximo da fila).
  - "×" de cada painel esconde aquele painel; aparece "↺ Painéis" para mostrar de novo.
  - "Tudo / Grupos / Chaves" filtra o que aparece; "−" e "+" mudam o tamanho.
  - Sozinho: atualiza a cada 20 segundos e, com mais de uma categoria com jogos, troca a categoria mostrada a cada 18 segundos.
- **Estados capturados:**
  - Tema escuro: [computador](05-torneios/28-painel-da-tv-escuro-desktop.jpg) · [celular](05-torneios/28-painel-da-tv-escuro-mobile.jpg): iguais às claras: o painel da TV é sempre escuro.
- **Observações:**
  - Possíveis problemas: em "A SEGUIR" a final sem duplas aparece como "—×—" (a mesa mostra "1º Grupo A × 2º Grupo A"); falta espaço em volta do "×" ("Caio Almeida×Diego Martins"); no celular os três painéis somem (viram traços).
  - Vazio do código: "Sem jogos agendados." (A SEGUIR) e "Crie categorias e gere os jogos para ver as chaves.". Carregando: "Carregando painel…".
  - A visão "Quadras" não foi capturada.

### 05.29 Jogo rápido · Super 8 (encerrado)
![Super 8 (computador)](05-torneios/29-jogo-rapido-super-8-desktop.jpg)
![Super 8 (celular)](05-torneios/29-jogo-rapido-super-8-mobile.jpg)

- **Rota:** `/tournaments/quick/:id` (Super 8 da Tarde)
- **Como se chega:** "Abrir" (ou "Abrir a mesa", no dia) num jogo rápido da lista; logo depois de "Criar torneio" (05.3).
- **O que aparece (de cima para baixo, numa coluna estreita no centro):**
  - Título "Super 8 da Tarde" e "Super 8 • Individual • Set até 6 · tie-break no 6–6 • seg., 21/12/2026, 13:21". À direita, "Compartilhar" (contorno ciano) e "…".
  - Faixa branca: etiqueta cinza "ENCERRADA", "8 jogadores / 8", "14 jogos".
  - "Participantes": oito faixas bege, cada uma com a inicial numa bolinha ("B Bruno Lima", "C Caio Almeida"… "I Igor Ferreira").
  - "Pódio" ("Torneio encerrado"): "Campeão Felipe Martins" (medalha de ouro, borda amarela), "Vice Gabriel Rocha", "3º lugar Caio Almeida".
  - "Classificação" ("Resultado final · por vitórias"): tabela #, JOGADOR, J, V, D, GP, GC, SG; 1º com fundo amarelo, 2º cinza, 3º laranja claro; Felipe Martins 7 7 0 42 27 +15, Gabriel Rocha 7 3 4 34 35 −1, Caio Almeida 7 3 4 34 36 −2, e assim até 8º Enzo Moura.
  - "Jogos": 14 faixas verdes claras, "RODADA 1" a "RODADA 7" (duas por rodada), "Hugo Costa / Caio Almeida VS Enzo Moura / Gabriel Rocha", placar em pastilha verde "6/4" e check verde.
- **No celular:** "Compartilhar" e "…" embaixo do título; a tabela fica apertada; os jogos quebram em duas linhas.
- **Cliques:**
  - "Compartilhar" copia o link público ("Link copiado!").
  - "…": "Duplicar torneio", "Excluir torneio".
  - Antes de encerrar: cada jogo tem "Lançar placar" (ou "Corrigir"; "Placar salvo."), placar pendente "A definir", e no topo "Encerrar" (vira "Encerrar e publicar pódio" com tudo lançado; abre "Encerrar torneio": "Confira o pódio. Depois de encerrar, os pontos entram no ranking da arena."). Antes de gerar: "Aguardando geração dos jogos..." e a lista de participantes com adicionar e remover.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/29-jogo-rapido-super-8-inteira-desktop.jpg) · [celular](05-torneios/29-jogo-rapido-super-8-inteira-mobile.jpg).
- **Observações:** não tem "‹ Torneios" para voltar. Status possíveis: "Inscrições abertas", "Chaves geradas", "Chaves publicadas", "Encerrada". Erro: "Torneio não encontrado.".

### 05.30 Mexicano de Padel (torneio encerrado, Visão geral)
![Mexicano de Padel (computador)](05-torneios/30-jogo-rapido-mexicano-desktop.jpg)
![Mexicano de Padel (celular)](05-torneios/30-jogo-rapido-mexicano-mobile.jpg)

- **Rota:** `/tournaments/:id` (não é a tela de jogo rápido: o Mexicano é um campeonato com uma categoria de rodadas dinâmicas)
- **Como se chega:** "Abrir" no cartão "Mexicano de Padel" em Encerrados.
- **O que aparece:** cabeçalho do torneio encerrado ("Encerrado", "21/12 · pontos no ranking da arena", "…", "Duplicar com novas datas"); abas do torneio com "Visão geral" ativa. A Visão geral do encerrado troca tudo por "Campeões" (com "Baixar todos os cards" à direita): cartão branco com a bolinha "FM", a etiqueta ciano "Livre", "Felipe Martins" e "Ver histórico no torneio ›"; ao lado, cartão tracejado "Ver a categoria ›". Embaixo, "Cada campeão também recebe o card no app." e três números: "9 inscritos", "6 jogos", "R$ 0 inscrições".
- **No celular:** os cartões ficam empilhados.
- **Cliques:** "Ver histórico no torneio" → aba Jogos da categoria (05.21). "Ver a categoria" → a categoria (ou "Ver as N categorias"). "Baixar todos os cards" → baixa os cards dos campeões. "Duplicar com novas datas" → modal "Duplicar torneio".
- **Estados capturados:**
- **Observações:** o servidor de teste respondeu 404 ao dinheiro do torneio (`/finance`); com dinheiro, esta tela mostra também os blocos de recebido e pendente. A lista diz "21 a 22 dez" e o cabeçalho "21/12".

### 05.31 Rei da Quadra Pickleball (torneio encerrado, Visão geral)
![Rei da Quadra (computador)](05-torneios/31-rei-da-quadra-desktop.jpg)
![Rei da Quadra (celular)](05-torneios/31-rei-da-quadra-mobile.jpg)

- **Rota:** `/tournaments/:id`
- **Como se chega:** "Abrir" no cartão "Rei da Quadra Pickleball" em Encerrados.
- **O que aparece:** igual a 05.30, com dupla: "Campeões" e "Baixar todos os cards"; cartão com duas bolinhas "NP" "OP", etiqueta "Livre", "Nicolas Pires" / "Otavio Prado" e "Ver histórico no torneio ›"; "Ver a categoria ›"; "Cada dupla campeã também recebe o card no app."; números "4 duplas", "6 jogos", "R$ 0 inscrições".
- **No celular:** cartões empilhados; os números começam na dobra.
- **Cliques:** iguais aos de 05.30.
- **Estados capturados:**
- **Observações:** servidor de teste: 404 em `/finance`.

### 05.32 Editar torneio
![Editar torneio (computador)](05-torneios/32-editar-torneio-desktop.jpg)

- **Rota:** `/tournaments/:id/edit`
- **Como se chega:** no torneio em rascunho, pelo cabeçalho; depois de "Duplicar torneio" com a opção de editar; o passo de dados básicos. (No torneio publicado, o normal é editar pela aba Configurações.)
- **O que aparece:** "‹ Voltar ao torneio", título "Editar torneio"; trilha de 3 passos "1 Sobre", "2 Inscrições e valores", "3 Premiação e equipe" (sem Categorias e Revisar). Mesmo formulário do Novo campeonato (05.4), já preenchido: "Open de Verão", "Esporte" "Beach Tennis" apagado com "O esporte não muda depois de criado.", "Onde" "Arena Pé na Areia", "Começa" 29/12/2026, "Termina" 30/12/2026, "Quadras: todas (6) · Escolher"; "Inscrições" 09/12/2026 e 27/12/2026 (horas vazias). Em "Vale pra algum ranking ou liga?", "Vincular a uma liga" ("O torneio é a etapa desta sede e o pódio entra no ranking da liga.") e a nota "Para o torneio contar num ranking por colocação ou por partida, vincule pela página do ranking, em Torneios › Vincular torneio existente. Ver rankings". Rodapé "Próximo: Inscrições e valores" e "Salvar alterações". Resumo à direita: "Open de Verão", "29 a 30 de dezembro · 6 quadras", "09/12 a 27/12", "Valor da inscrição", "Nada ainda (opcional)" e "Estimativa": "Capacidade: 6 quadras · ter 7h–23h, qua 7h–23h = 192 h de quadra."
- **No celular:** não capturado (tela de foco, igual à 05.4).
- **Cliques:** "Salvar alterações" → "Alterações salvas." e volta ao torneio. "Voltar ao torneio" → 05.5.
- **Estados capturados:**
  - Página inteira: [computador](05-torneios/32-editar-torneio-inteira-desktop.jpg).
- **Observações:** "Quadras: todas (6)" e "6 quadras" aqui, mas "2 de 6 quadras" em Configurações (05.17). As horas de abertura e fechamento aparecem vazias aqui e preenchidas lá (12:00 AM / 11:59 PM).

## 06 · Competições · Ligas

A aba **Ligas** da seção Competições: a lista de ligas da arena, o assistente de **Nova liga** em seis passos e a página de cada liga, com oito abas (Resumo, Etapas, Ranking, Pendências, Atletas, Arenas, Financeiro, Configurações). Uma liga junta várias etapas (torneios) num ranking só; pode ser "Só da minha arena" ou "Entre arenas" (outras arenas entram por link de convite e viram sedes). A arena que convida manda o link; a arena convidada abre **Convite para liga** (06.12) e pede para entrar. O cabeçalho da liga é o mesmo em todas as abas: "‹ Ligas", nome da liga, situação com bolinha colorida, a linha "Você organiza · 1 sede · 8 categorias · 1 de 6 etapas" e, à direita, os botões da aba aberta mais o botão "…" ("Mais ações da liga"). As abas trocam no mesmo endereço com `?tab=` (`stages`, `ranking`, `notifications`, `athletes`, `members`, `finance`, `config`).

Dados da captura: duas ligas da Arena Pé na Areia, "Liga Velloo de Verão" (8 categorias, 1 de 6 etapas, etapa encerrada no Clube Beira-Mar) e "Liga Pé na Areia" (1 etapa rolando em 20 a 21/12).

### 06.1 Ligas (lista)
![Ligas (computador)](06-ligas/01-ligas-desktop.jpg)
![Ligas (celular)](06-ligas/01-ligas-mobile.jpg)

- **Rota:** `/leagues`
- **Como se chega:** barra de cima → "Competições" → aba "Ligas". Também pelo "‹ Ligas" de qualquer página de liga e pelo "Voltar para Ligas" do convite (06.12).
- **O que aparece (de cima para baixo):**
  - Título grande "Competições" com o traço ciano embaixo; ao lado, a busca "Buscar cliente, jogador ou torneio" com a etiqueta "⌘K". À direita, o botão branco "Importar liga" (seta para cima) e o botão ciano "+ Nova liga".
  - Abas da seção: "Torneios 31", "Ligas 5" (acesa, traço ciano) e "Rankings 8".
  - Filtro em pílulas: "Todas" (marcada, fundo branco), "Em andamento", "Planejadas", "Encerradas".
  - Um card por liga, com capa em degradê claro na cor da liga e o monograma num quadrado colorido:
    - "LP" vinho, "Liga Pé na Areia", bolinha ciano vazia com "0 de 1 etapa", bolinha "AP" com "1 sede".
    - "LV" azul, "Liga Velloo de Verão", "8 categorias", barra de seis bolinhas (uma cheia) com "1 de 6 etapas", "AP" "1 sede".
    - Rodapé de cada card: bolinha verde "Em andamento" e o botão branco "Abrir".
  - A bolha do Vel fica no canto de baixo à direita.
- **No celular:** o cabeçalho petróleo não mostra a lupa (a busca está na página). Busca em largura total; "Importar liga" e "+ Nova liga" lado a lado embaixo dela; as abas Torneios/Ligas/Rankings cortam "Rankin…" na borda; um card por linha. Barra de baixo com "Competições" aceso.
- **Cliques:**
  - Card inteiro, nome da liga ou "Abrir" → Resumo da liga (06.3). Liga em rascunho mostra "Continuar" (abre Configurações); liga encerrada sem próxima temporada mostra "Nova temporada" (abre a janela de nova temporada).
  - "+ Nova liga" → Nova liga (06.2).
  - "Importar liga" → janela "Importar liga" (estado capturado abaixo).
  - Pílulas filtram por situação. Com ligas de mais de um esporte aparece também a caixa "Todos os esportes".
  - No pé da lista fica o link discreto das ligas excluídas nos últimos 7 dias (lixeira).
- **Estados capturados:**
  - [Importar liga](06-ligas/01-ligas-importar-desktop.jpg) · [celular](06-ligas/01-ligas-importar-mobile.jpg) — janela branca por cima da lista escurecida: "Importar liga", "Traga a liga que você já roda em outro lugar. O ranking continua de onde parou.", "×" para fechar. Duas opções em card: "Letzplay" (marcada, ciano claro, "A classificação do ranking exportada (.xlsx), uma categoria por arquivo.") e "Planilha" ("CSV ou Excel com atleta, categoria e pontos."). Campos "Liga no Velloo" ("Liga Pé na Areia"), "Categoria da liga" (cinza, "Crie as categorias em …", desligado) e "Pontos até" ("21/12/2026", "Data do último torneio que entrou nesse ranking"). "Arquivo": "Escolher o arquivo (.xlsx ou .csv)". Rodapé: "Cancelar" e "Importar 0 atletas" (cinza, desligado até ler um arquivo).
  - Tema escuro: [computador](06-ligas/01-ligas-escuro-desktop.jpg) · [celular](06-ligas/01-ligas-escuro-mobile.jpg).
- **Observações:**
  - Carregando: "Carregando…". Sem nenhuma liga: o filtro some e aparece "Nenhuma liga ainda" com "Crie a liga com etapas, categorias e ranking, ou traga a que já roda no Letzplay ou numa planilha." e o botão "Nova liga". Filtro sem resultado: "Nenhuma liga em andamento", "Nenhuma liga planejada" ou "Nenhuma liga encerrada", com "Escolha outra situação no filtro ou troque o esporte.". Erro: aviso laranja com a frase do servidor (ou "Não foi possível carregar as ligas.") e "Tentar de novo". Nenhum desses tem imagem.
  - Liga de outra arena onde a sua é sede mostra a etiqueta "Sede convidada" no card. Liga com etapa esperando encerramento mostra a situação laranja "Aguardando encerramento da etapa N".
  - Erros ao ler o arquivo na importação: "Formato não suportado. Envie o .xlsx exportado ou um .csv." e "Não consegui abrir o arquivo. Confira se é o .xlsx exportado, sem abrir e salvar em outro formato."
  - A aba diz "Ligas 5", mas a lista mostra 2 ligas.

### 06.2 Nova liga
![Nova liga (computador)](06-ligas/02-nova-liga-desktop.jpg)
![Nova liga (celular)](06-ligas/02-nova-liga-mobile.jpg)

- **Rota:** `/leagues/new` (aceita `?sport=` para vir com o esporte marcado)
- **Como se chega:** Ligas (06.1) → "+ Nova liga"; também pelo "+ Criar" da barra de cima ao escolher liga.
- **O que aparece (de cima para baixo):**
  - "‹ Ligas", título "Nova liga" e, à direita, o link ciano "Criar com o assistente" (balão de conversa).
  - Faixa de passos: "1 Tipo e organização" (círculo ciano cheio), "2 Categorias", "3 Pontuação", "4 Calendário", "5 Valores", "6 Revisar".
  - Card "Esporte": quatro botões com ícone colorido, "Beach Tennis ✓" (marcado, petróleo), "Padel", "Tênis", "Pickleball"; embaixo "Duplas ou simples. Categorias por nível, Open, idade ou Sub."
  - Card "Que liga é essa?": dois cards de escolha, "Só da minha arena" ("Liga interna ou ranking da casa. Todas as etapas acontecem na Arena Pé na Areia.") e "Entre arenas" (marcado, ciano claro com check, "Etapas em várias sedes, ranking único. As arenas entram por convite.").
  - Card "Temporada": "Nome *" (exemplo "Ex.: Liga Sudoeste 2027"), "Começa" e "Termina" ("Escolha o dia" com calendário) e o interruptor ligado "Mostrar a liga e o ranking no app do Velloo".
  - Rodapé: "Salvar rascunho" e o botão ciano "Próximo: Categorias →".
  - À direita, card fixo "Resumo": "Liga · Nome da liga" (realçado em ciano claro), "Esporte e tipo · Beach Tennis · entre arenas", "Temporada · Começo e fim", "Categorias · Nenhuma categoria ainda", "Pontuação · Campeão 100 · Vice 75 · Semifinal 50 · Quartas 25 / Contam todas as etapas", "Etapas · Nenhuma etapa ainda", "Valores · Sem anuidade / Inscrição: cada sede define".
- **No celular:** "Criar com o assistente" fica embaixo do título; a faixa de passos vira só os números 1 a 6 com o nome do passo atual embaixo; esportes em grade 2 × 2; o Resumo desce para depois do formulário (ver página inteira).
- **Cliques:**
  - "Próximo: …" confere o passo e avança. Sem nome: aviso "Informe o nome da liga."; fim antes do início: "A data de término precisa ser depois do início."; categoria sem nome: "Dê um nome a todas as categorias."; no passo Valores, sem valor da inscrição combinada: "Informe o valor da inscrição combinado pela liga."
  - Os números dos passos e os blocos do Resumo levam direto a cada passo. "Voltar" aparece a partir do passo 2.
  - No passo 6 (Revisar) o botão vira "Criar a liga" (só da arena) ou "Criar a liga e convidar sedes" (entre arenas), com "Você pode mudar tudo depois em Configurações." Ao criar: "Liga criada." e abre a aba Etapas da liga nova. "Salvar rascunho" salva em qualquer passo ("Rascunho salvo.").
  - "Criar com o assistente" abre a gaveta do Vel no fluxo de liga.
  - Desligar "Mostrar a liga e o ranking no app do Velloo" mostra "A liga fica só no painel até você ligar aqui ou em Configurações."
- **Estados capturados:**
  - Página inteira: [celular](06-ligas/02-nova-liga-inteira-mobile.jpg) — o passo 1 até o rodapé "Salvar rascunho" / "Próximo: Categorias".
- **Observações:**
  - Só o passo 1 tem imagem. Passos 2 a 6 (Categorias, Pontuação, Calendário, Valores, Revisar) não foram capturados. No Calendário aparece o aviso "A data e a sede podem mudar depois. O torneio de cada etapa é criado pela sede, já ligado à liga." Na revisão, com anuidade e sem conta bancária, aparece "Falta a conta que recebe a anuidade" ("Sem ela, você não consegue sacar o que os atletas pagarem pelo app.") com "Cadastrar conta".
  - Erro ao criar: "Não foi possível criar a liga. Tente de novo." Se a anuidade não gravar: "A liga foi criada, mas a anuidade não foi gravada e ninguém será cobrado. Confira em Configurações e fale com o suporte do Velloo se continuar."

### 06.3 Liga · Resumo
![Liga Velloo de Verão, Resumo (computador)](06-ligas/03-liga-resumo-desktop.jpg)
![Liga Velloo de Verão, Resumo (celular)](06-ligas/03-liga-resumo-mobile.jpg)

- **Rota:** `/leagues/:id` (aba Resumo, sem `?tab=`)
- **Como se chega:** Ligas (06.1) → card ou "Abrir". Depois de entrar numa liga pelo convite, também cai aqui.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga: "‹ Ligas", "Liga Velloo de Verão", bolinha verde "Em andamento", "Você organiza · 1 sede · 8 categorias · 1 de 6 etapas". À direita, botão ciano "+ Adicionar etapa" e "…".
  - Abas: "Resumo" (acesa), "Etapas", "Ranking", "Pendências", "Atletas", "Arenas", "Financeiro", "Configurações".
  - Card petróleo largo "Próxima etapa": "Nenhuma etapa marcada", "Ponha as datas da temporada no calendário da liga." e o botão ciano "Ver etapas".
  - "Pendências" com "Nada esperando você."
  - Coluna da direita: número grande "1/6" com "etapas"; "Líderes" com o link "Ranking" e "O ranking aparece aqui depois da primeira etapa com resultado."; "Etapas encerradas 1" com a linha "1ª etapa · Beira-Mar / 17/10" e um "+" para abrir.
- **No celular:** "+ Adicionar etapa" e "…" ficam embaixo do título; situação e a linha de resumo em duas linhas; as abas rolam de lado (aparecem Resumo, Etapas, Ranking, "Pendênci…"); a coluna da direita desce para depois de Pendências.
- **Cliques:**
  - "+ Adicionar etapa" → aba Etapas com a janela "Adicionar etapa" aberta.
  - "Ver etapas" → aba Etapas (06.4). "Ranking" (em Líderes) → aba Ranking (06.5).
  - "+" de uma etapa encerrada abre embaixo o pódio de cada categoria ("Campeão: …", "Vice: …"), ou "Nenhuma colocação lançada nesta etapa.".
  - Com próxima etapa marcada, o card mostra "Inscrever atleta" e "Abrir a etapa" (ver 06.11).
  - "…" abre: "Temporada anterior", "Próxima temporada" (quando existem), "Encerrar temporada", "Nova temporada" e "Excluir liga" (vermelho). Excluir pergunta "Excluir Liga Velloo de Verão?" com "A liga sai agora para todas as arenas: ranking, etapas e calendário somem do painel, do app e da página pública. Fica na lixeira por 7 dias e dá para recuperar em “ligas excluídas”, na lista de ligas." Ao excluir: "Liga excluída. Dá para recuperar em "ligas excluídas", na lista de ligas, por 7 dias."
- **Estados capturados:**
- **Observações:**
  - Com pendências, cada uma vira uma linha com botão ("Responder", "Ver etapas" etc.). Em liga de outra arena aparece na direita o bloco "Da sua arena" ("Sua arena ainda não sedia nenhuma etapa desta liga." ou os números das suas etapas). Não capturado.
  - Liga apagada ou endereço errado: "Liga não encontrada" com "Ela pode ter sido excluída. As ligas excluídas ficam 7 dias na lixeira da lista." e "Ver as ligas". Carregando: "Carregando...".
  - **Não bate:** "Etapas encerradas 1" e a aba Ranking tem pontos (06.5), mas "Líderes" diz que o ranking ainda não apareceu.

### 06.4 Liga · Etapas
![Etapas (computador)](06-ligas/04-liga-etapas-desktop.jpg)
![Etapas (celular)](06-ligas/04-liga-etapas-mobile.jpg)

- **Rota:** `/leagues/:id?tab=stages`
- **Como se chega:** aba "Etapas" da liga; "Ver etapas" do Resumo; criar uma liga nova cai aqui.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga com o link ciano "Ver calendário", o botão ciano "+ Adicionar etapa" e "…".
  - Faixa bege com texto laranja: "A liga dizia 6 etapas previstas e a lista tem 2. Adicione as que faltam para o app mostrar o calendário completo e o "Etapa X de 6"."
  - Card branco com uma linha por etapa: número ("1ª"), nome e sede com data, peso ("1,0×"), situação e ação:
    - "1ª · Beira-Mar · Clube Beira-Mar · 17/10 · 1,0× · ● Pontos lançados (cinza) · Ver resultado".
    - "2ª · Sol Nascente · Arena Sol Nascente · 17/10 · 1,0× · ● Sem torneio (laranja) · Detalhes".
  - Faixa bege no pé: "Etapa que já aconteceu fora do Velloo (Letzplay, planilha)? Cadastrar e lançar a classificação." (o fim é link sublinhado).
- **No celular:** "Ver calendário", "+ Adicionar etapa" e "…" ficam embaixo do título; cada etapa quebra em duas linhas, com a situação e a ação embaixo.
- **Cliques:**
  - "Ver calendário" abre o calendário da liga por cima da página (card para o Instagram e link de cada etapa).
  - "+ Adicionar etapa" abre a janela "Adicionar etapa" ("Escolha de onde vem o torneio desta etapa."): "Criar o torneio agora", "Usar um torneio que já existe" ou "Etapa que já aconteceu"; campos de nome, datas, sede, peso, "Patrocínio", "Observações para a sede" e "Esta etapa pontua diferente da tabela da liga". Ao salvar: "Etapa criada." / "Etapa atualizada.".
  - Linha da etapa (ou "Ver resultado" / "Detalhes") abre o cartão da etapa embaixo da linha; a ação vira "Fechar". Conforme a situação, a ação muda para "Abrir" (torneio), "Pontuação", "Lançar resultado", "Escolher sede", "Adicionar rodada" ou "Revisar" (correção pedida).
  - "Cadastrar e lançar a classificação" abre "Etapa já realizada" ("Nome da etapa", "Data", "Categorias jogadas", botões "Cancelar" e "Cadastrar e lançar"). Ao salvar: "Etapa cadastrada. Lance a classificação de cada categoria."
- **Estados capturados:** só a lista fechada. Nenhuma janela foi capturada.
- **Observações:**
  - Sem etapas: "Nenhuma etapa ainda" com "Adicione as etapas da temporada (nome, datas, sede e peso). A etapa da sua arena vira torneio com um clique." (na liga de outra arena: "A arena criadora ainda não publicou as etapas.").
  - Situações possíveis da etapa: "Pontos lançados", "Em andamento", "Correção pedida", "Esperando a sede", "Planejada", "Sem categorias", e a etiqueta "Etapa externa" para a que veio de fora.
  - **Não bate:** as duas etapas estão em outras arenas (Clube Beira-Mar e Arena Sol Nascente), mas o cabeçalho diz "1 sede" e a aba Arenas (06.8) mostra só a Arena Pé na Areia, com "1 etapa". As duas etapas têm a mesma data, 17/10.

### 06.5 Liga · Ranking
![Ranking da liga (computador)](06-ligas/05-liga-ranking-desktop.jpg)
![Ranking da liga (celular)](06-ligas/05-liga-ranking-mobile.jpg)

- **Rota:** `/leagues/:id?tab=ranking`
- **Como se chega:** aba "Ranking" da liga; link "Ranking" em Líderes no Resumo.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga com um botão quadrado de baixar (seta para baixo, "Exportar ranking"), "Importar ranking" (branco, seta para cima), o botão ciano "Gerar card do ranking" e "…".
  - Pílulas das categorias: "Masculino B" (marcada), "Masculino C", "Masculino D", "Masculino E", "Feminino B", "Feminino C", "Feminino D", "Feminino E".
  - Linha cinza "Contam as 4 melhores de 2. Desempate: mais etapas vencidas · confronto direto · melhor colocação." e, à direita, o link "Ver jogos e sequência".
  - Tabela branca "#", "Atleta", "1ª", "Total": 1 Felipe Barros 100, 2 Mateus Costa 100, 3 Otávio Martins 75, 4 Gustavo Rocha 75, 5 Igor Pires 50, 6 Caio Prado 50, 7 Daniel Rocha 50, 8 Henrique Castro 50. Cada atleta com bolinha de iniciais ciano clara; total em negrito.
  - Rolando (página inteira): card "Subidas e descidas" com "Prévia. Aplicado no encerramento da temporada, junto com o congelamento do ranking." e "Ninguém atingiu o critério de subida ou descida ainda."
- **No celular:** os botões do cabeçalho quebram em duas linhas; as pílulas de categoria rolam de lado; a tabela mostra só "#" e "Atleta".
- **Cliques:**
  - Pílula troca a categoria. "Ver jogos e sequência" troca as colunas por partidas, vitórias–derrotas, sequência atual e maior sequência ("Vitórias – Derrotas", "Seq. atual", "Maior seq.", "Pontos"); o link vira "Ver pontos por etapa".
  - Linha do atleta abre a gaveta do atleta na liga (pontos por etapa, histórico); dali o dono vai à ficha dele em Atletas (06.7).
  - Baixar → planilha do ranking ("O ranking ainda não tem ninguém para exportar." quando vazio). "Importar ranking" → a mesma janela de importação de 06.1, já presa nesta liga ("Pontos de antes da liga entrar no Velloo."). "Gerar card do ranking" → cards para Instagram.
- **Estados capturados:**
  - Página inteira: [celular](06-ligas/05-liga-ranking-inteira-mobile.jpg) — a tabela e "Subidas e descidas". No celular, a barra de baixo aparece no meio da imagem, por cima das linhas 4 e 5 (efeito da captura rolada).
- **Observações:**
  - Ranking vazio: "O ranking ainda está vazio" com "A etapa vinculada pontua sozinha quando cada categoria do torneio fecha o pódio. Etapa já realizada fora do Velloo é lançada em Etapas; o ranking que já rodava em outro sistema entra por Importar ranking." Categoria sem ninguém: "Ninguém pontuou nesta categoria ainda."
  - **Possível bug:** "Contam as 4 melhores de 2" (descartar 4 de 2 etapas não faz sentido; ver 06.10).
  - **Possível bug (celular):** as colunas "1ª" e "Total" não aparecem; no celular não se vê o ponto de ninguém.
  - Felipe Barros e Mateus Costa (dupla campeã) aparecem em 1º e 2º com os mesmos 100 pontos.

### 06.6 Liga · Pendências
![Pendências (computador)](06-ligas/06-liga-pendencias-desktop.jpg)
![Pendências (celular)](06-ligas/06-liga-pendencias-mobile.jpg)

- **Rota:** `/leagues/:id?tab=notifications`
- **Como se chega:** aba "Pendências" da liga (com o número de pendências ao lado do nome quando há alguma).
- **O que aparece:** cabeçalho da liga só com "…"; no centro, desenho de quadra ciano claro, "Nada esperando você" e "Só entra aqui o que trava alguma coisa: pagamento das etapas, categoria nova, correção de resultado encerrado, entrada de arena e penalidade pendente."
- **No celular:** as abas rolam até "Pendências"; o resto igual.
- **Cliques (quando há pendências, não capturado):** pagamentos das etapas agrupados por etapa (marcar pagamento); pedidos "Aprovar etapa", "Aprovar categoria", "Aprovar correção" com "Recusar"/"Aprovar" ("Aprovado. Ficou registrado no histórico." / "Recusado. Ficou registrado no histórico."); atletas repetidos com "Juntar" ou ocultar; botões que levam a Etapas, Ranking ou à ficha do atleta.
- **Estados capturados:** só o vazio.
- **Observações:** carregando: "Carregando…".

### 06.7 Liga · Atletas
![Atletas (computador)](06-ligas/07-liga-atletas-desktop.jpg)
![Atletas (celular)](06-ligas/07-liga-atletas-mobile.jpg)

- **Rota:** `/leagues/:id?tab=athletes` (aceita `&minEtapas=N`)
- **Como se chega:** aba "Atletas" da liga; vindo da gaveta do atleta no Ranking ou de uma pendência, abre já a ficha da pessoa.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga só com "…".
  - Linha de ferramentas: "8 atletas com ponto na temporada", pílula "Sem telefone (7)", botão de borda ciano "Atualizar pendências" (setas girando) e a busca "Buscar atleta".
  - Caixa "Qualquer nº de etapas" e o botão de borda ciano "Imprimir listas" (impressora).
  - Tabela: "Atleta", "Categorias", "Etapas", "Telefone", "Pontos", "Situação" e uma lixeira por linha. Linhas: Felipe Barros (etiqueta "Masculino B 1º"), 1, "Adicionar WhatsApp" (link ciano), 100, "Regular"; Mateus Costa ("2º", 100); Gustavo Rocha ("4º", "Com WhatsApp" em verde, 75); Otávio Martins ("3º", 75); Daniel Rocha ("7º", 50); Henrique Castro ("8º", 50); Igor Pires ("5º", 50); Caio Prado ("6º", 50).
- **No celular:** ferramentas empilhadas; cada atleta vira um cartão com "ATLETA:" e "CATEGORIAS:" e um botão "+" que abre o resto (etapas, telefone, pontos, situação).
- **Cliques:**
  - "Sem telefone (7)" filtra só quem não tem WhatsApp. A caixa de etapas filtra por mínimo ("Pelo menos 1 etapa"…). A busca filtra por nome.
  - "Atualizar pendências" tenta ligar os nomes às contas do app ("Nenhum nome novo casou com segurança. Ligue os que faltam pela ficha." quando nada muda).
  - "Imprimir listas" abre as listas para imprimir ("Permita pop-ups para imprimir as listas." se o navegador bloquear).
  - Linha → ficha do atleta (WhatsApp, ligar à conta do app, juntar atletas, punições e ajustes de ponto, anotação). Salvar WhatsApp: "WhatsApp salvo. Achamos a conta do atleta no app e ligamos ao ranking." ou "WhatsApp salvo. O atleta virou cliente da arena e é ligado à conta quando entrar no app."
  - Lixeira → "Excluir atleta da liga": "Felipe Barros sai do ranking com os 100 pontos da temporada, e quem está abaixo sobe. Os resultados das etapas continuam gravados." ("Excluir"); depois "Felipe Barros saiu da liga.".
- **Estados capturados:**
  - Página inteira: [celular](06-ligas/07-liga-atletas-inteira-mobile.jpg) — os 8 atletas.
- **Observações:** sem atletas: "Nenhum atleta com ponto ainda" com "Os atletas aparecem aqui quando a primeira etapa tiver resultado lançado, ou quando você importar o ranking de outro sistema na aba Ranking." Situações que podem aparecer: "Anuidade em aberto", "Abaixo do mínimo". A caixa "Todas as categorias" só aparece com mais de uma categoria com atleta.

### 06.8 Liga · Arenas
![Arenas (computador)](06-ligas/08-liga-arenas-desktop.jpg)
![Arenas (celular)](06-ligas/08-liga-arenas-mobile.jpg)

- **Rota:** `/leagues/:id?tab=members`
- **Como se chega:** aba "Arenas" da liga.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga com o link ciano "Gerar novo link", o botão branco "Copiar link de convite" (corrente) e "…".
  - Linha cinza: "Link de convite: sem validade · 0 uso(s) · entrada direta. O link só leva ao pedido de entrada; quem vira sede, e com quais poderes, você decide."
  - Card da arena: "Arena Pé na Areia", "1 etapa", "Organizadora", "Tudo", bolinha verde "Ativa".
  - Faixa bege: "Nenhuma outra arena entrou ainda. Copie o link de convite e mande para a arena."
  - Card "Permissões padrão de uma sede nova" com interruptores: "Criar etapa" (ligado), "Editar etapa publicada" (ligado), "Lançar resultado" (ligado), "Corrigir resultado de etapa encerrada" (desligado), "Definir valor de inscrição" (ligado), "Propor nova categoria" (ligado), "Convidar outra arena" (desligado), "Ver inscritos de etapas de outras sedes" (desligado).
  - Faixa bege no pé: "Arena que sai mantém os pontos já lançados; as etapas futuras dela caem do calendário e voltam para você redistribuir."
- **No celular:** "Gerar novo link" e "Copiar link de convite" numa linha, "…" embaixo; o card da arena quebra em duas linhas.
- **Cliques:**
  - "Copiar link de convite" copia o endereço `/leagues/join/<código>` e o botão vira "Link copiado" por 2 segundos.
  - "Gerar novo link" abre "Gerar novo link de convite": "Validade do link" ("7 dias", "30 dias", "Sem validade"), "Limite de usos", "Entrada precisa da minha aprovação", e "O link anterior deixa de valer." Botões "Cancelar" e "Gerar link" ("Novo link de convite gerado.").
  - Cada interruptor salva na hora: "Permissão padrão salva. Vale para a próxima sede que entrar."
  - Pedido de arena aparece como "<arena> pediu para entrar." com aceitar/recusar ("<arena> entrou na liga." / "Pedido recusado."). Arena participante tem "Permissões de <arena>" ("Salvar permissões") e remover ("<arena> saiu da liga. Os pontos lançados ficam.").
- **Estados capturados:**
  - Página inteira: [celular](06-ligas/08-liga-arenas-inteira-mobile.jpg) — até a nota do pé.
- **Observações:** link vencido: "O link de convite venceu ou esgotou: gere um novo." (o botão de copiar fica desligado). Liga só da arena: "Liga só da sua arena: não há convite nem outras sedes. Para abrir a liga a outras arenas, mude o tipo em Configurações." Nenhum desses capturado.

### 06.9 Liga · Financeiro
![Financeiro da liga (computador)](06-ligas/09-liga-financeiro-desktop.jpg)
![Financeiro da liga (celular)](06-ligas/09-liga-financeiro-mobile.jpg)

- **Rota:** `/leagues/:id?tab=finance`
- **Como se chega:** aba "Financeiro" da liga.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga só com "…".
  - Três números grandes: "R$ 0" "inscrições das etapas", "R$ 0" "pago nas suas etapas", "0" "inscrições pagas".
  - Aviso laranja claro com triângulo: "**As anuidades não carregaram.** Isto não quer dizer que ninguém pagou. Se continuar, fale com o suporte do Velloo." e o botão "Tentar de novo".
  - Card "Por sede" ("Cada sede define o valor da inscrição"): tabela "Sede", "Etapas", "Inscrições", "Fica com a sede", com a linha "Arena Pé na Areia (sua) · 1ª · — · —" e a nota "Cada sede recebe na própria conta. Extrato, nota fiscal e chargeback são da sede; a liga não movimenta o dinheiro dela."
  - Card "Reembolso" com o link "Editar regra": "Desistência · Integral até 7 dias antes" e "Etapa cancelada pela sede · Devolve 100%".
- **No celular:** os números quebram em 2 + 1; "Tentar de novo" desce para baixo do texto; a tabela "Por sede" fica cortada à direita.
- **Cliques:** "Tentar de novo" recarrega as anuidades. "Editar regra" → Configurações, seção "Cancelamento e reembolso" (06.10).
- **Estados capturados:**
  - Página inteira: [celular](06-ligas/09-liga-financeiro-inteira-mobile.jpg).
- **Observações:**
  - O aviso de anuidade é um erro de carga da captura: o servidor de teste não respondeu as anuidades. Sem esse erro, uma liga sem anuidade mostra "Esta liga não cobra anuidade." com "Configurar anuidade"; com anuidade, o card "Anuidades" com a lista de atletas, filtros e ações "Receber", "Isentar", "Já devolvi" e "Desfazer".
  - Sem etapas: "Nenhuma etapa na liga ainda. Vincule os torneios em Etapas para as inscrições aparecerem aqui." Erro geral: "Não foi possível carregar o financeiro da liga." com "Tentar de novo".
  - A tabela "Por sede" mostra só a Arena Pé na Areia com a 1ª etapa, mas a 1ª etapa foi no Clube Beira-Mar (06.4).

### 06.10 Liga · Configurações
![Configurações da liga (computador)](06-ligas/10-liga-configuracoes-desktop.jpg)
![Configurações da liga (celular)](06-ligas/10-liga-configuracoes-mobile.jpg)

- **Rota:** `/leagues/:id?tab=config`
- **Como se chega:** aba "Configurações" da liga (só a arena organizadora vê esta aba); "Editar regra" do Financeiro; "Continuar" de uma liga em rascunho.
- **O que aparece (de cima para baixo):**
  - Cabeçalho da liga com o botão ciano "Salvar" e "…".
  - À esquerda, o índice das seções: "Como pontua", "Descarte e mínimo", "Desempate", "Formatos que contam", "W.O. e desistência", "Subida e descida", "Atleta em mais de um nível", "Categorias", "Etapa final (Masters)", "Ao encerrar", "Anuidade", "Inscrição das etapas", "Cancelamento e reembolso", "Sedes e convite", "Temporada e premiação", "Patrocínio, cor e logo", "Regulamento", "Histórico e fim de temporada".
  - Aviso bege com "i": "Parâmetros travados desde o primeiro jogo. Mudar categorias, pontuação, descarte ou desempate ainda é possível, mas fica registrado no histórico e recalcula o ranking."
  - Card "Como pontua": faixa laranja clara "A pontuação desta liga era por colocação (1º, 2º, 3º, 5º…). Ela aparece aqui convertida em fases: confira os valores antes de salvar."; tabela "Fase", "Quem recebe", "Pontos por atleta" com lixeira: "Campeão · Quem venceu a final. · 1 dupla · 2 atletas · 100", "Vice · Quem perdeu a final. · 75", "Semifinal · Quem perdeu na semifinal. · 2 duplas · 4 atletas · 50", "Fase de grupos · Todo mundo que não passou da fase de grupos. · Todas as duplas que saíram no grupo · 25"; link "+ Adicionar fase" e a explicação "Os dois atletas da dupla recebem os pontos da fase em que a dupla parou…".
  - Rolando (página inteira), na ordem: "Categoria que formou grupo único" ("Vale como a fase" marcado / "Pontuação própria", com as fichas "1º Campeão 100", "2º Vice 75", "3º e 4º Semifinal 50", "5º ao 8º Quartas 25", "9º ao 16º Fase de grupos 25"); "Por participar" 0; "Como a liga pontua" "Uma tabela para todas as categorias"; interruptor "A chave de consolação pontua" (desligado); pesos "Etapa normal 1,0", "Major 1,5", "Final (Masters) 2,0". Card "Descarte e mínimo": "Contam as 4 melhores de 2" e "Sem mínimo". Card "Desempate": fichas numeradas "1 Mais etapas vencidas", "2 Confronto direto", "3 Melhor colocação" e "Mais etapas jogadas" (desmarcada). "Formatos que contam": "Todos os formatos" / "Só os que eu marcar". "W.O. e desistência": "W.O. vale na etapa" 0, "W.O. desconta do ranking" 0, interruptor "Quem dá W.O. fica fora da etapa seguinte". "Subida e descida": "Termina no top 3", "Ninguém desce", "Mantém 70%", "Sugere e eu confirmo". "Atleta em mais de um nível": "Pontua em todos os níveis que jogar" e "Conta como 1" / "Conta separado". "Categorias": "Cada torneio decide", "Não pontua, o torneio roda normal", "Só a organizadora", o montador "Montar outra categoria" (Tipo, Gênero, Classificação, "Nome personalizado", botão "Falta escolher: Tipo") e "8 categorias na liga" com "Ordenar degraus pelo nível" e uma linha por categoria (Masculino B a E, Feminino B a E; "Duplas · Masculino", "Pontua em todas as etapas", "Igual a todas", "Ajustar" e "×"). Depois "Etapa final (Masters)" ("A temporada termina com uma etapa final"…).
- **No celular:** o índice vira uma nuvem de links acima do aviso; "Salvar" e "…" ficam embaixo do título.
- **Cliques:**
  - Link do índice rola até a seção.
  - "Salvar" grava tudo ("Liga atualizada."). Mudança de anuidade pede confirmação ("Começar a cobrar anuidade?", "Mudar a anuidade?" ou "Parar de cobrar anuidade?", botão "Salvar a liga"). Erro: "Não foi possível salvar a liga. Tente de novo."
  - "Ajustar" de uma categoria abre a pontuação própria dela; "×" tira a categoria.
- **Estados capturados:**
  - Página inteira: [computador](06-ligas/10-liga-configuracoes-inteira-desktop.jpg) · [celular](06-ligas/10-liga-configuracoes-inteira-mobile.jpg). A do computador para no começo de "Etapa final (Masters)": as seções "Ao encerrar" até "Histórico e fim de temporada" não aparecem em nenhuma imagem.
- **Observações:**
  - **Possível bug:** a caixa "Descarte" oferece "Contam as 1 melhores de 2" até "Contam as 10 melhores de 2", e a liga está em "Contam as 4 melhores de 2" (mais etapas contadas do que existem). O mínimo de etapas também vai até 10. Arquivo: `pages/leagues/LeagueSettingsForm.jsx` (opções de descarte) e `pages/leagues/leagueFormState.js` (a regra "O descarte conta N etapas, mas a temporada tem M." só é conferida na criação).
  - A tabela de fases não tem "Quartas", mas a ficha do grupo único mostra "5º ao 8º Quartas 25" e o Resumo da Nova liga fala em "Quartas 25".
  - Mensagens de erro conhecidas ao salvar: "Adicione ao menos uma fase na pontuação da liga.", "Dê um nome a todas as categorias antes de salvar.", "A consolação pontua, mas a tabela dela está vazia: adicione uma fase ou desligue a consolação."

### 06.11 Liga com etapa em andamento (Liga Pé na Areia)
![Liga Pé na Areia (computador)](06-ligas/11-liga-da-arena-desktop.jpg)
![Liga Pé na Areia (celular)](06-ligas/11-liga-da-arena-mobile.jpg)

- **Rota:** `/leagues/:id` (Resumo da segunda liga)
- **Como se chega:** Ligas (06.1) → card "Liga Pé na Areia".
- **O que aparece (de cima para baixo):**
  - Cabeçalho: "‹ Ligas", "Liga Pé na Areia", "Em andamento", "Você organiza · 1 sede · 0 de 1 etapas", "+ Adicionar etapa" e "…". As mesmas oito abas, com Resumo aceso.
  - Card petróleo "Próxima etapa": "1ª etapa · Arena Pé na Areia", "20 a 21/12 · em andamento · 4 inscrições em 1 categoria", botão branco "Inscrever atleta" e botão ciano "Abrir a etapa".
  - "Pendências" com "Nada esperando você."
  - Direita: "0/1" "etapas" e "Líderes" ("Ranking") com "O ranking aparece aqui depois da primeira etapa com resultado." Não tem "Etapas encerradas".
- **No celular:** os botões do card petróleo ficam embaixo do texto; a coluna da direita desce.
- **Cliques:**
  - "Abrir a etapa" → o torneio da etapa (`/tournaments/:id`, área Torneios).
  - "Inscrever atleta" abre "Inscrever atleta · <etapa>" (com mais de uma etapa aberta, antes pergunta "Inscrever atleta em qual etapa?").
  - O resto igual ao Resumo (06.3).
- **Estados capturados:**
- **Observações:**
  - A captura era para mostrar a liga vista por uma arena participante, mas os dados dão a Arena Pé na Areia como organizadora ("Você organiza" e aba Configurações visível). A visão de sede convidada não tem imagem: nela some a aba Configurações, o "…" perde "Encerrar temporada", "Nova temporada" e "Excluir liga", e o Resumo ganha o bloco "Da sua arena".
  - O card da lista diz "0 de 1 etapa" e o cabeçalho "0 de 1 etapas" (plural errado no cabeçalho).

### 06.12 Convite para liga (entrar na liga)
![Convite para liga (computador)](06-ligas/12-entrar-na-liga-desktop.jpg)
![Convite para liga (celular)](06-ligas/12-entrar-na-liga-mobile.jpg)

- **Rota:** `/leagues/join/:code` (na captura, `/leagues/join/VERAO26`)
- **Como se chega:** pelo link de convite que a arena organizadora copia na aba Arenas (06.8) e manda para outra arena. Quem abre precisa estar logado no painel.
- **O que aparece (convite válido, liga "Circuito Litoral de Beach Tennis"):**
  - Título "Convite para liga" e, embaixo, "Participe da liga e adicione os seus torneios como etapas." Sem "‹ voltar" e sem abas de seção.
  - Card branco centralizado: ícone de troféu num círculo, o nome "Circuito Litoral de Beach Tennis", "Organizada por **Clube Beira-Mar**", a linha "Beach Tennis · 6 etapas · 4 arenas", a descrição "Seis etapas de janeiro a junho, uma em cada arena. Ranking somado no fim da temporada.".
  - Caixa "Regulamento" com "Pontuação por colocação em cada etapa; valem as 5 melhores." (e "Abrir o regulamento (PDF)" quando há arquivo).
  - Nota: "A entrada passa pela aprovação da arena criadora. Aceita, sua arena vira sede: adiciona os próprios torneios como etapas e só gerencia o que adicionar."
  - Botões "Agora não" (borda) e "Pedir entrada" (ciano).
- **No celular:** título e card em largura total, botões um ao lado do outro no fim do card; barra de baixo com Competições.
- **Cliques:**
  - "Pedir entrada" envia o pedido (o botão vira "Enviando…"). Resposta pendente: "Pedido enviado. A arena criadora precisa aprovar." e volta para Ligas. Sem aprovação (convite de entrada direta, botão "Entrar na liga"): "Você entrou na liga." e abre a liga. Erro: "Não foi possível entrar na liga. Tente de novo."
  - "Agora não" → Ligas (06.1).
- **Estados capturados:** só o convite válido (imagens acima). Sem imagem, o convite que não vale: card com troféu, "Convite inválido", "Este convite não existe mais ou o código está incorreto." e o botão ciano "Voltar para Ligas".
- **Observações (estados sem imagem):**
  - Carregando: "Carregando convite…".
  - Convite que não vale mais: "Esta liga é só da arena criadora e não aceita outras sedes.", "Este link de convite venceu. Peça um novo à arena criadora.", "Este link de convite atingiu o limite de usos." (ou "Este convite não vale mais."), com "Voltar para Ligas".
  - Pedido já feito: "Seu pedido de entrada está esperando a aprovação da arena criadora." com "Voltar para Ligas".
  - Já participa ou é a dona: "Você já participa desta liga." / "Você já é a arena dona desta liga." com "Abrir liga".

## 07 · Competições · Rankings

A aba **Rankings** da seção Competições: a lista com o **Ranking geral da arena** (calculado sozinho com todas as partidas da arena) e os rankings que a arena cria. "Criar ranking" mostra dez modelos em três famílias; cada família abre um formulário próprio: **Corrida** (e Defesa de pontos) soma pontos de torneios; **Todos contra todos** (e Sorteio, Super 4, Rei/Rainha da quadra) tem rodadas de jogos; **Escada** (e Troca de posição, Pirâmide, Desafio) tem desafios entre posições. Cada ranking criado tem sua página com "Gerar card" para Instagram e o menu "…". O "‹" do topo volta para "Rankings" nas páginas de ranking e para "Criar ranking" nos formulários.

### 07.1 Rankings (lista)
![Rankings (computador)](07-rankings/01-rankings-desktop.jpg)
![Rankings (celular)](07-rankings/01-rankings-mobile.jpg)

- **Rota:** `/rankings`
- **Como se chega:** barra de cima → "Competições" → aba "Rankings"; "‹ Rankings" de qualquer página de ranking.
- **O que aparece (de cima para baixo):**
  - "Competições", a busca com "⌘K" e o botão ciano "+ Criar ranking". Abas "Torneios 31", "Ligas 5", "Rankings 8" (acesa).
  - Faixa branca larga "Ranking geral da arena": troféu num quadrado ciano claro, "32 jogadores · 608 partidas", os dois líderes ("Masculino · Caio Almeida · 355 pts" e "Feminino · Beatriz Ferreira · 49 pts", com bolinha de inicial) e o botão "Gerar card".
  - Grade de cards (três por linha). Cada card: tipo em ciano com ícone ("Todos contra todos", "Escada", "Corrida"), "…" no canto, nome, esporte e número de pessoas, uma linha de situação, o líder ("Na frente" + nome + pontos ou posição) e o rodapé com situação e botão. Na captura:
    - "Pontos corridos de verão" · "Beach Tennis · 8 jogadores" · "Rodada 3 de 7 · 24/11/2026 a 11/01/2027" · "Na frente Mateus Costa 9 pts" · vermelho "2 jogos para decidir" · "Decidir".
    - "Escada de dezembro" · "Beach Tennis · 12 jogadores" · "2 desafios abertos · Desde 01/12" · "Na frente Bruno Lima 1º" · vermelho "1 desafio para decidir" · "Decidir".
    - "Circuito Feminino B 2026" (Corrida) · "Beach Tennis · 11 jogadores" · "Feminino B · 01/01 a 31/12" · "Na frente Bia Ferreira 1.250 pts" · verde "Em andamento" · "Gerar card".
    - "RANKING DE DUPLAS MISTAS DA ARENA DE VERÃO 2026/2027" (Todos contra todos) · "Padel · 1 dupla" · "11 vagas sobrando" · "Nenhum jogo ainda" · ciano "Inscrição aberta no app".
    - "Escada de duplas" · "Pickleball" · "Sem data para acabar" · "Ninguém na escada ainda" · ciano "Começa em 04/01".
    - "Escada de duplas do padel" · "Padel · 9 duplas" · "Sem desafio aberto" · "Na frente Fernanda Costa / Diego Martins 1º" (duas bolinhas) · "Em andamento" · "Gerar card".
    - "Somatório das etapas" (Corrida) · "Masculino A, Masculino B e mais 2" · "Ninguém pontuou ainda" · cinza "Rascunho".
    - "Pontos corridos de inverno" (card apagado, encerrado) · "Tênis · 24 jogadores" · "23 rodadas · 01/06 a 31/08" · "Terminou na frente Fernanda Costa 12.345,5 pts" · "Encerrado" · "Gerar card".
- **No celular:** "+ Criar ranking" embaixo da busca; a faixa do ranking geral empilha os líderes e põe "Gerar card" em largura total; um card por linha.
- **Cliques:**
  - "Ranking geral da arena" (nome) → 07.2; "Gerar card" da faixa → 07.2 já rolada até os cards.
  - Card ou nome → a página do ranking (Corrida 07.3, Todos contra todos 07.6/07.7, Escada 07.9). "Decidir" → a mesma página, onde ficam os jogos para decidir. "Gerar card" → a página do ranking com os cards abertos.
  - "…" do card: "Editar" (abre o formulário do tipo), "Gerar card" (quando o botão do pé é "Decidir") e, só em Corrida, "Excluir" (vermelho). Excluir pergunta "Excluir o ranking "<nome>"?" com "Os torneios e os jogos continuam. Só esta classificação some, aqui e no app." ("Excluir ranking" / "Manter ranking"); depois "Ranking excluído.".
  - "+ Criar ranking" → 07.3.
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/01-rankings-inteira-desktop.jpg) · [celular](07-rankings/01-rankings-inteira-mobile.jpg) — os oito cards.
  - Tema escuro: [computador](07-rankings/01-rankings-escuro-desktop.jpg) · [celular](07-rankings/01-rankings-escuro-mobile.jpg).
- **Observações:**
  - Carregando: "Carregando os rankings…". Sem rankings criados: "Nenhum ranking criado ainda" com "Some os pontos dos torneios da arena numa Corrida ou monte um ranking por jogos, como Todos contra todos e Escada." Sem partidas na arena, a faixa geral diz "Calculado a partir das partidas dos torneios da sua arena." (ou "Contando os pontos…").
  - **Não bate:** "Pontos corridos de verão" diz "Na frente Mateus Costa 9 pts", mas a tabela dele (07.6) tem Gustavo Rocha em 1º com 6 pts e Mateus em 5º com 3 pts. "Escada de dezembro" diz "Na frente Bruno Lima 1º", mas a escada (07.9) tem Mateus Costa em 1º. A faixa geral diz "32 jogadores", a página (07.2) abre com "24 jogadores" (provável: a faixa soma todos os gêneros e a página abre no Masculino).
  - "Pontos corridos de janeiro" (07.7) não aparece nesta lista.
  - Ponto com casa decimal ("12.345,5 pts") e nome todo em maiúsculas vêm dos dados do servidor de teste.

### 07.2 Ranking geral da arena
![Ranking geral (computador)](07-rankings/02-ranking-geral-desktop.jpg)
![Ranking geral (celular)](07-rankings/02-ranking-geral-mobile.jpg)

- **Rota:** `/rankings/general` (com `?card=1` rola direto até os cards)
- **Como se chega:** Rankings (07.1) → faixa "Ranking geral da arena" ou o "Gerar card" dela.
- **O que aparece (de cima para baixo):**
  - "‹ Rankings", "Ranking geral da arena" e, à direita, o botão branco "Gerar card".
  - Linha cinza: "Todas as partidas registradas na Arena Pé na Areia · atualizado há 5 h · **3 pts por vitória, 1 por derrota** · ver regras" (o "atualizado" é um botão que recarrega; "ver regras" é link sublinhado).
  - Pílulas "Masculino" (marcada), "Feminino", "Atividade geral".
  - Filtros: "Categoria" ("Todas"; opções "Feminino Open", "Livre", "Masculino B", "Masculino C", "Masculino Open"), "Esporte" ("Todos", Beach Tennis, Padel, Tênis, Pickleball), "Período" ("Temporada (regras)", "Este ano", "Últimos 90 dias", "Últimos 30 dias", "Desde o início"), "Torneio" ("Todos" e a lista de torneios da arena), "Mín. partidas" (0) e, ao lado, "24 jogadores · 608 partidas".
  - Pódio em três cards: no meio, mais alto, troféu amarelo, "1º lugar", "Caio Almeida", "355 pts", "95V · 70D · 58%"; à esquerda troféu cinza "2º Bruno Lima 337 pts 88V · 73D · 55%"; à direita troféu laranja "3º Felipe Martins 326 pts 80V · 86D · 48%". As fotos são o logo "velloo" num círculo bege.
  - Card "Classificação completa" ("24 jogadores · Var. desde Super 8 Padel duplas sorteadas"): colunas "#", "Var.", "Jogador", "Partidas", "Vitórias – Derrotas", "Seq. atual", "Maior seq.", "Pontos". 1º a 3º com a posição em pílula amarela, cinza e laranja; "Var." com "=", "▲ 2" verde ou "▼ 1" vermelho; vitórias em verde; pontos em ciano. Vai até "24º Leo Ramos 58".
  - À direita, card "Cards para Instagram": "Usa o recorte dos filtros: Masculino · todas as categorias · Temporada"; "Tipo de card" ("Top N" marcado, "Atleta", "Campeões" apagado); caixa bege "Para o card de Campeões, escolha o torneio:" com "Torneio dos campeões" ("Escolher torneio"); "Top" (3, **5**, 10); "Formato" (**Story**, Feed, 1:1); "Patrocinadores" ("Nenhum ainda. Os logos vão embaixo de todo card." e link "Adicionar"); a prévia do card (foto de praia escura, "Arena Pé na Areia", "Ranking Masculino", "Top 5 · Temporada", três medalhas com iniciais "BL", "CA", "FM", 4º Enzo Moura e 5º Diego Martins, "velloo CLUB" e "Ranking ao vivo no app Velloo"); botão de borda "Baixar imagem"; "Postar no Instagram" com os botões ciano "Story" e "Feed"; e "Publicar no Velloo".
  - No pé: faixa "Regras de pontuação" com "+".
- **No celular:** filtros em duas colunas; o pódio vira cards empilhados (1º primeiro); a tabela vira cartões com "#:", "VAR.:" e "+" para abrir; o card do Instagram desce para depois da tabela.
- **Cliques:**
  - Pílulas e filtros mudam a tabela e o recorte do card. "Atividade geral" mistura gêneros e níveis (serve para ver quem mais joga).
  - "Gerar card" rola a página até "Cards para Instagram" (estado capturado).
  - "Baixar imagem" baixa o PNG ("Imagem baixada."). "Story"/"Feed" baixam no tamanho certo e explicam: "Imagem do Story baixada (1080 × 1920). No celular, abra o Instagram, toque em + › Story e escolha a imagem." / "Imagem do Feed baixada (1080 × 1350). No Instagram, toque em + › Publicação e escolha a imagem." "Publicar no Velloo" abre a nova publicação do Social com a imagem e o texto "Ranking Masculino · …: Caio Almeida na frente. Confira sua posição no app Velloo."
  - "Campeões" fica ativo depois de escolher o torneio ("Esse torneio ainda não tem campeão decidido. Escolha outro:" se ainda não tem).
  - "ver regras" / "Regras de pontuação" abre as regras em três passos ("Pontuação": vitória, derrota, "Bônus por sequência de vitórias", "Peso por nível do adversário", "Pontuar pela diferença de nível"; "Temporada"; "Visibilidade": "Visível para todos os jogadores", "Incluir jogadores avulsos"). Ao salvar: "Regras salvas. Ranking recalculado."
- **Estados capturados:**
  - [Gerar card](07-rankings/02-ranking-geral-gerar-card-desktop.jpg) · [celular](07-rankings/02-ranking-geral-gerar-card-mobile.jpg) — a página rolada com o pódio no topo e o card "Cards para Instagram" à vista (no celular, o card ocupa a tela, com a prévia começando embaixo).
  - Página inteira: [computador](07-rankings/02-ranking-geral-inteira-desktop.jpg) · [celular](07-rankings/02-ranking-geral-inteira-mobile.jpg) — a tabela até o 24º, a prévia do card com "Baixar imagem", "Story", "Feed", "Publicar no Velloo" e "Regras de pontuação".
- **Observações:**
  - Sem jogador no recorte: "Nenhum jogador classificado neste recorte."; arena sem partidas: "Ainda não há partidas finalizadas para gerar ranking."; carregando: "Carregando ranking…".
  - Erros das regras: "Pontos por vitória ou derrota não podem ser negativos.", "A data de fim deve ser posterior à de início.", "Falha ao salvar regras do ranking".
  - **Possível bug (visual):** a falta de foto aparece como o logo "velloo" em todos os jogadores, em vez das iniciais usadas no resto do painel.
  - O Feminino tem só 49 pts na liderança (Beatriz Ferreira), contra 355 no Masculino; a aba Feminino não foi capturada.

### 07.3 Criar ranking
![Criar ranking (computador)](07-rankings/03-criar-ranking-desktop.jpg)
![Criar ranking (celular)](07-rankings/03-criar-ranking-mobile.jpg)

- **Rota:** `/rankings/new`
- **Como se chega:** Rankings (07.1) → "+ Criar ranking"; também pelo "+ Criar" da barra de cima.
- **O que aparece (de cima para baixo):**
  - "‹ Rankings", "Criar ranking", "Escolha como os jogadores ganham pontos ou posições." e, à direita, os passos "1 Modelo · 2 Regras · 3 Categorias" (o 1 em negrito).
  - "Por torneios · Pontos pela colocação em torneios.": "Corrida" (marcada, ciano claro com check, "Os pontos de cada torneio vão somando na temporada.") e "Defesa de pontos" ("Como na ATP: no ano seguinte, defende os pontos de cada etapa.").
  - "Por jogos · pontos · Cada jogo dá pontos a quem vence e a quem perde.": "Desafio" ("Os próprios jogadores se desafiam pelo app."), "Sorteio" ("Cada rodada sorteia os jogos, sem repetir confrontos."), "Todos contra todos" ("Cada um joga contra todos, rodada a rodada."), "Super 4" ("4 jogadores de nível parecido, 3 jogos de duplas trocando parceiro."), "Rei / Rainha da quadra" ("Parceiros e adversários sempre diferentes, sem repetir.").
  - "Por jogos · posição · Quem vence sobe de lugar; não há pontos.": "Escada" ("Quem vence assume o lugar do derrotado, que cai uma posição."), "Troca de posição" ("Vencedor e derrotado trocam de lugar."), "Pirâmide" ("Desafia quem está à esquerda ou na fileira de cima.").
  - À direita, card de explicação do modelo marcado: "Por torneios", "Corrida", "Os jogadores disputam torneios que valem pontos. Ao encerrar cada torneio, a classificação é atualizada com os pontos da colocação.", caixa bege "Exemplo · Campeão na etapa 1 (+200) e vice na etapa 2 (+120) = 320 pontos." e a tabelinha "Jogos valem por · torneios", "Classificação muda · ao encerrar cada torneio", "Bom para · circuitos e ligas".
  - Rodapé: link "Cancelar" e botão ciano "Continuar com Corrida →".
- **No celular:** um modelo por linha; o card de explicação desce para o fim (ver página inteira).
- **Cliques:**
  - Tocar num modelo marca e troca a explicação; o botão vira "Continuar com <modelo>".
  - "Continuar com …" abre o formulário da família: Corrida e Defesa de pontos → Nova corrida (07.5); Sorteio, Todos contra todos, Super 4, Rei / Rainha da quadra → Novo Todos contra todos (07.8); Desafio, Escada, Troca de posição, Pirâmide → Nova escada (07.10). Modelo que não é o padrão da família vai com `?model=` no endereço.
  - "Cancelar" volta para Rankings.
- **Estados capturados:**
  - Página inteira: [celular](07-rankings/03-criar-ranking-inteira-mobile.jpg).
- **Observações:** "Desafio" está em "Por jogos · pontos", mas abre o formulário de Escada (é um modelo de desafio entre posições com pontos).

### 07.4 Corrida (Circuito Feminino B 2026)
![Corrida (computador)](07-rankings/04-corrida-desktop.jpg)
![Corrida (celular)](07-rankings/04-corrida-mobile.jpg)

- **Rota:** `/rankings/custom/:id` (abas com `?tab=tournaments` e `?tab=rules`)
- **Como se chega:** Rankings (07.1) → card "Circuito Feminino B 2026"; criar uma Corrida nova cai aqui na aba Torneios.
- **O que aparece (de cima para baixo):**
  - "‹ Rankings", "Circuito Feminino B 2026", "Corrida · por partida nos torneios · Beach Tennis · 2 torneios · 46 partidas"; à direita "Gerar card" e "…".
  - Abas com ícone: "Classificação" (acesa), "Torneios 2", "Regras".
  - "Por vitória: vitória 3, derrota 1".
  - Pílulas de gênero com contagem: "Todos 11" (marcada), "Masculino 0", "Feminino 11".
  - Pódio: "1º lugar Bia Ferreira 1250 pts 59V · 13D · 82%" no meio; "2º Camila Reis 1180 pts 59V · 14D · 81%"; "3º Marina Alves 1110 pts 59V · 15D · 80%".
  - "Classificação completa" ("11 jogadores"): "#", "Jogador", "Partidas", "Vitórias – Derrotas", "Maior seq.", "Pontos", de Bia Ferreira (72 partidas, 1250) a Helena Cardoso (68, 550).
- **No celular:** "Gerar card" e "…" embaixo do título; as abas cortam "Regras" na borda; pódio empilhado; a tabela vira cartões com "#:", "JOGADOR:" e "+".
- **Cliques:**
  - Aba "Torneios": os torneios do ranking, cada um com "…" ("Mudar peso", "Mudar etapa" na Defesa de pontos, "Tirar do ranking"). Peso: "Os pontos deste torneio são multiplicados por este número. 1 = normal; 2 = vale o dobro. Até 10." ("Peso de <torneio> salvo."). Sem torneio: "Nenhum torneio neste ranking ainda".
  - Aba "Regras": as regras do ranking.
  - "Gerar card" abre os cards para Instagram deste ranking.
  - "…": "Gerar card" (fora da Classificação), "Editar regras" (abre `/rankings/custom/:id/edit`, o mesmo formulário de 07.5), "Publicar ranking" (rascunho, na aba Torneios), "Exportar ranking" e "Excluir ranking".
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/04-corrida-inteira-desktop.jpg) · [celular](07-rankings/04-corrida-inteira-mobile.jpg) — as 11 jogadoras. No celular, a barra de baixo aparece no meio da imagem (efeito da captura rolada).
- **Observações:**
  - **Não bate:** com "vitória 3, derrota 1", Bia (59V, 13D) teria 190 pontos, não 1250. O subtítulo diz "46 partidas", mas cada jogadora tem de 66 a 76 partidas.
  - Pontos sem separador de milhar aqui ("1250") e com separador na lista ("1.250 pts").
  - Possível bug (visual): mesma foto-logo "velloo" no lugar da foto de cada jogadora.

### 07.5 Nova corrida
![Nova corrida (computador)](07-rankings/05-nova-corrida-desktop.jpg)
![Nova corrida (celular)](07-rankings/05-nova-corrida-mobile.jpg)

- **Rota:** `/rankings/custom/new` (Defesa de pontos: `?model=defense`; edição: `/rankings/custom/:id/edit`)
- **Como se chega:** Criar ranking (07.3) → "Corrida" ou "Defesa de pontos" → "Continuar com …"; "Editar"/"Editar regras" de uma Corrida.
- **O que aparece (de cima para baixo):**
  - "‹ Criar ranking", "Novo ranking · Corrida", "Junte torneios da arena com a sua regra de pontos. Nasce como rascunho."
  - Faixa de passos: "1 Configure → 2 Crie ou vincule torneios → 3 Pontos entram sozinhos".
  - Card "O que entra": "Nome *" ("Ex.: Circuito Masculino 2026"); "Esporte" (Beach Tennis marcado em ciano, Padel, Tênis, Pickleball); "Categorias que valem" com a explicação "O mesmo montador da criação de torneio: o nome sai igual ao do torneio, e é por ele que os pontos entram. Sem nenhuma, valem todas as categorias.", o link "Todas as categorias, numa classificação só por categoria jogada" e o montador "Montar categoria" (1 Tipo: Simples/Duplas/Equipes; 2 Gênero: Masculino/Feminino/Misto/Livre; 3 Classificação: Nenhuma/Nível/Open/Idade/Sub; "Vai se chamar · Escolha acima", "Nome personalizado", botão cinza "Falta escolher: Tipo").
  - Rolando (página inteira): "Gêneros" ("Um ranking por gênero" / "Somar num ranking só"); "Formato" (Duplas, Simples); "Período" ("Contínuo", "Temporada" marcado, "Datas específicas", com "Temporada 2026 · 01/01 a 31/12. Na virada, o ranking fecha e uma nova temporada começa zerada."). Card "Torneios": "Automático" (marcado, "Todo torneio de Beach Tennis da arena, nas categorias e no período escolhidos") / "Escolher a dedo", e "Nenhum torneio da arena entra com essas categorias e esse período." Card "Pontuação": "Por colocação nos torneios" / "Por partida nos torneios", "Por fase alcançada" / "Fase + vitórias", "Modelo pronto" ("Escala da liga (1.500)" marcado, "Padrão Velloo", "Do zero"), tabela "Pontos por fase" (Campeão 1500, Vice 1100, Semifinal 850, Quartas 650, Oitavas 450, Fase de grupos 100, "+ Adicionar fase"), "Categoria que formou grupo único", "Pontos só por participar" 0, "Bônus · + Adicionar bônus de invicto", "Formatos que contam" ("Só os que eu marcar", com "Todos contra todos" e "Mata-mata" marcados e "Peso 1"). Card "Classificação": "Descartar piores resultados", "Exigir mínimo de participações", "Desempate, nesta ordem" (1 Mais títulos, 2 Confronto direto, 3 Saldo de games, 4 Pontos na última etapa, com setas e "×") e "Adicionar: + Mais vitórias · + Mais torneios jogados · + Games vencidos · + Melhor colocação isolada". Card "Quem vê": "No app dos atletas" / "Só no painel", "Fica em rascunho até você clicar em Publicar ranking.", "Só uma lista de atletas entra no ranking", "Notas internas (opcional)" ("Não aparecem para o atleta.").
  - Rodapé: "Cancelar", "Salvar rascunho" e o botão ciano "✓ Publicar ranking".
  - À direita, card "Prévia" com a etiqueta laranja "RASCUNHO": "Todas as categorias · Temporada · 0 torneios · por fase", "Ninguém pontua ainda com essas escolhas." e "Calculado com as etapas já disputadas. Muda na hora quando você altera pontos, pesos ou descarte."
- **No celular:** a faixa de passos fica vertical; esportes quebram em duas linhas; a Prévia desce para o fim.
- **Cliques:**
  - "Salvar rascunho" e "Publicar ranking" conferem: sem nome, "Dê um nome ao ranking."; em "Datas específicas" sem datas, "Escolha o início e o fim do período.". Mensagens: "Rascunho salvo.", "Ranking publicado no app." ou "Ranking publicado no painel." Ranking novo segue para a aba Torneios dele (passo 2). Erro: "Não foi possível salvar o ranking."
  - "Somar num ranking só" só liga com categorias de 2 gêneros ou mais ("Escolha 2 ou mais gêneros para poder somar (ex.: Masculino + Misto).").
  - "Cancelar" volta para Criar ranking.
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/05-nova-corrida-inteira-desktop.jpg) · [celular](07-rankings/05-nova-corrida-inteira-mobile.jpg).
- **Observações:** na tabela de fases a "Fase de grupos" vale 100, mas a ficha do grupo único mostra "9º ao 16º Oitavas 450" (o grupo único usa a fase equivalente, não a Fase de grupos).

### 07.6 Todos contra todos (Pontos corridos de verão)
![Pontos corridos (computador)](07-rankings/06-pontos-corridos-desktop.jpg)
![Pontos corridos (celular)](07-rankings/06-pontos-corridos-mobile.jpg)

- **Rota:** `/rankings/round-robin/:id`
- **Como se chega:** Rankings (07.1) → card "Pontos corridos de verão" ou "Decidir"; criar um Todos contra todos cai aqui.
- **O que aparece (de cima para baixo):**
  - "‹ Rankings", "Pontos corridos de verão"; à direita "Gerar card" e "…". Bolinha verde "Rodada 3 de 7" e "Todos contra todos · Beach Tennis · 8 jogadores · 24/11/2026 a 11/01/2027".
  - Regras numa linha: "Só ida · Jogos de 1 set · 3 por vitória · 1 por derrota · 0 por W.O. · Os jogadores lançam o resultado".
  - Card "Para decidir 2": "Mateus Costa x Fernanda Costa" com vermelho "Prazo vencido" e "O prazo acabou em seg, 07 de dez sem placar."; "Diego Martins x Marina Alves" com "Placar contestado" e "Os jogadores não concordam com o placar."; cada um com o botão "Decidir".
  - Card "Tabela": "#", "Jogador", "Pontos", "Jogos", "Vitórias", "Derrotas", "W.O.", "Saldo de sets", "Saldo de games". 1º Gustavo Rocha 6, 2º Bruno Lima 6, 3º Camila Reis 4, 4º Bia Ferreira 4, 5º Mateus Costa 3, 6º Fernanda Costa 2, 7º Diego Martins 1, 8º Marina Alves 0.
  - Card "Rodadas": setas "‹" "›" e a caixa "Rodada 3 (atual)"; "Jogar até seg, 14 de dez"; jogos: "Mateus Costa x Marina Alves 6/4 · Esperando a confirmação" (laranja) com "Conferir"; "Fernanda Costa x **Camila Reis** 3/6 · Encerrado" (verde, vencedora em negrito) com "Corrigir"; "Diego Martins x Bia Ferreira · Para jogar" e "Bruno Lima x Gustavo Rocha · Para jogar" com "Lançar".
  - Card "Participantes 8": os oito nomes em três colunas, cada um com "×".
- **No celular:** "Gerar card" e "…" embaixo do título; "Decidir" em largura total; a tabela fica com "#", "Jogador" e "Pontos", e embaixo do nome "2V · 0D · saldo +6".
- **Cliques:**
  - "Decidir", "Conferir", "Corrigir" e "Lançar" abrem a janela do jogo ("Rodada 3"), com os modos "Placar", "W.O." ("Quem venceu por W.O.?") e "Não jogado" ("Ninguém pontua neste jogo."). Quando os jogadores já lançaram: "Os jogadores lançaram 6/4 e falta o adversário confirmar." com confirmar. Mensagens: "Placar salvo.", "Placar confirmado.", "W.O. salvo.", "Jogo marcado como não jogado.", "Jogo reaberto." Erro: "Não deu para salvar o resultado. Tente de novo."
  - Setas e caixa trocam a rodada mostrada.
  - "×" de um participante pergunta "Tirar <nome> do ranking?" ("Saiu do ranking.").
  - "…": "Editar", "Encerrar ranking" ("Encerrar "<nome>"?"; "Ranking encerrado."), "Excluir ranking" ("Ranking excluído."). Com rodada pronta aparece "Abrir próxima rodada" (com jogos pendentes, pergunta "Abrir a próxima rodada mesmo assim?").
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/06-pontos-corridos-inteira-desktop.jpg) · [celular](07-rankings/06-pontos-corridos-inteira-mobile.jpg).
- **Observações:**
  - Sem placar nenhum: "Nenhum jogo com resultado ainda" com "A tabela aparece com o primeiro placar." Quando há folgas desiguais aparece "A ordem é por pontos por jogo, para quem folgou mais não ficar para trás."
  - **Não bate:** a data simulada é 21/12, mas a rodada 3 ("Jogar até seg, 14 de dez") segue como atual com dois jogos "Para jogar" sem aviso de prazo vencido. O card da lista põe Mateus Costa na frente com 9 pts (ver 07.1).

### 07.7 Todos contra todos montando a lista (Pontos corridos de janeiro)
![Montando a lista (computador)](07-rankings/07-pontos-corridos-montando-desktop.jpg)
![Montando a lista (celular)](07-rankings/07-pontos-corridos-montando-mobile.jpg)

- **Rota:** `/rankings/round-robin/:id` (ranking criado e ainda não começado)
- **Como se chega:** criar um Todos contra todos (07.8) com "A arena escolhe" cai aqui; depois, pelo card dele na lista.
- **O que aparece (de cima para baixo):**
  - "‹ Rankings", "Pontos corridos de janeiro"; à direita o botão ciano "✓ Começar" e "…". Bolinha ciano "Montando a lista" e "Todos contra todos · Beach Tennis · 6 jogadores".
  - "Só ida · Jogos de 1 set · 3 por vitória · 1 por derrota · 0 por W.O. · Os jogadores lançam o resultado".
  - Faixa bege com "i": "5 rodadas · 15 jogos, até 12/01/2027. Depois de começar, a lista fecha."
  - Card "Participantes 6": "A arena escolhe quem entra.", "Adicionar jogador" com a busca "Busque pelo nome ou @usuário" e os seis nomes (Mateus Costa, Bruno Lima, Gustavo Rocha, Bia Ferreira, Camila Reis, Marina Alves), cada um com "×".
- **No celular:** "Começar" e "…" embaixo do título; os participantes ficam numa coluna.
- **Cliques:**
  - "Começar" fecha a lista e abre a 1ª rodada: "Ranking começou. A 1ª rodada está aberta." A página passa a ter Para decidir, Tabela e Rodadas (como 07.6).
  - A busca adiciona jogador ("Entrou no ranking."); "×" tira.
- **Estados capturados:**
- **Observações:** lista vazia mostra "Ninguém na lista ainda.". Este ranking não aparece na lista de Rankings (07.1).

### 07.8 Novo Todos contra todos
![Novo Todos contra todos (computador)](07-rankings/08-novo-pontos-corridos-desktop.jpg)
![Novo Todos contra todos (celular)](07-rankings/08-novo-pontos-corridos-mobile.jpg)

- **Rota:** `/rankings/round-robin/new` (Sorteio, Super 4 e Rei / Rainha com `?model=`; edição: `/rankings/round-robin/:id/edit`)
- **Como se chega:** Criar ranking (07.3) → "Todos contra todos" (ou Sorteio, Super 4, Rei / Rainha da quadra) → "Continuar com …"; "Editar" de um ranking desse tipo.
- **O que aparece (de cima para baixo):**
  - "‹ Criar ranking", "Novo ranking · Todos contra todos".
  - Card "Ranking": "Nome" ("Ex.: Todos contra todos de verão"), "Esporte" (Beach Tennis marcado), "Quem joga" ("Individual" marcado / "Duplas fixas").
  - Card "Participantes": "Inscrição" com dois cards, "A arena escolhe" (marcado, "Só entra quem você colocar na lista.") e "Aberta no app" ("Quem quiser entra pelo app do jogador, enquanto houver vaga."); "Adicionar jogador" com a busca; "Puxar do ranking da arena" (campo 8 e botão "Puxar"), "Os primeiros do ranking de Beach Tennis que têm conta no Velloo."
  - Card "Período e rodadas": "Início (opcional)" ("Em branco, começa quando você tocar em Começar."), "Fim (opcional)" ("Em branco, sai da conta das rodadas."); "Turnos": "Só ida" (marcado, "Cada um joga uma vez contra cada adversário.") / "Ida e volta" ("Cada um joga duas vezes contra cada adversário."); "Prazo de cada rodada, em dias" 7 ("Prazo vencido sem placar espera a arena decidir.").
  - Card "Jogos e pontos": "Cada jogo" ("1 set" marcado, "Melhor de 3", "Melhor de 5"); "Pontos por vitória" 3, "Pontos por derrota" 1, "Pontos por W.O." 0; "Quem lança o resultado": "Os jogadores" (marcado, "Um lança no app e o adversário confirma. Se discordarem, a arena decide.") / "A arena" ("Só a arena lança, pelo painel ou pelo Velloo Club.").
  - Rodapé: "Cancelar" e o botão ciano "✓ Criar ranking".
  - À direita, card "Resumo": "Ranking · Falta o nome", "Participantes · Faltam pelo menos 3", "Rodadas · A conta sai da lista de participantes", "Jogos · Jogos de 1 set / 3 por vitória · 1 por derrota · 0 por W.O. / Os jogadores lançam o resultado".
- **No celular:** um card embaixo do outro; o Resumo desce para o fim.
- **Cliques:**
  - "Criar ranking" confere e mostra o primeiro problema: "Dê um nome ao ranking.", "Coloque pelo menos 3 jogadores, ou abra a inscrição no app.", "Esse modelo aceita até N. A lista tem M.", "O fim já passou.", "A vitória precisa valer mais que a derrota e que o W.O.". Ao criar: "Ranking criado." e abre a página do ranking (07.7). Edição: "Ranking atualizado.".
  - "Puxar" traz os N primeiros do ranking geral que têm conta no app.
  - "Cancelar" volta para Criar ranking.
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/08-novo-pontos-corridos-inteira-desktop.jpg) · [celular](07-rankings/08-novo-pontos-corridos-inteira-mobile.jpg).
- **Observações:** o campo Nome não tem asterisco de obrigatório (na Nova corrida tem). Aqui o "Puxar" não diz quantos têm conta; na Nova escada diz "(24 têm)".

### 07.9 Escada (Escada de dezembro)
![Escada (computador)](07-rankings/09-escada-desktop.jpg)
![Escada (celular)](07-rankings/09-escada-mobile.jpg)

- **Rota:** `/rankings/ladder/:id`
- **Como se chega:** Rankings (07.1) → card "Escada de dezembro" ou "Decidir"; criar uma escada cai aqui.
- **O que aparece (de cima para baixo):**
  - "‹ Rankings", "Escada de dezembro"; à direita "Gerar card" e "…". Bolinha verde "Em andamento" e "Escada · Beach Tennis · 12 jogadores · Desde 01/12".
  - Regras: "Desafio até 3 posições acima; quem vence assume a posição · 7 dias para jogar (recusar ou não jogar = W.O.) · 3 dias de proteção depois de jogar · o mesmo par só depois de 14 dias · os jogadores lançam o resultado".
  - Card "Desafios abertos 2": "Fernanda (7º) desafiou Marina (6º)" com vermelho "Placar contestado" e "Os jogadores não concordam com o placar." e o botão "Decidir"; "Gabriela (5º) desafiou Marina (4º)" com ciano "Jogar até sáb, 12 dez" e o botão "Lançar".
  - Card "A escada 12": "A arena escolhe quem entra. Quem entra vai para o fim.", "Adicionar jogador" com a busca, e a lista: 1º Mateus Costa "5V · 0D"; 2º Bruno Lima "4V · 1D"; 3º Gustavo Rocha "Protegido até 10/12" "3V · 2D"; 4º Bia Ferreira "Em desafio" "2V · 3D"; 5º Camila Reis "Em desafio" "1V · 4D"; 6º Marina Alves "Em desafio"; 7º Fernanda Costa "Em desafio"; 8º Diego Martins; 9º Paula Nunes; 10º Rafael Mello; 11º Carla Duarte; 12º Larissa Moura. Cada linha com "×" (apagado em quem está em desafio).
  - Card "Últimos resultados": "07/12 Rodrigo venceu Marina e assumiu a posição", "05/12 Bruno venceu Mateus por W.O. e assumiu a posição", "02/12 Henrique venceu Carla (decidido pela arena) e segurou a posição".
- **No celular:** "Gerar card" e "…" embaixo do título; "Decidir" e "Lançar" em largura total.
- **Cliques:**
  - "Decidir"/"Lançar" abrem "Resultado do desafio" ("Prazo: …"), com placar, W.O. ou não jogado. Mensagens: "Placar confirmado." ou "Resultado salvo.".
  - A busca põe o jogador no fim ("Entrou no fim da escada."). "×" pergunta "Tirar <nome> da escada?"; quem tem desafio aberto não sai ("Quem tem desafio aberto não sai até ele ser decidido").
  - "…": "Editar" e "Encerrar escada" ("Encerrar "Escada de dezembro"?").
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/09-escada-inteira-desktop.jpg) · [celular](07-rankings/09-escada-inteira-mobile.jpg).
- **Observações:**
  - No modelo Pirâmide, a lista vira "A pirâmide" ("Cada um desafia quem está à esquerda na mesma fileira ou qualquer um da fileira de cima."); no Desafio, "Os participantes" com "Tabela". Antes do primeiro desafio: "A ordem só muda antes do primeiro desafio." Nada disso capturado.
  - **Não bate:** "Gabriela (5º) desafiou Marina (4º)": não há Gabriela na escada, o 5º é Camila e o 4º é Bia, e Marina está em 6º. "Jogar até sáb, 12 dez" e "Protegido até 10/12" já passaram (hoje é 21/12) e não aparecem como vencidos. Os últimos resultados citam Rodrigo e Henrique, que não estão na escada. A lista (07.1) põe Bruno Lima na frente; aqui Mateus Costa é o 1º.

### 07.10 Nova escada
![Nova escada (computador)](07-rankings/10-nova-escada-desktop.jpg)
![Nova escada (celular)](07-rankings/10-nova-escada-mobile.jpg)

- **Rota:** `/rankings/ladder/new` (Troca de posição, Pirâmide e Desafio com `?model=`; edição: `/rankings/ladder/:id/edit`)
- **Como se chega:** Criar ranking (07.3) → "Escada" (ou Troca de posição, Pirâmide, Desafio) → "Continuar com …"; "Editar" de uma escada.
- **O que aparece (de cima para baixo):**
  - "‹ Criar ranking", "Novo ranking · Escada".
  - Card "Ranking": "Nome" ("Ex.: Escada de dezembro"); "Modelo" ("Escada" marcado, "Troca de posição", "Pirâmide", "Desafio") com "Quem desafia e vence assume a posição; o desafiado e quem estava entre os dois descem uma."; "Esporte"; "Quem joga" ("Individual" / "Duplas fixas").
  - Card "Participantes": "Inscrição" ("A arena escolhe" marcado / "Aberta no app"); "Ordem inicial" ("Pelo ranking da arena" marcado, "Pelo nível", "Sorteio", "Manual") com "Quem está melhor no ranking da arena começa na frente. Quem não está nele vai para o fim."; "Adicionar jogador"; "Puxar do ranking da arena" (16 e "Puxar"), "Os primeiros do ranking de Beach Tennis que têm conta no Velloo (24 têm)."
  - Card "Desafio": "Desafia até quantas posições acima" 3 ("Quem desafia e vence assume a posição."), "Prazo para jogar, em dias" 7 ("Recusou ou venceu o prazo: quem desafiou ganha por W.O."), "Dias de proteção depois de jogar" 3 ("Nesses dias ninguém desafia quem acabou de jogar. 0 = sem proteção."), "Ficou sem jogar, desce" ("Desligado"; "Com 30 dias sem jogar", "Com 45 dias sem jogar", "Com 60 dias sem jogar").
  - Card "Resultado": "Cada jogo" ("1 set" marcado, "Melhor de 3", "Melhor de 5") e "Quem lança o resultado" ("Os jogadores" marcado / "A arena").
  - Card "Período": "Início (opcional)" ("Em branco, os desafios já podem começar.") e "Fim (opcional)" ("Em branco, o ranking fica aberto até você encerrar.").
  - Rodapé: "Cancelar" e "✓ Criar ranking".
  - À direita, "Resumo": "Ranking · Falta o nome", "Participantes · Faltam pelo menos 2", "Desafio · Escada / Até 3 posições acima / 7 dias para jogar; venceu o prazo, W.O. / 3 dias de proteção", "Resultado · Jogos de 1 set / Os jogadores lançam o resultado", "Período · Sem data para acabar".
- **No celular:** os botões de modelo e esporte quebram em duas linhas; o Resumo desce para o fim.
- **Cliques:**
  - Trocar o "Modelo" muda a explicação e o título da página.
  - "Criar ranking" confere: "Dê um nome ao ranking.", "Coloque pelo menos 2 jogadores, ou abra a inscrição no app.", "A lista já tem N.", "O fim já passou.", "A vitória precisa valer mais que a derrota e que o W.O." (no modelo Desafio, que tem pontos). Ao criar: "Ranking criado." e abre a escada (07.9).
  - "Cancelar" volta para Criar ranking.
- **Estados capturados:**
  - Página inteira: [computador](07-rankings/10-nova-escada-inteira-desktop.jpg) · [celular](07-rankings/10-nova-escada-inteira-mobile.jpg).
- **Observações:** a frase do modelo Escada aqui ("o desafiado e quem estava entre os dois descem uma") é diferente da do card em Criar ranking ("Quem vence assume o lugar do derrotado, que cai uma posição.").

## 08 · Pessoas

A seção **Pessoas** junta tudo que é gente da arena: a lista de **Clientes** (com a ficha de cada um e o perfil do jogador no app), os **Planos** (mensalidades de quadra), as **Conversas** com os atletas, as **Avaliações** que eles deixaram e os **Cupons e campanhas** de desconto. Todas as telas têm o mesmo cabeçalho: o título "Pessoas" com o tracinho ciano embaixo, os botões da aba à direita e as cinco abas da seção, cada uma com ícone e, quando tem, um número cinza ao lado ("Clientes 24", "Planos 2", "Conversas 2", "Avaliações 5", "Cupons e campanhas"). A aba de cima "Pessoas" fica acesa (branca) na barra petróleo. A ficha de um cliente (08.2) e o perfil do jogador (08.3) não têm as abas: mostram o nome da pessoa como título e o link "‹ Clientes" para voltar. No celular, a seção abre pelo "Menu" da barra de baixo; as cinco abas viram uma faixa que rola para o lado (a aba aberta pode ficar cortada na borda).

### 08.1 Clientes
![Clientes (computador)](08-pessoas/01-clientes-desktop.jpg)
![Clientes (celular)](08-pessoas/01-clientes-mobile.jpg)

- **Rota:** `/clients` (aceita `?busca=nome` para abrir já filtrada)
- **Como se chega:** aba de cima "Pessoas" (abre direto aqui) ou aba "Clientes" dentro da seção. Também pelo "Abrir cadastro de cliente" do perfil do jogador quando a pessoa ainda não tem ficha.
- **O que aparece (de cima para baixo):**
  - Cabeçalho "Pessoas". À direita, um botão quadrado "•••" ("Mais ações dos clientes") e o botão ciano "+ Adicionar clientes".
  - As cinco abas, com "Clientes 24" acesa (sublinhado ciano, número num selinho ciano claro).
  - "Buscar": campo com lupa e o texto de exemplo "Nome, WhatsApp, @ ou cidade". Ao lado, os filtros em pílula bege: "Todos" (marcado, branco), "Com app", "Sem app", "WhatsApp a confirmar".
  - A linha de contagem: "24 clientes · 16 com o app · 0 com WhatsApp confirmado".
  - Um card branco com a tabela: colunas "Cliente", "WhatsApp", "Conta", "Última reserva", "Plano ou turma" e uma coluna sem título com "•••" em cada linha. Cada cliente tem um círculo ciano claro com as iniciais (ex.: "LA"), o nome em negrito e embaixo "desde 10/09/2026"; o WhatsApp no formato "(60) 99000-1100" com "não confirmado" em laranja escuro; a conta "App" (escuro) ou "Sem app" (cinza); e "—" nas duas últimas colunas. Na captura estão os 24 clientes, de Lucas Almeida a Julia Moura (veja a página inteira).
  - A bolinha do Vel no canto de baixo à direita.
- **No celular:** os botões "•••" e "+ Adicionar clientes" descem para baixo do título. A faixa de filtros corta "WhatsApp a co…" na borda. A tabela vira cartões: nome e "desde…" em cima, "•••" à direita, e embaixo as linhas "WhatsApp", "Conta", "Última reserva" e "Plano ou turma" com o valor à direita.
- **Cliques:**
  - Linha inteira ou nome → ficha do cliente (`/clients/:id`, 08.2).
  - "•••" da linha → "Abrir cadastro", "Editar" (janela de edição), "Conversar no WhatsApp", "Juntar com outro cadastro" (janela para juntar duplicados) e "Excluir cliente" (em vermelho). Excluir pede confirmação: "Excluir o cadastro de [nome]?", com "As reservas continuam na agenda, sem o vínculo com o cliente." e "Não dá para desfazer."; botões "Manter cadastro" e "Excluir cliente".
  - "•••" do cabeçalho → "Exportar CSV" (baixa nome, WhatsApp, email, cidade e estado) e "Importar planilha" (abre a importação).
  - "+ Adicionar clientes" → janela "Adicionar clientes" (estado abaixo).
  - Filtros e busca filtram a tabela na hora.
- **Estados capturados:**
  - [Adicionar clientes](08-pessoas/01-clientes-adicionar-desktop.jpg) · [celular](08-pessoas/01-clientes-adicionar-mobile.jpg): janela branca por cima da lista escurecida. Título "Adicionar clientes", subtítulo "Quanto menos você digitar, mais real fica o cadastro." e duas opções em cartão: "Importar contatos ou planilha" (ícone de download, "Contatos do celular pelo app do gestor, ou um CSV com nome e WhatsApp.") e "Cadastrar na mão" (lápis, "Nome e WhatsApp. O resto o atleta completa quando entrar no app."), esta já marcada em ciano claro com o check. Embaixo, "Voltar" e o botão ciano "Cadastrar na mão" (o texto do botão segue a opção marcada; com a outra vira "Importar planilha").
  - Tema escuro: [computador](08-pessoas/01-clientes-escuro-desktop.jpg) · [celular](08-pessoas/01-clientes-escuro-mobile.jpg). Página inteira: [computador](08-pessoas/01-clientes-inteira-desktop.jpg) · [celular](08-pessoas/01-clientes-inteira-mobile.jpg).
- **Observações:**
  - "Cadastrar na mão" abre a janela "Cadastrar na mão" ("O WhatsApp vem primeiro: é ele que liga o cadastro a uma pessoa de verdade."). Ela procura o número no Velloo ("Procurando o número no Velloo…"); se acha, mostra "Esse número já está no Velloo:" com o botão "Usar este cadastro"; se não, "Número novo no Velloo" e "Cadastrar cliente". Sem WhatsApp: "Sem WhatsApp não dá para cadastrar. Assim não nascem três Joões diferentes." Sem imagem.
  - Vazio (sem imagem): "Nenhum cliente ainda" / "Traga quem já joga na arena: pela planilha ou cadastrando o WhatsApp." com o botão "Adicionar clientes". Busca sem resultado: "Ninguém com essa busca" / "Confira o nome ou digite o WhatsApp com DDD.".
  - Com cadastros repetidos, aparece um aviso laranja "[n] cadastros repetidos:" com o botão "Revisar". Não aparece na captura.
  - Embaixo do nome, a origem troca o "desde…" quando existe: "cadastrado no balcão", "importado da planilha", "importado da liga" ou "inscrição em torneio".
  - Na captura todos os 24 estão "não confirmado" e sem última reserva nem plano, mas a ficha da Camila (08.2) mostra WhatsApp confirmado, 23 reservas e turma. Os dados da lista e da ficha vêm de lugares diferentes.

### 08.2 Cliente (ficha)
![Cliente (computador)](08-pessoas/02-cliente-desktop.jpg)
![Cliente (celular)](08-pessoas/02-cliente-mobile.jpg)

- **Rota:** `/clients/:id` (na captura, a ficha da Camila Reis)
- **Como se chega:** clique numa linha de Clientes (08.1), no "Abrir cadastro de cliente" do perfil do jogador (08.3) ou no nome de uma pessoa nas colunas do Social (09.1).
- **O que aparece (de cima para baixo):**
  - Link ciano "‹ Clientes" e o nome "Camila Reis" como título. À direita: "WhatsApp" (balão, branco), "•••" e o botão ciano "+ Reservar".
  - Coluna da esquerda: círculo grande ciano claro com "CR"; "@camila.reis · São Paulo, SP"; as linhas "WhatsApp (60) 99000-1103" com um check verde, "Conta App", "Cliente desde 10/09/2026" e "Email camila.reis@email.com".
  - "Na arena": "Reservas 23", "Gasto R$ 2.680", "Plano —", "Turma Beach tennis iniciante".
  - Coluna da direita, "Perfil no Velloo" com o link ciano "Ver no app →": quatro números grandes separados por traços, "38 jogos registrados", "63% de vitórias", "+10 saldo de games", "3 torneios"; e a barra de nível "Smasher · beach tennis" com "68% até Spinner" (barra ciano até dois terços).
  - "Jogos recentes": quatro linhas com um quadradinho "V" verde ou "D" vermelho, o jogo e o placar à direita: "Torneio de Natal BT · Final" (19/12 · Feminino B, 6/4 6/3), "Torneio de Natal BT · Semifinal" (7/5 6/2), "com Larissa contra Fernanda / Julia" (16/12, 4/6 6/3 10/8) e "com Bia contra Marina / Sofia" (12/12, 3/6 4/6, derrota).
  - "Publicações 4": quatro quadrados com foto e legenda branca no rodapé ("Jogo · Arena Pé na Areia", "Circuito Litoral", "Jogo · Arena Sol Nascente" num quadrado petróleo sem foto, e uma quadra de pickleball ao pôr do sol).
  - "Reservas" (veja a página inteira): tabela "Quando · Quadra · Valor · Status" com cinco reservas pagas, de "20/12, 19:00 · Quadra 1 - Areia · R$ 120,00 · Paga" até "23/11, 19:00", uma delas na "Quadra 2 - Areia coberta" por R$ 140,00. "Paga" vem com bolinha verde.
- **No celular:** os três botões descem para baixo do título; a coluna da esquerda vem inteira primeiro, e "Perfil no Velloo", jogos, publicações e reservas vêm depois, um embaixo do outro.
- **Cliques:**
  - "WhatsApp" abre a conversa no WhatsApp. "+ Reservar" abre a Agenda já com o cliente (`/agenda?cliente=:id`).
  - "•••" → "Editar cadastro", "Conversar no WhatsApp", "Ligar", "Perfil completo do app" (08.3), "Juntar com outro cadastro" e "Excluir cliente" (mesma confirmação de 08.1; depois volta para a lista).
  - "Ver no app →" abre o perfil do jogador dentro do painel (`/players/:id`, 08.3), não o app.
  - Nome da turma → a turma em Aulas. Uma publicação abre o post numa janela por cima. Email abre o programa de email.
  - Com cobrança em aberto, aparece a linha "Faturas" com link (vermelho se atrasada) para Financeiro › Por cliente.
- **Estados capturados:**
  - Página inteira: [computador](08-pessoas/02-cliente-inteira-desktop.jpg) · [celular](08-pessoas/02-cliente-inteira-mobile.jpg).
- **Observações:**
  - Cliente sem app (sem imagem): no lugar de "Perfil no Velloo" vem um card "[nome] ainda não usa o Velloo" com "Sem o app, não dá para entrar em torneio pelo link nem receber aviso de jogo, e o WhatsApp fica sem confirmar. O convite leva 1 toque." e o botão "Convidar pelo WhatsApp" (sem WhatsApp: "Cadastre o WhatsApp dele para mandar o convite.").
  - Outros textos sem imagem: "Nenhuma reserva ainda" / "As reservas deste cliente aparecem aqui."; "Nenhum jogo registrado ainda."; "Nada publicado no app ainda."; "Não foi possível carregar o perfil do app." / "Os dados da arena continuam ao lado."; ficha que não existe: "Cliente não encontrado" / "O cadastro pode ter sido excluído ou juntado a outro.".
  - "Reservas 23" mas a tabela mostra só as cinco últimas. Gasto "R$ 2.680" aqui e "R$ 2.680,00" no perfil (08.3).
  - O WhatsApp aparece confirmado (check verde) aqui e "não confirmado" na lista (08.1).
  - O título do post "Revanche no vidro" (padel, Diego e Lucas contra Pedro e Gabriel) aparece entre as publicações da Camila sem que ela esteja no jogo.

### 08.3 Perfil do jogador
![Perfil do jogador (computador)](08-pessoas/03-perfil-do-jogador-desktop.jpg)
![Perfil do jogador (celular)](08-pessoas/03-perfil-do-jogador-mobile.jpg)

- **Rota:** `/players/:id` (id da conta no app; na captura, a Camila Reis)
- **Como se chega:** "Ver no app →" ou "Perfil completo do app" na ficha do cliente (08.2); clique no nome de um jogador em ranking, torneio, liga ou no Social. A aba "Clientes" fica acesa.
- **O que aparece (de cima para baixo):**
  - "‹ Clientes" (ou "‹ Voltar" quando veio de outra tela do painel), o nome "Camila Reis" e "@camila.reis · São Paulo, SP". À direita, o botão branco "Abrir cadastro de cliente".
  - Card de capa: faixa em degradê de petróleo para ciano, círculo bege grande com "C" sobreposto. Embaixo, os selos "Nível 3 · Smasher" (ciano), um selo bege vazio e "4 dias de sequência"; a barra de XP e as linhas "640 XP · faltam 160 para Spinner" e "86 seguidores · segue 54".
  - Faixa de números: "63% Aproveitamento" com cinco bolinhas (verde = vitória, vazia = derrota), "38 Jogos", "24 Vitórias", "+10 Saldo de games", "3º Ranking geral".
  - "Na sua arena": "Reservas 23", "Gasto em reservas R$ 2.680,00", "Última visita 20 de dez de 2026", "Próxima reserva —", "Cobranças em aberto" com o link ciano "1 cobrança · R$ 280,00", e "Turmas" com a pílula "Beach tennis iniciante".
  - "Torneios" ("3 torneios" à direita): "Open de Verão" (29 de dez de 2026 · Sua arena, Feminino B com Bia Ferreira, selo ciano "Em breve"), "Torneio de Natal BT" (19 de dez de 2026 · Sua arena, com Marina Alves, "Encerrado") e "Circuito Litoral" (Clube Beira-Mar, com Larissa Moura, "Encerrado"). Cada um com a inicial num quadradinho bege.
  - "Jogos recentes": tabela "Data ▾ · Competição · Com · Adversário · Placar · Resultado". As duas primeiras são do "Torneio de Natal BT" (link ciano, "Feminino B · Final" e "Semifinal"), contra "Bia / Sofia" e "Paula / Helena"; as outras duas são jogos sem competição. "Vitória" em verde, "Derrota" em vermelho.
  - "Publicações" (veja a página inteira): quatro cartões com foto, título, lugar, tempo, curtidas e comentários: "Jogo de fim de tarde com a Marina" (placar "2–0" no canto da foto, Arena Pé na Areia, 3 dias, 31, 6), "Primeiro título da temporada." (Circuito Litoral, 1 dia, 64, 12), "Revanche no vidro" (quadro petróleo "Diego e Lucas 2–1 Pedro e Gabriel", Arena Sol Nascente) e "Foto" (quadra azul de pickleball, Arena Pé na Areia).
- **No celular:** "Abrir cadastro de cliente" desce para baixo do nome; a faixa de números vira uma grade de duas colunas; o resto empilha.
- **Cliques:**
  - "Abrir cadastro de cliente" → ficha (08.2); se a pessoa ainda não é cliente, abre a lista filtrada pelo nome.
  - Link de cobrança → Financeiro › Por cliente (`/financial?aba=clients&cliente=…`), ou Cobranças. Pílula da turma → a turma. Torneio → a página do torneio (da arena) ou a página pública. Publicação → o post aberto numa janela.
  - Cabeçalho "Data" da tabela ordena.
- **Estados capturados:**
  - Página inteira: [computador](08-pessoas/03-perfil-do-jogador-inteira-desktop.jpg) · [celular](08-pessoas/03-perfil-do-jogador-inteira-mobile.jpg).
- **Observações:**
  - Textos sem imagem: "Carregando perfil…"; "Jogador não encontrado." / "A conta pode ter sido excluída no app."; "Ainda sem reservas nesta arena." / "Reservas, turmas e cobranças da pessoa aqui aparecem neste quadro."; "Nenhuma inscrição em torneio." / "Inscreva o jogador pela página do torneio."; "Sem publicações." / "O que o jogador postar no app aparece aqui.". Sem jogo nenhum, a faixa de números some.
  - O selo bege vazio ao lado do nível parece um selo de esporte sem texto (ver notas).
  - As bolinhas de aproveitamento (vitória, vitória, derrota, vitória, vitória) não batem com a ordem dos "Jogos recentes" (três vitórias e depois uma derrota).
  - O avatar aqui mostra só "C"; na ficha, "CR".

### 08.4 Planos
![Planos (computador)](08-pessoas/04-planos-desktop.jpg)
![Planos (celular)](08-pessoas/04-planos-mobile.jpg)

- **Rota:** `/plans`
- **Como se chega:** aba "Planos" em Pessoas.
- **O que aparece (de cima para baixo):**
  - Cabeçalho "Pessoas" com o botão ciano "+ Novo plano" e as abas, "Planos 2" acesa.
  - A frase "Planos são mensalidades de quadra: o cliente paga por mês e reserva dentro do limite."
  - Card branco com uma linha por plano: nome em negrito, regras embaixo em cinza, preço no meio, botão branco "Vender" e "•••":
    - "Mensal 4x": "4 reservas por mês · todas as quadras · 4 horas por mês, qualquer quadra." · "R$ 320 por mês".
    - "Mensal ilimitado": "Sem limite de reservas · todas as quadras · Sem limite de horas. Sujeito a disponibilidade." · "R$ 690 por mês".
- **No celular:** "+ Novo plano" desce para baixo do título; em cada plano o preço fica embaixo das regras, com "Vender" e "•••" ao lado.
- **Cliques:**
  - "+ Novo plano" → janela "Novo plano" (estado abaixo).
  - "Vender" → janela "Vender plano" (subtítulo "[plano] · [preço]"): escolher um ou mais clientes ("Nome do cliente", "Mais um cliente"; quem tem o app mostra "· tem o app"), "Começa", "Vence todo dia", "Forma de pagamento", "Cortesia" e "Valor mensal (R$)". Sem cliente: aviso "Escolha o cliente.".
  - "•••" → "Ver assinantes" (janela com "Assinantes ativos", "Receita recorrente" e a lista; vazia: "Ninguém assina este plano ainda" / "Venda o plano para um cliente e ele aparece aqui."), "Editar plano", "Copiar link de venda", "Desativar plano" (aviso "Plano desativado. Ele sai do link de venda.") ou "Ativar plano", e "Excluir plano".
- **Estados capturados:**
  - [Novo plano](08-pessoas/04-planos-novo-plano-desktop.jpg) · [celular](08-pessoas/04-planos-novo-plano-mobile.jpg): janela "Novo plano" em quatro passos numerados em bolinhas ciano. "1 Informações básicas": "Nome *" ("Ex.: Mensalidade Ouro") e "Descrição" ("Opcional"). "2 Preço e limites": "Mensalidade (R$) *", "Limite de agendamentos" ("Vazio = ilimitado") e "Período do limite" ("Por mês" / "Por semana"). "3 Quadras elegíveis": "Deixe tudo desmarcado para permitir todas as quadras." e as seis quadras em pílulas ("Quadra 1 - Areia" a "Quadra 6 - Pickleball"). "4 Status": "Ativo" (marcado) / "Inativo". No rodapé (fora da parte visível na captura do computador), o resumo "— · R$ 0/mês" e os botões "Cancelar" e "Criar plano".
- **Observações:**
  - Vazio (sem imagem): "Nenhum plano ainda" / "Crie um plano para vender mensalidades com limite de reservas.". Plano inativo mostra a bolinha "Inativo" na linha.
  - Avisos ao salvar: "Informe o nome do plano.", "Informe o valor da mensalidade.", "Plano criado." / "Plano atualizado.". Sem quadras cadastradas, o passo 3 diz "Nenhuma quadra cadastrada" / "Sem quadras, o plano vale para todas. Cadastre quadras em Quadras para restringir.".
  - Na lista de clientes (08.1) ninguém aparece com plano, embora haja dois planos.

### 08.5 Conversas
![Conversas (computador)](08-pessoas/05-conversas-desktop.jpg)
![Conversas (celular)](08-pessoas/05-conversas-mobile.jpg)

- **Rota:** `/chat`
- **Como se chega:** aba "Conversas" em Pessoas.
- **O que aparece (de cima para baixo):**
  - Cabeçalho "Pessoas" com o botão de contorno ciano "Atualizar" (setas girando) e as abas, "Conversas 2" acesa.
  - No computador, dois cards lado a lado:
    - Esquerda: "5 conversas · 3 não lidas", o campo "Buscar conversa…" e a lista. Cada linha tem um círculo bege com o logo "velloo" (foto de quem não tem foto), o nome, a hora e a última mensagem: "Rafael Mello 18:26 Consigo trocar minha reserva das 20h pra …" (selo ciano "2"), "Camila Reis 17:52 Obrigada! Até quarta 😊", "Diego Martins 16:55 Tem vaga no Open de Verão ainda?" (selo "1"), "Fernanda Costa 13:30 Vocês alugam raquete?", "Thiago Ramos Ontem Paguei o fixo de dezembro pelo Pix". A conversa aberta fica com fundo ciano claro e um traço ciano à esquerda.
    - Direita: a conversa do Rafael Mello aberta, com o nome no topo e um botão quadrado de atualizar. Balões brancos à esquerda (do atleta) e ciano à direita (da arena), cada um com a hora: "Boa tarde! Reservei a Quadra 1 às 20h pelo app" (18:18), "Oi, Rafael! Vi aqui, já confirmo pra você" (18:20, ciano), "Consigo trocar minha reserva das 20h pra 21h?" (18:25), "Se não der tudo bem" (18:26). Embaixo, o campo "Digite sua mensagem…" e o botão "Enviar" (apagado enquanto o campo está vazio).
- **No celular:** mostra só a lista; tocar numa conversa troca a lista pela conversa, com uma seta "‹" para voltar. "Atualizar" desce para baixo do título.
- **Cliques:**
  - Clicar numa conversa abre à direita (no celular, por cima da lista). "Atualizar" e o botão do topo da conversa recarregam.
  - "Enviar" manda a mensagem; o atleta recebe no celular. Erro: "Não foi possível enviar a mensagem. Tente de novo.".
  - Com a conversa aberta, as mensagens novas são marcadas como lidas depois de um instante; quando o atleta está escrevendo aparece "digitando…" e, na última mensagem da arena, "Lida".
- **Estados capturados:**
  - [Conversa aberta](08-pessoas/05-conversas-conversa-aberta-desktop.jpg) · [celular](08-pessoas/05-conversas-conversa-aberta-mobile.jpg): no computador é igual à tela base (a do Rafael já abre); no celular, a conversa do Rafael ocupa o card, com "‹", o nome e o botão de atualizar no topo.
- **Observações:**
  - Textos sem imagem: "Carregando conversas…"; vazio "Nenhuma conversa ainda" / "A conversa começa quando um jogador escreve para a arena pelo app Velloo. Você responde por aqui e ele recebe no celular."; busca sem resultado "Nenhuma conversa com esse nome" / "Confira a busca ou limpe o filtro."; lenta "As conversas estão demorando para carregar"; erro "Não deu para carregar as conversas"; nada escolhido "Selecione uma conversa para começar.".
  - A aba diz "Conversas 2" (conversas com mensagem nova) e o card diz "3 não lidas" (mensagens).
  - A conversa do Rafael está aberta mas continua com o selo "2" de não lidas na lista.
  - No tema escuro, o logo preto nos círculos dos avatares quase some.

### 08.6 Avaliações
![Avaliações (computador)](08-pessoas/06-avaliacoes-desktop.jpg)
![Avaliações (celular)](08-pessoas/06-avaliacoes-mobile.jpg)

- **Rota:** `/reviews`
- **Como se chega:** aba "Avaliações" em Pessoas.
- **O que aparece (de cima para baixo):**
  - Cabeçalho "Pessoas" (sem botão à direita) e as abas, "Avaliações 5" acesa.
  - Card de resumo: à esquerda, um quadro ciano claro com "4.6" grande, cinco estrelas amarelas e "5 avaliações"; à direita, barras amarelas por nota: "5★ 3", "4★ 2", "3★ 0", "2★ 0", "1★ 0".
  - Filtros em pílula: "Todas 5" (marcado, número em ciano), "5★ 3", "4★ 2", "3★ 0", "2★ 0", "1★ 0".
  - Card com as avaliações. Cada uma tem o logo "velloo" num círculo, o nome, as estrelas à direita e o comentário. À direita, dois botões quadrados: olho ("Ocultar avaliação") e lixeira ("Excluir avaliação").
    - "Camila Reis" (5 estrelas): "Quadras impecáveis e a areia sempre fofinha. Melhor arena da região!" com o quadro bege de borda ciano "Resposta da arena — Obrigado, Camila! Te esperamos na quarta." e o link "Editar resposta".
    - "Lucas Almeida" (5): "Reserva pelo app super fácil e o torneio de domingo foi muito bem organizado." com o link "Responder".
    - "Paula Nunes" (4): "Quadra boa, vestiário pode melhorar." com a resposta "Obrigado! Vestiário em reforma até janeiro.".
    - "Gustavo Rocha" (5): "Ambiente top e professores ótimos." e "Henrique Castro" (4): "Faltou iluminação na quadra 2 na sexta.", os dois com "Responder" (veja a página inteira).
- **No celular:** o "4.6" fica em cima e as barras embaixo; os filtros rolam para o lado. Na faixa de abas, "Clientes" sai da vista à esquerda e a aba aberta aparece só como a estrela, cortada na borda.
- **Cliques:**
  - "Responder" / "Editar resposta" abre um campo "Escreva uma resposta pública…" com "Publicar resposta". Avisos: "Resposta publicada." ou, com o campo vazio, "Resposta removida.".
  - Olho: "Avaliação ocultada." / "Avaliação reexibida."; a avaliação oculta ganha a bolinha "Oculta".
  - Lixeira: pergunta do navegador "Excluir esta avaliação?" e depois "Avaliação excluída.".
  - Filtros mostram só as notas escolhidas.
- **Estados capturados:**
  - Página inteira: [computador](08-pessoas/06-avaliacoes-inteira-desktop.jpg) · [celular](08-pessoas/06-avaliacoes-inteira-mobile.jpg).
- **Observações:**
  - Textos sem imagem: vazio "Nenhuma avaliação ainda" / "Elas chegam pelo app depois que o cliente joga na arena. Cada uma aparece aqui para você responder."; filtro vazio "Nenhuma avaliação com [n] estrelas" / "Troque o filtro para ver as outras."; erro "Não deu para carregar as avaliações"; avaliação sem texto "Sem comentário.".
  - A média 4.6 aparece com cinco estrelas cheias.

### 08.7 Cupons e campanhas
![Cupons e campanhas (computador)](08-pessoas/07-cupons-e-campanhas-desktop.jpg)
![Cupons e campanhas (celular)](08-pessoas/07-cupons-e-campanhas-mobile.jpg)

- **Rota:** `/coupons`
- **Como se chega:** aba "Cupons e campanhas" em Pessoas; botão "Criar cupom" do Social (09.1).
- **O que aparece (de cima para baixo):**
  - Cabeçalho "Pessoas" com os botões "+ Novo cupom" (branco) e "+ Nova campanha" (ciano), e as abas, "Cupons e campanhas" acesa (sem número).
  - Na captura a arena não tem nenhum: card branco com o desenho de uma quadra vista de cima em ciano, "Nenhum cupom ou campanha ainda" e "Cupom: o cliente digita o código na hora de reservar. Campanha: o desconto entra sozinho na reserva que vem do canal escolhido, como o app.", com os botões "+ Novo cupom" e "+ Nova campanha".
- **No celular:** os dois botões descem para baixo do título; o card vazio ocupa a largura.
- **Cliques:**
  - "+ Novo cupom" e "+ Nova campanha" (no cabeçalho ou no card) abrem as janelas abaixo.
  - Com cupons criados (sem imagem), aparece uma tabela "Cupom / campanha · Tipo · Valor · Uso · Vigência · Status · Ações", com o selo "Código" ou "Automática", filtros "Tudo / Cupons / Campanhas" e "Todos / Ativos / Inativos / Vencidos", e os botões de lápis ("Editar") e lixeira ("Excluir", com a pergunta "Excluir este cupom?" ou "Excluir esta campanha?").
- **Estados capturados:**
  - [Novo cupom](08-pessoas/07-cupons-e-campanhas-novo-cupom-desktop.jpg) · [celular](08-pessoas/07-cupons-e-campanhas-novo-cupom-mobile.jpg): janela "Novo cupom" em quatro passos. "1 Tipo de cupom": seis cartões, "Desconto %" (marcado em ciano claro, "Porcentagem fixa em qualquer reserva."), "Valor fixo" ("Desconto em reais aplicado uma vez."), "1ª reserva", "2ª reserva", "Progressivo" ("Desconto aumenta a cada X horas reservadas.") e "Fidelidade" ("A cada N reservas concluídas, 1 grátis."). "2 Código e valor": "Código *" ("Ex.: PROMO10"), "Desconto (%) *" e uma faixa ciano clara repetindo a explicação do tipo. "3 Onde vale": "Canal do agendamento" "Todos" (marcado) / "App" / "Site público" com "Vale no app, no site público e no balcão.", "Quadras (vazio = todas)" com as seis quadras, "Dias da semana (vazio = todos)" de "Seg" a "Dom", "Horário inicial" e "Horário final". "4 Limites e vigência": "Limite total de uso *", "Começa em" e "Vence em *" ("Escolha o dia"), e "Status" "Ativo" / "Inativo". Rodapé: "— · Desconto % · —", "Cancelar" e "Criar cupom".
  - [Nova campanha](08-pessoas/07-cupons-e-campanhas-nova-campanha-desktop.jpg) · [celular](08-pessoas/07-cupons-e-campanhas-nova-campanha-mobile.jpg): janela "Nova campanha". "1 Tipo de campanha": "Desconto %" (marcado, "Ex.: 10% de desconto em toda reserva feita pelo app."), "Preço diferenciado" ("Abate um valor fixo em reais em cada reserva.") e "Progressivo" ("Abate um valor a cada X horas reservadas."). "2 Nome e valor": "Nome da campanha *" ("Ex.: 10% pelo app") e "Desconto (%) *". "3 Onde vale": o canal já vem em "App", com "Vale só em reservas feitas pelo app."; quadras, dias e horários como no cupom. "4 Limites e vigência": "Limite de uso (0 = ilimitado)", "Começa em", "Termina em (opcional)" e "Status". Rodapé: "— · App · —", "Cancelar" e "Criar campanha".
- **Observações:**
  - O rótulo do valor muda com o tipo: "Desconto (R$)", "Desconto por bloco (R$)" (progressivo) ou "Reservas para 1 grátis" (fidelidade). Com "Site público", a frase vira "Vale só na página pública da arena (link/QR).".
  - Avisos: "Cupom criado." / "Campanha criada."; erro "Não foi possível salvar o cupom. Tente de novo.". Erro de carga: "Não deu para carregar os cupons e as campanhas".
  - Não há captura da lista com cupons (a arena de teste não tem nenhum).

## 09 · Social

O **Social** é o feed da arena dentro do painel: os posts dos atletas que marcaram a arena no app do Velloo e os que a própria arena publicou, com o que a arena pode fazer com cada um (responder, repostar, destacar, ocultar). Em volta do feed ficam as pessoas (quem espera resposta, quem mais vem, quem sumiu) e sugestões prontas para publicar (horários livres, cupom, ranking, chaves de torneio). É uma tela só, sem abas de seção. O botão "Nova publicação" abre o mesmo formulário que o "+ Criar" e outras telas usam para postar como arena.

### 09.1 Social (feed da arena)
![Social (computador)](09-social/01-social-desktop.jpg)
![Social (celular)](09-social/01-social-mobile.jpg)

- **Rota:** `/social` (`?publicar=1` abre já com a Nova publicação)
- **Como se chega:** aba de cima "Social"; no celular, pelo "Menu".
- **O que aparece (de cima para baixo):**
  - Título "Social" e o botão ciano "+ Nova publicação". Embaixo, três colunas.
  - **Coluna da esquerda** (pessoas):
    - "Esperando resposta" com o selo laranja "43": os três comentários mais recentes sem resposta, cada um com a inicial num círculo, o nome, "3 dias", o texto e "no post de Bruno Lima · Jogo · Arena Pé na Areia" ("Marina Alves: Que jogo! Bora de novo quinta?", "Gustavo Mello: Revanche garantida. Quinta 19h, mesma quadra.", "Camila Reis: Esse segundo set foi tenso demais."). Link ciano "Ver todos os 43".
    - "Frequentes": Camila Reis "11 dias no último mês", Lucas Almeida "9 dias…", Bruno Lima "8", Marina Alves "7", Diego Martins "6".
    - "Sumidos" (veja a página inteira): Henrique Castro "Veio há 39 dias", Rodrigo Freitas "Veio há 48 dias", Fernanda Costa "Veio há 54 dias", cada um com o link ciano "Chamar".
  - **Coluna do meio** (feed):
    - Filtros em pílula com contagem: "Atletas 9" (marcado, petróleo), "Tudo 9", "Sem resposta 9" (com bolinha laranja), "Torneios 1", "Jogos 7", "Da arena 0".
    - Os posts, cada um num card: inicial e nome do autor, dia, hora e lugar, selos de tipo e esporte (ex.: "JOGO" verde com estrela e "BEACH TENNIS" cinza), título e texto. O primeiro é do Bruno Lima, "qui, 17 dez · 20:05 · Arena Pé na Areia", "Jogo de fim de tarde com a Marina", "Último set foi no detalhe.". Por cima da foto (uma quadra de saibro), o quadro de vidro do placar: "Vitória em dupla", selo "Relógio", "Bruno e Marina 2–0 Gustavo e Camila", "Sets 6-4 · 7-5", e a linha "1h18 em quadra · Ofensividade 72% · 143 bpm", com "‹ arraste ›", uma seta para abrir e os pontinhos das páginas.
    - Embaixo de cada post (veja a página inteira): quem aparece ("Marina no jogo · Gustavo e Camila marcados"), as reações com o total (31) e os comentários (6), o botão de compartilhar, e a faixa bege com "6 sem resposta" em laranja e os botões "Repostar", "Destacar" e "Ocultar".
    - Os outros posts: "CAMPEÕES — Circuito Litoral · etapa 6, Masculino B · sáb, 19 dez" (dupla Bruno e Marina, "Primeiro título da temporada.", botão "Ver torneio"); "Revanche no vidro" (Diego Rocha, PADEL, quadro azul "Diego e Lucas 2–1 Pedro e Gabriel", 6-3 · 4-6 · 7-6⁴, 688 kcal); "GALERA — Sábado de areia" (Marina Alves, "Marina, Julia, Bruno e mais 5"); "TREINO — Treino puxado antes do trabalho" (1h em quadra, com Julia, 498 kcal, 151 bpm); "AULA — Repetição até acertar" ("Aula com Rafael Nunes · Ana", 438 golpes, Moderado-alto); "Quinta de areia" (Bruno Lima, mesmo jogo do primeiro post); "PICKLEBALL — Melhor de 3 até o fim" (Thiago Costa, Arena Maré Alta, 11-7 · 9-11 · 11-5); e "TÊNIS — Domingo no saibro" (Rafael Nunes, Clube Beira-Mar, 7-6⁵ · 6-4). A página inteira do computador corta antes dos dois últimos.
  - **Coluna da direita** (para publicar):
    - "6 horários livres hoje após 19h" — "Quadra 1 - Areia, Quadra 2 - Areia coberta, Quadra 5 - Tênis e Quadra 6 - Pickleball · 21:00 às 23:00", botão "Divulgar".
    - "Nenhum cupom valendo" — "Um desconto ajuda a encher a semana e a trazer quem sumiu", botão "Criar cupom".
    - "Ranking da arena" — "Caio Almeida lidera · 32 jogadores", botão "Publicar".
    - "Chaves do Torneio do Dia BT prontas" — "sáb, 19 de dez", troféu laranja, botão "Publicar".
    - "Esta semana": "5 atletas marcaram a arena" e "242 curtidas".
- **No celular:** uma coluna só. Vêm primeiro "+ Nova publicação", os quatro cards de sugestão e "Esta semana"; depois os filtros e o feed; "Esperando resposta" (e as outras listas de pessoas) ficam no fim da página.
- **Cliques:**
  - "+ Nova publicação" → formulário "Nova publicação" (estado abaixo).
  - "Divulgar" → Nova publicação já em "Horário livre" com os horários marcados. "Publicar" do ranking → já em "Ranking". "Publicar" das chaves → já em "Torneio", com o torneio e o momento "Chaves publicadas". "Criar cupom" → Cupons e campanhas (08.7). Quando há cupom valendo, o card vira "Cupom [código]" com "Divulgar", que abre um aviso já escrito ("Use o cupom … na sua reserva…").
  - Comentário em "Esperando resposta" → abre o post para responder. "Ver todos os 43" → liga o filtro "Sem resposta".
  - Nome em "Frequentes" e "Sumidos" → ficha do cliente (08.2). "Chamar" → WhatsApp da pessoa.
  - No post: "Repostar" ("Repostado no perfil da arena."), "Destacar" (vira "Destacado"; "Destacado no perfil da arena.") e "Ocultar" (pergunta "Ocultar esta publicação do perfil da arena?"; o post oculto mostra "Mostrar"). "Ver torneio" → a página do torneio. O balão de comentários abre o post. Nome do autor → perfil do jogador (08.3).
  - "Carregar mais" no fim do feed traz mais posts.
- **Estados capturados:**
  - [Nova publicação](09-social/01-social-nova-publicacao-desktop.jpg) · [celular](09-social/01-social-nova-publicacao-mobile.jpg): janela larga em duas partes. Esquerda: "Nova publicação" com um botão redondo "×". "1 · Sobre o quê?": seis cartões com ícone, "Horário livre", "Torneio" (marcado em ciano), "Ranking", "Aula / turma", "Aviso geral" e "Fotos". "2 · Qual torneio e que momento": a lista "Escolha o torneio" e os momentos em pílulas apagadas, "Inscrições abertas", "Últimas vagas", "Chaves publicadas", "Cronograma", "Pódio", com "Momentos já passados ou ainda indisponíveis ficam apagados. O card é gerado a partir do torneio.". "3 · Legenda e fotos (opcional)": caixa "Escreva o aviso" e o quadrado tracejado "+ Fotos" com "Até 5 fotos.". "4 · Quem recebe" (cortado na captura). Rodapé: "Agendar" (contorno ciano) e "Publicar agora" (apagado até escolher). Direita, em bege: "COMO APARECE NO APP", a prévia do post com o logo da arena, "Arena Pé na Areia", o selo "ARENA", "hoje, 18:30", coração, "0" comentários, enviar e compartilhar, e a frase "O card vem primeiro e as fotos entram ao lado dele, como nos posts dos atletas.". No celular, a janela ocupa a tela e a prévia não aparece na parte visível.
  - Tema escuro: [computador](09-social/01-social-escuro-desktop.jpg) · [celular](09-social/01-social-escuro-mobile.jpg). Página inteira: [computador](09-social/01-social-inteira-desktop.jpg) · [celular](09-social/01-social-inteira-mobile.jpg).
- **Observações:**
  - O formulário abre em "Torneio" (padrão do código), não em "Horário livre". "4 · Quem recebe" tem a opção "Feed do Velloo · seguidores da [arena] e atletas da região"; "Agendar" troca por "Publicar em" (data e hora) e pelos botões "Cancelar agendamento" / "Agendar publicação". Avisos: "Publicado no feed do Velloo.", "Publicado no perfil da arena.", "Publicação agendada.", "Escolha um horário no futuro para agendar.", "Dá pra mandar até 5 fotos por post.". Em "Horário livre", sem horário: "Nenhum horário livre no resto do dia. Escolha outro dia na mesa do Hoje.". Sem imagem.
  - Feed vazio (sem imagem): filtro "Atletas" "Nenhum atleta marcou a arena ainda" / "Quando um atleta postar um jogo ou uma foto marcando a arena, o post aparece aqui."; "Sem resposta" "Tudo respondido"; outros "Nada neste filtro" / "Escolha outro filtro para ver as outras publicações."; sem post nenhum "Nenhuma publicação por aqui ainda". Erro: "Não deu para carregar as publicações. Verifique a conexão e tente de novo.".
  - "Esperando resposta 43" bate com a soma dos "sem resposta" dos nove posts (6+12+4+7+1+2+6+3+2).
  - O post "CAMPEÕES" diz "Masculino B" com a dupla "Bruno e Marina".
  - "Jogo de fim de tarde com a Marina" e "Quinta de areia" são o mesmo jogo (mesma hora, mesmo placar), postado duas vezes; o primeiro mostra "Ofensividade 72%" e o segundo "512 kcal".
  - O post "GALERA — Sábado de areia" e o "AULA — Repetição até acertar" ficam com um quadro bege vazio onde iria a foto. No post de aula, as bolinhas mostram "E" e "A" mas o texto é "Aula com Rafael Nunes · Ana".
  - O jogo de beach tennis aparece com foto de quadra de saibro (tênis).
  - Na página inteira do celular, a barra de baixo ("Início · Agenda…") ficou pintada no meio da imagem, por cima de "Esta semana" (efeito da captura).

## 10 · Financeiro

Tudo que é dinheiro da arena, numa seção só com seis abas fixas embaixo do título "Financeiro": **Resumo · Cobranças · Recebimentos · Repasses · Saques · Relatórios** (as mesmas do menu; no celular a faixa de abas rola para o lado e começa na aba aberta). O Resumo é a porta: os números do mês e o que precisa do gestor. Cobranças é a lista de faturas dos clientes, com a outra visão "Por cliente". Recebimentos mostra o que entrou e como pagaram, Repasses o que vai para cada professor, Saques o dinheiro que sai da conta do Velloo para a conta da arena. Relatórios tem sete relatórios em abas próprias (Insights, Clientes, Agendamentos, Receita, Quadras, Torneios, Aulas). A aba e o mês ficam no endereço (`?aba=repasses&mes=2026-11`), então dá para salvar o link. O cabeçalho muda o botão do canto conforme a aba: "Gerar faturas de dezembro" só em Cobranças, "Solicitar saque" em Saques, "Exportar CSV" nos relatórios; Resumo, Recebimentos e Repasses têm só o mês e o botão redondo de baixar a planilha.

### 10.1 Resumo
![Resumo (computador)](10-financeiro/01-resumo-desktop.jpg)
![Resumo (celular)](10-financeiro/01-resumo-mobile.jpg)

- **Rota:** `/financial` (o mês vai em `?mes=AAAA-MM` quando não é o atual)
- **Como se chega:** aba **Financeiro** da barra de cima (computador) ou Menu › Financeiro (celular). É a primeira aba da seção.
- **O que aparece (de cima para baixo):**
  - Título "Financeiro" com o traço ciano embaixo. À direita, o seletor de mês: seta "<", "Dezembro de 2026", seta ">" (desligada no mês atual) e o botão redondo de baixar ("Baixar planilha").
  - Abas da seção, com "Resumo" aceso (ícone de gráfico subindo).
  - Quatro cartões brancos lado a lado:
    - "Vencido" com "R$ 690" em vermelho, "2 faturas" e o botão branco "Cobrar todos" (a única cor de alerta da tela);
    - "A receber" "R$ 1.080", "faturas a vencer";
    - "Recebido em dezembro, até dia 21" "R$ 15.810";
    - "Repasse dos professores" "R$ 1.296", "2 professores em dezembro".
  - Card "Recebido por mês" com o seletor "2026 · 12 meses · Por dia" ("2026" marcado). Gráfico de barras de jul a dez (barras ciano claras; dezembro em petróleo e em negrito no eixo), linha tracejada "média do ano · R$ 17,3 mil" e o balão escuro "Dezembro · R$ 15.810 / até dia 21". No pé: "Clique num mês para ver de onde veio e como pagaram." e o link ciano "Ver em tabela".
  - À direita, card "Precisa de você" com o número "1": bolinha ciano, "Repasse de dezembro", "2 professores · fecha dia 31" e o botão "Ver".
  - Card "Conta da arena": "Sacado em 2026" "R$ 6.050,00", "Conta para saque" "Inter ••••8" e o link "Ver saques".
  - Mais abaixo (ver a página inteira), dois cards: "De onde veio · dezembro de 2026" e "Como pagaram · dezembro de 2026" (este com o link "Fechamentos do balcão"). Os dois dizem "Nada recebido em dezembro ainda."
  - A bolha do Vel no canto de baixo à direita.
- **No celular:** o seletor de mês e o botão de baixar descem para baixo do título. Os quatro cartões viram uma coluna. A faixa de abas mostra "Resumo · Cobranças · Recebim…" e rola para o lado. O gráfico e os cards seguem em coluna: "De onde veio", "Como pagaram", "Precisa de você" e "Conta da arena" vêm depois do gráfico.
- **Cliques:**
  - Setas do mês trocam o mês de toda a tela; baixar gera o CSV `financeiro-AAAA-MM` (Mês, Reservas, Cobranças, Total por mês).
  - "Cobrar todos" → Cobranças com as vencidas de todos os meses já marcadas (`/invoices?mes=todos&situacao=vencidas&selecionar=todas`), prontas para "Cobrar as N no WhatsApp".
  - "2026 / 12 meses / Por dia" trocam o gráfico (ano, últimos 12 meses ou o mês aberto dia a dia; no dia a dia o título vira "Recebido por dia" e o pé diz "Reservas pelo dia do jogo; cobranças pelo dia do pagamento.").
  - Clicar numa barra mostra aquele mês em "De onde veio" e "Como pagaram"; o pé passa a dizer "De onde veio e Como pagaram mostram novembro de 2026." com o link "Voltar para dezembro". "Ver em tabela" troca as barras por uma tabela (Mês, Reservas, Cobranças, Total) e vira "Ver em barras".
  - "Ver" (Repasse de dezembro) → aba Repasses (10.5). "Ver saques" → aba Saques (10.6). "Fechamentos do balcão" → subtela Fechamentos do balcão (ver 10.4).
- **Estados capturados:**
  - Página inteira: [celular](10-financeiro/01-resumo-inteira-mobile.jpg).
  - Tema escuro: [computador](10-financeiro/01-resumo-escuro-desktop.jpg) · [celular](10-financeiro/01-resumo-escuro-mobile.jpg) — fundo petróleo, "R$ 690" em rosa-claro, barras em petróleo médio e dezembro em ciano claro; o balão do gráfico fica branco.
- **Observações:**
  - Sem conta bancária cadastrada aparece no topo um aviso areia "Cadastre a conta da arena para receber os saques." com o botão "Cadastrar conta" (abre Saques já no cadastro da conta). Sem imagem.
  - Arena sem nada recebido: no lugar dos cartões e do gráfico vem a frase "Nada recebido em dezembro ainda." com "Os pagamentos de reservas, aulas, planos e torneios aparecem aqui assim que entrarem. As faturas de turmas, planos e horários fixos saem em Cobranças, pelo botão Gerar faturas." Sem pendência, "Precisa de você" diz "Nada pendente agora."; se a busca falhar, "Não foi possível conferir agora.".
  - Quando uma busca falha, aparece o aviso vermelho "Não foi possível carregar [o que faltou]. Confira a internet e tente de novo." com "Tentar de novo"; o número que falhou some em vez de virar R$ 0.
  - Saques pedidos e ainda não pagos entram em "Precisa de você" como "N saques pedidos · R$ … · esperando a transferência".
  - Arena no modelo de taxa por pagamento ganha em "Conta da arena" a linha "Fatura do Velloo" e o link "Ver fatura do Velloo"; na captura não aparecem.
  - Na página inteira do celular a barra de baixo ficou no meio da imagem, por cima do título "Recebido por mês" (efeito da captura rolada).

### 10.2 Cobranças
![Cobranças (computador)](10-financeiro/02-cobrancas-desktop.jpg)
![Cobranças (celular)](10-financeiro/02-cobrancas-mobile.jpg)

- **Rota:** `/invoices` (filtros no endereço: `?mes=todos`, `?situacao=vencidas|a-vencer|pagas`, `?invoice=<id>` abre uma fatura)
- **Como se chega:** aba **Cobranças** do Financeiro; "Cobrar todos" do Resumo; "Cobranças pagas" de Recebimentos.
- **O que aparece (de cima para baixo):**
  - Cabeçalho: à direita, o link ciano "Todos" (todos os meses), "< Dezembro de 2026 >", o botão redondo de baixar e o botão ciano "Gerar faturas de dezembro".
  - Abas da seção com "Cobranças" aceso.
  - Barra de filtros: o seletor "Lista | Por cliente" ("Lista" marcado); os chips "Todas de dezembro 10" (marcado, petróleo escuro), "Vencidas de todos os meses 2", "A vencer 3", "Pagas 5"; o botão "+ Nova cobrança" e a busca "Buscar cliente".
  - Tabela num card branco com caixinha de marcar no cabeçalho e colunas "Cliente", "Origem", "Valor", "Situação". Cada linha: caixinha, bolinha com iniciais, nome em negrito e embaixo a turma e o mês, a origem, o valor e a situação com bolinha colorida:
    - "Larissa Moura — Beach tennis iniciante · dezembro — Aula — R$ 280,00 — Vencida há 11 dias" (vermelho) e "Helena Cardoso — Tênis intermediário · dezembro e mais 1 — R$ 410,00 — Vencida há 11 dias", as duas com o botão "Cobrar" (balão de conversa);
    - "Bia Ferreira" R$ 280,00, "Julia Moura" R$ 320,00 e "Thiago Ramos — Horário fixo" R$ 480,00, todas "Vence 26/12" (laranja) com o link ciano "Marcar pago";
    - pagas em verde: "Pedro Vieira — Tênis kids" R$ 240,00 "Paga 09/12 · Pix", "Marina Alves" R$ 280,00 "Paga 06/12 · cartão", "Caio Prado" R$ 320,00 "Paga 05/12 · Pix", "Camila Reis" R$ 280,00 "Paga 04/12 · Pix", "Rafael Mello — Horário fixo" R$ 520,00 "Paga 02/12 · Pix". Nas pagas a caixinha fica apagada.
    - Toda linha termina no "•••" (mais ações).
- **No celular:** o mês e o baixar ficam embaixo do título e o "Gerar faturas de dezembro" numa linha própria. Os chips quebram em três linhas; "+ Nova cobrança" e a busca descem. Cada fatura vira um cartão: caixinha em cima, iniciais e nome, a linha "Aula R$ 280,00 · Vencida há 11 dias" e, embaixo à direita, o botão ("Cobrar" ou "Marcar pago") e o "•••".
- **Cliques:**
  - "Todos" mostra todos os meses ("Todos os meses" no lugar do mês). Setas trocam o mês. Baixar gera o CSV `cobrancas-AAAA-MM` (Cliente, Origem, Competência, Vencimento, Itens, Total, Situação, Pago em, Forma).
  - Chips filtram a lista; "Vencidas" sempre abre todos os meses. Quando há isentas ou canceladas aparecem também os chips "Isentas" e "Canceladas".
  - "Por cliente" → 10.3.
  - "Cobrar" (e "Cobrar no WhatsApp") abre o WhatsApp do cliente com a mensagem pronta: "Oi [nome], tudo bem? A cobrança da [arena] de [o quê], de R$ …, venceu em dd/mm. Dá para pagar pelo app do Velloo." (a última frase só se o cliente usa o app). Fica registrado no histórico da fatura. Cliente sem telefone: aviso "[nome] não tem WhatsApp no cadastro. Complete o cadastro em Pessoas."
  - "Marcar pago" abre "Registrar pagamento" (forma de pagamento, desconto, valor recebido, data, observação, botão "Confirmar pagamento"); ao salvar, "Fatura de [nome] marcada como paga.".
  - "•••": "Ver detalhes", "Cobrar no WhatsApp", "Marcar como paga" (as duas últimas só nas que dá para pagar).
  - Clicar na linha abre a ficha da fatura por cima (lateral): situação, valor, cliente, Vencimento, Competência, Forma, Itens (com "+" para adicionar item), histórico; embaixo "Cobrar no WhatsApp", "Marcar como paga" (ou "Pagar o restante"), "Dar desconto", "Cancelar fatura" e "Mais" ("Lembrar pelo app", "Isentar a fatura", "Reabrir a fatura", "Tudo o que [primeiro nome] deve" → ficha do cliente em Por cliente).
  - Marcar caixinhas faz aparecer a barra "N selecionadas · R$ …" com "Marcar como pagas" e "Cobrar as N no WhatsApp" (esta abre uma janela com a conversa de cada um).
  - "+ Nova cobrança" e "Gerar faturas de dezembro" abrem as janelas dos estados abaixo.
- **Estados capturados:**
  - [Nova cobrança](10-financeiro/02-cobrancas-nova-cobranca-desktop.jpg) · [celular](10-financeiro/02-cobrancas-nova-cobranca-mobile.jpg) — janela "Nova cobrança" em dois passos numerados. "1 Aluno": campo "Aluno *" com a busca "Buscar por nome ou @usuário". "2 O que cobrar": "Tipo" ("Ajuste / outro valor"; a outra opção é "Pacote de aulas"), "Valor (R$) *" com "0" e a dica "Negativo vira desconto", "Descrição *" ("Ex.: Pacote 10 aulas · Taxa de material"), "Competência" ("dezembro de 2026") e "Vencimento (opcional)" ("Escolha o dia"). Quadro ciano: "Se o aluno já tiver fatura aberta nesta competência, o item entra nela. Senão, nasce uma fatura nova." Embaixo "Resumo / Escolha o aluno" e os botões "Cancelar" e "Lançar cobrança". No celular a janela ocupa a tela e os botões ficam abaixo da dobra. Avisos do código: "Escolha o aluno.", "Descreva a cobrança.", "Informe o valor."; ao salvar, "Cobrança lançada para [nome].".
  - [Gerar faturas](10-financeiro/02-cobrancas-gerar-faturas-desktop.jpg) · [celular](10-financeiro/02-cobrancas-gerar-faturas-mobile.jpg) — janela "Gerar as faturas de dezembro", "Cada aluno recebe a fatura no app do Velloo.". Três linhas: "Turmas — 4 turmas · 17 alunos — Mensalidade de dezembro" (marcada em ciano); "Planos — Saem sozinhas antes do vencimento de cada assinante. — Automático" e "Horários fixos — Saem sozinhas antes do vencimento de cada cliente. — Automático" (sem marcar, só informam). Quadro areia: "Cada aluno vence no dia combinado na matrícula. Quem começou no meio do mês recebe o valor proporcional." Botões "Revisar cliente por cliente" (fecha e abre a lista em "A vencer" do mês) e "Gerar as faturas das turmas". No celular o botão ciano vem em cima e o link embaixo. Ao gerar: "N faturas geradas." ou "As faturas de dezembro já estavam geradas.".
  - Página inteira: [celular](10-financeiro/02-cobrancas-inteira-mobile.jpg).
- **Observações:**
  - Vazio: "Nenhuma cobrança ainda." (ou "Nenhuma cobrança neste mês.", "Nenhuma cobrança nesta situação.", "Nenhuma cobrança com esse nome.") com "As faturas saem sozinhas antes do vencimento de cada aluno, plano e horário fixo. Para cobrar outra coisa, use Nova cobrança." e o botão "Nova cobrança". Sem imagem.
  - Pix do Inter ainda aberto mostra a situação "Pix expira em 2h" (laranja).
  - A ficha lateral da fatura e a janela "Registrar pagamento" não têm imagem.
  - Os números batem com o Resumo: vencidas 280 + 410 = R$ 690; a vencer 280 + 320 + 480 = R$ 1.080.

### 10.3 Cobranças › Por cliente
![Por cliente (computador)](10-financeiro/03-cobrancas-por-cliente-desktop.jpg)
![Por cliente (celular)](10-financeiro/03-cobrancas-por-cliente-mobile.jpg)

- **Rota:** `/financial?aba=clients` (a ficha de um cliente: `/financial?aba=clients&cliente=<id>`)
- **Como se chega:** em Cobranças, "Por cliente" no seletor "Lista | Por cliente". A aba "Cobranças" continua acesa.
- **O que aparece (de cima para baixo):**
  - Título "Financeiro" sem mês, sem baixar e sem botão no canto.
  - Abas da seção com "Cobranças" aceso.
  - Seletor "Lista | Por cliente" ("Por cliente" marcado) e, à direita, "Buscar cliente".
  - Tabela com cabeçalho areia: "Cliente", "Despesas", "Vencimento mais antigo" (com setinha de ordenar), "Vencido" (setinha, ordem atual) e "Em aberto" (setinha). Uma linha por cliente, com o logo do Velloo no lugar da foto e etiquetas de despesa:
    - "Helena Cardoso — Aulas — 10/12/2026 — R$ 410,00 (laranja) — R$ 410,00";
    - "Larissa Moura — Aluguel de quadra, Aulas — 10/12/2026 — R$ 280,00 — R$ 390,00";
    - "Thiago Ramos — Horário fixo — 26/12/2026 — — — R$ 480,00"; "Julia Moura — Aulas — 26/12/2026 — R$ 320,00"; "Bia Ferreira — Aulas — 26/12/2026 — R$ 280,00";
    - "Caio Prado — Aluguel de quadra — 21/12/2026 — R$ 100,00"; "Gustavo Rocha — Aluguel de quadra — 21/12/2026 — R$ 90,00".
- **No celular:** a busca desce para baixo do seletor e aparece o botão de ordem "Vencido: do maior para o menor". Cada cliente vira um cartão com "CLIENTE:" (logo e nome), "DESPESAS:" (etiquetas) e um botão "+" no canto, que abre o resto (vencimento, vencido, em aberto). Os valores não aparecem sem tocar no "+".
- **Cliques:**
  - "Lista" volta para 10.2. Cabeçalhos com setinha ordenam.
  - Clicar no nome ou na linha abre a **ficha do cliente** (central de custos): título com o nome e voltar "‹ Por cliente", foto e telefone, os totais "Em aberto", "Vencido" e "Já pago", e os grupos de despesa (cada um com "R$ … em aberto" ou "Tudo pago", itens para marcar, "Reserva não fechada" nas reservas e "Ver pagos (N)" / "Esconder pagos"). Marcando itens aparece "N itens · R$ …" com "Limpar" e "Registrar pagamento".
- **Estados capturados:**
  - Página inteira: [celular](10-financeiro/03-cobrancas-por-cliente-inteira-mobile.jpg).
- **Observações:**
  - Vazio: "Nenhum cliente com conta em aberto." com "Cobranças de aula, horário fixo, plano e reservas não fechadas aparecem aqui.". Busca sem resultado: "Nenhum cliente com esse nome tem conta em aberto.". Erro: "Não foi possível carregar as contas dos clientes. Confira a internet e tente de novo.". Sem imagem.
  - A ficha do cliente não tem imagem. Vazia, diz "Nenhuma cobrança deste cliente" e "Aulas, horário fixo, planos e reservas não fechadas aparecem aqui assim que forem lançados.".
  - Aqui entram também as reservas confirmadas e não fechadas ("Aluguel de quadra"), que não aparecem na Lista: Larissa soma R$ 110 de quadra (R$ 390 em aberto); Caio Prado e Gustavo Rocha só aparecem aqui. Caio Prado está "Paga 05/12" na Lista e com R$ 100,00 de quadra aqui.
  - O "Vencido" aqui é laranja; na Lista o vencido é vermelho.
  - Avatares: aqui o logo do Velloo, na Lista as iniciais.

### 10.4 Recebimentos
![Recebimentos (computador)](10-financeiro/04-recebimentos-desktop.jpg)
![Recebimentos (celular)](10-financeiro/04-recebimentos-mobile.jpg)

- **Rota:** `/financial?aba=recebimentos` (subtela: `/financial?aba=closings`)
- **Como se chega:** aba **Recebimentos** do Financeiro.
- **O que aparece (de cima para baixo):**
  - Cabeçalho com "< Dezembro de 2026 >" e o botão de baixar; abas com "Recebimentos" aceso.
  - Cartão "Recebido em dezembro, até dia 21" "R$ 15.810".
  - Card "Como pagaram · dezembro de 2026" com quatro linhas e barra vazia: "Pix pelo app — pelo app ou pelo link — R$ 0", "Pix no balcão — direto na conta da arena — R$ 0", "Cartão — maquininha e app — R$ 0", "Dinheiro — recebido no balcão — R$ 0".
  - Card "Dia a dia" com o número "21" e a tabela "Dia · Reservas · Cobranças · Total", de 21/12 até 01/12 (ex.: "21/12 — R$ 1.120,00 — R$ 0,00 — R$ 1.120,00"; "16/12 — R$ 420,00 — R$ 640,00 — R$ 1.060,00"). No pé: "Reservas pelo dia do jogo; cobranças pelo dia do pagamento.".
  - À direita, card "Cada pagamento" com duas linhas e botão "Ver": "Fechamentos do balcão — Horários quitados no balcão, com a observação de quem fechou." e "Cobranças pagas — Faturas de dezembro já pagas, com a forma de pagamento.".
- **No celular:** abas roladas até "Recebimentos". Tudo em uma coluna; "Cada pagamento" vai para o fim. Na tabela do dia a dia as linhas viram cartões.
- **Cliques:**
  - Setas trocam o mês. Baixar gera o CSV `recebimentos-AAAA-MM` (Dia, Reservas, Cobranças, Total).
  - "Ver" de Fechamentos do balcão → subtela "Fechamentos do balcão" (voltar "‹ Recebimentos"; "Horários quitados no balcão, com a forma de pagamento e a observação de quem fechou."; resumo "N fechamentos · R$ …", "Exportar CSV" e a tabela Data, Cliente, Valor, Forma, Observação). Sem imagem.
  - "Ver" de Cobranças pagas → Cobranças no chip "Pagas" do mês (`/invoices?mes=2026-12&situacao=pagas`).
- **Estados capturados:**
  - Página inteira: [computador](10-financeiro/04-recebimentos-inteira-desktop.jpg) · [celular](10-financeiro/04-recebimentos-inteira-mobile.jpg).
- **Observações:**
  - Mês sem nada: "Nada recebido em dezembro ainda." com "Os pagamentos de reservas, aulas, planos e torneios aparecem aqui assim que entrarem.". Erro: "Não foi possível carregar os recebimentos de dezembro. …". Sem imagem.
  - Fechamentos do balcão vazio: "Nenhum horário fechado ainda." e "Os horários que você fechar na agenda aparecem aqui.".
  - O "Dia a dia" só lista dias com algum valor.
  - Os números não fecham entre si: o cartão diz R$ 15.810, a soma do dia a dia dá R$ 15.360, e "Como pagaram" mostra R$ 0 nas quatro formas.

### 10.5 Repasses
![Repasses (computador)](10-financeiro/05-repasses-desktop.jpg)
![Repasses (celular)](10-financeiro/05-repasses-mobile.jpg)

- **Rota:** `/financial?aba=repasses`
- **Como se chega:** aba **Repasses**; "Ver" em "Precisa de você" no Resumo.
- **O que aparece (de cima para baixo):**
  - Cabeçalho com "< Dezembro de 2026 >" e baixar; abas com "Repasses" aceso.
  - Três números grandes soltos, separados por traços: "R$ 2.827 — bruto das aulas", "R$ 1.296 — repasse aos professores", "R$ 1.531 — fica na arena".
  - Tabela "Professor · Bruto · Repasse · Situação":
    - "Prof. André Souza — 50% do que entra · 8 aulas — R$ 1.992 — R$ 996 — Fecha dia 5" (laranja) e o botão "Ver fechamento";
    - "Prof. Renata Lima — Regra personalizada · 5 aulas — R$ 835 — R$ 300 — A pagar" (laranja) e "Ver fechamento".
  - Faixa areia com ícone de informação: "Só entra no repasse o que o aluno já pagou. As 2 faturas vencidas de dezembro entram no mês em que forem pagas."
- **No celular:** os três números ficam dois em cima e um embaixo. Cada professor vira um cartão com nome, regra, "R$ 1.992  R$ 996  · Fecha dia 5" e o botão "Ver fechamento" embaixo.
- **Cliques:**
  - "Ver fechamento" (ou a linha) → o fechamento do professor no mês, na área Aulas (`/teachers/<id>/repasse?period=2026-12`). Professor já pago mostra o link "Fechamento" no lugar do botão.
  - Setas trocam o mês. Baixar gera o CSV `repasse-AAAA-MM` (Professor, Aulas, Bruto, Repasse, Fica na arena, Situação).
- **Estados capturados:**
- **Observações:**
  - Mês sem aula paga: "Nenhuma aula com receita em dezembro." e "O repasse aparece quando o professor dá aula e o aluno paga. Use as setas para trocar o mês.". Sem imagem.
  - Sem vencida, a faixa diz "Fatura paga depois entra no repasse do mês em que for paga."; com uma só, "A fatura vencida de dezembro entra no mês em que for paga.".
  - As iniciais saem do "Prof.": André Souza vira "PS" e Renata Lima "PL".
  - Aqui o repasse de André "Fecha dia 5"; no Resumo o mesmo repasse aparece como "fecha dia 31".

### 10.6 Saques
![Saques (computador)](10-financeiro/06-saques-desktop.jpg)
![Saques (celular)](10-financeiro/06-saques-mobile.jpg)

- **Rota:** `/financial?aba=saques` (`&conta=nova` abre direto o cadastro da conta)
- **Como se chega:** aba **Saques**; "Ver saques" no Resumo; "Cadastrar conta" do aviso do Resumo.
- **O que aparece (de cima para baixo):**
  - Cabeçalho sem seletor de mês: o botão redondo de baixar ("Baixar extrato dos saques") e o botão ciano "Solicitar saque" (ícone de seta para baixo). Abas com "Saques" aceso.
  - Cartão "Sacado em 2026" "R$ 6.050,00".
  - Card "Saques" com o link ciano "Extrato completo" e a lista: "15/12 — Saque para Inter ••••8 — pedido pelo painel — R$ 3.200,00 — Na conta" (verde) e "01/12 — Saque para Inter ••••8 — pedido pelo painel — R$ 2.850,00 — Na conta".
  - À direita, card "Conta para saque" com o link "Trocar" e a conta: ícone de dinheiro, "Inter · conta corrente", "Arena Pé na Areia Ltda · ag. 0001 ••••8" e "Principal" em verde.
- **No celular:** baixar e "Solicitar saque" ficam embaixo do título. Na lista, a situação "Na conta" desce para baixo da data. "Conta para saque" vem depois da lista.
- **Cliques:**
  - "Solicitar saque" abre a janela do estado abaixo (desligado se não há conta).
  - Baixar e "Extrato completo" geram o mesmo CSV `saques` (Data, Valor, Conta, Situação, Observação).
  - Saque ainda "Pedido" mostra um botão vermelho de cancelar: "Cancelar o pedido de saque de R$ …?" / "O valor não é transferido. Dá para pedir de novo depois."; ao confirmar, "Pedido de saque cancelado.".
  - "Trocar" abre "Contas bancárias" ("Os saques vão para a conta principal."), com cada conta, "Principal" ou o link para torná-la principal, editar e excluir ("Excluir a conta … ?" / "Os saques já feitos continuam no histórico."), e o botão de nova conta. O formulário "Nova conta bancária" / "Editar conta bancária" ("É para onde vão os saques da arena.") pede Nome do titular, CPF ou CNPJ, Código do banco, Nome do banco, Agência, Conta, Tipo de conta (Corrente, Poupança, Conta de pagamento) e Chave Pix (opcional).
- **Estados capturados:**
  - [Solicitar saque](10-financeiro/06-saques-solicitar-desktop.jpg) · [celular](10-financeiro/06-saques-solicitar-mobile.jpg) — janela "Solicitar saque", "O pedido fica registrado e a transferência é feita para a conta escolhida.". Campos "Conta bancária *" ("Inter · ag. 0001 ••••8 (principal)"), "Valor (R$) *" vazio e "Observação (opcional)" ("Ex.: saque do mês"). Rodapé: "Depois de aprovado, o saque pode levar até 2 dias úteis para cair.", "Cancelar" e "Solicitar saque" apagado (acende com valor e vira "Sacar R$ …"). No celular a janela sobe de baixo e os botões ficam empilhados. Ao pedir: "Saque de R$ … pedido.".
- **Observações:**
  - Com saque pedido aparece um segundo cartão "Pedido esperando a transferência" (ou "Pedidos …") com o total. Situações possíveis: "Pedido", "Aprovado", "Na conta", "Recusado", "Cancelado".
  - Sem saque: "Nenhum saque ainda." com "Peça o primeiro saque pelo botão Solicitar saque." (ou "Cadastre a conta bancária para pedir saques." sem conta). Sem imagem; a janela de contas e o formulário de conta também não têm.
  - O número da conta aparece como "••••8": quatro pontos e só o último dígito.

### 10.7 Relatórios › Insights
![Insights (computador)](10-financeiro/07-relatorios-insights-desktop.jpg)
![Insights (celular)](10-financeiro/07-relatorios-insights-mobile.jpg)

- **Rota:** `/reports` (a aba interna do relatório não vai para o endereço; sempre abre em Insights)
- **Como se chega:** aba **Relatórios** do Financeiro.
- **O que aparece (de cima para baixo):**
  - Título "Financeiro" sem nada à direita. Abas da seção com "Relatórios" aceso.
  - Seletor dos relatórios: "Insights" (marcado) · "Clientes" · "Agendamentos" · "Receita" · "Quadras" · "Torneios" · "Aulas", e ao lado "Dados consolidados da arena no período selecionado.".
  - "Últimos 30 dias vs 30 dias anteriores" e "Comparação com o período anterior. Quedas aparecem em vermelho.".
  - Três cartões com ícone: "Torneios criados — 74 — +100.0% vs 0 antes" (troféu verde); "Participantes em torneios — 0 — 0.0% vs 0 antes" (pessoa cinza); "Receita em agendamentos — R$ 4.398,00 — +1591.5% vs R$ 260,00 antes" ($ verde).
  - Faixa verde-água: "R$ 2.510,00 a receber" e "27 agendamentos em aberto ainda não entraram em caixa.".
  - Card "Clientes mais frequentes" ("Quem mais reservou no período."), de 1 a 5: Diego Nogueira (2 reservas, R$ 210,00), Henrique Salles (R$ 250,00), Bruno Tavares (R$ 200,00), Felipe Andrade (R$ 240,00), "Aula experimental" (R$ 260,00).
  - Card "Quadras com mais receita" ("Receita acumulada por quadra no período."): "Quadra 2 - Areia coberta — 3 usos — R$ 420,00" e "Quadra 1 - Areia — 3 usos — R$ 360,00".
- **No celular:** a faixa de abas da seção aparece rolada em "Repasses · Saques · Relatórios". O seletor dos relatórios também rola para o lado ("Insights · Clientes · Agendamentos · Receita"), e a frase "Dados consolidados…" desce para baixo dele. Cartões em coluna.
- **Cliques:** cada item do seletor troca o relatório (10.8 a 10.13). Insights não tem botão de exportar.
- **Estados capturados:**
  - Página inteira: [celular](10-financeiro/07-relatorios-insights-inteira-mobile.jpg).
- **Observações:**
  - Sem dados: "Ainda sem dados suficientes" e "Os insights aparecem assim que houver agendamentos e torneios registrados.". Carregando: "Calculando insights…". Erro: "Não foi possível carregar os insights. Recarregue a página e tente de novo.". Sem imagem.
  - As porcentagens saem com ponto ("+100.0%", "+1591.5%"), não com vírgula. Subir de 0 para 74 aparece como "+100.0%".
  - "Aula experimental" entra como se fosse um cliente.

### 10.8 Relatórios › Clientes
![Relatório de clientes (computador)](10-financeiro/08-relatorios-clientes-desktop.jpg)
![Relatório de clientes (celular)](10-financeiro/08-relatorios-clientes-mobile.jpg)

- **Rota:** `/reports` (aba "Clientes" do seletor)
- **Como se chega:** em Relatórios, "Clientes" no seletor.
- **O que aparece (de cima para baixo):**
  - No canto do cabeçalho, o botão de borda ciano "Exportar CSV".
  - Três cartões: "Clientes 59", "Novos (30 dias) 59", "Receita R$ 1.760,00".
  - Filtros: busca "Buscar por nome, email ou cidade", "Data inicial" e "Data final" ("Escolha o dia") e os atalhos "Hoje", "Últimos 7 dias", "Últimos 30 dias".
  - Tabela "Cliente · Telefone · Localização · Agendamentos · Total gasto · Última visita · Entrou em", com logo do Velloo no lugar da foto. Ex.: "Rodrigo Freitas — +5560994000837 — — — 0 — R$ 0,00 — — — 27/11/2026"; "Valentina Barros — +5560990000043 — São Paulo / SP — 8 — R$ 0,00 — 28/11/2026 — 26/11/2026"; "Ana Beatriz Ramos / ana@email.com — +5511990000001 — São Paulo / SP — 2 — R$ 240,00".
- **No celular:** "Exportar CSV" embaixo do título; cartões dois a dois; datas uma embaixo da outra. Cada cliente vira cartão com "CLIENTE:" e "TELEFONE:" e o "+" para abrir o resto.
- **Cliques:** "Exportar CSV" baixa `relatorio-clients` com as colunas da tabela (desligado sem linhas). Busca e datas filtram.
- **Estados capturados:**
  - Página inteira: [computador](10-financeiro/08-relatorios-clientes-inteira-desktop.jpg) · [celular](10-financeiro/08-relatorios-clientes-inteira-mobile.jpg).
- **Observações:**
  - Sem dado: "Nenhum dado no período. Ajuste as datas ou a busca." (vale para Clientes, Agendamentos, Receita e Torneios). Carregando: "Carregando…".
  - Telefones aparecem crus (+55… sem formatação). Todos os 59 entraram entre 26 e 27/11, então "Novos (30 dias)" é igual ao total.

### 10.9 Relatórios › Agendamentos
![Relatório de agendamentos (computador)](10-financeiro/09-relatorios-agendamentos-desktop.jpg)
![Relatório de agendamentos (celular)](10-financeiro/09-relatorios-agendamentos-mobile.jpg)

- **Rota:** `/reports` (aba "Agendamentos")
- **Como se chega:** em Relatórios, "Agendamentos" no seletor.
- **O que aparece (de cima para baixo):**
  - "Exportar CSV" no canto. Cartões "Agendamentos 47", "Concluídos 6", "Receita R$ 4.658,00".
  - Filtros iguais aos de Clientes, com a busca "Buscar por cliente, quadra ou status".
  - Tabela "Cliente · Data (ordenada, mais nova em cima) · Status · Valor". Cada linha com o nome e a quadra embaixo e uma etiqueta de status: "Diego Nogueira — Quadra 1 - Areia — 02/12/2026 — Pendente (laranja) — R$ 90,00"; "Confraternização Amigos do Padel — Quadra 1 - Areia — 30/11/2026 — Confirmado (ciano) — R$ 360,00"; também "Manutenção", "Bloqueio", "Clínica de saque", "Jogo da casa", "Aula experimental" e reservas "Cancelado" e "Concluído".
- **No celular:** cartões dois a dois, filtros empilhados e o botão de ordem "Data: do maior para o menor". Cada reserva vira cartão com "CLIENTE:" (nome e quadra), "DATA:" e "+".
- **Cliques:** "Exportar CSV" baixa `relatorio-appointments`. Busca e datas filtram.
- **Estados capturados:**
  - Página inteira: [computador](10-financeiro/09-relatorios-agendamentos-inteira-desktop.jpg) · [celular](10-financeiro/09-relatorios-agendamentos-inteira-mobile.jpg).
- **Observações:**
  - Manutenção e bloqueio entram na lista como agendamento (R$ 0,00). As reservas vão só até 02/12; a lista não tem nada de dezembro depois disso.

### 10.10 Relatórios › Receita
![Relatório de receita (computador)](10-financeiro/10-relatorios-receita-desktop.jpg)
![Relatório de receita (celular)](10-financeiro/10-relatorios-receita-mobile.jpg)

- **Rota:** `/reports` (aba "Receita")
- **Como se chega:** em Relatórios, "Receita" no seletor.
- **O que aparece (de cima para baixo):**
  - "Exportar CSV" no canto. Cartões "Receita total R$ 780,00", "Agendamentos 6", "Ticket médio R$ 130,00".
  - Filtros com a busca "Buscar por quadra".
  - Tabela "Data · Quadra · Agendamentos · Receita": 23/11, 20/11 e 18/11/2026, cada dia com "Quadra 1 - Areia — 1 — R$ 120,00" e "Quadra 2 - Areia coberta — 1 — R$ 140,00".
- **No celular:** cartões dois a dois, filtros empilhados, "Data: do maior para o menor". Cada linha vira cartão com "DATA:" e "QUADRA:" e "+".
- **Cliques:** "Exportar CSV" baixa `relatorio-revenue`. Busca e datas filtram.
- **Estados capturados:**
  - Página inteira: [celular](10-financeiro/10-relatorios-receita-inteira-mobile.jpg).
- **Observações:**
  - As datas aqui ficam um dia antes das reservas concluídas em Agendamentos (lá 24/11, 21/11 e 19/11; aqui 23/11, 20/11 e 18/11).

### 10.11 Relatórios › Quadras
![Relatório de quadras (computador)](10-financeiro/11-relatorios-quadras-desktop.jpg)
![Relatório de quadras (celular)](10-financeiro/11-relatorios-quadras-mobile.jpg)

- **Rota:** `/reports` (aba "Quadras")
- **Como se chega:** em Relatórios, "Quadras" no seletor.
- **O que aparece (de cima para baixo):**
  - Cabeçalho sem botão no canto (a exportação fica dentro da aba).
  - Seletor de período "Este mês" (marcado) · "Mês passado" · "7 dias" · "30 dias" e, à direita, "Exportar CSV".
  - Busca "Buscar quadra" e as datas "01/12/2026" ("Ter" embaixo, em ciano) e "21/12/2026" ("Seg").
  - Seis cartões: "Receita das quadras R$ 56.985,00 — Reservas fechadas, fixos e day use"; "Em aberto R$ 1.670,00 (laranja) — 13 reservas ainda não fechadas"; "Horas reservadas 400,5 h — de 2016 h abertas"; "Ocupação 20% — 19 h bloqueadas"; "Ticket médio R$ 135,08 — 373 reservas fechadas"; "Cancelamentos 22 — de 408 reservas".
  - Card "De onde veio a receita" com barras: "Reservas avulsas R$ 50.385,00 88%" e "Horário fixo R$ 6.600,00 12%". Card "Receita por quadra": Quadra 4 - Padel R$ 13.475,00 24%, Quadra 2 - Areia coberta R$ 11.300,00 20%, Quadra 5 - Tênis R$ 10.490,00 18%, Quadra 1 - Areia R$ 10.120,00 18%, Quadra 3 - Padel R$ 8.000,00 14%, Quadra 6 - Pickleball R$ 3.600,00 6%.
  - Tabela (ver a página inteira) "Quadra · Receita · Reservas · Horas · Ocupação · Ticket médio · Em aberto", com "Mais forte: sábado, às 18h e 21h" embaixo de cada quadra, a ocupação com barrinha e o em aberto em laranja. Ex.: "Quadra 4 - Padel — R$ 13.475,00 — 74 · 2 canc. — 78,5 h — 23% — R$ 160,49 — R$ 480,00". No pé: "Clique numa quadra para ver o detalhe e a lista das reservas.".
- **No celular:** o seletor de período e "Exportar CSV" ficam em cima, os filtros e as datas em coluna, os números ("Receita das quadras R$ 56.985,00", "Em aberto R$ 1.670,00") em cartões lado a lado, e a tabela vira cartões.
- **Cliques:**
  - Período e datas recalculam tudo. "Exportar CSV" baixa `quadras-<início>-<fim>`.
  - Clicar numa quadra abre a janela "[quadra] · [período]" com "De onde veio a receita", "Reservas fechadas por forma de pagamento", "Horas por dia da semana", "Horas por horário", a lista "Reservas, diárias e day use" (Quando, Quem, Tipo, Status, Valor, com CSV próprio) e "Horário fixo" (Quando, Cliente, Vezes, Cada, No período). Sem imagem.
- **Estados capturados:**
  - Página inteira: [computador](10-financeiro/11-relatorios-quadras-inteira-desktop.jpg) · [celular](10-financeiro/11-relatorios-quadras-inteira-mobile.jpg).
- **Observações:**
  - Datas inválidas: "Escolha a data inicial e a final (a inicial antes da final).". Vazios dos cards: "Nenhuma receita no período."; na janela da quadra, "Nada reservado nesta quadra no período.". Sem fechamento pendente, o cartão diz "Tudo fechado".
  - R$ 56.985 de quadras em 21 dias não conversa com os R$ 15.810 recebidos no Resumo nem com os R$ 780 da aba Receita.
  - O ticket médio (R$ 135,08 × 373 = R$ 50.385) usa só as reservas avulsas, não a receita total do cartão ao lado.

### 10.12 Relatórios › Torneios
![Relatório de torneios (computador)](10-financeiro/12-relatorios-torneios-desktop.jpg)
![Relatório de torneios (celular)](10-financeiro/12-relatorios-torneios-mobile.jpg)

- **Rota:** `/reports` (aba "Torneios")
- **Como se chega:** em Relatórios, "Torneios" no seletor.
- **O que aparece (de cima para baixo):**
  - "Exportar CSV" no canto. Dois cartões largos: "Torneios 74" e "Participantes 0".
  - Filtros com a busca "Buscar por nome ou tipo", datas e atalhos.
  - Tabela "Nome · Tipo · Início (ordenada) · Fim · Participantes · Status": "Open de Verão — Competitivo — 06/12/2026 — 07/12/2026 — 0 — Ativo" (verde); "Super 8 Padel — 30/11/2026 — Pendente" (laranja); "Super 8 Padel duplas sorteadas — 28/11/2026 — Encerrada" (ciano); e assim por diante, quase todos com início 27/11 e fim 28/11.
- **No celular:** "Exportar CSV" em cima, os números ("Torneios 74", "Participantes 0") lado a lado, a busca e as datas em coluna, e cada torneio vira cartão.
- **Cliques:** "Exportar CSV" baixa `relatorio-tournaments`. Busca e datas filtram. As linhas não abrem o torneio.
- **Estados capturados:**
  - Página inteira: [computador](10-financeiro/12-relatorios-torneios-inteira-desktop.jpg) · [celular](10-financeiro/12-relatorios-torneios-inteira-mobile.jpg).
- **Observações:**
  - Todos com 0 participantes e muitos nomes repetidos (ex.: "Etapa 1 · Liga Pé na Areia", "Mexicano de Padel", "Interclubes por Equipes" várias vezes): dado do servidor de teste.
  - Tipo é sempre "Competitivo" (a outra opção é "Amistoso").

### 10.13 Relatórios › Aulas
![Relatório de aulas (computador)](10-financeiro/13-relatorios-aulas-desktop.jpg)
![Relatório de aulas (celular)](10-financeiro/13-relatorios-aulas-mobile.jpg)

- **Rota:** `/reports` (aba "Aulas")
- **Como se chega:** em Relatórios, "Aulas" no seletor.
- **O que aparece (de cima para baixo):**
  - "Exportar CSV" no canto do cabeçalho (exporta a tabela da aba).
  - Três números: "Cobrado" "R$ 4.870,00" ("Faturas do período"), "Recebido" em verde "R$ 3.310,00" ("Pagas") e "Pendente" em laranja "R$ 1.560,00" ("Em aberto + vencidas").
  - Seletor "Agrupar por": "Professor" (padrão) · "Turma" · "Esporte" · "Aluno" · "Tipo (mensal/avulsa)". Ao lado, "Competência | Caixa" e o botão "CSV".
  - Filtros: busca "Filtrar linhas", datas (do dia 1º do mês até hoje), atalhos de data e os seletores "Professor" ("Todos") e "Turma" ("Todas").
  - Barras de recebido (ciano) e pendente (laranja) por linha ("Prof. André Souza" R$ 3.080,00; "Prof. Renata Lima" R$ 1.790,00) e a tabela "Professor · Faturas · Alunos · Cobrado · Recebido · Pendente" ("Prof. André Souza 11 11 R$ 3.080,00 R$ 2.240,00 R$ 840,00").
- **No celular:** os números ficam em cartões lado a lado (o terceiro corta na borda e rola de lado); o "Agrupar por", "Competência | Caixa" e "CSV" quebram em linhas; filtros e datas em coluna.
- **Cliques:** agrupar, base (competência ou caixa), professor, turma e datas recalculam; "CSV" baixa `aulas-receita-<início>-<fim>`.
- **Estados capturados:**
  - Página inteira: [celular](10-financeiro/13-relatorios-aulas-inteira-mobile.jpg).
- **Observações:**
  - A soma dos dois professores (R$ 3.080 + R$ 1.790 = R$ 4.870) fecha com o "Cobrado".
  - Vazio: "Nenhuma cobrança de aula no período. Ajuste as datas ou os filtros.". Data trocada: "A data inicial é depois da final.".


## 11 · Configurações

Configurações é o que a conta da arena precisa para funcionar. Não fica na barra de cima: no computador abre pelo menu da arena (o botão com o logo, "Arena Pé na Areia" e a seta, no canto de cima à direita), item "Configurações". No celular abre pelo mesmo menu no avatar da arena do cabeçalho ou pela tela "Menu" da barra de baixo. Toda tela da seção tem o título "Configurações", a frase "O que a conta precisa para funcionar." e cinco abas com ícone: **Perfil da arena · Quadras · Equipe e acessos · Taxa do Velloo · Ajuda e suporte**. Três dessas abas têm um seletor bege logo abaixo (abas internas): Perfil da arena (Local / Horário e preço), Quadras (Quadras / Regras de reserva / Quadras paradas), Equipe e acessos (Equipe / Conta e segurança) e Taxa do Velloo (Resumo / Fatura do Velloo / Regra da taxa). Algumas telas saem da seção e abrem sem as abas: a tela de uma quadra, Nova quadra, Arena pronta e Convidar pessoa. Equipe e acessos, Conta e segurança e Taxa do Velloo são só do dono; quem é da equipe não vê essas abas. No celular as cinco abas viram uma faixa que rola de lado (a aba aberta fica visível; as outras ficam cortadas na borda).

### 11.1 Perfil da arena (Local)
![Perfil da arena (computador)](11-configuracoes/01-perfil-da-arena-desktop.jpg)
![Perfil da arena (celular)](11-configuracoes/01-perfil-da-arena-mobile.jpg)

- **Rota:** `/profile` (o endereço antigo `/configuracoes` leva para cá)
- **Como se chega:** menu da arena › "Configurações" (abre nesta aba); aba "Perfil da arena" de qualquer tela da seção.
- **O que aparece (de cima para baixo):**
  - Título "Configurações", a frase de apoio e as cinco abas, com "Perfil da arena" acesa (traço ciano embaixo).
  - Seletor bege "Local" (marcado, fundo branco) / "Horário e preço".
  - A capa da arena em faixa larga (foto de uma quadra de areia na praia, sem pessoas), com dois botões cinza escuros no canto direito: "Remover" e "Trocar capa". No pé da capa, em letra clarinha: "Capa · 1600 × 600 · aparece no topo do perfil no app".
  - Por cima da borda da capa, o logo da arena (onda petróleo e ciano num quadrado ciano) com um botão de câmera escuro no canto ("Trocar logo").
  - O nome "Arena Pé na Areia" em letra grande, sublinhado com tracejado (dá para editar ali mesmo), e embaixo "Beach Tennis, Padel, Tênis, Pickleball · 6 quadras" e, em ciano, "Aberto agora · fecha 23:00".
  - À direita, card branco com um anel ciano: "Perfil 7 de 7" e "Tudo pronto".
  - Menu lateral do perfil (esquerda): "Contato", "Local", "Comodidades", "Horário e preço", cada um com um ponto ciano (completo); separado por uma linha, o link "Equipe e acessos".
  - **Contato** ("Botões de WhatsApp e Instagram no perfil e no link de reserva"): dois campos com ícone, "WhatsApp da arena" com "+5511900000000" e "Instagram" com "@arenavelloodev".
  - **Local** ("O pino é o que o app usa pra mostrar a arena mais perto do jogador"): mapa (OpenStreetMap) com o pino ciano, botões "+" e "−", campo de busca com "Rua das Areias, 123 — São Paulo, SP" e o botão "Buscar", botão de mira à direita; no pé do mapa, "Rua das Areias, 123 — São Paulo, SP", "Arraste o pino até a entrada da arena · -23.550500, -46.633300" e a etiqueta verde-ciano "✓ Local confirmado".
  - **Comodidades** ("Toque pra marcar o que a arena tem", à direita "4 marcadas"): grade de quadradinhos com ícone. Marcados em ciano: "Estacionamento", "Vestiário", "Bar", "Wi-Fi". Brancos: "Ducha", "Lanchonete", "Loja", "Aluguel de raquete", "Área kids", "Churrasqueira", "Pet friendly", "Acessível", "Playground". O último é tracejado, para escrever: "Outra comodidade" com o exemplo "ex.: Fisioterapia".
  - Coluna da direita, "COMO APARECE NO APP": um celular desenhado com a capa, o logo, "Arena Pé na Areia", "aberto até 23:00" em ciano, as etiquetas "Estacionamento", "Bar", "Vestiário", "Wi-Fi", os botões "Reservar" (ciano) e "Como chegar" e um mapinha com o ponto.
- **No celular:** a capa e o logo ficam em cima, o nome desce para baixo do logo e o card "Perfil 7 de 7" vira uma faixa larga. Não há menu lateral; as seções Contato, Local e Comodidades vêm uma embaixo da outra, e a prévia "Como aparece no app" vai para o fim.
- **Cliques:**
  - "Trocar capa" / câmera do logo abrem a escolha de arquivo (sem capa, o botão diz "Escolher capa"). Arquivo que não é imagem: aviso "Selecione um arquivo de imagem.". "Remover" tira a capa.
  - Mudar nome, WhatsApp, Instagram ou comodidades faz aparecer embaixo uma barra flutuante "Alterações não salvas" com "Salvar" (vira "Salvando…"). Salvo: "Perfil salvo.". Erros: "Informe o nome da arena.", "WhatsApp inválido. Informe DDD e número, ou deixe em branco." (embaixo do campo: "Número inválido. Informe DDD e número."), "Não foi possível salvar o perfil. Tente de novo.".
  - "Buscar" procura o endereço e move o pino. Mensagens: "Escreva o endereço da arena para buscar.", "Endereço muito curto. Informe rua, número e cidade.", "Não encontramos esse endereço. Clique no mapa onde fica a arena.", "O mapa não tem o número desta rua: o pino caiu na rua. Arraste até a entrada da arena.". Botão de mira: "Centralizar no pino" (sem pino, "Usar minha localização (aproximada no computador)").
  - Quando o pino muda, a etiqueta vira o botão "Confirmar local" ("Confirmando…"), que grava na hora: "Local confirmado. É esse ponto que o app usa." (sem endereço: "Escreva o endereço da arena antes de confirmar.").
  - Itens do menu lateral rolam até a seção; "Horário e preço" abre a outra aba interna; "Equipe e acessos" leva a Conta e segurança (11.10).
- **Estados capturados:**
  - [Horário e preço](11-configuracoes/01-perfil-da-arena-horario-e-preco-desktop.jpg) · [celular](11-configuracoes/01-perfil-da-arena-horario-e-preco-mobile.jpg) — a outra aba interna. "Horário de funcionamento", com "Não cria horários de reserva: a grade e o preço são de cada quadra, em **Quadras**." (link) e o botão "Copiar segunda para os dias úteis". Uma régua de 06h a 06h do dia seguinte (06h, 10h, 14h, 18h, 22h, 02h, 06h) e uma linha por dia com uma barra ciano arrastável: Seg a Sex "07:00 – 23:00", Sáb "08:00 – 20:00", Dom "08:00 – 18:00". Rodapé: "Toque no dia para abrir ou fechar · arraste as pontas da barra para mudar o horário · pode passar da meia-noite". A prévia "Como aparece no app" continua à direita. No celular o horário de cada dia fica embaixo da barra.
  - Tema escuro: [computador](11-configuracoes/01-perfil-da-arena-escuro-desktop.jpg) · [celular](11-configuracoes/01-perfil-da-arena-escuro-mobile.jpg). Página inteira: [computador](11-configuracoes/01-perfil-da-arena-inteira-desktop.jpg) · [celular](11-configuracoes/01-perfil-da-arena-inteira-mobile.jpg).
- **Observações:**
  - Enquanto carrega: "Carregando o perfil da arena…"; o mapa: "Carregando mapa…".
  - Faltando algo, o card diz "Perfil X de 7" e "Falta: …" (logo, capa, whatsapp, endereço, local confirmado, comodidades, horário), e o ponto do item no menu lateral fica apagado.
  - O dia fechado aparece como "Fechado" no lugar do horário.
  - A aba se chama "Horário e preço", mas só tem o horário de funcionamento: o preço fica em cada quadra.
  - Na capa do computador a foto aparece cortada (quase só areia e rede); no celular e na prévia aparece o mar.

### 11.2 Quadras
![Quadras (computador)](11-configuracoes/02-quadras-desktop.jpg)
![Quadras (celular)](11-configuracoes/02-quadras-mobile.jpg)

- **Rota:** `/courts`
- **Como se chega:** aba "Quadras" de Configurações (abre na aba interna "Quadras").
- **O que aparece (de cima para baixo):**
  - Cabeçalho da seção com "Quadras" aceso; seletor "Quadras" (marcado) / "Regras de reserva" / "Quadras paradas".
  - "6 quadras. Toque numa quadra para ver a agenda e o preço." e, à direita, o botão ciano "+ Nova quadra".
  - Grade de cards brancos (4 por linha no computador), cada um com a foto da quadra em cima, o nome em negrito, o menu "•••", uma linha de esporte, cobertura e preço e o status com bolinha verde "Disponível":
    - "Quadra 1 - Areia" (praia) — "Beach tennis · R$ 80 a 120";
    - "Quadra 2 - Areia coberta" (praia) — "Beach tennis · coberta · R$ 100 a 140";
    - "Quadra 3 - Padel" (padel azul com vidro) — "Padel · coberta · R$ 120 a 160";
    - "Quadra 4 - Padel" (mesma foto) — "Padel · R$ 80 a 120";
    - "Quadra 5 - Tênis" (saibro) — "Tênis · R$ 80 a 120";
    - "Quadra 6 - Pickleball" (quadra azul ao pôr do sol) — "Pickleball · R$ 80 a 120".
- **No celular:** o botão "Nova quadra" desce para baixo da frase; os cards ficam um por linha, com a foto larga.
- **Cliques:**
  - Card → tela da quadra (11.5). "+ Nova quadra" → Nova quadra (11.6).
  - "•••" abre: "Editar quadra" (janela "Editar quadra" com a grade de horário e preço por dia, botões "Salvar alterações"), "Ver no link de reserva" (abre a página pública da arena em outra aba), "Desativar até uma data" (ou "Reativar quadra" se ela estiver inativa) e "Excluir quadra" (em vermelho).
  - "Excluir quadra" pede confirmação "Excluir a Quadra 1 - Areia?" com "Ela sai da agenda, do app e do link de reserva." e "Não dá para desfazer. Para parar por um tempo, desative até uma data.", botões "Manter quadra" e "Excluir quadra". Depois: "Quadra 1 - Areia excluída." (erro: "Não foi possível excluir a quadra. Tente de novo.").
  - Desativar/reativar: "Quadra X desativada." / "Quadra X reativada.".
- **Estados capturados:**
  - Página inteira: [celular](11-configuracoes/02-quadras-inteira-mobile.jpg).
- **Observações:**
  - Sem quadra: "Nenhuma quadra cadastrada" com "Cadastre a primeira quadra para ela aparecer na agenda e no app." e o botão "Nova quadra". Carregando: "Carregando…".
  - Com mais de 8 quadras aparece a busca "Buscar quadra pelo nome ou esporte" (sem resultado: "Nenhuma quadra com "…"", "Tente outro nome ou esporte.").
  - Arena reivindicada pelo cadastro mostra também o card de preço por esporte (não capturado).
  - Todas as quadras dizem "Disponível", mas em Quadras paradas (11.4) a Quadra 3 está em manutenção "Em andamento" e a Quadra 6 com bloqueio "Em andamento" às 18:30. O status do card só olha se a quadra foi desativada, não as paradas do dia.
  - A Quadra 2 se chama "Areia coberta", mas a foto é de praia aberta (a mesma da Quadra 1). As Quadras 3 e 4 usam a mesma foto.

### 11.3 Regras de reserva
![Regras de reserva (computador)](11-configuracoes/03-regras-de-reserva-desktop.jpg)
![Regras de reserva (celular)](11-configuracoes/03-regras-de-reserva-mobile.jpg)

- **Rota:** `/courts` com a aba interna "Regras de reserva" (o endereço direto é `/courts?aba=regras`)
- **Como se chega:** Configurações › Quadras › "Regras de reserva"; também pelo passo "Regras e pagamento" da Arena pronta (11.7) e, para arena sem regras salvas, logo depois de salvar a primeira quadra.
- **O que aparece (de cima para baixo):**
  - "Valem para todas as quadras. A forma de pagamento de uma quadra específica muda em Editar quadra."
  - Faixa laranja-clara com triângulo de alerta: "Sua arena ainda não salvou as regras. Até salvar, vale o jeito antigo: quem paga online é confirmado na hora, quem vai pagar na arena espera você aprovar, e o jogador pede o cancelamento para você decidir."
  - Card branco das regras:
    - "Como o atleta paga": três caixas marcadas em ciano, "No local" ("Paga na recepção ou na quadra."), "PIX pelo app" ("Pago na hora. O valor entra no seu saldo para saque."), "Cartão pelo app" ("No crédito. O valor entra no seu saldo para saque.").
    - "Prazo para pagar no app": seletor "15 min" (marcado) / "30 min" / "1 hora".
    - "Aprovação": chave desligada "Confirmar reservas do app sem eu aprovar", com "Desligado, a reserva fica pendente e se confirma sozinha em 30 min se você não responder."
    - "Cancelamento": "Grátis até" ("12 horas antes") e "Multa depois disso" ("50% do valor"). Embaixo, "**Estorno automático pelo app.** O jogador cancela no app e o dinheiro volta pelo mesmo meio: PIX em minutos, cartão em até 10 dias úteis na fatura. Dentro do prazo grátis, volta tudo. Fora do prazo, volta no máximo o valor pago menos a multa." e "Exemplo: horário de R$ 120,00, pago na reserva, multa de R$ 60,00 → estorno de R$ 60,00."
    - "Antecedência": "Reservar com até" ("30 dias") e "No mínimo" ("1 hora antes"), com "Quem reserva com menos de 12h de antecedência já entra fora do prazo de cancelamento grátis. O app avisa isso antes de confirmar."
  - Card fechado "Mais regras" ("Pagar online antes, confirmar sozinho depois de um tempo, dividir o pagamento, falta e regras gerais.") com seta para abrir.
  - Coluna da direita, "Como o jogador vê no app": caixa bege com "**Pagamento:** Aceita PIX e cartão. Pague na hora de reservar. O PIX expira em 15 min.", "**Confirmação:** A arena confirma em até 30 min.", "**Dá para dividir:** Você paga a reserva e divide entre até 4 pessoas, contando você: cada um paga a parte pelo app e o valor volta pra você.", "**Cancelamento:** Cancele pelo app. Grátis até 12h antes do horário, com estorno total. Depois disso, multa de 50% do horário e você recebe de volta o que pagou menos a multa. Não comparecer: cobra 100%.", "**Quando reservar:** De 1 hora até 30 dias antes.", "**Regras da arena:** Obrigatório o uso de calçado adequado. Bebida em garrafa fechada." Embaixo: "Mudanças valem para reservas novas. As já feitas seguem a regra de quando foram feitas."
  - No fim, à direita: "Descartar mudanças" (cinza, apagado) e "Salvar regras" (ciano).
- **No celular:** o seletor de abas internas quebra em duas linhas ("Regras de / reserva"); o card das regras ocupa a largura e a prévia "Como o jogador vê no app" vai para baixo dele.
- **Cliques:**
  - As opções das listas: "Grátis até" ("Até a hora do jogo", "2 horas antes", "6 horas antes", "12 horas antes", "1 dia antes", "2 dias antes"); "Multa depois disso" ("Sem multa", "25% do valor", "50% do valor", "100% do valor", "Valor fixo", que abre o campo do valor); "Reservar com até" (7, 14, 15, 30, 60, 90 dias); "No mínimo" ("Sem mínimo", "30 minutos antes", "1 hora antes", "2 horas antes"). Com "Sem multa": "Sem multa, quem cancela fora do prazo não recebe estorno.".
  - "Mais regras" abre: "Quando pagar online" (ex.: "Tudo na reserva"), "Se você não responder" › "Confirmar sozinho depois de" (inclui "Nunca: sempre eu aprovo"), "Só confirmar automático se estiver pago", "Permitir dividir o pagamento" ("Quem reserva convida os parceiros e cada um paga a sua parte pelo app."; sem PIX nem cartão, fica apagado com "Precisa de PIX ou cartão pelo app."), "Cobrar quem não comparecer", "Limitar reservas futuras por jogador" e o campo "Regras gerais".
  - A prévia muda na hora com cada escolha.
  - "Salvar regras" ("Salvando…") → "Regras salvas." (erro: "Não foi possível salvar as regras. Tente de novo."). "Descartar mudanças" volta ao que estava (só acende quando algo mudou).
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/03-regras-de-reserva-inteira-desktop.jpg) · [celular](11-configuracoes/03-regras-de-reserva-inteira-mobile.jpg).
- **Observações:**
  - Carregando: "Carregando as regras…".
  - Com a aprovação ligada, a frase muda; com ela desligada e sem confirmação automática, o código diz "Desligado, cada reserva fica pendente até você aprovar.".
  - A faixa diz que a arena ainda não salvou as regras, mas a tela já mostra escolhas preenchidas (os valores padrão) e a prévia descreve essas escolhas, não o "jeito antigo" que vale até salvar.
  - A prévia diz "Aceita PIX e cartão. Pague na hora de reservar." embora "No local" também esteja marcado.

### 11.4 Quadras paradas
![Quadras paradas (computador)](11-configuracoes/04-quadras-paradas-desktop.jpg)
![Quadras paradas (celular)](11-configuracoes/04-quadras-paradas-mobile.jpg)

- **Rota:** `/inactivities`
- **Como se chega:** Configurações › Quadras › "Quadras paradas".
- **O que aparece (de cima para baixo):**
  - "3 paradas · 1 manutenção · 2 bloqueios" e, à direita, o botão ciano "+ Parar uma quadra".
  - Filtro "Todas 3" (marcado, contador ciano) / "Manutenção 1" / "Bloqueio 2".
  - Busca "Buscar por nome ou quadra..." e os campos "Data inicial" e "Data final" ("Escolha o dia").
  - Tabela com as colunas "Identificação", "Início" (com seta de ordenação), "Fim", "Tipo", "Status", "Ações":
    - "Troca da rede" / "Quadra 6 - Pickleball" — 21/12/2026 20:00 a 21:00 — etiqueta ciano "Bloqueio" — "Programada" (azul claro);
    - "Jogo da casa" / "Quadra 6 - Pickleball" — 21/12/2026 18:00 a 20:00 — "Bloqueio" — "Em andamento" (verde);
    - "Troca do vidro" / "Quadra 3 - Padel" — 21/12/2026 07:00 a 23:00 — etiqueta bege "Manutenção" — "Em andamento".
  - Em cada linha, os botões de lápis ("Editar") e lixeira ("Excluir").
- **No celular:** o botão desce para baixo do resumo; busca e datas ficam empilhadas; aparece o botão de ordem "Início: do maior para o menor"; cada parada vira um cartão com os rótulos em caixa alta ("IDENTIFICAÇÃO:" …).
- **Cliques:**
  - "+ Parar uma quadra" abre a janela "Parar uma quadra" em 3 passos: "Tipo" (Manutenção ou Bloqueio), "Identificação e quadra" ("Nome / motivo", quadras) e "Período" ("Data", "Início", "Fim", "Dia inteiro", "Termina em outro dia (opcional)" com "Deixe vazio para encerrar no mesmo dia."), com um "Resumo" embaixo. Salvo: "Quadra parada." (falha: "Não foi possível parar a quadra. Tente de novo."). Se houver reserva no horário, pode vir um aviso.
  - Lápis abre a mesma janela como "Editar parada" (a quadra fica travada): "Parada atualizada." / "Não foi possível salvar a parada. Tente de novo.".
  - Lixeira pede "Excluir esta parada? A quadra volta a ficar livre nesse horário." → "Parada excluída." (erro: "Não foi possível excluir a parada. Tente de novo.").
- **Estados capturados:**
  - Página inteira: [celular](11-configuracoes/04-quadras-paradas-inteira-mobile.jpg).
- **Observações:**
  - Sem parada: "Nenhuma quadra parada." com "Pare uma quadra para manutenção ou uso interno: os horários saem da reserva na hora." e o botão. Carregando: "Carregando…".
  - Outros status possíveis: "Concluída" (já passou) e "Cancelada".
  - O "Jogo da casa" está cadastrado como bloqueio de quadra.

### 11.5 Quadra (detalhe de uma quadra)
![Quadra (computador)](11-configuracoes/05-quadra-desktop.jpg)
![Quadra (celular)](11-configuracoes/05-quadra-mobile.jpg)

- **Rota:** `/courts/:id` (na captura, a Quadra 1)
- **Como se chega:** tocar num card em Quadras (11.2).
- **O que aparece (de cima para baixo):**
  - Sem as abas de Configurações. Botão de voltar "<" num quadrado branco, o título "Quadra 1 - Areia" e, embaixo, "Beach Tennis".
  - À direita: "Link público" (contorno ciano, ícone de compartilhar), "Editar" (lápis, sem borda) e "Excluir" (vermelho, lixeira).
  - A foto da quadra (praia) e, ao lado, cinco quadradinhos: "Tipo" "Beach Tennis"; "Reservas ativas" "10"; "Pendentes" "2" (em laranja); "Slot" "60min"; "Pagamento" "Todas as formas".
  - Card "Características" com duas etiquetas de check: "Arquibancada" e "Rede nova".
  - Card "Reservas ativas" ("10 no total"), uma linha por reserva com o logo do Velloo no lugar da foto, nome, data e hora e a etiqueta de status: "Ana Beatriz Ramos 19/11/2026 19:00 – 20:00" (Concluído, verde), "Bruno Tavares 21/11/2026 20:00 – 21:00" (Concluído), "Diego Nogueira 24/11/2026 18:00 – 19:00" (Concluído), "Ana Beatriz Ramos 26/11/2026 19:00 – 20:00" (Confirmado, ciano), "Aula experimental 26/11/2026 20:00 – 21:00" (Pendente, laranja), "Bruno Tavares 27/11/2026 07:00 – 08:00" (Confirmado), "Carla Menezes 28/11/2026 21:00 – 22:00" (Confirmado), "Diego Nogueira 02/12/2026 10:00 – 11:00" (Pendente), "Sofia Vieira 28/11/2026 19:00 – 20:00" (Confirmado), "Bruno Lima 27/11/2026 10:00 – 11:00" (Confirmado).
- **No celular:** os três botões ficam embaixo do título ("Excluir" numa segunda linha); a foto ocupa a largura e os quadradinhos ficam dois por linha.
- **Cliques:**
  - "<" → Quadras. "Link público" copia o link de reserva da arena: "Link público copiado." (sem área de transferência, mostra o link num aviso).
  - "Editar" abre a janela "Editar quadra" ("Identificação": "Nome", "Tipo"; "Imagem e características": "Imagem", "Características" com "Outra característica"), rodapé "Edição rápida" · "Horário e preços por dia ficam na lista de quadras." e os botões "Cancelar" e "Salvar alterações". Salvo: "Quadra atualizada." (erros: "Informe o nome da quadra.", "Informe o tipo da quadra.", "Não foi possível atualizar a quadra. Tente de novo.").
  - "Excluir" pede "Excluir esta quadra? Esta ação não pode ser desfeita." → "Quadra excluída." e volta para Quadras.
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/05-quadra-inteira-desktop.jpg) · [celular](11-configuracoes/05-quadra-inteira-mobile.jpg) — mostram a lista inteira das 10 reservas.
- **Observações:**
  - Carregando: "Carregando…" com o título "Detalhes da quadra". Quadra que não existe: "Quadra não encontrada", "O link pode estar desatualizado. Volte para a lista de quadras." e o botão "Ver quadras".
  - Quadra desativada mostra a etiqueta "Inativa" na foto. Quando há, aparecem também os cards "Bloqueios" e "Manutenção" (esta quadra não tem).
  - "Reservas ativas" conta também as já concluídas (o código só tira as canceladas e recusadas).
  - As datas das reservas são de 19/11 a 02/12, não foram trazidas para perto de 21/12: reservas "Confirmado" e "Pendente" de novembro aparecem como ativas. A lista também não está em ordem de data (28/11 e 27/11 vêm depois de 02/12).
  - "Link público" é o link da arena, não da quadra.
  - O título diz "Beach Tennis" e a lista de quadras diz "Beach tennis".

### 11.6 Nova quadra
![Nova quadra (computador)](11-configuracoes/06-nova-quadra-desktop.jpg)
![Nova quadra (celular)](11-configuracoes/06-nova-quadra-mobile.jpg)

- **Rota:** `/courts/new`
- **Como se chega:** "+ Nova quadra" em Quadras; passo "Quadras com horário e preço" da Arena pronta quando ainda não há quadra.
- **O que aparece (de cima para baixo):**
  - Sem as abas de Configurações. Link de voltar "< Quadras" e o título "Nova quadra".
  - Card com os passos "1 Quadra" (aceso em ciano) — "2 Horário e preço" — "3 Pagamento".
  - "Nome" já preenchido com "Quadra 7" e a dica "Aparece na mesa, no app e no link de reserva."
  - "Esporte": seletor "Beach tennis" (marcado) / "Padel" / "Tênis" / "Pickleball".
  - "Piso": botões "Areia" (marcado em ciano claro), "Sintético", "Saibro", "Cimento", "Grama".
  - "Estrutura": caixas "Coberta" e "Iluminação" (marcadas), "Placar" e "Arquibancada".
  - "Foto": área tracejada "Arraste a foto da quadra" e "JPG ou PNG, de cima ou da lateral".
  - Rodapé: "Voltar" (contorno) e "Continuar para horário e preço" (ciano).
  - À direita, "Como o atleta vê": um retângulo cor de areia no lugar da foto, "Quadra 7" e "Beach tennis · areia · coberta".
- **No celular:** os passos mostram só os números, com o nome do passo atual embaixo ("Quadra"); piso e estrutura quebram em duas linhas; "Pickleball" fica cortado na borda do seletor.
- **Cliques:**
  - "Continuar para horário e preço" vai ao passo 2 (sem nome: "Dê um nome para a quadra. É ele que aparece na mesa e no app."). O passo 2, "Horário e preço padrão" ("Vale para todos os dias. Só cadastre a exceção do dia que for diferente."), tem "Abre às", "Fecha às", "Duração de cada horário" ("Começa sempre na hora cheia."), "Valor por hora", "Horário nobre a partir de" ("Sem horário nobre: o dia todo no mesmo valor."), "Valor no horário nobre", o bloco "Algum dia é diferente?" para exceções e, à direita, a "Prévia da semana". Lá, o botão vira "Salvar quadra" ("Salvando…").
  - Erros do passo 2: "Informe o valor por hora.", "O horário de fechar precisa vir depois do de abrir.", "Informe o valor do horário nobre ou apague o horário de começo dele.", "Escolha os dias de cada exceção.", "Não foi possível salvar a quadra. Tente de novo.". Foto que não é JPG/PNG: "Use uma foto JPG ou PNG.".
  - Depois de salvar: se a arena nunca salvou as regras, "Quadra 7 salva. Agora as regras e o pagamento." e vai para Regras de reserva (é o passo 3, "Pagamento"), seguindo depois para a Arena pronta; senão "Quadra 7 salva." e volta para Quadras.
  - "Voltar" no passo 1 → Quadras; no passo 2 → passo 1.
- **Estados capturados:**
  - Página inteira: [celular](11-configuracoes/06-nova-quadra-inteira-mobile.jpg).
- **Observações:**
  - O passo 2 (horário e preço) não tem imagem.
  - O nome sugerido é sempre "Quadra" + (número de quadras + 1).
  - A prévia mostra "coberta", mas não "iluminação" (o resumo só leva o piso e algumas estruturas).

### 11.7 Arena pronta
![Arena pronta (computador)](11-configuracoes/07-arena-pronta-desktop.jpg)
![Arena pronta (celular)](11-configuracoes/07-arena-pronta-mobile.jpg)

- **Rota:** `/courts/pronta`
- **Como se chega:** é o fim do caminho de montar a arena (primeira quadra › regras de reserva). Não tem aba nem item de menu.
- **O que aparece (de cima para baixo):**
  - Título "A arena está pronta para receber reservas" e "O link já mostra os horários livres."
  - Card "Link de reserva": ícone de copiar, "velloo.com.br/p/arena/6aa01d0be1d1e37dab22b57a" e o botão "Copiar link".
  - "Para abrir de vez", uma lista de passos com bolinha:
    - "Quadras com horário e preço" — feito (check verde, texto riscado);
    - "Regras e pagamento" — "Como o atleta paga e cancela." (bolinha ciano: o próximo a fazer);
    - "Postar o card no Instagram" — "Os atletas descobrem a arena pelo link." com o botão ciano "Gerar card";
    - "Importar os clientes que você já tem" — feito (riscado).
  - À direita, o card petróleo para o Instagram: "Reserve pelo Velloo" (ciano), "Arena Pé na Areia" em branco grande, "6 quadras · das 7h às 0h30", o logo "velloo" e "velloo.com.br". Embaixo, o botão "Baixar card para Story e Feed".
- **No celular:** o link aparece cortado ("velloo.com.br/p/ar…"); o card do Instagram vai para baixo da lista.
- **Cliques:**
  - O link abre a página pública em outra aba. "Copiar link" → "Link copiado." (falha: "Não foi possível copiar. Selecione o link e copie.").
  - "Regras e pagamento" (quando falta) → Regras de reserva. "Quadras com horário e preço" (quando falta, com "Cadastre a primeira quadra.") → Nova quadra. "Importar os clientes…" (quando falta, com "Planilha ou contatos do celular.") → Clientes.
  - "Gerar card" e "Baixar card para Story e Feed" baixam duas imagens PNG (Story 1080 × 1920 e Feed 1080 × 1350): "Card baixado: Story e Feed." (botão vira "Gerando…"; erro: "Não foi possível gerar o card. Tente de novo.").
- **Estados capturados:**
  - Página inteira: [celular](11-configuracoes/07-arena-pronta-inteira-mobile.jpg).
- **Observações:**
  - Com pagamento online liberado, a frase vira "O link já mostra os horários livres e aceita pagamento.".
  - O card diz "das 7h às 0h30" (soma das grades das quadras), mas o horário de funcionamento do perfil é 07:00 – 23:00 (11.1).
  - O título diz que a arena está pronta mesmo com "Regras e pagamento" ainda por fazer.

### 11.8 Equipe
![Equipe (computador)](11-configuracoes/08-equipe-desktop.jpg)
![Equipe (celular)](11-configuracoes/08-equipe-mobile.jpg)

- **Rota:** `/equipe`
- **Como se chega:** Configurações › "Equipe e acessos" (abre em "Equipe"). Só o dono vê.
- **O que aparece (de cima para baixo):**
  - Aba "Equipe e acessos" acesa; seletor "Equipe" (marcado) / "Conta e segurança".
  - "Cada pessoa entra com o próprio login e vê só o que você liberar." e o botão ciano "+ Convidar pessoa".
  - Tabela "Pessoa", "Função", "Status", "Pode usar", "Último acesso" e ações. Avatares com iniciais coloridas:
    - "MD" "Marcelo Duarte" / "você" — "Dono" (negrito) — "Ativo" (verde) — "Tudo" — "agora";
    - "CD" "Carla Duarte" / "carla@arenapenaareia.com.br" — "Gestor" — "Ativo" — "Todas as seções" — "hoje, 17:55" — botão "Editar";
    - "HC" "Henrique Castro" / "recepcao@arenapenaareia.com.br" — "Recepção" — "Ativo" — "Agenda e balcão, Competições, Pessoas" — "hoje, 18:10" — "Editar";
    - "LM" "Larissa Moura" / "larissa.moura@email.com" / "Convite enviado há 2 dias" (laranja) — "Personalizado" — "Convite enviado" (laranja) — "Aulas, Social" — "ainda não entrou" — "Reenviar".
  - Faixa ciano-clara com ícone de link: "Professores e operadores de mesa também continuam podendo entrar pelo link sem login (presença com PIN e mesa de resultados). A equipe é para quem precisa usar o dash ou o app do gestor."
- **No celular:** cada pessoa vira um cartão com "Função:", "Status:", "Pode usar:" e "Último acesso:" e o botão à direita do nome.
- **Cliques:**
  - "+ Convidar pessoa" → Convidar pessoa (11.9). "Editar" ou o nome → "Acesso de Carla Duarte" (mesmo formulário, em `/equipe/:id/editar`, com "Salvar alterações", "Desativar acesso" / "Reativar acesso" e "Remover acesso").
  - "Reenviar" ("Reenviando…") → "Convite reenviado para larissa.moura@email.com. O link anterior parou de valer." (erro: "Não foi possível reenviar o convite.").
  - Pessoa desativada tem "Reativar" → "Fulana foi reativada. Ela entra com a mesma senha.".
- **Estados capturados:**
  - Página inteira: [celular](11-configuracoes/08-equipe-inteira-mobile.jpg).
- **Observações:**
  - Carregando: "Carregando a equipe…". Erro: "Não foi possível carregar a equipe.". Servidor sem a função ainda: "A Equipe ainda não está disponível" com "Ela entra no ar com a próxima atualização do Velloo. Até lá, o painel continua com um login só, o da arena.".
  - No tema escuro o item marcado do seletor ("Equipe") quase não se distingue do outro.

### 11.9 Convidar pessoa
![Convidar pessoa (computador)](11-configuracoes/09-convidar-pessoa-desktop.jpg)
![Convidar pessoa (celular)](11-configuracoes/09-convidar-pessoa-mobile.jpg)

- **Rota:** `/equipe/convidar`
- **Como se chega:** "+ Convidar pessoa" na Equipe (11.8).
- **O que aparece (de cima para baixo):**
  - Sem as abas de Configurações. "< Equipe" e o título "Convidar pessoa".
  - Card com "Nome" ("Nome da pessoa") e "E-mail" ("nome@email.com"), com "É com ele que a pessoa entra. O convite chega nesse e-mail."
  - Card "Função": "Gestor vê tudo; Recepção, a agenda, os clientes e as inscrições. Ajuste marcando ou desmarcando." e três botões grandes "Gestor", "Recepção" (marcado em ciano claro), "Personalizado".
  - Lista de seções com caixa de marcar e explicação: "Início" (cinza, travado: "Sempre liberado, mostra só os blocos das seções abaixo"), "Agenda e balcão" ✓ ("Reservas, horários fixos, day use e receber no balcão"), "Aulas" ("Turmas, presença e reposições"), "Competições" ✓ ("Torneios, ligas, rankings e mesa de resultados"), "Pessoas" ✓ ("Clientes, avaliações e conversas"), "Social" ("Feed e publicações da arena"), "Financeiro" ("Recebimentos, saques e relatórios"), "Configurações" ("Quadras, preços e perfil da arena").
  - Rodapé: "Cancelar" e "Enviar convite".
  - À direita, "O que essa pessoa vai ver": uma barra petróleo imitando o menu dela com "Início" (marcado), "Agenda", "Competições", "Pessoas"; "Não aparece pra ela": "Aulas, Social, Financeiro, Configurações"; "Só você, o dono, vê": "Equipe e acessos, Conta e segurança, Taxas do Velloo, Dados da empresa e contas de recebimento"; e "Ela recebe o convite por e-mail, cria a própria senha e entra no dash e no app do gestor com o e-mail dela. Dá pra mudar, desativar ou tirar o acesso a qualquer hora."
- **No celular:** Nome e E-mail ficam um embaixo do outro; "Personalizado" desce para uma segunda linha; a prévia vai para o fim.
- **Cliques:**
  - "Gestor" marca tudo; "Recepção" marca Agenda e balcão, Competições e Pessoas; marcar ou desmarcar à mão vira "Personalizado". A prévia muda na hora.
  - "Enviar convite" ("Enviando…") → "Convite enviado para nome@email.com." e volta para a Equipe. E-mail já usado, inválido ou do próprio dono: a mensagem aparece embaixo do campo. Outros erros: "Não foi possível convidar.".
  - Se o Velloo não conseguir mandar o e-mail, abre a janela "Mande o convite para Fulana" ("Não deu para mandar o e-mail pelo Velloo agora. Envie o link do seu e-mail ou WhatsApp: …"), com o link, "O link vale 7 dias e só funciona uma vez.", "Copiar convite" ("Convite copiado. Cole na conversa ou no e-mail.") e "Pronto".
  - "Cancelar" / "< Equipe" → Equipe.
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/09-convidar-pessoa-inteira-desktop.jpg) · [celular](11-configuracoes/09-convidar-pessoa-inteira-mobile.jpg).
- **Observações:**
  - Na edição de quem já está na equipe, o e-mail fica travado com "É o login dela. Para outro e-mail, remova e convide de novo.". "Remover acesso" pede "Remover Fulana da equipe?" ("Ela sai do painel e do app do gestor na hora. Para voltar, é só convidar de novo."); convite pendente vira "Cancelar convite".
  - Pessoa que não existe mais: "Essa pessoa não está mais na equipe" e "Ela pode ter sido removida em outro aparelho.".
  - A prévia escreve "Taxas do Velloo" (plural); a aba se chama "Taxa do Velloo".

### 11.10 Conta e segurança
![Conta e segurança (computador)](11-configuracoes/10-conta-e-seguranca-desktop.jpg)
![Conta e segurança (celular)](11-configuracoes/10-conta-e-seguranca-mobile.jpg)

- **Rota:** `/conta`
- **Como se chega:** Configurações › Equipe e acessos › "Conta e segurança"; link "Equipe e acessos" do menu lateral do Perfil da arena. Só o dono vê.
- **O que aparece (de cima para baixo):**
  - Seletor "Equipe" / "Conta e segurança" (marcado) e a frase "A conta do dono da Arena Pé na Areia: senha, sessões e dados da empresa."
  - Menu lateral: "Conta", "Senha", "Login e verificação", "Sessões", "Acesso do suporte", "Dados da empresa", "Desativar conta".
  - **Conta** ("Dados de quem é responsável pela arena. Não aparecem no app."): "Nome do responsável" vazio ("Seu nome"), "E-mail de acesso" com "contato@arenapena…" e "Trocar", "WhatsApp de acesso" com "N." (cortado), a etiqueta amarela "Não confirmado" e "Confirmar". Rodapé: "Trocar e-mail ou WhatsApp pede um código enviado ao contato atual."
  - **Senha** ("Trocar a senha encerra as outras sessões abertas"): "Senha atual", "Nova senha", "Repetir nova senha" (com olho para mostrar), uma régua de força em 4 tracinhos e as regras "8 ou mais caracteres", "letra e número", "diferente das últimas 3"; botão "Trocar senha".
  - Rolando (ver a página inteira):
    - **Login e verificação** ("Entra com o e-mail e a senha, no painel e no app Velloo Club"): caixa laranja-clara "Falta confirmar o WhatsApp de acesso" ("As duas opções abaixo usam o WhatsApp de acesso: o código de entrada e o aviso vão para ele. Confirme o número para poder ligar."), campo "WhatsApp de acesso" ("(46) 9 0000-0000") e botão apagado "Confirmar WhatsApp". Duas chaves desligadas e apagadas: "Verificação em duas etapas" e "Aviso de novo acesso" ("Liga depois de confirmar o WhatsApp de acesso: …").
    - **Onde a conta está aberta** ("Encerre o que você não reconhecer", botão "Sair de todos os outros"): 22 linhas "Aparelho desconhecido", a primeira "hoje às 14:04" com "Este dispositivo" e as outras de "hoje às 13:21" a "hoje às 12:12", cada uma com "Encerrar".
    - **Acesso do suporte Velloo** (chave desligada): "Permite que a equipe do Velloo entre no painel pra ajudar a configurar quadras, torneios e o que precisar, sem pedir sua senha." Caixa "ÚLTIMOS ACESSOS DO SUPORTE": "Ninguém do suporte entrou ainda." e "Todo acesso fica registrado aqui."
    - **Dados da empresa** ("Quem recebe os pagamentos da arena. O titular da **conta para saque** tem que ser o mesmo."): seletor "Empresa (CNPJ)" / "Pessoa física (CPF)", campos "CNPJ*" ("00.000.000/0000-00") e "Razão social*" ("Como está no CNPJ"), botão "Salvar dados da empresa".
    - **Desativar conta** (card rosado, título vermelho): "A arena sai do app e o painel fica bloqueado. Dá pra reativar em 30 dias." e o botão "Desativar".
- **No celular:** o menu lateral vira uma fileira de botões que rola de lado ("Conta", "Senha", "Login e verificação", "Sessões"…); os campos ficam um embaixo do outro e o WhatsApp aparece inteiro: "Não informado".
- **Cliques:**
  - Salvar o nome: "Nome do responsável salvo.". "Trocar" (e-mail) e "Confirmar" (WhatsApp) abrem uma janela que pede o código enviado ao contato atual.
  - "Trocar senha" → "Senha trocada. As outras sessões foram encerradas.".
  - "Encerrar" → "Sessão encerrada."; "Sair de todos os outros" → "Pronto: só este aparelho continua com a conta aberta.".
  - Desligar a verificação em duas etapas abre a confirmação "Desligar a verificação em duas etapas".
  - "Desativar" abre "Desativar a conta da arena"; depois: "Conta desativada. Para reativar, é só entrar de novo em até 30 dias.".
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/10-conta-e-seguranca-inteira-desktop.jpg) · [celular](11-configuracoes/10-conta-e-seguranca-inteira-mobile.jpg).
- **Observações:**
  - No computador o campo do WhatsApp corta "Não informado" para "N." (a etiqueta e o botão ocupam o espaço).
  - O "Nome do responsável" está vazio, mas a Equipe mostra o dono como "Marcelo Duarte".
  - As 22 sessões são as aberturas do navegador de captura, com a hora real da gravação ("hoje às 12:12" a "14:04"), e não batem com a hora simulada de 18:30. O nome "Aparelho desconhecido" é o que o painel mostra quando não reconhece o navegador.

### 11.11 Taxa do Velloo (Resumo)
![Taxa do Velloo (computador)](11-configuracoes/11-taxa-do-velloo-desktop.jpg)
![Taxa do Velloo (celular)](11-configuracoes/11-taxa-do-velloo-mobile.jpg)

- **Rota:** `/assinatura` (o endereço antigo `/plano` leva para cá)
- **Como se chega:** Configurações › "Taxa do Velloo"; menu da arena › "Taxa do Velloo". Só o dono vê.
- **O que aparece (de cima para baixo):**
  - Seletor "Resumo" (marcado) / "Fatura do Velloo" / "Regra da taxa".
  - Faixa petróleo grande: "Sem mensalidade" (ciano), "O Velloo Club é grátis para a sua arena." e "O Velloo ganha R$ 0,47 por pagamento: o atleta paga junto quando paga pelo app ou pelo link, e o que você recebe no balcão entra na fatura do mês." À direita, um quadro mais claro: "Fatura do Velloo de dezembro até agora", "R$ 28,67", "Fecha em 31/12 · sai dos seus recebimentos" e o botão ciano "Ver fatura".
  - "Taxa por ação" com "Vale para cobranças enviadas pelo Velloo. Pelo app, o atleta sempre paga." e o link "Ver a regra da taxa". Uma linha por ação, com o valor e a chave "Atleta paga" / "Arena absorve":
    - "Reserva avulsa, diária e day use" / "por reserva ou entrada" — R$ 0,47 — Atleta paga;
    - "Aula avulsa e pacote de aulas" / "por venda" — R$ 0,47 — Arena absorve;
    - "Mensalidade: aula, plano ou horário fixo" / "por pessoa, por mês" — R$ 0,47 — Arena absorve;
    - "Inscrição em torneio ou etapa" / "por atleta" — R$ 0,47 — Atleta paga;
    - "Taxa de liga e filiação" / "por atleta" — R$ 0,47 — Atleta paga.
  - "Custo do pagamento pelo Velloo: Pix 0,99%, cartão R$ 0,39 + 3,99%, pago por quem paga a taxa."
  - "Pagamento da fatura": chave ligada "Descontar dos meus recebimentos" ("O que o saldo não cobrir fica na fatura do mês, que vence no dia 10.") e o campo "Email da fatura" com "financeiro@arenapenaareia.com.br".
- **No celular:** a faixa petróleo empilha o texto e o quadro da fatura; as linhas de taxa ficam com a chave embaixo do nome.
- **Cliques:**
  - "Ver fatura" → Fatura do Velloo (11.12). "Ver a regra da taxa" → Regra da taxa (11.13).
  - Cada troca da chave salva na hora: "Quem paga a taxa foi salvo." (erro: "Não foi possível salvar quem paga a taxa."). A chave do desconto também ("Não foi possível salvar o desconto dos recebimentos.").
  - Mudar o e-mail mostra "Salvar email" ("Salvando…") → "Email da fatura salvo." (erro embaixo do campo: "Não foi possível salvar o email da fatura.").
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/11-taxa-do-velloo-inteira-desktop.jpg) · [celular](11-configuracoes/11-taxa-do-velloo-inteira-mobile.jpg).
- **Observações:**
  - No tema escuro, a opção marcada das chaves "Atleta paga / Arena absorve" quase não se distingue da outra (as duas ficam escuras).

### 11.12 Fatura do Velloo
![Fatura do Velloo (computador)](11-configuracoes/12-fatura-do-velloo-desktop.jpg)
![Fatura do Velloo (celular)](11-configuracoes/12-fatura-do-velloo-mobile.jpg)

- **Rota:** `/financial/fatura-velloo`
- **Como se chega:** Taxa do Velloo › "Fatura do Velloo" ou o botão "Ver fatura".
- **O que aparece (de cima para baixo):**
  - "Dezembro de 2026 · em aberto até 31/12" e, à direita, as setas "<" ("Mês anterior") e ">" ("Próximo mês", apagada) e o botão "Baixar extrato".
  - Três números: "R$ 28,67" "até agora"; "R$ 4.870" "recebidos pelo Velloo no mês"; "R$ 0" "a pagar: sai do saldo".
  - Tabela "Ação", "Quantas", "Taxa", "Total": "Reservas recebidas no balcão" 31 × R$ 0,47 = R$ 14,57; "Aulas em que a arena absorve a taxa" 18 = R$ 8,46; "Mensalidades recebidas por fora" 12 = R$ 5,64; "Total" R$ 28,67.
  - "Lançamentos" com o link "Ver todos (5)" e a tabela "Quando", "O quê", "Como recebeu", "Taxa": "20/12 18:05 · Reserva no balcão — Bruno Lima — Quadra 1 - Areia 20/12 18:00 · Dinheiro no balcão · R$ 0,47"; "09/12 10:20 · Mensalidade — Pedro Vieira — Tênis kids · Pix direto na conta da arena"; "02/12 09:00 · Horário fixo — Rafael Mello — dezembro · Dinheiro no balcão"; "19/12 16:40 · Reserva no balcão — Sofia Campos — Quadra 4 - Padel 19/12 16:30 · Maquininha da arena".
  - Faixa bege: "Na reserva paga pelo app ou na cobrança enviada, a taxa é do atleta e não aparece aqui."
- **No celular:** os três números ficam um embaixo do outro; a tabela de ações perde a coluna "Taxa".
- **Cliques:**
  - Setas trocam o mês (o mês fechado diz "no mês" no lugar de "até agora"). "Baixar extrato" baixa o arquivo (erro: "Não foi possível baixar o extrato.").
  - "Ver todos (5)" mostra todos os lançamentos com paginação e o total ("5 lançamentos").
- **Estados capturados:**
  - Página inteira: [celular](11-configuracoes/12-fatura-do-velloo-inteira-mobile.jpg).
- **Observações:**
  - Mês sem taxa: "Nenhuma taxa neste mês." com "Aparece aqui a taxa do que a arena recebe por fora, dá de cortesia ou absorve na cobrança.". Erros: "Não foi possível carregar a fatura deste mês. Tente de novo." e "Não foi possível carregar os lançamentos. Tente de novo." (botão "Tentar de novo"). Sem lançamento: "Nenhum lançamento neste mês.".
  - O resumo soma 61 ações (31 + 18 + 12), mas "Lançamentos" diz que são 5.
  - Os lançamentos não estão em ordem de data (19/12 vem depois de 02/12).

### 11.13 Regra da taxa
![Regra da taxa (computador)](11-configuracoes/13-regra-da-taxa-desktop.jpg)
![Regra da taxa (celular)](11-configuracoes/13-regra-da-taxa-mobile.jpg)

- **Rota:** `/financial/taxa`
- **Como se chega:** Taxa do Velloo › "Regra da taxa" ou o link "Ver a regra da taxa" do Resumo.
- **O que aparece (de cima para baixo):**
  - Título "Usar é grátis. A taxa vem com o dinheiro." e "Nenhuma mensalidade de sistema. Cada ação com dinheiro tem uma taxa fixa, e quem paga depende de por onde o dinheiro passou."
  - Quatro cards com ícone, cada um com a caixa "Quem paga a taxa":
    - "Atleta paga pelo app ou pelo link" ("Reserva no app, inscrição pelo link, taxa da liga.") — "O atleta" (caixa ciano clara) — "Quadra R$ 90 → atleta paga R$ 90,47";
    - "Arena manda a cobrança pelo Velloo" ("Mensalidade, matrícula, inscrição feita no balcão com cobrança enviada.") — "O atleta" — "Ou a arena, se escolher absorver a taxa";
    - "Arena recebe por fora" ("Dinheiro, maquininha própria ou Pix direto na conta da arena.") — "A arena, na fatura do mês" (caixa bege) — "Quadra R$ 90 no dinheiro → R$ 0,47 na fatura";
    - "Cortesia" ("Reserva ou inscrição sem cobrar ninguém.") — "A arena, na fatura do mês" — "Senão tudo vira cortesia para fugir da taxa".
  - "Taxa por ação" (etiqueta "Valor de lançamento"): as cinco ações a R$ 0,47, com "por reserva ou entrada", "por venda", "por pessoa, por mês", "por atleta", "por atleta".
  - "Nunca tem taxa": etiquetas "Cadastro de clientes", "Agenda e bloqueios", "Chamada e reposição", "Chaves, mesa e placar", "Ranking e ligas sem cobrança", "Impressões e relatórios", "Mensagens e avisos", e a caixa "Cancelou com estorno, a taxa volta junto. Reposição de aula dentro do pacote não cobra de novo."
  - "Quem paga, ação por ação" ("“Atleta” soma a taxa no total que ele paga. “Fatura” entra na conta mensal da arena."): tabela com colunas "Pelo app ou link", "Cobrança enviada", "Recebido por fora", "Cortesia", em bolinha ciano "Atleta" ou cinza "Fatura". Linhas: "Reserva avulsa", "Horário fixo (mensal)" (— pelo app), "Diária e day use", "Aula avulsa", "Mensalidade de aula" (— pelo app), "Plano ou pacote", "Inscrição em torneio", "Taxa de liga e filiação" ("Fatura da liga" nas duas últimas colunas).
  - Faixa ciano-clara: "Em qualquer cobrança enviada pela arena dá para trocar para “Arena absorve a taxa”: o atleta paga o valor cheio e a taxa vai para a fatura."
- **No celular:** os quatro cards ficam um embaixo do outro; "Nunca tem taxa" desce para baixo de "Taxa por ação".
- **Cliques:** só leitura; não tem botão.
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/13-regra-da-taxa-inteira-desktop.jpg) · [celular](11-configuracoes/13-regra-da-taxa-inteira-mobile.jpg).

### 11.14 Ajuda e suporte
![Ajuda e suporte (computador)](11-configuracoes/14-ajuda-e-suporte-desktop.jpg)
![Ajuda e suporte (celular)](11-configuracoes/14-ajuda-e-suporte-mobile.jpg)

- **Rota:** `/support`
- **Como se chega:** Configurações › "Ajuda e suporte".
- **O que aparece (de cima para baixo):**
  - "Dúvidas, problemas e sugestões. Respondemos em até 24 horas úteis."
  - Três cards de contato: "Enviar email" ("Resposta em até 24h úteis", "suporte@velloo.app", ícone ciano), "WhatsApp" ("Conversa direta com o suporte", "Abrir conversa", ícone verde) e "Copiar email" ("Para colar em outro app", "suporte@velloo.app").
  - Card "Velloo Club no celular" com um QR code: "Leve a arena no bolso: agenda do dia, fechamento de horário e torneio ao vivo no celular.", "Aponte a câmera do celular para o QR code ou escolha a loja." e os botões "App Store" e "Google Play".
  - "Perguntas frequentes" ("Respostas para as dúvidas mais comuns do painel."): sete linhas fechadas com "+": "Como aprovo ou rejeito uma reserva pendente?", "Como solicito um saque do meu saldo?", "Como crio um horário fixo recorrente?", "O que é o Day Use e como ativo?", "Como vejo a foto dos clientes nas listas?", "Posso cancelar um saque já solicitado?", "Como funciona o cupom progressivo?".
  - Card "Diagnóstico" ("Inclua essas informações se for abrir um chamado."): "Arena" "Arena Pé na Areia", "Versão" "dev", "Email da conta" "contato@arenapenaareia.com.br", "Navegador" com o texto técnico do navegador, e o botão ciano "Abrir chamado por email".
- **No celular:** os três cards de contato ficam um embaixo do outro; o QR code fica à esquerda do texto.
- **Cliques:**
  - "Enviar email" e "Abrir chamado por email" abrem o programa de e-mail com o assunto "Suporte Velloo Club" e o diagnóstico no corpo. "WhatsApp" abre a conversa do suporte. "Copiar email" → "Email copiado.".
  - Cada pergunta abre a resposta ali mesmo.
- **Estados capturados:**
  - Página inteira: [computador](11-configuracoes/14-ajuda-e-suporte-inteira-desktop.jpg) · [celular](11-configuracoes/14-ajuda-e-suporte-inteira-mobile.jpg).
- **Observações:**
  - As respostas das perguntas (não capturadas abertas) usam nomes de menu antigos: "Agendamentos", "Painel", "Minha Agenda", "Financeiro → aba Contas", "Horário Fixo", "Planos → seção Day Use", e dizem que a foto vem do "app Velloo Club do cliente" (o cliente usa o app Velloo).
  - "Versão dev" e o navegador "HeadlessChrome" são da captura; na loja aparecem a versão publicada e o navegador do gestor.


## 12 · Páginas públicas

São as páginas que abrem **sem login**, a partir de links que a arena, o app do jogador ou o painel mandam (WhatsApp, Instagram, QR code). Quem abre é jogador, convidado, professor, operador da mesa ou alguém que vai entrar na equipe. Não têm a barra de cima do painel nem o menu: a maioria tem só o logo "velloo club" no topo, um card no meio e o rodapé "© 2026 Velloo Club · velloo.app". As famílias são: a **página da arena** (reservar quadra e se inscrever no Day Use, 12.1 a 12.3); o **torneio** (página pública, inscrição pelo link, ao vivo e telão, 12.4 a 12.11); os **convites** (dupla, inscrição, jogo marcado, ranking da galera, jogo entre amigos e reserva compartilhada, 12.12 a 12.19); a **mesa do operador** (lançar placar e chamar jogos pelo link, 12.20 a 12.25); o **link do professor** (chamada das aulas, 12.26 a 12.29); e as duas entradas de gestor sem senha ainda: **reivindicar arena** e **convite da equipe** (12.30 e 12.31). Tudo nas capturas é inventado (arena Arena Pé na Areia, torneios "Open de Verão" e "Copa Pé na Areia"). Muitas destas páginas não têm versão escura; onde tem, está linkada.

### 12.1 Página da arena
![Página da arena (computador)](12-publicas/01-arena-desktop.jpg)
![Página da arena (celular)](12-publicas/01-arena-mobile.jpg)

- **Rota:** `/p/arena/:gymId`
- **Como se chega:** link público da arena (o gestor compartilha pelo painel ou pelo Club; também vem do Instagram e do QR code da arena). "Voltar para a arena" (12.2) e "Ver outros torneios desta arena" (12.4) trazem para cá.
- **O que aparece (de cima para baixo):**
  - Capa grande com a foto da arena (quadra na praia), o logo "velloo club" em branco no meio do topo. Por cima da foto: o logo redondo da arena, o nome "Arena Pé na Areia" em letra grande, a nota numa pílula amarela "4.6 (5)", o endereço "Rua das Areias, 123 — São Paulo, SP" e "Hoje das 07:00 às 23:00". Embaixo, as pílulas de comodidades "Estacionamento", "Bar", "Vestiário", "Wi-Fi", "Aluguel de raquete" e, à direita, "a partir de **R$ 70,00** /h".
  - Faixa dos dias (gruda no topo quando a página rola): "HOJE 21" aceso em ciano, "AMANHÃ 22", "QUA 23"… até "DOM 3" (14 dias), e à direita um botão de calendário ("Escolher outra data").
  - Carrossel de quadras: o primeiro card escuro com um "6" grande, "Todas as quadras" e "Ver todos os horários" (marcado com borda ciano); depois um card com foto por quadra: "Quadra 1 - Areia" (Areia), "Quadra 2 - Areia coberta" (Areia), "Quadra 3 - Padel" e "Quadra 4 - Padel" (Grama sintética), "Quadra 5 - Tênis" (Saibro), "Quadra 6 - Pickleball" (Piso rígido).
  - "Horários de hoje" com "8 livres" à direita. Os horários vêm por período ("Manhã", "Tarde", "Noite", cada um com um ícone). Cada linha tem a hora grande ("19:00", "até 20:00") e, ao lado, uma pílula por quadra livre com o nome e o preço em ciano ("Quadra 4 - Padel R$ 160,00"). Hora sem nenhuma quadra livre mostra "todas ocupadas". Às 18:30, hoje só sobram 19:00 a 22:00.
  - Card "Day Use disponível" ("Eventos abertos pra você se inscrever — direto por aqui, sem precisar do app."): o evento "Day Use de Natal" com a etiqueta laranja "QUARTA, 23/12", a descrição, e um bloco por turno ("08:00 – 12:00", "Quadra 1 - Areia", "Misto · Todos os níveis", "5 DE 12 VAGAS", "R$ 60,00" e o botão contornado "Quero me inscrever"). Embaixo: "O pagamento é feito na arena. Já usa o app Velloo Club? Use o mesmo WhatsApp e a inscrição fica ligada à sua conta."
  - "Fale conosco" ("Dúvida sobre horários, valores ou torneios? Chame a gente."): três cards "WhatsApp (60) 99000-1000", "Instagram @arenapenaareia" e "Chat no app Velloo Club / Para quem já tem cadastro".
  - "Horário de funcionamento" fechado, com seta para abrir (dia a dia, "07:00 – 23:00").
  - Botão flutuante ciano "Falar com a arena" (WhatsApp) no canto de baixo à direita.
- **No celular:** o logo "velloo club" fica no topo da capa **por cima do nome da arena** (o nome lê "Arena [logo] Areia"); o endereço e o horário ficam embaixo do nome, em letra pequena e difícil de ler sobre a foto. Faixa de dias mostra 5 dias e rola de lado. O carrossel de quadras rola de lado. As pílulas dos horários ficam uma por linha. O botão "Falar com a arena" vira só uma bolha redonda com o ícone do WhatsApp.
- **Cliques:**
  - Dia na faixa → troca os horários para aquele dia ("Horários de amanhã"). Calendário → escolhe qualquer data.
  - Card de quadra → mostra só os horários daquela quadra ("2 livres · Quadra 5 - Tênis"). "Todas as quadras" volta a mostrar todas.
  - Pílula de horário → marca o horário (fica ciano com um tique) e aparece a barra escura de baixo "1 horário · R$ 120,00 / hoje · 22:00 Quadra 1 - Areia" com o botão ciano "Reservar". Dá para marcar mais de um horário.
  - "Reservar" → abre a folha "Confirmar reserva" (ver estados).
  - "Quero me inscrever" → abre o modal de inscrição no Day Use (nome, WhatsApp, "Cancelar" / "Confirmar inscrição"). Turno lotado mostra "Lotado" e não tem o botão.
  - "WhatsApp" e "Falar com a arena" → abrem o WhatsApp da arena. "Instagram" → perfil da arena. "Chat no app Velloo Club" → abre velloo.app.
- **Estados capturados:**
  - [horário escolhido](12-publicas/01-arena-horario-escolhido-desktop.jpg) · [celular](12-publicas/01-arena-horario-escolhido-mobile.jpg): "Quadra 1 - Areia R$ 120,00" das 22:00 marcada em ciano e a barra escura de baixo com "Reservar".
  - [folha de reserva](12-publicas/01-arena-folha-de-reserva-desktop.jpg) · [celular](12-publicas/01-arena-folha-de-reserva-mobile.jpg): modal "Confirmar reserva", "Segunda, 21/12/2026", o horário escolhido num bloco bege ("22:00 – 23:00 · Quadra 1 - Areia R$ 120,00" com "×" para tirar), campos "Seu nome" ("Sofia Campos") e "WhatsApp" ("(60) 99001-1177"), "Como você paga" com três opções "Dinheiro / no local", "PIX / instantâneo" (marcada), "Cartão / crédito/débito", o texto "Você recebe um código PIX para pagar na hora. A reserva confirma sozinha quando o pagamento cai.", as linhas "Taxa de serviço R$ 0,47" e "Custo do pagamento R$ 1,19", "Total R$ 121,66", o aviso "A taxa de serviço é do Velloo e mantém a reserva online. Se a arena cancelar, você recebe tudo de volta.", o botão ciano "Reservar" e o link "Dúvida antes de reservar? Falar com a arena". No celular a folha sobe de baixo e ocupa a tela toda, com as opções de pagamento uma embaixo da outra.
  - [PIX](12-publicas/01-arena-pix-desktop.jpg) · [celular](12-publicas/01-arena-pix-mobile.jpg): "Pagamento via PIX", "Segunda, 21/12/2026 · 22:00 – 23:00 · Quadra 1 - Areia", "Valor R$ 121,66", botão ciano "Copiar código PIX", os 3 passos ("Abra o app do seu banco e escolha **PIX Copia e Cola**." / "Cole o código e confirme o pagamento." / "Volte aqui: a reserva confirma sozinha."), o "Código PIX" escrito por extenso, o QR code ("Pagando de outro aparelho? Escaneie o QR code."), a bolinha "Aguardando o pagamento · o código vale por mais 13:37" (contagem regressiva) e "O horário fica reservado para você até o código vencer."
  - [dois horários, pagar na arena](12-publicas/01-arena-dois-horarios-pagar-na-arena-desktop.jpg) (só computador): dois horários na folha ("21:00 – 22:00 · Quadra 6 - Pickleball R$ 100,00" e "22:00 – 23:00 · Quadra 1 - Areia R$ 120,00"), "Dinheiro" marcado, "A reserva fica pendente até o gestor da arena confirmar o pagamento.", sem taxa, "Total R$ 220,00" e o botão "Reservar 2 horários".
  - [reserva solicitada](12-publicas/01-arena-reserva-solicitada-desktop.jpg) (só computador): tique verde, "2 reservas solicitadas", "Você recebe a confirmação no WhatsApp assim que a arena aprovar. O pagamento é no local.", a lista dos dois horários com preço, botão ciano "Falar com a arena" e botão branco "Fazer outra reserva".
  - [amanhã](12-publicas/01-arena-amanha-desktop.jpg) · [celular](12-publicas/01-arena-amanha-mobile.jpg): "AMANHÃ 22" aceso, "Horários de amanhã", "91 livres", começando em "Manhã" às 07:00 com as 6 quadras (R$ 80 a R$ 130 de manhã).
  - [só uma quadra](12-publicas/01-arena-so-uma-quadra-desktop.jpg) · [celular](12-publicas/01-arena-so-uma-quadra-mobile.jpg): card "Quadra 5 - Tênis" marcado; "2 livres · Quadra 5 - Tênis"; só aparecem as pílulas dela às 21:00 e 22:00 (R$ 130,00).
  - [Day Use](12-publicas/01-arena-day-use-desktop.jpg) · [celular](12-publicas/01-arena-day-use-mobile.jpg): modal "Day Use de Natal", "Quadra 1 - Areia · 08:00 – 12:00 · R$ 60,00", "Seu nome", "Seu WhatsApp", "O pagamento é feito direto na arena.", "Cancelar" e "Confirmar inscrição". Nome e WhatsApp já vêm preenchidos: a página guarda no aparelho o que a pessoa digitou na última reserva.
  - Tema escuro: [computador](12-publicas/01-arena-escuro-desktop.jpg) · [celular](12-publicas/01-arena-escuro-mobile.jpg) (chão petróleo, cards petróleo, o "HOJE" em ciano claro; a capa não muda). Página inteira: [computador](12-publicas/01-arena-inteira-desktop.jpg) · [celular](12-publicas/01-arena-inteira-mobile.jpg).
- **Observações:**
  - No celular, o logo "velloo club" do topo fica **por cima do nome da arena** (ver a imagem do celular): o nome fica ilegível.
  - Estados sem imagem (textos do código): carregando "Carregando..."; falha de conexão "Não conseguimos abrir a página da arena agora" / "Foi uma falha passageira na conexão com o Velloo. Tente de novo em instantes." com "Tentar de novo"; arena que desligou reservas pelo link "Esta arena não recebe reservas pelo link" / "Para marcar um horário, fale direto com a arena."; dia sem horário "Sem horários [dia]" ou "Tudo ocupado [dia]" com "Veja [dia seguinte] ou escolha outra data acima." e o botão "Ver [dia]"; horários que não carregaram "Não conseguimos carregar os horários" ou "Os horários da [quadra] não carregaram."; nome vazio "Informe seu nome completo."; WhatsApp errado "Informe um WhatsApp válido (DDD + número)."; PIX ou cartão com mais de um horário "Pagamento online vale para 1 horário por vez. Escolha 1 horário ou pague na arena."; falha do PIX "Não foi possível gerar o PIX. Escolha outra forma de pagamento ou fale com a arena."; PIX vencido "O tempo acabou e o horário foi liberado. Nenhum valor foi cobrado."; pago "Reserva confirmada" / "Pagamento recebido. Te esperamos na quadra!"; cartão "Pagamento com cartão" / "Conclua o pagamento para confirmar a reserva. Total R$ …" (depois do cartão, vai para 12.2). Day Use confirmado: aviso "Inscrição confirmada.".
  - "Chat no app Velloo Club / Para quem já tem cadastro" e o link "app Velloo Club" do Day Use falam com o jogador, mas Velloo Club é o app do gestor; o do jogador é o Velloo. E o "chat" só abre o site velloo.app.
  - O botão "Ver outros torneios desta arena" (12.4) traz para esta página, mas ela não lista torneios.

### 12.2 Retorno do pagamento com cartão
![Pagamento confirmado (computador)](12-publicas/02-arena-pagamento-confirmado-desktop.jpg)
![Pagamento confirmado (celular)](12-publicas/02-arena-pagamento-confirmado-mobile.jpg)

- **Rota:** `/p/arena/:gymId/pagamento?reservationId=…&redirect_status=…`
- **Como se chega:** depois de pagar com cartão na folha da arena (12.1), o banco devolve a pessoa para cá. Quem fecha a aba e volta pelo link também cai aqui.
- **O que aparece (de cima para baixo):**
  - Barra branca com o logo "velloo club".
  - Card branco no meio: círculo verde claro com tique, "Pagamento confirmado", "Sua reserva está confirmada. O comprovante chega em breve.", a linha "**Quadra 1 - Areia** · 22/12/2026, 19:00:00", botão branco "Falar com a arena" (ícone de balão) e botão ciano "Voltar para a arena".
  - Rodapé "© 2026 Velloo Club · velloo.app".
- **No celular:** igual, o card ocupa a largura.
- **Cliques:** "Falar com a arena" → WhatsApp da arena. "Voltar para a arena" → 12.1.
- **Estados capturados:**
  - [confirmando](12-publicas/02-arena-pagamento-confirmado-confirmando-desktop.jpg) · [celular](12-publicas/02-arena-pagamento-confirmado-confirmando-mobile.jpg): rodinha girando, "Confirmando pagamento…", "O pagamento está sendo processado. Pode levar alguns segundos." A página confere sozinha de tempos em tempos.
  - [não concluído](12-publicas/02-arena-pagamento-confirmado-nao-concluido-desktop.jpg) · [celular](12-publicas/02-arena-pagamento-confirmado-nao-concluido-mobile.jpg): círculo vermelho com "×", "Pagamento não concluído", "O pagamento não foi confirmado. Você pode tentar novamente."
  - [sem reserva](12-publicas/02-arena-pagamento-confirmado-sem-reserva-desktop.jpg) · [celular](12-publicas/02-arena-pagamento-confirmado-sem-reserva-mobile.jpg): "Não foi possível confirmar", "Reserva não encontrada." e, menor, "Se o pagamento foi efetuado, você receberá a confirmação em breve. Caso não, tente reservar novamente."
- **Observações:**
  - A data sai com segundos ("22/12/2026, 19:00:00"): o código usa a data completa do navegador (`PublicPaymentReturn.jsx`, linha 76).
  - Sem imagem: quando demora mais de uns 15 segundos aparece "Está demorando mais que o normal. A confirmação também chega por e-mail."; quando ainda não achou a reserva "Reserva não encontrada. Se o pagamento foi feito, aguarde alguns instantes."; com status sem retorno "Aguarde a confirmação do pagamento. Você pode fechar esta tela."
  - A reserva de exemplo (Quadra 1, 22/12 às 19:00) não é a do fluxo do PIX da 12.1 (21/12 às 22:00): dados de captura separados.

### 12.3 Arena não encontrada
![Arena não encontrada (computador)](12-publicas/03-arena-nao-encontrada-desktop.jpg)
![Arena não encontrada (celular)](12-publicas/03-arena-nao-encontrada-mobile.jpg)

- **Rota:** `/p/arena/:gymId` com um código de arena que não existe.
- **Como se chega:** link antigo, digitado errado ou de arena removida.
- **O que aparece:** barra branca com o logo "velloo club", a frase em vermelho "Arena não encontrada." no meio, e o rodapé.
- **No celular:** igual.
- **Cliques:** nenhum botão (só o link velloo.app do rodapé).
- **Observações:** não há caminho de volta nem sugestão (buscar a arena, abrir o app).

### 12.4 Torneio com inscrições abertas
![Torneio (computador)](12-publicas/04-torneio-inscricoes-abertas-desktop.jpg)
![Torneio (celular)](12-publicas/04-torneio-inscricoes-abertas-mobile.jpg)

- **Rota:** `/t/:id` (link curto que o gestor compartilha) e `/p/torneio/:id` (mesma página).
- **Como se chega:** link do torneio mandado pela arena (WhatsApp, Instagram, painel, Club). "Página do torneio" do ao vivo (12.9) e "Agora não · ver o torneio no navegador" (12.13) levam para cá.
- **O que aparece (de cima para baixo):**
  - Barra branca com o logo "velloo club".
  - Capa com foto e cantos redondos: pílulas "Em breve" (branca), "Beach Tennis", "Duplas"; o nome "Open de Verão" em letra grande e "Arena Pé na Areia" com alfinete.
  - Card de inscrição: etiqueta verde "Inscrições abertas", "Faça sua inscrição", "Encerra em 5 dias · 26/12/2026", "Valor da inscrição **R$ 70,00**". À direita: botão ciano "Inscrever minha dupla", "Sem precisar baixar nada" e o botão branco "Falar com a organização".
  - Três cards: "Período 29 de dez → 30 de dez · às 08:00", "Inscrições 01 de dez → 26 de dez", "Onde Arena Pé na Areia".
  - "Sobre o torneio" (texto do gestor), card "Recado da organização" ("Chegue 30 minutos antes do primeiro jogo para o check-in na recepção."), "Patrocinadores" ("Sorveteria Litoral", "Raquetes Mar Azul").
  - "Categorias 2": um card por categoria com nome, pílula do gênero, "Nível B · Duplas", "10 duplas restantes", bolinhas com as iniciais dos inscritos, "6 duplas inscritas" e o link "Ver inscritos e detalhes" com setinha.
  - "Regulamento" num card. "Organização": logo da arena, "Arena Pé na Areia / Organizador do torneio", a equipe ("Marcelo Duarte / Equipe", "Henrique Castro / Equipe") e um botão "WhatsApp".
  - Bloco ciano grande "Como participar / Sem precisar baixar nada" com botão escuro "Inscrever minha dupla". Por último, "‹ Ver outros torneios desta arena".
- **No celular:** tudo numa coluna; o botão de inscrição fica embaixo do valor, largo.
- **Cliques:**
  - "Inscrever minha dupla" (os dois) → inscrição pelo link (12.7). "Inscrever nesta categoria" (dentro da categoria aberta) → a mesma inscrição já com a categoria escolhida (12.8).
  - "Falar com a organização" e "WhatsApp" → WhatsApp da equipe com a mensagem pronta.
  - "Ver inscritos e detalhes" → abre a categoria no próprio card (vira "Ocultar detalhes").
  - "Ver outros torneios desta arena" → página da arena (12.1).
- **Estados capturados:**
  - [categoria aberta](12-publicas/04-torneio-inscricoes-abertas-categoria-aberta-desktop.jpg) · [celular](12-publicas/04-torneio-inscricoes-abertas-categoria-aberta-mobile.jpg): o card "Feminino B" com borda ciano mostra a ficha: "Jogos 29/12/2026", "Horário Não antes das 08:00", "Inscrições 01/12/2026 — 26/12/2026", "Formato Grupo + Chaves", "Modalidade Duplas", "Categoria Feminino", "Nível B", "Sets 1 set · 6 games", "Limite 16 inscrições", "1º lugar R$ 700 + troféu", "2º lugar R$ 350 + troféu", "3º lugar R$ 150", "Total da categoria R$ 1.200,00", "Inscrição R$ 70,00 por jogador (R$ 140,00 a dupla)", o botão "Inscrever nesta categoria" e a lista "Inscritos" (ex.: "Camila Reis e Marina Alves").
  - Tema escuro: [computador](12-publicas/04-torneio-inscricoes-abertas-escuro-desktop.jpg) · [celular](12-publicas/04-torneio-inscricoes-abertas-escuro-mobile.jpg). Página inteira: [computador](12-publicas/04-torneio-inscricoes-abertas-inteira-desktop.jpg) · [celular](12-publicas/04-torneio-inscricoes-abertas-inteira-mobile.jpg).
- **Observações:**
  - O card de cima diz "Valor da inscrição R$ 70,00", mas a dupla paga R$ 140,00 (o valor é por jogador; só a ficha da categoria explica).
  - O dono "Marcelo Duarte" aparece como "Equipe", igual ao operador.
  - Outros estados do card (sem imagem): "Inscrições abrem em breve" ou "Abre em N dias" ("A partir de …"), "Inscrições encerradas", "Torneio encerrado", "Torneio cancelado", "Encerra hoje", "Sem prazo definido". Torneio fora do ar: "Torneio não encontrado ou não está visível.".

### 12.5 Torneio aberto no iPhone
![Torneio no iPhone (celular)](12-publicas/05-torneio-no-iphone-mobile.jpg)

- **Rota:** `/t/:id` aberto num iPhone.
- **Como se chega:** o mesmo link da 12.4, tocado no celular.
- **O que aparece:** a mesma página da 12.4, com uma faixa a mais no topo: ícone do app Velloo, "Já tem o Velloo?", "Inscreva-se pelo app." e o botão ciano "Abrir no app".
- **No celular:** só existe no celular.
- **Cliques:** "Abrir no app" → abre o app do jogador no torneio (ou a loja, se não tiver o app). O resto é igual à 12.4.
- **Estados capturados:** Página inteira: [celular](12-publicas/05-torneio-no-iphone-inteira-mobile.jpg).
- **Observações:** quando o torneio **não** aceita inscrição pela web, o link `/t/:id` no celular tenta abrir o app sozinho assim que carrega e manda para a loja quem não tem (por isso não foi capturado com o iPhone). Com inscrição pela web aberta, fica na página e mostra esta faixa. Torneio já em andamento troca o texto para "Acompanhe pelo app.".

### 12.6 Torneio acontecendo
![Torneio acontecendo (computador)](12-publicas/06-torneio-acontecendo-desktop.jpg)
![Torneio acontecendo (celular)](12-publicas/06-torneio-acontecendo-mobile.jpg)

- **Rota:** `/p/torneio/:id` (o mesmo vale para `/t/:id`).
- **Como se chega:** o link do torneio no dia do torneio.
- **O que aparece (de cima para baixo):**
  - Link "Ver ao vivo" no canto de cima à direita.
  - Capa ciano com um troféu desenhado (torneio sem foto): pílulas "● Em andamento" (verde), "Beach Tennis", "Duplas", nome "Copa Pé na Areia", "Arena Pé na Areia".
  - Card "Inscrições encerradas" (etiqueta cinza e título), "O período de inscrições foi encerrado." e "Falar com a organização".
  - "Período 21 de dez · às 14:00", "Inscrições 01 de dez → 18 de dez", "Onde Arena Pé na Areia".
  - "Sobre o torneio", "Categorias 2" ("Misto Open" com "Lotada" e "8 duplas inscritas"; "Masculino C" com "4 duplas restantes" e "4 duplas inscritas"), "Organização" e "Ver outros torneios desta arena". Sem o bloco "Como participar".
- **No celular:** uma coluna.
- **Cliques:** "Ver ao vivo" → 12.9. Os outros como na 12.4.
- **Estados capturados:** Página inteira: [computador](12-publicas/06-torneio-acontecendo-inteira-desktop.jpg) · [celular](12-publicas/06-torneio-acontecendo-inteira-mobile.jpg).
- **Observações:** "Masculino C" ainda mostra "4 duplas restantes" com as inscrições encerradas.

### 12.7 Inscrição pelo link
![Inscrição (computador)](12-publicas/07-inscricao-desktop.jpg)
![Inscrição (celular)](12-publicas/07-inscricao-mobile.jpg)

- **Rota:** `/t/:id/inscricao` (com `?categoria=…` quando vem de uma categoria).
- **Como se chega:** "Inscrever minha dupla" ou "Inscrever nesta categoria" na página do torneio (12.4).
- **O que aparece (de cima para baixo):**
  - Barra branca: quadradinho "AP" + "Arena Pé na Areia" à esquerda; "Inscrições pelo" + logo do Velloo à direita.
  - Faixa petróleo: "Inscrições abertas até 26/12, 23:59" em ciano, "Open de Verão" grande, "29 a 30 de dezembro" e "Arena Pé na Areia"; à direita os botões bege "Regulamento" e "Ver chaves e vagas".
  - Três cards lado a lado, numerados em círculo escuro:
    - "1 Categoria e jogadores": "Categoria" com a lista "Escolha a categoria" ("Feminino B · 10 vagas", "Masculino Open · 12 vagas"); "Jogador 1": "Celular" com "+55" e "DDD e número" e o link "Mandar código" dentro do campo, a explicação "Um código no WhatsApp confirma que o número é seu. Só na primeira vez: este aparelho fica lembrado.", "Nome completo" ("Como no documento"), "Gênero" ("Feminino" / "Masculino"); "Jogador 2": "Celular", "Nome completo", "Com conta no Velloo, a dupla entra direto pelo número. Sem conta, ela recebe o convite no WhatsApp no fim da inscrição.", o link "Já tem conta no Velloo? Buscar pelo nome" e "+ Tem horário em que não podem jogar?".
    - "2 Quem paga": caixa tracejada "Quem paga é o jogador 1: o nome e o WhatsApp vêm de lá."
    - "3 Total": "Inscrição da dupla R$ 0,00", "Total R$ 0,00", a caixinha "Li e aceito o regulamento", o botão cinza (desligado) "Pagar inscrição" e "Escolha a categoria para ver o valor."
  - Rodapé: "Dúvidas: Marcelo Duarte, equipe · (60) 99000-1000 · Pagamento processado pelo Velloo".
- **No celular:** sem a barra branca de cima; a faixa petróleo é menor ("Inscrições até 26/12", "29 a 30 de dezembro · Arena Pé na Areia" e o link "Regulamento"; sem "Ver chaves e vagas"). Os três passos ficam um embaixo do outro, e uma barra fixa no pé mostra "Total R$ 0,00" e "Pagar inscrição".
- **Cliques:**
  - "Mandar código" → manda o código pelo WhatsApp (ver estado). "Confirmar" → confirma o número; com conta, o jogador 1 é preenchido (12.8).
  - "Regulamento" → abre o regulamento. "Ver chaves e vagas" → ao vivo (12.9).
  - "Já tem conta no Velloo? Buscar pelo nome" → troca o celular da dupla por uma busca (12.8).
  - "Tem horário em que não podem jogar?" → abre a escolha de até 2 períodos ("Escolha até 2 períodos. A organização vê isso ao montar os jogos.").
  - "Pagar inscrição" → liga quando tudo está preenchido; vai para o pagamento.
- **Estados capturados:**
  - [código enviado](12-publicas/07-inscricao-codigo-enviado-desktop.jpg) · [celular](12-publicas/07-inscricao-codigo-enviado-mobile.jpg): o celular "(60) 99001-1144" preenchido e, embaixo, o campo "Código de 6 números" com o botão "Confirmar" e "Mandamos um código no seu WhatsApp."
  - Página inteira: [celular](12-publicas/07-inscricao-inteira-mobile.jpg).
- **Observações:**
  - O estado "campos que faltam" não foi capturado (o clique não achou o botão). Mensagens do código (`signup/signupModel.js`): "Confirme o seu WhatsApp primeiro.", "Escolha a categoria.", "Escolha o gênero.", "Falta o documento.", "Escolha a sua dupla na busca ou preencha o celular e o nome dela.", "Marque que leu o regulamento."
  - Sem imagem: torneio que não aceita inscrição pela web mostra "Inscrições encerradas" ("As inscrições fecharam em …", "Ver jogos ao vivo"), "Inscrições em breve" ("As inscrições abrem em …"), "Este torneio foi cancelado" / "Este torneio já terminou", "Quem inscreve neste torneio é a organização" ou "A inscrição das equipes é pelo app do Velloo" (torneio por equipes). Depois de pagar: "Inscrição enviada", "Inscrição confirmada" ou "Você está na fila de espera", com "Mande o convite para a sua dupla". Liga com anuidade: "Continuar para a anuidade".
  - Na imagem inteira do celular, a barra fixa do pé aparece no meio da página, por cima do "Nome completo" do jogador 2 (efeito da captura da página inteira).
  - "Ver chaves e vagas" leva para o ao vivo, que antes do sorteio só diz "A chave aparece aqui quando a organização sortear os jogos." (não mostra vagas).

### 12.8 Inscrição com o WhatsApp confirmado
![Inscrição com WhatsApp confirmado (computador)](12-publicas/08-inscricao-whatsapp-confirmado-desktop.jpg)
![Inscrição com WhatsApp confirmado (celular)](12-publicas/08-inscricao-whatsapp-confirmado-mobile.jpg)

- **Rota:** `/t/:id/inscricao?categoria=…`
- **Como se chega:** a mesma inscrição (12.7) depois de confirmar o código, ou num aparelho que já confirmou antes (fica lembrado). A captura tem a categoria "Feminino B" já escolhida e a dupla digitada.
- **O que aparece (o que muda da 12.7):**
  - "Categoria" mostra "Feminino B / 10 vagas · R$ 140 a dupla".
  - "Jogador 1" com "encontrado no Velloo" em verde; o celular aparece escondido "(60) 9••••-1103" com cadeado, o link "Não é você? Usar outro número", "Nome completo" travado "Camila Reis" e "Feminino" marcado.
  - "Jogador 2": "(60) 99001-1155" e "Marina Alves".
  - "2 Quem paga": duas opções "Jogador 1" (marcada) e "Cada um a sua parte", e o cartão "CR Camila Reis / Jogador 1 · paga a inscrição da dupla".
  - "3 Total": "Inscrição da dupla R$ 140,00", "Total R$ 140,00", "Pagamento" com "Pix" (marcado) e "Dinheiro", "Li e aceito o regulamento", o botão ciano "Pagar R$ 140,00 com Pix" e "A inscrição confirma sozinha quando o Pix cair."
- **No celular:** a barra fixa do pé mostra "Total R$ 140,00" e "Pagar com Pix".
- **Cliques:** "Não é você? Usar outro número" → apaga o número lembrado. "Cada um a sua parte" → cada um paga R$ 70 (a dupla paga a parte dela pelo convite, 12.13, ou na arena). "Dinheiro" → paga na arena. "Pagar R$ 140,00 com Pix" → código PIX.
- **Estados capturados:**
  - [buscar a dupla](12-publicas/08-inscricao-whatsapp-confirmado-buscar-dupla-desktop.jpg) · [celular](12-publicas/08-inscricao-whatsapp-confirmado-buscar-dupla-mobile.jpg): no "Jogador 2", o campo "Buscar no Velloo" com "Mar" e a lista "MA Marina Alves @marina.alves", "DM Diego Martins @diego.martins", e o link "Preencher o celular e o nome da dupla" para voltar.
  - Página inteira: [celular](12-publicas/08-inscricao-whatsapp-confirmado-inteira-mobile.jpg).
- **Observações:**
  - Na categoria Feminino, a busca da dupla traz também um homem (Diego Martins): a busca não filtra pelo gênero da categoria.
  - Camila Reis e Marina Alves já aparecem como inscritas no Feminino B (12.4, categoria aberta), e a página deixa inscrever as duas de novo sem aviso (dados de captura).
  - Sem imagem: "Preencha o seu nome e o gênero para buscar a sua dupla no Velloo.", "Confirme o seu WhatsApp para buscar a sua dupla no Velloo.", "A confirmação do WhatsApp venceu. Confirme de novo.", "Não foi possível fazer a inscrição agora. Tente de novo."

### 12.9 Torneio ao vivo
![Ao vivo (computador)](12-publicas/09-ao-vivo-desktop.jpg)
![Ao vivo (celular)](12-publicas/09-ao-vivo-mobile.jpg)

- **Rota:** `/t/:id/ao-vivo`
- **Como se chega:** "Ver ao vivo" na página do torneio (12.6), "Ver chaves e vagas" na inscrição (12.7), "Agora não · ver o torneio no navegador" (12.13).
- **O que aparece (de cima para baixo, numa coluna estreita no meio):**
  - Link "‹ Página do torneio".
  - Pílula "● Ao vivo" e o nome "Copa Pé na Areia".
  - Abas "Jogos" (marcada) e "Chave".
  - "Seu próximo jogo": caixa bege "Inscrito no torneio? Confirme o seu WhatsApp para ver o seu próximo jogo." (com link).
  - "Em quadra agora": um card por jogo com a quadra e a categoria em ciano ("Quadra 1 - Areia · Misto Open"), as duas duplas e "Em quadra" à direita.
  - Barra ciano fixa no pé: sino, "Seu jogo é chamado pelo app", "Receba o aviso com a quadra na hora." e o botão escuro "Baixar".
- **No celular:** igual, ocupando a largura.
- **Cliques:** "Página do torneio" → 12.6. "Chave" → aba da chave. "Confirme o seu WhatsApp" → campo do WhatsApp. "Baixar" → loja do app do jogador.
- **Estados capturados:**
  - [chave](12-publicas/09-ao-vivo-chave-desktop.jpg) · [celular](12-publicas/09-ao-vivo-chave-mobile.jpg): "Misto Open", "Grupo A" e a lista dos jogos do grupo com o placar à direita ("6×4", "4×6"…) ou "Em quadra"; depois "Grupo B", "Semi" e "Final" ("A definir"), e a categoria "Masculino C".
  - [confirmar WhatsApp](12-publicas/09-ao-vivo-confirmar-whatsapp-desktop.jpg) · [celular](12-publicas/09-ao-vivo-confirmar-whatsapp-mobile.jpg): em "Seu próximo jogo", o campo "Seu WhatsApp" ("(46) 9 0000-0000"), o botão "Mandar código" e a explicação do código.
- **Observações:** sem imagem: "Carregando o torneio…", "Torneio não encontrado ou não está visível.", "Não achamos inscrição com esse WhatsApp.", "Você não tem jogo pela frente neste torneio.", "Seus jogos aparecem aqui quando a organização montar a chave.", "Nenhum jogo em quadra agora.", "A chave aparece aqui quando a organização sortear os jogos.", jogo chamado "Chamado · [quadra]" e "Aguardando quadra · você é o próximo".

### 12.10 Ao vivo de quem está inscrita
![Ao vivo inscrita (computador)](12-publicas/10-ao-vivo-inscrita-desktop.jpg)
![Ao vivo inscrita (celular)](12-publicas/10-ao-vivo-inscrita-mobile.jpg)

- **Rota:** `/t/:id/ao-vivo`
- **Como se chega:** o mesmo ao vivo (12.9), num aparelho que já confirmou o WhatsApp de uma jogadora inscrita (Camila).
- **O que aparece:** igual à 12.9, mas "Seu próximo jogo" vira um card com borda ciano: "Misto Open · Grupo A", "**Você e Bruno Lima × Gustavo Rocha / Marina Alves**" e "Aguardando quadra · 1 jogo antes do seu".
- **No celular:** igual.
- **Cliques:** os mesmos da 12.9.
- **Observações:** quando o jogo é chamado, a linha vira "Chamado · [quadra]".

### 12.11 Telão do torneio
![Telão (computador)](12-publicas/11-telao-do-torneio-desktop.jpg)
![Telão (celular)](12-publicas/11-telao-do-torneio-mobile.jpg)

- **Rota:** `/p/painel/:id`
- **Como se chega:** link do telão que o gestor abre na TV do bar ou da recepção (é a versão pública do painel do torneio, sem os botões "Voltar" e "Mesa").
- **O que aparece:** tela escura (azul-marinho), feita para TV.
  - Topo: "Copa Pé na Areia" / "Arena Pé na Areia" à esquerda; à direita as abas "Chaves e grupos" (azul, marcada) e "Quadras", "● AO VIVO · 18:30:00" (relógio) e o botão de atualizar.
  - Coluna da esquerda com três painéis coloridos, cada um com contador e "×": "EM QUADRA 2" (vermelho; cards com a categoria, o grupo, a quadra numa etiqueta e as duplas em letra grande com "vs"), "A SEGUIR 7" (amarelo; "Bruno Lima / Camila Reis×Gustavo Rocha / Marina Alves" e a categoria) e "ÚLTIMOS RESULTADOS 9" (verde; jogo, categoria e placar).
  - Lado direito: pílulas das categorias ("Misto Open" marcada, "Masculino C"), "Tudo / Grupos / Chaves", zoom "− 100% +". As tabelas "Grupo A" e "Grupo B" com "#", "DUPLA / JOGADOR", "J", "V", "D", "SETS", "SALDO" (os dois primeiros em verde) e a regra de desempate embaixo. "Fase eliminatória" com "Semi" e "Final" (Jogo 13, 14 e 15).
- **No celular:** o topo quebra em duas linhas; os três painéis da esquerda viram só três linhas finas coloridas (sem conteúdo); a fileira das categorias fica cortada na esquerda e a "Final" cortada na direita; as tabelas ficam estreitas.
- **Cliques:** "×" de um painel → esconde o painel (um botão no topo, "Mostrar novamente os painéis ocultados", traz de volta). "Quadras" → vista por quadra. Categoria, "Tudo/Grupos/Chaves" e zoom → mudam o lado direito. Atualizar → recarrega (também atualiza sozinho).
- **Estados capturados:**
  - [quadras](12-publicas/11-telao-do-torneio-quadras-desktop.jpg) · [celular](12-publicas/11-telao-do-torneio-quadras-mobile.jpg): um card por quadra ocupada ("Quadra 1 - Areia", "em jogo · 13 min", "Misto Open · Grupo A · Jogo 5" e as duplas).
  - Tema escuro: [computador](12-publicas/11-telao-do-torneio-escuro-desktop.jpg) · [celular](12-publicas/11-telao-do-torneio-escuro-mobile.jpg) (igual ao normal: o telão é sempre escuro). Página inteira: [celular](12-publicas/11-telao-do-torneio-inteira-mobile.jpg).
- **Observações:**
  - Na fase eliminatória, as vagas ainda sem dupla aparecem como "BYE / BYE", enquanto o ao vivo (12.9) e a mesa dizem "A definir": o jogador lê "BYE" como folga.
  - "A SEGUIR" tem três linhas "—×—" (semis e final ainda sem duplas).
  - Placar colado na categoria ("Misto Open6/4") no texto lido da tela.
  - No celular os painéis Em quadra / A seguir / Últimos resultados somem (ver o celular; `tournaments/MirrorDashboard.css`, regra de até 640 px).
  - Sem imagem: "Carregando painel…", "Nenhum jogo em andamento.", "Sem jogos agendados.", "Nenhum jogo finalizado ainda.", "Crie categorias e gere os jogos para ver as chaves.".

### 12.12 Convite da dupla
![Convite da dupla (computador)](12-publicas/12-convite-da-dupla-desktop.jpg)
![Convite da dupla (celular)](12-publicas/12-convite-da-dupla-mobile.jpg)

- **Rota:** `/dupla/:code`
- **Como se chega:** quem se inscreveu pelo link (12.7/12.8) manda este convite para a dupla pelo WhatsApp.
- **O que aparece (de cima para baixo, numa coluna estreita):**
  - "Camila te chamou para jogar" e "Open de Verão · Feminino B · Arena Pé na Areia · 29 de dezembro".
  - "Confirme o seu WhatsApp para entrar na dupla. Sem precisar baixar nada."
  - "Seu WhatsApp" ("(46) 9 0000-0000") com o botão contornado "Mandar código" e a explicação do código.
  - "Seu nome" ("Nome e sobrenome"), "Gênero" com "Feminino" e "Masculino".
  - Card "Sua parte da inscrição R$ 70,00".
  - Botão ciano largo fixo no pé: "Aceitar e entrar na dupla".
- **No celular:** igual.
- **Cliques:** "Mandar código" → campo do código ("000000") e "Confirmar". "Aceitar e entrar na dupla" → entra na dupla e vai para o pagamento da parte (12.13).
- **Estados capturados:**
  - [código enviado](12-publicas/12-convite-da-dupla-codigo-enviado-desktop.jpg) · [celular](12-publicas/12-convite-da-dupla-codigo-enviado-mobile.jpg): "(60) 99001-1155", o campo do código e o botão "Confirmar", "Mandamos um código no seu WhatsApp.".
  - [já preenchido](12-publicas/12-convite-da-dupla-ja-preenchido-desktop.jpg) · [celular](12-publicas/12-convite-da-dupla-ja-preenchido-mobile.jpg): caixa bege "Este convite já foi aceito." e o botão "Ver o torneio" (vai para 12.4).
- **Observações:** sem imagem: "Convite não encontrado. Confira o link com quem te mandou.".

### 12.13 Convite da dupla com o WhatsApp confirmado
![Convite da dupla confirmada (computador)](12-publicas/13-convite-da-dupla-confirmada-desktop.jpg)
![Convite da dupla confirmada (celular)](12-publicas/13-convite-da-dupla-confirmada-mobile.jpg)

- **Rota:** `/dupla/:code`
- **Como se chega:** o mesmo convite (12.12), num aparelho que já confirmou o WhatsApp (Marina).
- **O que aparece:** igual à 12.12, mas o WhatsApp vem escondido "(60) 9••••-1104" e travado, com "✓ Confirmado · é o seu perfil no Velloo" e "Não é você? Usar outro número"; "Seu nome" travado "Marina Alves" ("É o nome do seu perfil no Velloo."); "Feminino" marcado.
- **No celular:** igual.
- **Cliques:** "Aceitar e entrar na dupla" → estado "pagar".
- **Estados capturados:**
  - [pagar](12-publicas/13-convite-da-dupla-confirmada-pagar-desktop.jpg) · [celular](12-publicas/13-convite-da-dupla-confirmada-pagar-mobile.jpg): "✓ Você está na dupla de Camila. Falta o pagamento.", "Pagamento" com "PIX" (marcado) e "Dinheiro", "Sua inscrição R$ 70,00", "Total R$ 70,00", botão "Pagar e confirmar" e o link "Pagar depois, na arena".
  - [na dupla](12-publicas/13-convite-da-dupla-confirmada-na-dupla-desktop.jpg) · [celular](12-publicas/13-convite-da-dupla-confirmada-na-dupla-mobile.jpg): círculo ciano com tique, "Inscrição confirmada", "Open de Verão · Feminino B", "Você e Camila estão na lista."; card "Acompanhe o torneio pelo Velloo" com três itens ("Aviso quando seu jogo for chamado / Chega na hora, com a quadra.", "Chave e horários ao vivo / Sem ficar perguntando na mesa.", "Resultado e pódio no seu perfil / Com a foto da galera para compartilhar."), botões "Baixar · iPhone" e "Baixar · Android", "Entre com o mesmo WhatsApp: sua inscrição já vai estar lá." e o botão branco "Agora não · ver o torneio no navegador" (vai para 12.9).

### 12.14 Convite de inscrição
![Convite de inscrição (computador)](12-publicas/14-convite-de-inscricao-desktop.jpg)
![Convite de inscrição (celular)](12-publicas/14-convite-de-inscricao-mobile.jpg)

- **Rota:** `/convite/:code`
- **Como se chega:** convite individual que a organização manda para uma pessoa se inscrever num torneio pelo app.
- **O que aparece:** card branco: etiqueta verde "Convite para Fernanda", "Inscrição em Open de Verão", "Feminino B · Arena Pé na Areia", "Abra este link no celular para se inscrever pelo app Velloo." e os botões ciano "Baixar na App Store" e "Baixar no Google Play".
- **No celular:** igual (na captura, que não simula iPhone, o texto ainda pede para abrir no celular).
- **Cliques:** botões → lojas. No celular com o app, o link abre o app.
- **Estados capturados:**
  - [já usado](12-publicas/14-convite-de-inscricao-ja-usado-desktop.jpg) · [celular](12-publicas/14-convite-de-inscricao-ja-usado-mobile.jpg): triângulo vermelho e "Este convite já foi usado." em vermelho.
- **Observações:** sem imagem: "Convite não encontrado.".

### 12.15 Jogo marcado
![Jogo marcado (computador)](12-publicas/15-jogo-marcado-desktop.jpg)
![Jogo marcado (celular)](12-publicas/15-jogo-marcado-mobile.jpg)

- **Rota:** `/j/:code`
- **Como se chega:** alguém registrou um jogo no app e marcou um parceiro ou adversário pelo número; quem não tem conta recebe este link no WhatsApp.
- **O que aparece (de cima para baixo):**
  - Card: "O Lucas marcou você num jogo", "Beach tennis · Arena Pé na Areia · hoje · 1h18".
  - Duas linhas de placar: "BL GR Bruno e Gustavo 4 6 8" e, com borda ciano, "LA você Lucas e você 6 3 10".
  - A foto do jogo (quadra na praia).
  - Card "No Velloo você também": "Registra seus jogos e vê sua evolução", "Entra no ranking da sua arena e dos amigos", "Reserva quadra e se inscreve em torneios".
  - Botões "Baixar na App Store" e "Baixar no Google Play", "Seu jogo fica guardado por 30 dias. Ao criar a conta com o número terminado em 07, ele aparece para você confirmar." e o botão "Não fui eu · apagar meu número".
- **No celular:** botões das lojas um embaixo do outro, largos.
- **Cliques:** lojas → app. "Não fui eu · apagar meu número" → pergunta de confirmação.
- **Estados capturados:**
  - [não fui eu](12-publicas/15-jogo-marcado-nao-fui-eu-desktop.jpg) · [celular](12-publicas/15-jogo-marcado-nao-fui-eu-mobile.jpg): "Apagar seu número deste jogo?", "Não quero ser marcado por este número", "Cancelar" e "Apagar".
  - [número apagado](12-publicas/15-jogo-marcado-numero-apagado-desktop.jpg) · [celular](12-publicas/15-jogo-marcado-numero-apagado-mobile.jpg): tique, "Pronto, seu número foi apagado.", "Quem te marcou não é avisado."
  - [expirado](12-publicas/15-jogo-marcado-expirado-desktop.jpg) · [celular](12-publicas/15-jogo-marcado-expirado-mobile.jpg): triângulo, "Esse convite expirou." e os dois botões das lojas.
- **Observações:** sem imagem: "Esse jogo foi apagado por quem registrou.", "Não foi possível abrir o convite. Tente de novo em instantes.", "Não foi possível apagar agora. Tente de novo.". Aqui o esporte sai "Beach tennis" (t minúsculo); no resto do painel é "Beach Tennis".

### 12.16 Ranking da galera
![Ranking da galera (computador)](12-publicas/16-ranking-da-galera-desktop.jpg)
![Ranking da galera (celular)](12-publicas/16-ranking-da-galera-mobile.jpg)

- **Rota:** `/r/:code`
- **Como se chega:** convite que o app do jogador compartilha para entrar num ranking entre amigos.
- **O que aparece:** card "Diego te chamou para o ranking", "Galera da segunda", "Beach tennis · ranking entre amigos · mensal", "9 participantes"; os botões "Baixar na App Store" e "Baixar no Google Play"; e "Ainda não tem o app? Depois de instalar, entre em Torneios › Ranking › Entrar com código e use o código **GALERA**."
- **No celular:** igual.
- **Cliques:** lojas.
- **Estados capturados:**
  - [encerrado](12-publicas/16-ranking-da-galera-encerrado-desktop.jpg) · [celular](12-publicas/16-ranking-da-galera-encerrado-mobile.jpg): triângulo, "Esse ranking foi encerrado." e os botões das lojas.
- **Observações:** sem imagem: "Esse ranking é só por convite de quem organiza. Peça para te adicionar pelo app.", "Não encontramos esse convite. Confira o link com quem te mandou.", "Não foi possível abrir o convite. Tente de novo em instantes.", título genérico "Você foi chamado para um ranking".

### 12.17 Jogo entre amigos
![Jogo entre amigos (computador)](12-publicas/17-jogo-entre-amigos-desktop.jpg)
![Jogo entre amigos (celular)](12-publicas/17-jogo-entre-amigos-mobile.jpg)

- **Rota:** `/amigos/:code`
- **Como se chega:** convite do "jogo entre amigos" (Super 8, Rei da quadra…) criado no app do jogador.
- **O que aparece:** card "Gustavo te chamou para jogar", "Super 8 de sábado", "Beach tennis · jogo entre amigos · sáb, 26 de dez", "6 de 8 pessoas · 2 quadras"; botões das lojas; "Para entrar, abra o link de novo depois de instalar o app e criar a conta. O código do jogo é **SUPER8**."
- **No celular:** igual.
- **Cliques:** lojas.
- **Estados capturados:**
  - [já começou](12-publicas/17-jogo-entre-amigos-ja-comecou-desktop.jpg) · [celular](12-publicas/17-jogo-entre-amigos-ja-comecou-mobile.jpg): "Rei da quadra de domingo", "dom, 20 de dez", "8 de 8 pessoas · 2 quadras" e "Esse jogo já começou: peça para quem criou te colocar pelo app."
- **Observações:** no estado "já começou" continuam os botões das lojas e o texto "Para entrar, abra o link de novo…", que contradiz o aviso. Sem imagem: "O jogo já tem 16 pessoas.", "Esse jogo já acabou.", título genérico "Você foi chamado para jogar".

### 12.18 Jogo entre amigos no iPhone
![Jogo entre amigos no iPhone (celular)](12-publicas/18-jogo-entre-amigos-no-iphone-mobile.jpg)

- **Rota:** `/amigos/:code` aberto num iPhone.
- **Como se chega:** o mesmo convite da 12.17, tocado no celular.
- **O que aparece:** o mesmo card da 12.17, mas os botões são "Abrir no Velloo e entrar no jogo" e "Baixar o Velloo".
- **No celular:** só existe no celular.
- **Cliques:** "Abrir no Velloo e entrar no jogo" → abre o app no jogo (só com o toque). "Baixar o Velloo" → loja do aparelho.

### 12.19 Reserva compartilhada
![Reserva compartilhada (computador)](12-publicas/19-reserva-compartilhada-desktop.jpg)
![Reserva compartilhada (celular)](12-publicas/19-reserva-compartilhada-mobile.jpg)

- **Rota:** `/reserva/:code`
- **Como se chega:** quem reservou pelo app compartilha a reserva para chamar gente para o jogo.
- **O que aparece:** card "Diego te chamou pra jogar", "Arena Pé na Areia · Quadra 1 - Areia", "seg, 21/12 · 19:00 às 20:00", "Rua das Areias, 123 — São Paulo, SP", as bolinhas "DM" e "TR" com "faltam 2 vagas", "R$ 60 por pessoa · 2 na reserva". Embaixo, botão ciano "Entrar pela web" e "Você entra com o seu WhatsApp, aparece na reserva para todo mundo e recebe os avisos dela."
- **No celular:** igual.
- **Cliques:** "Entrar pela web" → pede o WhatsApp (estados abaixo). No celular com o app, o link abre o app.
- **Estados capturados:**
  - [WhatsApp](12-publicas/19-reserva-compartilhada-whatsapp-desktop.jpg) · [celular](12-publicas/19-reserva-compartilhada-whatsapp-mobile.jpg): "Seu WhatsApp" ("(41) 99999-9999"), botão "Mandar código no WhatsApp" e "Mandamos um código pelo WhatsApp para confirmar que o número é seu."
  - [código](12-publicas/19-reserva-compartilhada-codigo-desktop.jpg) · [celular](12-publicas/19-reserva-compartilhada-codigo-mobile.jpg): "Código que chegou no WhatsApp", "Confirmar e entrar" e o link "Trocar o número".
  - [criar conta](12-publicas/19-reserva-compartilhada-criar-conta-desktop.jpg) · [celular](12-publicas/19-reserva-compartilhada-criar-conta-mobile.jpg): "Primeira vez no Velloo: só o nome e um @ para criar sua conta.", "Nome e sobrenome" ("Sofia Campos"), "Seu @" (sugerido "sofia.campos") e "Criar conta e entrar".
  - [pronto](12-publicas/19-reserva-compartilhada-pronto-desktop.jpg) · [celular](12-publicas/19-reserva-compartilhada-pronto-mobile.jpg): tique, "Pronto, você entrou na reserva!", "Arena Pé na Areia · Quadra 1 - Areia · seg, 21/12 · 19:00 às 20:00. Baixe o Velloo e entre com o mesmo WhatsApp para ver quem vai e receber os avisos dela." e os botões das lojas.
  - [completa](12-publicas/19-reserva-compartilhada-completa-desktop.jpg) · [celular](12-publicas/19-reserva-compartilhada-completa-mobile.jpg): quatro bolinhas, "reserva completa", "R$ 30 por pessoa · 4 na reserva" e, num segundo card, "A reserva já está completa." com os botões das lojas.
- **Observações:** sem imagem: "Digite o WhatsApp com DDD.", "Não foi possível mandar o código. Confira o número.", "Código inválido ou expirado.", "Não foi possível criar a conta agora.", "Você já estava na reserva.", "Esse jogo já aconteceu.", "Essa reserva foi cancelada.", "Não encontramos essa reserva. Confira o link com quem te mandou.". O exemplo de telefone muda de página para página ("(41) 99999-9999" aqui, "(46) 9 0000-0000" no ao vivo e no convite da dupla, "DDD e número" na inscrição).

### 12.20 Mesa do operador: Lançar placar
![Mesa, lançar placar (computador)](12-publicas/20-mesa-lancar-placar-desktop.jpg)
![Mesa, lançar placar (celular)](12-publicas/20-mesa-lancar-placar-mobile.jpg)

- **Rota:** `/op/:token`
- **Como se chega:** o gestor cria um link de operador na aba Operadores do torneio e manda para quem vai cuidar da mesa (aqui, "Henrique Castro"). Abre sem login. A aba escolhida fica lembrada no aparelho.
- **O que aparece (de cima para baixo):**
  - Cabeçalho comum das cinco abas da mesa: pílula "Operador" + "Henrique Castro"; no meio, "Automático / Celular / Tablet / Computador" (como a mesa se arruma; "Automático" marcado); à direita, botão de atualizar.
  - "Copa Pé na Areia" e o resumo: "**9** jogos pendentes", "2 em quadra", "10 duplas em jogo", "4h 30min de torneio", "— por jogo".
  - Abas: "Lançar placar" (marcada), "Fila de jogos", "Quadras", "Grupos e chaves", "Check-in".
  - Filtros de categoria "Todas 9", "Masculino C 1", "Misto Open 8" e de situação "Sugeridos (1)", "Pendentes" (marcado), "Em quadra (2)", "Todos", "Lançados". Busca "Buscar jogador ou categoria...".
  - Jogos agrupados ("Misto Open Grupo A", com a contagem à direita). Cada card tem categoria e grupo, as duas duplas e um quadrado "— x —". Jogo em quadra: borda ciano, etiqueta "Quadra 1 - Areia", "● Em quadra há 13 min" e o botão "Desfazer chamada". Jogo pronto: "check-in completo" e o botão ciano "Chamar jogadores".
  - No fim, o aviso "Você só pode lançar placares pendentes. Para corrigir um placar já lançado, fale com a organização."
- **No celular:** os botões de arrumação vão para duas linhas e cortam o nome do operador ("Henric"); os números do resumo quebram em linhas; as abas e os filtros rolam de lado; um card por linha.
- **Cliques:** "Chamar jogadores" → modal "Chamar jogo". Quadrado "— x —" de jogo em quadra → modal do placar. "Desfazer chamada" → tira o jogo da quadra. Filtros e busca → filtram a lista.
- **Estados capturados:**
  - [chamar jogo](12-publicas/20-mesa-lancar-placar-chamar-jogo-desktop.jpg) · [celular](12-publicas/20-mesa-lancar-placar-chamar-jogo-mobile.jpg): modal "Chamar jogo", "Misto Open · Grupo A · Jogo 6", as duplas com a posição ("Bruno Lima / Camila Reis / 3º do Grupo A · 2 jogos" vs "Gustavo Rocha / Marina Alves / 1º do Grupo A · 2 jogos"), "Quadra" ("Nenhuma quadra livre agora. O jogo é chamado sem quadra definida."), "Aquecimento" ("O cronômetro do jogo só começa quando o aquecimento acaba.", com "Sem aquecimento", "3 min", "5 min" marcado, "10 min"), a caixa marcada "Avisar os jogadores no app / Push para os atletas com a quadra e o horário.", "Duração prevista: 20 min. A quadra fica ocupada até você lançar o placar." e os botões "Cancelar" e "Chamar agora". No celular o "vs" fica embaixo das duas duplas.
  - [placar](12-publicas/20-mesa-lancar-placar-placar-desktop.jpg) · [celular](12-publicas/20-mesa-lancar-placar-placar-mobile.jpg): modal "Placar da Quadra 1 - Areia", "Misto Open · Grupo A · Jogo 5 · até 6 games, com tie-break", cada dupla com "−", o número ("0") e "+"; "Placares mais lançados" ("6-0", "6-1", "6-2", "6-3", "6-4", "7-5", "7-6", "Inverter" e "W.O." em vermelho); caixa marcada "Liberar a quadra ao salvar / A Quadra 1 - Areia volta para o rodízio e já puxa o próximo jogo."; "Cancelar" e "Salvar placar" (desligado enquanto está 0 a 0).
  - Página inteira: [computador](12-publicas/20-mesa-lancar-placar-inteira-desktop.jpg) · [celular](12-publicas/20-mesa-lancar-placar-inteira-mobile.jpg).
- **Observações:** link master (12.24) pode corrigir placar já lançado ("Acesso master: você pode lançar e também corrigir placares já lançados. Toda correção fica registrada no histórico do torneio."). Erros sem imagem: "Não foi possível chamar os jogadores. Tente de novo.", "Não foi possível desfazer a chamada. Tente de novo.", "Não foi possível atualizar a quadra. Tente de novo.". "— por jogo" fica vazio (sem média).

### 12.21 Mesa do operador: Fila de jogos
![Mesa, fila de jogos (computador)](12-publicas/21-mesa-fila-de-jogos-desktop.jpg)
![Mesa, fila de jogos (celular)](12-publicas/21-mesa-fila-de-jogos-mobile.jpg)

- **Rota:** `/op/:token` (aba "Fila de jogos").
- **Como se chega:** aba "Fila de jogos" da mesa (12.20).
- **O que aparece:**
  - Resumo da fila: "2 em quadra", "1 pra chamar", "6 esperando", "9 concluídos", e as pílulas de categoria.
  - Coluna da esquerda: "Em quadra" ("nenhuma quadra livre"), um card por quadra com o nome em ciano, as duplas, "J5 · Misto Open · Grupo A · 13 min", "Lançar placar" e "Desfazer chamada". Depois "Pode chamar agora" ("na ordem da fila"): card verde "PRÓXIMO" com "Bruno Lima / Camila Reis × Gustavo Rocha / Marina Alves", "J6 · Misto Open · Grupo A · check-in completo" e o botão "Chamar".
  - Coluna da direita: "Ainda não dá" ("e o motivo de cada um"), cards com borda laranja: código do jogo ("F", "J11", "J12", "SF1"…), duplas, categoria, o motivo em laranja ("Diego Martins está na Quadra 1 - Areia.", "Adversário ainda não definido.") e o botão "Chamar assim mesmo".
  - Embaixo, "Concluídos 9 jogos · mostrar".
- **No celular:** uma coluna (Em quadra, Pode chamar agora, Ainda não dá).
- **Cliques:** "Lançar placar" → modal do placar. "Chamar" e "Chamar assim mesmo" → modal "Chamar jogo". "mostrar" → abre os concluídos.
- **Estados capturados:** Página inteira: [celular](12-publicas/21-mesa-fila-de-jogos-inteira-mobile.jpg).
- **Observações:** sem imagem: "Nenhum jogo em quadra agora.", "Nenhum jogo liberado. Veja ao lado o que cada um espera.", "Nenhum jogo para chamar.", "Nenhum jogo esperando.".

### 12.22 Mesa do operador: Quadras
![Mesa, quadras (computador)](12-publicas/22-mesa-quadras-desktop.jpg)
![Mesa, quadras (celular)](12-publicas/22-mesa-quadras-mobile.jpg)

- **Rota:** `/op/:token` (aba "Quadras").
- **Como se chega:** aba "Quadras" da mesa.
- **O que aparece:** "2 de 2 quadras ocupadas" e, à direita, o botão "Fila de jogos 9". Um card por quadra do torneio: nome, "em jogo · 13 min" em ciano, "Misto Open · Grupo A · Jogo 5", as duplas, o botão ciano "Lançar placar" e um botão "···".
- **No celular:** cards um embaixo do outro.
- **Cliques:** "Lançar placar" → modal do placar. "···" → mais ações da quadra (desfazer chamada, tirar a quadra do rodízio). "Fila de jogos" → abre a fila ao lado.
- **Observações:** sem imagem: quadra livre com "Nenhum jogo pronto para chamar agora." ou "Escale as duplas ao chamar." ("Escalar e chamar"); quadra parada "Tirada do rodízio pelo operador."; jogo em aquecimento com "Começar o jogo".

### 12.23 Mesa do operador: Grupos e chaves
![Mesa, grupos e chaves (computador)](12-publicas/23-mesa-grupos-e-chaves-desktop.jpg)
![Mesa, grupos e chaves (celular)](12-publicas/23-mesa-grupos-e-chaves-mobile.jpg)

- **Rota:** `/op/:token` (aba "Grupos e chaves").
- **Como se chega:** aba "Grupos e chaves" da mesa.
- **O que aparece:** "Categoria" com a lista ("Misto Open"), o botão "ⓘ Como funciona", as tabelas "Grupo A" e "Grupo B" (mesmas colunas do telão, os dois primeiros em verde e a regra de desempate) e "Fase eliminatória" com "Semi" e "Final".
- **No celular:** tabelas uma embaixo da outra.
- **Cliques:** "Categoria" → troca a categoria. "Como funciona" → explica a classificação.
- **Estados capturados:** Página inteira: [celular](12-publicas/23-mesa-grupos-e-chaves-inteira-mobile.jpg).
- **Observações:** aqui também as vagas da eliminatória sem dupla aparecem como "BYE". Sem imagem: "Carregando chaves…".

### 12.24 Mesa do operador: Check-in (link master)
![Mesa, check-in (computador)](12-publicas/24-mesa-check-in-desktop.jpg)
![Mesa, check-in (celular)](12-publicas/24-mesa-check-in-mobile.jpg)

- **Rota:** `/op/:token` (aba "Check-in"), aqui com um link **master** (do dono "Marcelo Duarte").
- **Como se chega:** aba "Check-in" da mesa.
- **O que aparece:**
  - A pílula do topo diz "Master" (em vez de "Operador") e o nome "Marcelo Duarte".
  - "Categorias em jogo agora" ("Comece com as que vão rodar. Depois inclua outra sem sair da mesa."), com "Misto Open" e "Masculino C" marcadas em ciano.
  - "Check-in (14/16)" e a explicação "Marque quem já chegou. Na categoria em que o check-in começou, o jogo só aparece em Sugeridos e nas quadras com todo mundo dele presente. Vale para todos os aparelhos deste link, para o painel e para o Club." Busca "Buscar jogador".
  - "Misto Open 14/16": uma linha por dupla, cada jogador com um botão na frente: "Presente" (verde), "Aguardando" (branco) ou "Faltou" (vermelho).
- **No celular:** um jogador por linha.
- **Cliques:** "Aguardando" ou "Faltou" → vira "Presente"; "Presente" → volta para "Aguardando". Categoria → liga ou desliga aquela categoria na mesa.
- **Estados capturados:** Página inteira: [celular](12-publicas/24-mesa-check-in-inteira-mobile.jpg).
- **Observações:** "Ana Teixeira" está como "Faltou", mas está em quadra no jogo da Quadra 2 (dados de captura). Sem imagem: "Nenhum inscrito nas categorias desta mesa.", "Ninguém com esse nome.", "Não foi possível salvar o check-in. Tente de novo.".

### 12.25 Mesa: link inválido
![Mesa, link inválido (computador)](12-publicas/25-mesa-link-invalido-desktop.jpg)
![Mesa, link inválido (celular)](12-publicas/25-mesa-link-invalido-mobile.jpg)

- **Rota:** `/op/:token` com um link que não existe.
- **Como se chega:** link revogado pelo gestor ou de torneio removido.
- **O que aparece:** no meio da tela, um triângulo vermelho, "Este link de operador não existe mais." em vermelho e "Ele pode ter sido revogado ou o torneio removido. Peça ao gestor do torneio um novo link na aba Operadores do painel."
- **No celular:** igual.
- **Cliques:** nenhum.

### 12.26 Link do professor: aulas do dia
![Professor, aulas do dia (computador)](12-publicas/26-professor-aulas-do-dia-desktop.jpg)
![Professor, aulas do dia (celular)](12-publicas/26-professor-aulas-do-dia-mobile.jpg)

- **Rota:** `/prof/:token`
- **Como se chega:** a arena gera um link por professor (Aulas › Professores) e manda pelo WhatsApp. Abre sem login.
- **O que aparece (numa coluna estreita no meio):**
  - "Prof. Renata Lima" e "Arena Pé na Areia · presença das aulas"; o logo da arena à direita.
  - Três botões de dia: "Ontem 20/12", "Hoje 21/12" (marcado em ciano), "Amanhã 22/12".
  - Um card por aula, fechado: "18:00–19:00 · Tênis intermediário", "Quadra 5 - Tênis · 4 alunos" e a seta para abrir.
- **No celular:** igual.
- **Cliques:** dia → troca as aulas. Card → abre a chamada.
- **Estados capturados:**
  - [chamada aberta](12-publicas/26-professor-aulas-do-dia-chamada-aberta-desktop.jpg) · [celular](12-publicas/26-professor-aulas-do-dia-chamada-aberta-mobile.jpg): a lista dos alunos ("Caio Prado", "Julia Moura", "Helena Cardoso", "Igor Pires", cada um com "Matriculado") e, para cada um, "Presente" (marcado), "Falta" e "Justif."; embaixo "Chamada / 4 de 4 presentes" e o botão ciano "Salvar presença".
  - [amanhã](12-publicas/26-professor-aulas-do-dia-amanha-desktop.jpg) · [celular](12-publicas/26-professor-aulas-do-dia-amanha-mobile.jpg): "Amanhã" marcado e a aula "08:00–09:00 · Tênis kids", "Quadra 5 - Tênis · 2 alunos".
- **Observações:** a chamada abre com todo mundo "Presente": quem salva sem conferir marca todos como presentes. Sem imagem: "Carregando aulas…", "Nenhuma aula neste dia" / "Escolha outro dia acima.", "Presença salva.", "Não foi possível salvar a presença.".

### 12.27 Link do professor: chamada já feita
![Professor, chamada feita (computador)](12-publicas/27-professor-chamada-feita-desktop.jpg)
![Professor, chamada feita (celular)](12-publicas/27-professor-chamada-feita-mobile.jpg)

- **Rota:** `/prof/:token`
- **Como se chega:** o link de outro professor (André Souza), num dia em que a chamada já foi salva.
- **O que aparece:** igual à 12.26, com a aula "07:00–08:00 · Beach tennis iniciante", "Quadra 2 - Areia coberta · 5 alunos · 5 marcados" e, à direita, "✓ salva".
- **No celular:** igual.
- **Cliques:** card → abre a chamada para corrigir.
- **Estados capturados:**
  - [aberta](12-publicas/27-professor-chamada-feita-aberta-desktop.jpg) · [celular](12-publicas/27-professor-chamada-feita-aberta-mobile.jpg): os 5 alunos ("Camila Reis", "Marina Alves", "Bia Ferreira", "Larissa Moura", "Ana Teixeira") com "Presente" marcado, "5 de 5 presentes" e "Salvar presença".

### 12.28 Link do professor com PIN
![Professor, PIN (computador)](12-publicas/28-professor-pin-desktop.jpg)
![Professor, PIN (celular)](12-publicas/28-professor-pin-mobile.jpg)

- **Rota:** `/prof/:token` de um link protegido por PIN.
- **Como se chega:** a arena ligou o PIN no link do professor.
- **O que aparece:** o cabeçalho do professor ("Prof. André Souza"), "Digite o PIN que a arena te passou.", o campo "PIN" e o botão "Entrar" (cinza até digitar).
- **No celular:** igual.
- **Cliques:** "Entrar" → mostra as aulas (12.26).
- **Observações:** PIN errado: "PIN incorreto. Tente de novo." (ou "PIN incorreto ou link revogado.").

### 12.29 Link do professor revogado
![Professor, link revogado (computador)](12-publicas/29-professor-link-revogado-desktop.jpg)
![Professor, link revogado (celular)](12-publicas/29-professor-link-revogado-mobile.jpg)

- **Rota:** `/prof/:token` de um link que a arena cancelou.
- **Como se chega:** a arena revogou o link (ex.: o professor saiu).
- **O que aparece:** triângulo vermelho, "Este link foi revogado." em vermelho e "Peça um novo link para a arena."
- **No celular:** igual.
- **Observações:** link que nunca existiu mostra "Link inválido.".

### 12.30 Reivindicar arena: criar o acesso
![Acesso da arena (computador)](12-publicas/30-acesso-da-arena-desktop.jpg)
![Acesso da arena (celular)](12-publicas/30-acesso-da-arena-mobile.jpg)

- **Rota:** `/acesso/:token`
- **Como se chega:** o dono de uma arena que já estava no Velloo (sem gestor) a reivindica pelo app do jogador; no fim, recebe este link (vale 24 horas, uso único) para criar a senha do painel.
- **O que aparece (de cima para baixo, numa coluna no meio):**
  - Logo "velloo club" e três barrinhas ciano (passo 3 de 3).
  - "Você veio do app reivindicando a **Arena Sol Nascente**." e o título "Vamos criar o seu acesso ao Velloo Club".
  - Card "FB Felipe Barros", "(60) 9••••-1118 · confirmado no app" e "● Do app".
  - "Email para entrar no painel" travado ("felipe.barros@email.com") e "O login vale no painel web e no app do gestor."
  - "Crie uma senha" com o olho para mostrar, e "Pelo menos 8 caracteres. Com letras e números fica mais forte."
  - Caixa azul clara "Nome e WhatsApp vêm do app do Velloo. Nada para digitar de novo."
  - Botão ciano "Continuar" no pé.
- **No celular:** igual.
- **Cliques:** "Continuar" → cria a senha e já entra.
- **Estados capturados:**
  - [senha fraca](12-publicas/30-acesso-da-arena-senha-fraca-desktop.jpg) · [celular](12-publicas/30-acesso-da-arena-senha-fraca-mobile.jpg): com a senha só de letras ("somenteletras"), a tela já vai para "Seu acesso está pronto" (igual ao "pronto"): só letras é aceito.
  - [pronto](12-publicas/30-acesso-da-arena-pronto-desktop.jpg) · [celular](12-publicas/30-acesso-da-arena-pronto-mobile.jpg): tique verde, "Seu acesso está pronto", "Entre no Velloo Club pelo app ou aqui no computador. Seus dados já estão lá, e o aviso no topo mostra o que falta para ligar Pix e cartão.", os botões "Velloo Club na App Store", "Velloo Club no Google Play" e "Entrar no painel".
  - [link vencido](12-publicas/30-acesso-da-arena-link-vencido-desktop.jpg) · [celular](12-publicas/30-acesso-da-arena-link-vencido-mobile.jpg): triângulo laranja, "Esse link venceu.", "Peça outro pelo app do Velloo, na página da arena. Se você já criou a senha, entre pelo login." e "Ir para o login".
- **Observações:** o estado "senha fraca" não mostra aviso nenhum: a regra só barra senha com menos de 8 caracteres; com 8 ou mais, mostra "Senha forte" quando tem letras e números e aceita do mesmo jeito sem eles (`ClaimAccess.jsx`). O convite da equipe (12.31) diz "Pelo menos 8 caracteres, com letras e números.": as duas páginas explicam a senha de jeitos diferentes. Sem imagem: "Não foi possível criar a senha. Tente de novo.".

### 12.31 Convite da equipe
![Convite da equipe (computador)](12-publicas/31-convite-da-equipe-desktop.jpg)
![Convite da equipe (celular)](12-publicas/31-convite-da-equipe-mobile.jpg)

- **Rota:** `/equipe/:code`
- **Como se chega:** o dono convida alguém para a equipe (Configurações › Equipe › convidar) e a pessoa recebe este link.
- **O que aparece:** "A **Arena Pé na Areia** convidou você para a equipe.", o título "Larissa, crie a sua senha", o card com o logo da arena, "Larissa Moura" e "Equipe da Arena Pé na Areia", "Crie uma senha" (com o olho) e "Pelo menos 8 caracteres, com letras e números.", a caixa azul clara "Depois é só entrar no painel ou no app Velloo Club com o seu e-mail e esta senha. Você vê só o que o dono da arena liberou." e o botão ciano "Criar senha e entrar".
- **No celular:** igual.
- **Cliques:** "Criar senha e entrar" → cria a senha e entra no painel.
- **Estados capturados:**
  - [pronto](12-publicas/31-convite-da-equipe-pronto-desktop.jpg) · [celular](12-publicas/31-convite-da-equipe-pronto-mobile.jpg): tique, "Pronto, Larissa", "Você já está na equipe da Arena Pé na Areia. Nas próximas vezes, entre no painel ou no app Velloo Club com o seu e-mail e esta senha.", os botões das lojas do Velloo Club e "Entrar no painel".
  - [vencido](12-publicas/31-convite-da-equipe-vencido-desktop.jpg) · [celular](12-publicas/31-convite-da-equipe-vencido-mobile.jpg): triângulo laranja, "Esse convite não vale mais.", "Peça um convite novo ao dono da arena. Se você já criou a senha, entre pelo login com o seu e-mail ou WhatsApp." e "Ir para o login".
- **Observações:** sem imagem: "Não foi possível criar a senha. Tente de novo.", falha ao abrir "Confira a conexão e tente de novo.", botão em andamento "Entrando…".

## 13 · /admin · área da equipe Velloo

O **/admin** não é do gestor de arena: é a ferramenta interna da equipe do Velloo (moderação, suporte, números do produto). Mora no mesmo endereço do painel, mas fica fora do layout da arena e tem sessão própria: entra quem tem uma conta do app do jogador marcada como da equipe (papel "Administração" ou "Moderação"). A arena logada na mesma aba não é afetada.

Visual: chão bege claro, cards brancos, e uma barra de cima petróleo escuro própria (não é a barra "ilha" do painel). Nela ficam o logo "velloo club" com a palavra "EQUIPE", as 13 abas **Fila · Suporte · Histórico · Números · Uso · Saúde · Custos da IA · Divulgação · Arenas · Vrating · Avaliações · Desafios · Análises** (a aba aberta fica num bloco ciano) e, numa segunda linha, o nome de quem entrou com o papel embaixo ("Marcelo Duarte" / "Administração"), o botão de lua (tema escuro; vira sol no escuro) e "Sair". Não há sino, "+ Criar", busca ⌘K nem a bolinha do Vel.

Como as telas se ligam: a **Fila** (13.2) é a porta de entrada e junta o que espera decisão (fotos, denúncias, suporte, reivindicação de arena, pagamento online). Cada decisão vai para o **Histórico** (13.3). Nome de pessoa em qualquer tela abre a **ficha da pessoa** (13.19 a 13.21). **Suporte** (13.16) abre cada registro (13.17, 13.18). **Análises** (13.13) leva por link a **Revisões do Vrating** (13.14) e **Dicas da análise** (13.15), que não estão na barra de cima. **Arenas** (13.9) pode abrir o painel de uma arena como se fosse o gestor.

Dados da captura: a pessoa da equipe é "Marcelo Duarte (@marcelo.velloo)", papel Administração. A área é feita para computador. No celular só a tela base de cada página tem imagem; os estados e as páginas inteiras de celular foram apagados de propósito para caber no orçamento de tamanho.

### 13.1 Entrar (equipe)
![Entrar (computador)](13-admin/00-entrar-desktop.jpg)
![Entrar (celular)](13-admin/00-entrar-mobile.jpg)

- **Rota:** `/admin` (sem sessão da equipe)
- **Como se chega:** abrindo `/admin` sem estar logado na área da equipe, ou depois de "Sair", ou quando a sessão expira.
- **O que aparece (de cima para baixo):** chão bege com um card branco no centro.
  - Logo "velloo club" ciano e, embaixo, "Equipe do Velloo".
  - "Telefone" com asterisco vermelho e campo com o exemplo "(51) 99999-0000".
  - "Senha" com asterisco e campo com o exemplo "A mesma senha do app" e o olhinho à direita.
  - Botão ciano largo "Entrar".
  - Rodapé cinza: "Use a conta do app do Velloo que recebeu acesso à equipe."
- **No celular:** o mesmo card, ocupando a largura, colado no topo.
- **Cliques:** "Entrar" confere telefone e senha (vira "Entrando…"). Conta certa e da equipe abre a Fila (13.2). Conta que não é da equipe mostra em vermelho "Essa conta não faz parte da equipe do Velloo." Outro erro mostra a frase do servidor ou "Não foi possível entrar."
- **Observações (sem imagem):** se o endereço do serviço da equipe não estiver configurado, aparece em vermelho "O endereço do serviço da equipe (VITE_ADMIN_API_URL) não está configurado neste painel." e "Entrar" fica desligado. Quando a sessão expira, a tela volta com o aviso "Sua sessão expirou. Entre de novo." Se o papel de equipe foi tirado desde o último acesso, a pessoa é mandada para cá com "Essa conta não faz parte da equipe do Velloo."

### 13.2 Fila da equipe
![Fila da equipe (computador)](13-admin/01-fila-desktop.jpg)
![Fila da equipe (celular)](13-admin/01-fila-mobile.jpg)

- **Rota:** `/admin` (filtros: `/admin?filtro=child_safety`, `images`, `appeals`, `blocked`, `reports`, `feedback`, `claims`, `payments`)
- **Como se chega:** é a tela que abre depois de entrar; aba "Fila" da barra de cima.
- **O que aparece (de cima para baixo):**
  - Título "Fila da equipe" e "Segurança infantil primeiro, depois o mais antigo. Prazo de 24 h por item." À direita, botão de contorno "Atualizar".
  - Linha de filtros com contadores: "Em aberto 10" (marcado), "Segurança infantil 1", "Em análise 2", "Contestações 1", "Bloqueadas" (sem número), "Denúncias 3", "Suporte 2", "Arenas 1", "Pagamento online 1". No computador o último filtro sai cortado na borda ("Pagament…") e a linha rola de lado.
  - Um card por item. No topo de cada card: o tipo ("Suporte", "Denúncia" + o que foi denunciado, "Pagamento online", "Arena", "Imagem"), o prazo à direita ("Vence em 20 h" em cinza; menos de 4 h em laranja, ex. "Vence em 3 h"; vencido em vermelho, ex. "Atrasado 3 h") e a data em que chegou.
  - Os 10 itens da captura, nesta ordem:
    - **Suporte** com a etiqueta vermelha "SEGURANÇA INFANTIL" e borda vermelha no card: tema "Segurança de crianças e adolescentes", texto "Um perfil adulto está mandando mensagem privada para alunos menores da escolinha da arena.", "Enviado por" Helena Cardoso (@helena.cardoso), "App 1.14.0 · android", botão ciano "Fechar".
    - **Suporte** "Algo não funciona": "O placar do jogo de sábado não salvou o terceiro set. Apareceu só 6/4 4/6.", Paula Nunes (@paula.nunes), "App 1.14.0 · ios", "Atrasado 3 h", botão "Fechar".
    - **Denúncia · Perfil**: "Perfil denunciado" Bruno Lima (@bruno.lima); "1 DENÚNCIA" "Spam ou golpe" por Caio Prado com o comentário "Manda mensagem oferecendo aula paga para todo mundo que segue a arena."; botões "Fechar sem ação" e "Ver pessoa".
    - **Pagamento online** (ver estado abaixo): Clube Beira-Mar, "Titular confere".
    - **Denúncia · Comentário**: "Autor" Felipe Barros, o comentário "Joga mal demais, devia desistir do esporte", "Assédio ou bullying" por Sofia Campos; botões "Remover conteúdo" (vermelho) e "Fechar sem ação".
    - **Arena** (reivindicação, ver estado abaixo): Arena Duna Clara.
    - **Denúncia · Post** com a foto borrada e "Mostrar imagem": Igor Pires, "Promoção relâmpago: raquete importada pela metade do preço, chama no direct", "2 DENÚNCIAS" de spam.
    - Três **Imagem**: a bloqueada com contestação (ver estado abaixo) e duas "Em análise" (padel em dúvida entre padel e tênis; "Foto escura e tremida…" de Lucas Almeida), cada uma com miniatura, "ESPORTE", "ENVIADA POR", "ORIGEM" ("posts · checada … · claude-haiku-5-5"), "POSTS COM ESTA IMAGEM" com as etiquetas "Escondido" e o estado, e os botões verde "Liberar", vermelho "Remover" e contorno "Corrigir esporte".
- **No celular:** a barra de cima vira um bloco alto (logo, depois nome/lua/Sair, depois as abas grandes, que rolam de lado). O prazo e a data descem para baixo do tipo. Os filtros rolam de lado ("Em aberto 10 · Segurança infantil 1 · Em análise 2" visíveis).
- **Cliques:**
  - Filtros trocam a lista e o endereço (`?filtro=`). "Atualizar" recarrega (vira "Atualizando…"); a fila também se atualiza sozinha a cada 2 minutos, e o prazo corre na tela a cada minuto.
  - Nome de pessoa abre a ficha (13.19). "Ver pessoa" abre a ficha do perfil denunciado.
  - Cada botão abre uma janela de confirmação com "Cancelar", o botão da ação e o campo "Nota para o histórico (opcional)" ("Por que você decidiu assim"). Textos das janelas:
    - "Liberar imagem": "A imagem fica liberada e os posts escondidos pela análise voltam ao feed. Se era uma contestação, a pessoa já pode publicar a foto. A pessoa recebe um aviso." Ao terminar: "Imagem liberada."
    - "Remover imagem" (ver estado). Ao terminar: "Imagem removida."
    - "Corrigir esporte": "Muda o esporte da imagem e dos posts que usam ela.", campo "Esporte" ("Escolha o esporte"), botão "Salvar esporte". Sem esporte: "Escolha o esporte."
    - "Remover conteúdo denunciado": "Fecha todas as denúncias pendentes deste conteúdo e tira o conteúdo do ar."
    - "Fechar denúncia sem ação": "Fecha todas as denúncias pendentes deste conteúdo, sem tirar o conteúdo do ar."
    - "Fechar feedback": "Marca a mensagem como resolvida." Ao terminar: "Feedback fechado."
    - Reivindicação: "Aprovar a reivindicação", "Pedir mais um documento" (campo "Mensagem para quem pediu", exemplo "Ex.: mande uma conta de luz ou o contrato de locação no endereço da arena.") e "Recusar a reivindicação" (campo "Motivo (vai para quem pediu)" com lista e "Outro motivo").
    - Pagamento: "Ligar o pagamento online" e "Recusar o pagamento online".
  - Depois de decidir, o card some na hora. Se outra pessoa da equipe já decidiu: "Outra pessoa da equipe já decidiu isso." e a fila recarrega.
- **Estados capturados:**
  - [Contestação, imagem aberta](13-admin/01-fila-contestacao-imagem-aberta-desktop.jpg) — filtro "Contestações 1" e a foto bloqueada já à mostra (praia com rede de beach tennis). Etiquetas "Bloqueada" (vermelha), "Na quarentena", "Símbolo de ódio"; "Faixa ao fundo parece ter um símbolo de ódio."; quadro bege "CONTESTAÇÃO · 21/12 ÀS 11:30" com "É o escudo do clube pintado na faixa da quadra, não tem nada de ódio."; Beach Tennis (confiança alta); Gustavo Rocha; post "Final do torneio de sábado" com "Escondido" e "Bloqueada".
  - [Remover imagem](13-admin/01-fila-remover-imagem-desktop.jpg) — janela "Remover imagem": "A imagem sai do ar (vai para a quarentena) e os posts com ela ficam escondidos. A pessoa recebe um aviso."; caixa "Segurança infantil" com "Guarda a imagem como evidência para a denúncia às autoridades (não expira)."; "Nota para o histórico (opcional)"; "Cancelar" e botão vermelho "Remover". Ao fundo, a foto bloqueada borrada com "Mostrar imagem".
  - [Denúncias](13-admin/01-fila-denuncias-desktop.jpg) — só as 3 denúncias (perfil, comentário, post).
  - [Reivindicação de arena](13-admin/01-fila-reivindicacao-de-arena-desktop.jpg) — filtro "Arenas 1". Card "Arena", "Vence em 12 h". Etiquetas "Em análise", "Não tem acesso ao número da ficha", "Documento". Colunas "ARENA NO MAPA" (Arena Duna Clara · Rua das Gaivotas, 120 · Santos · SP), "TELEFONE DA FICHA" (+55 60 3300-1234), "QUEM PEDE" (Henrique Castro, "Proprietário(a) · +55 60 99001-2233 · henrique.castro@email.com"), "NOME INFORMADO". Frase "O número da ficha é do antigo dono. A arena é minha desde agosto." "2 DOCUMENTOS": "Cartão CNPJ com o endereço da arena cartao-cnpj.pdf" e "Conta de luz, água ou internet no endereço da arena conta-de-luz-novembro.pdf", cada um com o link "Abrir"; "Os links valem 15 minutos. Os documentos são apagados 90 dias depois da decisão." "ESPORTES" Beach Tennis, Futevôlei; "QUADRAS" 4 de beach tennis · 1 de futevôlei; "FUNCIONAMENTO" todos os dias · 07:00 às 22:00. Botões "Aprovar" (verde), "Pedir documento" (contorno), "Recusar" (vermelho).
  - [Pagamento online](13-admin/01-fila-pagamento-online-desktop.jpg) — etiqueta verde "Titular confere"; "ARENA" Clube Beira-Mar · Rio de Janeiro · RJ · reivindicada 11/12 às 18:30; "RESPONSÁVEL" Carla Duarte; "EMPRESA" Beira-Mar Esportes Ltda · CNPJ **.345.678/0001-**; "CONTA DE RECEBIMENTO" com banco, agência, conta mascarada e PIX, etiquetas "Padrão" e "Mesmo titular". Botões verde "Ligar pagamento online" e vermelho "Recusar".
  - [Bloqueadas](13-admin/01-fila-bloqueadas-desktop.jpg) — imagens já bloqueadas ou removidas: uma "Removida" ("Removida pela equipe: foto de documento com CPF visível.", Diego Martins, sem botões) e a bloqueada da contestação, ambas borradas com "Mostrar imagem".
  - Tema escuro: [computador](13-admin/01-fila-escuro-desktop.jpg) — fundo petróleo quase preto, cards petróleo, barra de cima da mesma cor do fundo, borda vermelha do caso de segurança infantil mantida.
  - Página inteira: [computador](13-admin/01-fila-inteira-desktop.jpg).
- **Observações:**
  - Imagem bloqueada ou de segurança infantil abre borrada: quem modera escolhe olhar ("Mostrar imagem"). Imagem que não carrega mostra "Imagem indisponível". Link de documento vencido mostra "Link vencido. Atualize a fila."
  - Sem itens, cada filtro tem a sua frase, com "A fila se atualiza sozinha a cada 2 minutos.": "Nada esperando a equipe agora.", "Nenhum caso de segurança infantil em aberto.", "Nenhuma imagem em análise.", "Nenhuma contestação de bloqueio.", "Nenhum bloqueio recente.", "Nenhuma denúncia pendente.", "Nenhuma mensagem do suporte pendente.", "Nenhuma reivindicação de arena esperando a equipe.", "Nenhuma arena esperando o pagamento online." Carregando: "Carregando a fila…". Erro: "Não foi possível carregar a fila." Com muitos itens: "Mostrando os N primeiros. Resolva estes para ver os próximos."
  - Pagamento com titular diferente mostra a etiqueta vermelha "Titular diferente" / "Outro titular" (sem imagem).
  - Possível bug: no filtro "Bloqueadas", a imagem já "Removida" (decidida, sem botões) ainda mostra o prazo em vermelho "Atrasado 16 h".
  - Os 2 itens de "Suporte" da fila não são os mesmos 7 registros abertos da tela Suporte (13.16): o pedido nº 212 de Fernanda, "Esperando o time", não aparece na fila.

### 13.3 Histórico
![Histórico (computador)](13-admin/02-historico-desktop.jpg)
![Histórico (celular)](13-admin/02-historico-mobile.jpg)

- **Rota:** `/admin/historico`
- **Como se chega:** aba "Histórico".
- **O que aparece (de cima para baixo):** título "Histórico" e "O que a equipe decidiu, com quem decidiu e a nota de cada decisão." Um card branco com uma linha por decisão, da mais nova para a mais antiga:
  - à esquerda, a ação em negrito ("Respondeu no suporte", "Liberou", "Fechou denúncia sem ação", "Corrigiu o esporte", "Aprovou a reivindicação", "Anulou uma avaliação de jogador", "Removeu", "Criou um desafio do mês", "Aprovou uma revisão do Vrating por vídeo", "Aprovou a verificação do Vrating", "Ligou o pagamento online", "Entrou no painel da arena", "Suspendeu", "Pôs em destaque", "Fechou feedback", "Pediu mais um documento");
  - embaixo, em cinza, sobre o que foi ("Registro do suporte · ver registro", "Image", "Post", "Arena", "Avaliação de jogador · ver avaliações", "Desafio do mês", "Analysis", "Perfil · ver pessoa", "Comentário", "Feedback") e a nota entre barra bege (ex.: "Pedi o comprovante das duas cobranças.", "Foto de quadra vazia, a IA errou.");
  - à direita, quem decidiu ("Marcelo Duarte (@marcelo.velloo)", link) e quando ("21/12 às 18:12").
- **No celular:** quem decidiu e a data descem para baixo da nota.
- **Cliques:** "ver registro" abre o registro do suporte (13.17). "ver avaliações" abre Avaliações filtrada na pessoa (13.12, estado "de uma pessoa"). "ver pessoa" e o nome de quem decidiu abrem a ficha (13.19). Com mais decisões, aparece "Carregar mais" no fim.
- **Estados capturados:** Página inteira: [computador](13-admin/02-historico-inteira-desktop.jpg) — as 17 decisões, de 21/12 às 18:12 até 16/12 às 08:30.
- **Observações:**
  - Possível bug: o tipo do alvo aparece em inglês para imagem e análise ("Image", "Analysis"). Falta tradução para esses tipos em `utils/adminQueue.js` (TARGET_LABELS só tem post, comment, user, gym, vel_ticket, player_review, monthly_challenge; o resto passa por `humanize`). "Feedback" também sai assim.
  - Os links da linha aparecem no azul padrão do navegador, sublinhados, fora da paleta.
  - Vazio: "Nenhuma decisão registrada ainda." Erro: "Não foi possível carregar o histórico."

### 13.4 Números
![Números (computador)](13-admin/03-numeros-desktop.jpg)
![Números (celular)](13-admin/03-numeros-mobile.jpg)

- **Rota:** `/admin/numeros`
- **Como se chega:** aba "Números".
- **O que aparece (de cima para baixo):** título "Números" e "Como a IA e a equipe estão decidindo. Decisões revertidas são o que calibra a IA." À direita, períodos "7 dias · 30 dias · 90 dias" (abre em 30 dias). Uma grade de quadros:
  - em destaque (fundo verde-água, mais largo): "Decisões da IA revertidas" 61, "48% do que a IA segurou (128)";
  - "Imagens checadas" 1.840, "Liberadas pela IA" 1.712, "Mandadas para análise" 96, "Bloqueadas pela IA" 32, "Sem checagem" 4 ("IA fora do ar ou sem chave; a rotina checa depois"), "Liberadas pela equipe" 61, "Removidas pela equipe" 19, "Contestações" 7, "Denúncias pendentes" 3, "Denúncias resolvidas" 14, "Suporte pendente" 2, "Tempo até decidir (mediana)" 5,4 h, "Custo da IA" US$ 3,24.
- **No celular:** os quadros ficam um embaixo do outro; os períodos descem para baixo do texto.
- **Cliques:** os períodos trocam os números. Os quadros não são clicáveis.
- **Estados capturados:**
  - [90 dias](13-admin/03-numeros-90-dias-desktop.jpg) — revertidas 165 ("48% do que a IA segurou (345)"), checadas 4.968, custo US$ 8,36.
- **Observações:** carregando: "Carregando…". Erro: "Não foi possível carregar os números." O "Tempo até decidir" é 5,4 h nos dois períodos. "Custo da IA" de 30 dias (US$ 3,24) é só a moderação de fotos; bate com a linha "Moderação de fotos" de Custos da IA (13.7).

### 13.5 Uso do app
![Uso do app (computador)](13-admin/04-uso-do-app-desktop.jpg)
![Uso do app (celular)](13-admin/04-uso-do-app-mobile.jpg)

- **Rota:** `/admin/uso`
- **Como se chega:** aba "Uso".
- **O que aparece (de cima para baixo):**
  - Título "Uso do app" e "Telas e ações no app do jogador, somadas por conta. Nenhum nome aparece aqui." Períodos "7 dias · 30 dias · 90 dias" e "Atualizar".
  - Quatro quadros: "Abriram o app" 1.240 ("contas em 30 dias"), "Fizeram algo" 831 ("67% de quem abriu"), "Aberturas" 17.698 ("14,3 por conta"), "Viram a gamificação" 694 ("56% de quem abriu").
  - "Dados desde 02/10/2026. Antes disso o app ainda não enviava o uso."
  - Card "Por dia": gráfico de linhas, "Contas" em azul e "Aberturas" em laranja, de 22/11 a 21/12, e "Ver em tabela".
  - Card "Gamificação: 694 contas viram (56% de quem abriu)": "Abriu a gamificação" 422 contas / 1.100 vezes, "Abriu uma conquista" 260 / 640, "Abriu um ranking" 608 / 2.900.
  - Dois cards lado a lado: "Telas mais vistas" (18 telas, de "Início" 14.200 / 1.180 contas a "Planos" 210 / 120 contas, com barra azul) e "Eventos" (17 eventos, de "Trocou de tela" 40.040 a "Abriu por uma notificação" 1.900 / 583 contas).
  - "Volta": "Das contas que abriram o app num dia, quantas abriram de novo depois. Só dias completos." D1 44% ("voltaram no dia seguinte"), D7 27%, D30 15%.
  - "Versões": tabela Versão / Sistema / Contas (Versão 1.14 iPhone 521, Android 409; 1.13 iPhone 161, Android 112; 1.12 Android 37).
- **No celular:** quadros dois a dois, cards empilhados.
- **Cliques:** períodos e "Atualizar" recarregam. "Ver em tabela" abre os números do gráfico.
- **Estados capturados:**
  - [7 dias](13-admin/04-uso-do-app-7-dias-desktop.jpg) — 558 contas, 3.855 aberturas (6,9 por conta); em Volta, D30 vira um traço com "aparece nos 90 dias".
  - Página inteira: [computador](13-admin/04-uso-do-app-inteira-desktop.jpg).
- **Observações:**
  - "Telas mais vistas" é ordenada por contas, não por vezes: "Ranking" (2.900 vezes) vem depois de "Meu perfil" (2.600).
  - Em 7 dias, "Se inscreveu num torneio" mostra 34 vezes e 45 contas (mais contas que vezes); "Abriu o app" (2.390) + "Voltou ao app" (1.465) = 3.855 aberturas, bate.
  - Sem eventos: "Ainda não chegou nenhum evento." com "A medição começa no build do app que envia o uso." Listas vazias: "Nenhuma tela vista no período.", "Nenhum evento no período.", "Nenhuma versão no período." Erro: "Não deu para carregar o uso do app."

### 13.6 Saúde
![Saúde (computador)](13-admin/05-saude-desktop.jpg)
![Saúde (celular)](13-admin/05-saude-mobile.jpg)

- **Rota:** `/admin/saude`
- **Como se chega:** aba "Saúde".
- **O que aparece (de cima para baixo):**
  - Título "Saúde" e "O que estourou o tempo ou deu erro no servidor, e o que o pessoal viu no app, no Club e no painel." Períodos "24 h · 7 dias" (abre em 24 h) e "Atualizar".
  - **Servidor**: cinco quadros. "Chamadas" 68.651 ("Todas as Lambdas do período"), "Estouraram o tempo" 1 e "Erros 5xx" 6 em vermelho ("menos de 0,1% das chamadas"), "Lentas (mais de 5 s)" 281 ("0,4% das chamadas"), "Containers novos" 755 ("1,1% das chamadas").
  - "Falhas por hora": barras azuis (estouraram) e laranja (5xx) de 19h a 15h; "Ver em tabela".
  - "Por serviço": tabela Serviço / Chamadas / Estouraram / Erros 5xx / Lentas / Novos com "App do jogador (core)", "Painel e Club (dashboard)", "Torneios (tournaments)", "Atleta (athlete)", "Equipe (admin)"; números acima de zero em vermelho.
  - "Funções com mais problemas": Função / Chamadas / Estouraram / Erros 5xx / Lentas / "Metade até" / "95% até" ("Agenda do dia", "Chave da categoria", "Feed do Início", "Publicar post", "Faturas", "Desempenho").
  - "Estouraram o tempo": "As últimas chamadas que a Lambda avisou que iam morrer, com a rota e a arena." (ex.: "GET /reservations/day/{date}", "reservationsByDay · dashboard · rodando a rota · 29 s · arena 22b57a").
  - "Rotas com erro 5xx": POST /posts (3), GET /invoices (2), GET /categories/{id}/bracket (1).
  - "Lido às 21/12 às 18:28 (guardado há menos de 3 min)."
  - **O que o pessoal viu**: "Falhas relatadas" 37, "Servidor caiu" 3, "Demorou demais" 7, "Sem conexão" 24, "Erro do servidor" 3, cada um com a explicação. "De onde veio" (App 21, Club 9, Painel 6, Link público 1) e "Arenas mais afetadas" (Arena Pé na Areia 9, Arena Sol Nascente 7, Clube Beira-Mar 4, Arena Maré Alta 1).
  - "O que falhou": uma linha por rota com origem, tipo, tela, versão, a mensagem de erro entre barra ("Network Error", "timeout of 30000ms exceeded"), quantas vezes, quantas pessoas e a hora.
- **No celular:** quadros empilhados; as tabelas rolam de lado.
- **Cliques:** períodos e "Atualizar". "Ver em tabela" abre os números do gráfico. Nada mais é clicável.
- **Estados capturados:**
  - [7 dias](13-admin/05-saude-7-dias-desktop.jpg) — 496.366 chamadas, 7 estouraram, 59 erros 5xx; gráfico "Falhas por período" de 14/12 a 21/12; 222 falhas relatadas.
  - Página inteira: [computador](13-admin/05-saude-inteira-desktop.jpg).
- **Observações:** vazios: "Nenhuma função com problema no período.", "Nenhuma no período.", "Ninguém relatou falha no período." Erros: "Não deu para ler os registros do servidor." e "Não deu para carregar os relatos dos apps." Existe texto de tema escuro gravado para esta tela, mas não há imagem escura dela.

### 13.7 Custos da IA
![Custos da IA (computador)](13-admin/06-custos-da-ia-desktop.jpg)
![Custos da IA (celular)](13-admin/06-custos-da-ia-mobile.jpg)

- **Rota:** `/admin/custos-ia`
- **Como se chega:** aba "Custos da IA".
- **O que aparece (de cima para baixo):**
  - Título "Custos da IA" e "Quanto a IA custa por dia, função, canal e arena, e o teste do Vel copiloto entre os dois modelos." Períodos "7 dias · 30 dias · 90 dias" e "Atualizar".
  - Cinco quadros: "Gasto em 30 dias" US$ 32,37 ("27.006 chamadas à IA"), "Gasto de dez/2026" US$ 23,01, "Projeção do mês" US$ 33,97 ("no ritmo de até hoje"), "Perguntas" 17.872, "Arenas no teto" 1 em vermelho ("teto padrão US$ 3,00/mês").
  - "Gasto por dia": barras empilhadas por função (Vel copiloto, Vel liga, Vel campeonato, Vel cadastro da arena, Vel reivindicação, Moderação de fotos, Vel do jogador, Vel restrições de horário, Análises dos planos), "Ver em tabela".
  - "Por função" (Vel copiloto US$ 16,19 / 7.707 pedidos no topo) e "Por canal" (Painel US$ 11,33, Club US$ 8,90, App do jogador US$ 7,93, "Servidor (sem canal)" US$ 3,24, "Site (cadastro)" US$ 0,9711), com barras azuis.
  - "Teste A/B do Vel copiloto" ("Metade das arenas em cada modelo (A/B)."): tabela comparando "Claude Haiku 5.5" e "DeepSeek Flash" em Perguntas, Gasto, US$ por pergunta, Tempo médio, "Não entendi", Erros, polegar para cima / para baixo, Conversas, Arenas, Ações propostas, Confirmadas, Canceladas, Recusadas pela tela, Venceram.
  - "Arenas" ("Gasto de dez/2026 e o teto de cada uma. Toque na arena para ver os pedidos e ajustar."): Arena / Gasto do mês / Teto (barra; vermelha quando passou) / Perguntas / Conversas / US$/pergunta / Modelo. "Arena Pé na Areia" US$ 3,74 com teto "US$ 3,00" em vermelho; "Clube Beira-Mar" com "US$ 5,00 · próprio" e modelo "fixado"; as outras com "A/B".
- **No celular:** quadros dois a dois; a barra de cima não mostra a aba aberta (ela fica fora da parte visível da linha de abas).
- **Cliques:** o nome da arena abre o detalhe dela embaixo da tabela (com um X para fechar). Lá dá para mudar o teto e o modelo e "Salvar".
- **Estados capturados:**
  - [Arena aberta](13-admin/06-custos-da-ia-arena-aberta-desktop.jpg) — linha de "Arena Pé na Areia" marcada. O detalhe (abaixo da dobra, só no texto capturado) traz: "Teto do mês (US$)" com "Vazio = o padrão. 0 desliga o Vel da arena."; "Modelo do Vel copiloto" com "Padrão (divisão A/B)", "Claude Haiku 5.5", "DeepSeek Flash"; "Salvar"; "Agora: teto US$ 3,00/mês · Claude Haiku 5.5 (A/B)"; "MESES" (out/2026 US$ 1,79 · 780 pedidos; nov/2026 US$ 3,10; dez/2026 US$ 3,74 · 1.626 pedidos); "ÚLTIMOS PEDIDOS" (Quando, Função, Canal, Modelo, US$, Tempo, Ferramentas, Resultado, Nota); "AÇÕES DO VEL" (Reserva confirmada, Lembrete de fatura, Bloqueio cancelado, Reserva "recusada pela tela" com "Horário ocupado").
  - Página inteira: [computador](13-admin/06-custos-da-ia-inteira-desktop.jpg).
- **Observações:** teto fora de 0 a 100: "Use um valor de 0 a 100." Ao salvar: "Salvo: teto … /mês". Vazios: "Nada no período.", "Nenhuma arena usou a IA no período.", "Sem gasto registrado.", "Nenhum pedido ainda.", "O Vel ainda não propôs nada aqui." Erros: "Não deu para carregar os custos.", "Não deu para carregar a arena.", "Não deu para salvar." Todas as arenas mostram o mesmo "US$ 0,0023" por pergunta. Na Arena Pé na Areia, a tabela diz 2.287 perguntas em dezembro e o detalhe diz 1.626 pedidos em dez/2026.

### 13.8 Divulgação
![Divulgação (computador)](13-admin/07-divulgacao-desktop.jpg)
![Divulgação (celular)](13-admin/07-divulgacao-mobile.jpg)

- **Rota:** `/admin/divulgacao`
- **Como se chega:** aba "Divulgação".
- **O que aparece (de cima para baixo):**
  - Título "Divulgação" e "Quantos jogadores cada influenciador trouxe e quanto custou cada um que usou o app de verdade." Períodos "30 dias · 90 dias · 1 ano" (abre em 90 dias), "Atualizar" e o botão ciano "+ Novo influenciador".
  - Quadros: "Cadastros em 90 dias" 690, "Responderam "Como conheceu"" 559 (81%), "Com código de influenciador" 138 (20%), "Usaram de verdade em 7 dias" 359 (52%).
  - "Influenciadores" ("Desde o começo de cada um (não só o período). O link de cada um é vellooclub.com/i/CÓDIGO: o botão ao lado do código copia."): tabela Influenciador / Código e link / Valor pago / Cliques no link / Cadastros / Usaram em 7 dias / Abrem depois de 30 dias / Custo por cadastro / Custo por jogador ativo / Editar. Linhas: Sofia Campos (SOFIA, R$ 800,00), Larissa Moura (LARI, R$ 1.500,00), Caio Prado (CAIO, R$ 600,00), Gabriela Lopes com a etiqueta "inativo" e a linha em cinza (GABI, R$ 0,00).
  - "Cadastros por dia": gráfico com filtro de estado ("Todos os estados", "SP (364)", "RJ (145)", "PR (115)", "SC (66)"), "Com código" / "Sem código" e pontos laranja de "Dia de post de influenciador"; "Ver em tabela".
  - "Como conheceu o Velloo?" ("A resposta do cadastro, de quem se cadastrou no período."): Amigo ou parceiro de jogo 194 (28%), Influenciador 138 (20%), Pela arena onde joga 126 (18%), Procurando na loja de apps 51 (7%), Outro 50 (7%), Não respondeu 131 (19%).
  - "Como ler esta página": seis parágrafos explicando "Usaram em 7 dias", "Custo por jogador ativo", "Abrem depois de 30 dias", cliques, Android e iPhone, downloads no iPhone e o efeito no gráfico.
- **No celular:** o botão "+ Novo influenciador" desce para a linha de baixo; a tabela rola de lado (não vira cartões).
- **Cliques:** botão ao lado do código copia o link. "Editar" e "+ Novo influenciador" abrem o formulário.
- **Estados capturados:**
  - [Novo influenciador](13-admin/07-divulgacao-novo-influenciador-desktop.jpg) — janela "Novo influenciador": "Nome*", "@ na rede" ("sem o @"), "Rede" (Instagram, TikTok, YouTube, Outra), "Código*" ("O que a pessoa digita no cadastro. Link: https://vellooclub.com/i/CODIGO"), "Estado" ("Sem estado" e as 27 siglas), "Cidade", "Valor pago (R$)" ("O total pago a ele até agora. Permuta ou de graça: deixe vazio."), "Datas dos posts" ("Nenhum post ainda. Os dias de post aparecem no gráfico de cadastros." e "+ Adicionar post"), "Observações"; "Cancelar" e "Salvar".
  - Página inteira: [computador](13-admin/07-divulgacao-inteira-desktop.jpg).
- **Observações:** no computador a tabela é mais larga que o card: as colunas "Custo por jogador ativo" e "Editar" ficam cortadas à direita. No texto da tela, "inativo" gruda no nome ("Gabriela Lopesinativo") porque é uma etiqueta ao lado. Vazio: "Nenhum influenciador ainda." com "Cadastre o primeiro para gerar o código e o link."; "Ninguém respondeu no período." Erros: "Não deu para carregar a divulgação.", "Não deu para salvar."

### 13.9 Arenas
![Arenas (computador)](13-admin/08-arenas-desktop.jpg)
![Arenas (celular)](13-admin/08-arenas-mobile.jpg)

- **Rota:** `/admin/arenas`
- **Como se chega:** aba "Arenas".
- **O que aparece (de cima para baixo):**
  - Título "Arenas" e "Acesse o painel de uma arena para ajudar na configuração. Só funciona quando o gestor liberou o acesso do suporte em Conta e segurança."
  - Campo de busca largo "Nome, e-mail ou cidade da arena" (vazio na tela base; a lista de arenas só aparece com 2 letras ou mais).
  - "Arenas pedidas pelos jogadores" com a caixa "Mostrar também as que ainda não chegaram a 5 pedidos" e o texto "No app, o jogador toca em "Pedir o Velloo aqui" numa arena que ainda não está no Velloo. Com 5 pedidos a arena aparece aqui. Copie a mensagem, mande para a arena e marque "Já avisei"."
  - Três arenas: "Arena Sol Poente" (9 pedidos · Niterói/RJ · (60) 99003-1100), "Quadras do Lago Azul" (7 pedidos · Brasília/DF · … · avisada em 15/12), "Arena Recanto Verde" (5 pedidos · Campinas/SP). Cada uma com "Ver mensagem", o botão ciano "Copiar mensagem" e "Já avisei" (ou "Desfazer aviso" na já avisada).
- **No celular:** os três botões de cada arena pedida ficam empilhados e desalinhados embaixo do nome.
- **Cliques:**
  - Busca (espera um instante depois de digitar) mostra as arenas do Velloo. Cada uma tem: a escolha de plano ("Gestão completa", "Agendamentos e aulas", "Torneios e ligas"), que troca na hora ao escolher ("Plano da arena trocado."); o botão "Ligar grátis + taxa" (ou "Voltar para assinatura"); e "Acessar como esta conta", que abre o painel daquela arena nesta mesma aba, na sessão de suporte. Se o gestor não liberou, aparece "O gestor não liberou" no lugar; arena desativada mostra "Conta desativada".
  - "Ver mensagem" mostra o texto pronto (vira "Esconder mensagem"). "Copiar mensagem" copia (vira "Mensagem copiada"). "Já avisei" marca a data do aviso; "Desfazer aviso" tira.
- **Estados capturados:**
  - [Busca "arena"](13-admin/08-arenas-busca-desktop.jpg) — Arena Pé na Areia (São Paulo/SP · arenapenaareia@email.com · Lucas Almeida, "Cobrança: Assinatura (padrão)", plano Gestão completa, "Acessar como esta conta"), Arena Sol Nascente (plano Agendamentos e aulas), Arena Duna Clara ("O gestor não liberou"), Arena Maré Alta ("Conta desativada").
  - [Pedidas, todas](13-admin/08-arenas-pedidas-todas-desktop.jpg) — com a caixa marcada entram também "Arena Ventania" (3 pedidos · Fortaleza/CE) e "Arena Horizonte Sul" (1 pedido · Porto Alegre/RS).
  - [Ligar grátis + taxa](13-admin/08-arenas-ligar-gratis-taxa-desktop.jpg) — busca "Pé na Areia" e a janela "Ligar grátis + taxa por ação": "Arena Pé na Areia passa a usar o Velloo sem assinatura, com tudo liberado. A taxa de cada ação com dinheiro passa a valer, e o painel da arena ganha Plano e taxas e a Fatura do Velloo." "Cancelar" e "Ligar grátis + taxa". Ao confirmar: "Grátis + taxa ligado na arena."
- **Observações:**
  - "Voltar para assinatura" (sem imagem): "… volta para a assinatura: as ações com dinheiro deixam de gerar taxa e o painel da arena volta a mostrar a assinatura. Sem assinatura ativa, o acesso segue as regras do teste e da assinatura."
  - Trocar para um plano menor com turma, horário fixo ou mensalista ainda cobrados mostra na linha o aviso "O plano não mudou." com "Esta arena ainda tem turmas, horários fixos ou mensalistas sendo cobrados. Encerre antes de tirar a Agenda e as Aulas do plano." (sem imagem).
  - A troca de plano não pede confirmação: basta escolher na lista.
  - Busca sem resultado: "Nenhuma arena com esse nome, e-mail ou cidade." Buscando: "Buscando…". Erros: "Não foi possível abrir o painel da arena.", "Não foi possível trocar o modelo de cobrança da arena.", "Não foi possível trocar o plano da arena." Pedidas: "Nenhuma arena chegou a 5 pedidos ainda." / "Nenhuma arena pedida ainda."; "Não foi possível carregar as arenas pedidas. Recarregue a página."; cópia que falha: "Não deu para copiar sozinho. Selecione o texto da mensagem e copie."

### 13.10 Vrating
![Vrating (computador)](13-admin/09-vrating-desktop.jpg)
![Vrating (celular)](13-admin/09-vrating-mobile.jpg)

- **Rota:** `/admin/rating`
- **Como se chega:** aba "Vrating".
- **O que aparece (de cima para baixo):**
  - Título "Vrating" e "Beta: como o cálculo está andando, o acerto contra a meta e o que espera a equipe." Botão "Atualizar".
  - Quadros: "Perfis calculados" 1.942 ("66 ativaram pelo app"), "Vrating validado" 1.577 ("1.076 confirmados"), "Verificados" 86 ("CPF conferido, uma conta por CPF"), "Acerto do último cálculo" 67,9% ("com os dois lados com 3+ jogos · geral 64,0% · na meta"), "CPF de outra conta" 1 em vermelho, "Históricos importados" 31 ("1.240 jogos de federação"), "Esperando análise" 3 em vermelho.
  - "Fila de análise": "Perfil de federação em análise" (Pedro Vieira; "Na federação: Pedro H. Vieira · Federação de Padel do Paraná · Padel · Curitiba/PR · categoria 3ª · 9 torneios"; "Aprovar" verde e "Recusar" vermelho), "Verificação em análise" (Larissa Moura; "Nome completo informado: Larissa Moura Santos. O CPF não aparece aqui."), "Tentou verificar com o CPF de outra conta" (Felipe Barros; o CPF já verificou Caio Prado; botão "Resolvido").
  - Mais abaixo (página inteira): "Por esporte" (tabela Perfis / Temporário / Provisório / Confirmado / Com federação / Ativaram pelo app para Beach Tennis, Padel, Tênis, Pickleball); "Cálculos" (a meta "o lado com Vrating maior vence de 65% a 70% dos jogos", o aviso "Cálculo pedido 21/12 às 17:48: alguém ativou o Vrating, placar confirmado. Ainda não rodou." e a tabela dos 10 últimos cálculos, "Noturno" ou "Na hora"); "Recalibragens pedidas" (5 pedidos de ajuste de até 0,5); "Federação e pós-jogo" (Importando 1, Importado 31, Falhou 2, Em análise 1, Recusado 3; "Perguntas pós-jogo do matchmaking: 412 respostas (63 nos últimos 7 dias)…"); "Como ler esta página".
- **No celular:** quadros empilhados, tabelas rolam de lado.
- **Cliques:** nome da pessoa abre a ficha (13.19). "Aprovar", "Recusar" e "Resolvido" abrem uma janela com o texto do caso, "Nota (opcional)" ou "Motivo (obrigatório)" ("Fica no Histórico da equipe.") e o botão. Textos: verificação aprovada "A verificação passa a valer: os jogos competitivos voltam a contar para a pessoa no próximo cálculo."; recusada "A verificação é apagada…"; federação aprovada "O histórico da federação entra na fila de importação desta conta."; federação já em outra conta "Esse perfil da federação já está com outra conta. Aprovar tira o perfil da outra conta (o histórico importado dela é apagado) e importa para esta." com o botão "Aprovar e tirar da outra conta"; CPF "Marca o caso como visto e tira da fila. Nada muda nas duas contas; o registro some sozinho em 90 dias." com "Marcar como resolvido".
- **Estados capturados:** Página inteira: [computador](13-admin/09-vrating-inteira-desktop.jpg).
- **Observações:** vazios: "Nada esperando análise.", "Nenhum perfil calculado ainda." ("O cálculo roda toda noite às 03:30."), "Ninguém pediu recalibragem ainda.", "Nenhum cálculo gravado ainda." Erros: "Não deu para carregar o Vrating.", "Não deu para carregar a fila.", "Não deu para salvar." O texto vazio fala em 03:30, mas os cálculos "Noturno" da tabela estão às 06:30. A soma "Com federação" por esporte dá 37, e "Históricos importados" diz 31. Os nomes de pessoa são links no azul padrão do navegador.

### 13.11 Avaliações de jogador
![Avaliações de jogador (computador)](13-admin/10-avaliacoes-desktop.jpg)
![Avaliações de jogador (celular)](13-admin/10-avaliacoes-mobile.jpg)

- **Rota:** `/admin/avaliacoes` (filtros: `?filtro=comments`, `negative`, `voided`; de uma pessoa: `?pessoa=:id&papel=rated` ou `rater`)
- **Como se chega:** aba "Avaliações"; "ver avaliações" no Histórico; "Ver todas" na ficha da pessoa.
- **O que aparece (de cima para baixo):**
  - Título "Avaliações de jogador" e "Depois do jogo do Achar jogo, cada pessoa avalia quem jogou junto. Só a equipe vê quem avaliou e o comentário; no app sai só a média, com um mínimo de pessoas."
  - Filtros "Todas (12) · Com comentário (9) · Negativas (4) · Anuladas (1)".
  - Card com uma avaliação por bloco: avatar e nome de quem avaliou, seta, avatar e nome de quem foi avaliado (etiqueta "Suspensa" quando for o caso), "avaliou em 19/12 23:30" à direita; "Beach Tennis · Arena Pé na Areia · jogo de 19/12 16:30"; três etiquetas (verde quando boa, vermelha quando ruim, bege no meio): "Chegou no horário" / "Atrasou" / "Não veio", "Nível bateu" / "Nível acima da categoria" / "Nível abaixo da categoria", "Jogaria de novo" / "Talvez jogasse de novo" / "Não jogaria de novo"; o comentário entre barra; links "Só as de Lucas Almeida" (ciano) e "Anular" (vermelho).
  - A anulada mostra "Anulada" e "por Marcelo Duarte em 20/12 20:30: Briga entre os dois depois do jogo; ninguém mais confirmou." e o link "Desfazer anulação".
- **No celular:** a data desce para baixo dos nomes.
- **Cliques:** "Só as de …" filtra na pessoa avaliada. "Anular" abre a janela (ver estado). "Desfazer anulação" volta a contar.
- **Estados capturados:**
  - [Negativas](13-admin/10-avaliacoes-negativas-desktop.jpg) — as 4 negativas (três contra Bruno Lima, uma contra Rafael Mello).
  - [De uma pessoa](13-admin/10-avaliacoes-de-uma-pessoa-desktop.jpg) — contadores da pessoa ("Todas (3) · Com comentário (3) · Negativas (3) · Anuladas (0)") e a linha "Avaliações de Bruno Lima" (nome em link) com "Recebidas e feitas · Recebidas · Feitas" (Recebidas marcado) e "Ver de todo mundo". Os blocos perdem o link "Só as de…".
  - [Anular](13-admin/10-avaliacoes-anular-desktop.jpg) — janela "Anular avaliação": "Gustavo Rocha avaliou Lucas Almeida. A avaliação fica guardada aqui, mas deixa de contar na reputação de quem foi avaliado. Ninguém no app é avisado." Campo "Motivo*", "Cancelar" e "Anular".
  - Página inteira: [computador](13-admin/10-avaliacoes-inteira-desktop.jpg).
- **Observações:** vazios: "Nenhuma avaliação ainda.", "Nenhuma avaliação com comentário.", "Nenhuma avaliação negativa.", "Nenhuma avaliação anulada." Erro: "Não foi possível carregar as avaliações."

### 13.12 Desafios do mês
![Desafios do mês (computador)](13-admin/11-desafios-desktop.jpg)
![Desafios do mês (celular)](13-admin/11-desafios-mobile.jpg)

- **Rota:** `/admin/desafios`
- **Como se chega:** aba "Desafios".
- **O que aparece (de cima para baixo):**
  - Título "Desafios do mês" e "Um desafio por mês no app do jogador: "X jogos no mês", em divisões de 20 por categoria. Só contam jogos que outro jogador confirmou. Quem bate a meta ganha XP e o selo do mês." Botões "Atualizar" e ciano "+ Novo desafio".
  - Card com "Os números contam quem está dentro agora. A contagem de jogos anda quando alguém abre o desafio no app e fecha de vez ao encerrar." e a tabela Desafio / Situação / Meta / XP / Entraram / Bateram a meta / Divisões:
    - "Janeiro no Velloo" (Beach Tennis · 1 a 31 jan), Rascunho, 12 jogos, 100, 0, um traço, 0, botão "Editar";
    - "Dezembro no Velloo", Aberto, 214 entraram, "37 de 214", 12 divisões, "Editar" e "Encerrar";
    - "Novembro no Velloo", Encerrado, "41 de 188", 10; "Outubro no Velloo", Encerrado, "22 de 131", 7.
- **No celular:** a tabela rola de lado.
- **Cliques:** "+ Novo desafio" e "Editar" abrem o formulário. "Encerrar" abre "Encerrar Dezembro no Velloo": "A contagem para aqui: o servidor conta os jogos uma última vez, quem bateu a meta recebe o XP e o selo (se ainda não tinha recebido) e a colocação de cada um na divisão fica guardada. Ninguém entra mais e o desafio sai do Explorar." com "Cancelar" e "Encerrar" vermelho.
- **Estados capturados:**
  - [Novo desafio](13-admin/11-desafios-novo-desafio-desktop.jpg) — janela "Novo desafio do mês": "Só contam jogos do esporte do desafio que outro jogador confirmou, dentro dos dias do desafio."; "Nome*" ("Aparece no Explorar e no Início do app, como "Dezembro no Velloo"."); "Esporte"; "Meta (jogos no período)*"; "Começa*" 01/01/2027 e "Termina*" 31/01/2027; "XP de quem bate a meta" ("De 0 a 500."); "Pessoas por divisão"; "Nome do selo"; caixa "Publicar (aparece no Explorar do app)"; "Cancelar" e "Salvar".
- **Observações:** vazio: "Nenhum desafio ainda." com "Crie o desafio do mês: ele nasce como rascunho e só aparece no app quando você publicar." Erros: "Não deu para carregar os desafios.", "Não deu para salvar o desafio.", "Não deu para encerrar o desafio."

### 13.13 Análises por IA
![Análises por IA (computador)](13-admin/12-analises-desktop.jpg)
![Análises por IA (celular)](13-admin/12-analises-mobile.jpg)

- **Rota:** `/admin/analises` (filtro: `?estado=queued`, `processing`, `failed`, `done`, …)
- **Como se chega:** aba "Análises"; "Todas as análises" e "Voltar para Análises" nas telas 13.14 e 13.15.
- **O que aparece (de cima para baixo):**
  - Título "Análises por IA" e "Highlights, análise de jogo ou aula e revisão do Vrating dos planos pagos. A IA pega da fila; o que falhar pode ir de novo enquanto o vídeo existir (30 dias)." À direita, os links "Revisões do Vrating" e "Dicas para o professor ler".
  - Quadros: "Na fila" 2 ("1 processando"), "Falharam" 1 em vermelho, "Revisões esperando" 2, "Custo em 30 dias" US$ 0,18 ("Último trabalho pego há 4 min por gpu-1.").
  - Filtros "Todas (11) · Na fila (2) · Processando (1) · Falharam (1) · Prontas (7) · Enviando · Canceladas".
  - Lista: em negrito o tipo e o esporte ("Highlights · Beach Tennis"), o nome (link), "· 45 min · 591 MB · pedida 21/12 18:06" e o detalhe ("3 clipes pedidos · 3 clipes reservados · worker gpu-1"). À direita, o estado ("Processando 62%", "Na fila", "Prontas" com o custo "US$ 0,01", "Falharam" com o botão "Tentar de novo"). A que falhou mostra o erro "video_unreadable: ffmpeg: moov atom not found".
  - No fim (página inteira), "Custo por tipo (30 dias, só as prontas)": Highlights, Análise de jogo ou aula, Revisão do Vrating, com Prontas / Custo / Por análise / Por minuto de vídeo.
- **No celular:** quadros empilhados, links embaixo do texto.
- **Cliques:** links de cima levam a 13.14 e 13.15. Nome abre a ficha (13.19). "Tentar de novo" manda a análise de novo para a fila. Com mais itens, "Carregar mais".
- **Estados capturados:**
  - [Falharam](13-admin/12-analises-falharam-desktop.jpg) — só a de Lucas Almeida com o erro e "Tentar de novo".
  - Página inteira: [computador](13-admin/12-analises-inteira-desktop.jpg).
- **Observações:** o estado de cada linha usa o rótulo plural do filtro ("Prontas", "Falharam") mesmo para uma análise só. Todas as linhas mostram 591 MB, inclusive clipes de 3 minutos. Vazio: "Nenhuma análise pedida ainda." (e por filtro "Nenhuma falha.", "Nenhuma análise pronta ainda.", "Nenhuma análise cancelada.") com "Quando alguém com plano pedir uma análise no app, aparece aqui." Carregando: "Carregando as análises…". Erros: "Não foi possível carregar as análises.", "Não foi possível mandar de novo."

### 13.14 Revisões do Vrating
![Revisões do Vrating (computador)](13-admin/13-revisoes-do-vrating-desktop.jpg)
![Revisões do Vrating (celular)](13-admin/13-revisoes-do-vrating-mobile.jpg)

- **Rota:** `/admin/revisoes-vrating`
- **Como se chega:** só pelo link "Revisões do Vrating" em Análises (13.13). Não há aba na barra de cima, e nenhuma aba fica acesa nesta tela.
- **O que aparece (de cima para baixo):**
  - Título "Revisões do Vrating" e "A pessoa mandou um clipe de jogo e a IA sugeriu uma faixa. Aprovar ajusta o Vrating até o meio da faixa (no máximo ±0,5); recusar avisa a pessoa com o motivo." Link "Todas as análises".
  - Filtros "Esperando (2) · Aprovadas · Recusadas".
  - Duas revisões: "Sofia Campos · Padel" ("Clipe de 3 min · pronto 21/12 15:42", "A IA sugere 3,10 a 3,30 · confiança 71%", a frase da IA entre aspas, "Vrating hoje: 2,88 · aprovar ajusta +0,3") e "Diego Martins · Beach Tennis" (3,55 a 3,70, confiança 74%, hoje 3,42, +0,2). À direita, "Ver vídeo", "Aprovar" (ciano) e "Recusar".
- **No celular:** os botões descem para baixo do texto.
- **Cliques:** "Ver vídeo" abre o clipe ali (vira "Fechar vídeo"). "Aprovar" e "Recusar" abrem a janela. Nome abre a ficha.
- **Estados capturados:**
  - [Aprovar](13-admin/13-revisoes-do-vrating-aprovar-desktop.jpg) — janela "Aprovar a revisão": "Sofia Campos · Padel. A IA sugere 3,10 a 3,30 · confiança 71%. O ajuste vai do Vrating de hoje até o meio da faixa, no máximo 0,5 para cima ou para baixo, e o recálculo roda em seguida."; "Outro número (opcional)" ("ex.: 3,4", "No lugar do meio da faixa. O ajuste continua limitado ao máximo acima."); "Observação (só a equipe vê)"; "Cancelar" e "Aprovar e ajustar".
- **Observações:** "Recusar a revisão" (sem imagem) pede "Motivo (a pessoa lê no app)" e tem o botão "Recusar". Vazios: "Nenhuma revisão esperando.", "Nenhuma revisão aprovada ainda.", "Nenhuma revisão recusada." Erros: "Não foi possível carregar as revisões.", "Não foi possível salvar. Tente de novo."

### 13.15 Dicas da análise
![Dicas da análise (computador)](13-admin/14-dicas-da-analise-desktop.jpg)
![Dicas da análise (celular)](13-admin/14-dicas-da-analise-mobile.jpg)

- **Rota:** `/admin/dicas-analise`
- **Como se chega:** só pelo link "Dicas para o professor ler" em Análises (13.13). Não há aba na barra de cima.
- **O que aparece (de cima para baixo):**
  - Título "Dicas da análise" e "O que as regras escreveram nas análises de verdade, sem dizer de quem." Link "Voltar para Análises".
  - Etiqueta "Ainda não aparecem no app" e "6 análises com dicas. Faltam 4 para as 10 que o professor lê."
  - "As dicas só aparecem no app depois de um professor ler 10 análises daqui. Se uma frase não servir, anote o nome da regra, no fim de cada dica."
  - Card com as análises: linha cinza "Beach Tennis · nível C · jogo · 20/12 23:00 · código a7c31f02" e cada dica com título em negrito ("Ir junto com o saque"), "O que aconteceu", "Por quê", "O conselho" e a linha "Posição · 22 lances · serve_follow" (o último nome é a regra). Também "Bater o smash mais alto", "Lob mais fundo" (Padel · nível 5ª) e "Dividir a rede com a dupla" (Beach Tennis · nível D).
- **No celular:** tudo em uma coluna.
- **Cliques:** só o link de volta.
- **Estados capturados:**
- **Observações:** a frase diz "6 análises com dicas", mas a lista mostra 3 (quando o total é menor que 10, o código não avisa que só aparecem as mais novas). Com as dicas ligadas, a etiqueta vira "Aparecem no app". Vazio: "Nenhuma dica gerada ainda" com "Quando uma análise de jogo ou aula ficar pronta com dicas, elas aparecem aqui." Carregando: "Carregando as dicas…". Erro: "Não foi possível carregar as dicas."

### 13.16 Suporte do app
![Suporte do app (computador)](13-admin/15-suporte-desktop.jpg)
![Suporte do app (celular)](13-admin/15-suporte-mobile.jpg)

- **Rota:** `/admin/suporte` (filtros: `?estado=`, `?tipo=`)
- **Como se chega:** aba "Suporte".
- **O que aparece (de cima para baixo):**
  - Título "Suporte do app" e "Sugestões, erros e pedidos de pessoa que chegam pela Vel no app do jogador, agrupados por tema." Botão "Atualizar".
  - Faixa laranja-clara: "1 conversa esperando resposta do time. Elas aparecem primeiro em cada tema."
  - Filtros de estado "Abertos 7 · Todos 11 · Novo 4 · Em análise 2 · Planejado 1 · Feito 3 · Não vai entrar 1" e de tipo "Todos os tipos · Sugestões 5 · Erros 3 · Pedidos de pessoa 2 · Segurança infantil 1".
  - Busca "Número, título ou o que a pessoa escreveu".
  - Grupos por tema, cada um com o título e a contagem: "Segurança infantil" (título vermelho; card rosa com borda vermelha: "nº 208", "Segurança infantil", "Novo", "Perfil adulto mandando mensagem para alunos menores", Helena Cardoso), "Jogos e registro" (nº 211 "Erro" "Em análise" "Placar não salvou o 3º set", "2 prints", "Versão 1.14.0 · iPhone · tela GameLive"), "Relógio e saúde" (nº 209 Sugestão Planejado), "Torneios e ligas" (nº 210), "Rankings e conquistas" (nº 206), "Arenas e reservas" (nº 212 "Pedido de pessoa" "Novo" com "Esperando o time · 2 mensagens novas", "Reserva cobrada duas vezes", Fernanda Costa, "1 print"), "Conta e acesso" (nº 207 "Código do WhatsApp não chega").
- **No celular:** filtros rolam de lado; cards em uma coluna.
- **Cliques:** cada card abre o registro (13.17, 13.18). Nome abre a ficha. Filtros e busca trocam a lista.
- **Estados capturados:** Página inteira: [computador](13-admin/15-suporte-inteira-desktop.jpg).
- **Observações:** existe texto de tema escuro gravado para esta tela, mas não há imagem escura. Vazios: "Nenhum registro aberto.", "Nenhum registro ainda.", "Nenhum registro nesse estado.", com busca "Nenhum registro com esse número ou texto."; dica "Troque o filtro ou a busca para ver outros registros." ou "Quando alguém sugerir, relatar um erro ou pedir uma pessoa no chat da Vel, aparece aqui." Carregando: "Carregando o suporte…". Erro: "Não foi possível carregar o suporte."

### 13.17 Suporte: conversa com o time
![Conversa com o time (computador)](13-admin/16-suporte-conversa-com-o-time-desktop.jpg)
![Conversa com o time (celular)](13-admin/16-suporte-conversa-com-o-time-mobile.jpg)

- **Rota:** `/admin/suporte/:id` (na captura, o pedido nº 212)
- **Como se chega:** clicando no card nº 212 em Suporte (13.16), ou "ver registro" no Histórico.
- **O que aparece (de cima para baixo):**
  - Link "< Voltar para o suporte".
  - "Pedido de pessoa nº 212" com as etiquetas "Novo", "Arenas e reservas" e a ciano "Esperando o time". Título "Reserva cobrada duas vezes". Fernanda Costa (@fernanda.costa) e "Aberto em 21/12 às 17:24".
  - À esquerda, card "CONVERSA" com "Com o time: a Vel não responde até a conversa voltar." Balões: os da Fernanda à esquerda em bege, com a etiqueta "Versão 1.14.0 · iPhone · tela ReservationDetail"; os da Vel à direita em ciano claro ("Pronto, chamei o time do Velloo. Alguém responde por aqui." com a etiqueta "Conversa com o time · nº 212"); o do time à direita em ciano mais forte, com "Time Velloo" e "Marcelo Duarte" ("Oi, Fernanda! Aqui é o Marcelo, do time do Velloo. Pode me mandar o comprovante das duas cobranças?"). A conversa rola por dentro do card e abre já no fim.
  - Embaixo da conversa (página inteira): "Responder como Time Velloo", caixa "A pessoa recebe no chat da Vel e por push", contador "0/2000", botões "Devolver para a Vel" e "Responder como Time Velloo" (apagado enquanto vazio), e "Depois da resposta, a conversa fica com o time até você devolver para a Vel ou fechar o registro."
  - À direita: "O QUE A PESSOA CONTOU" (resumo, "CONTEXTO", "ATUALIZADO" 21/12 às 18:18, "PRINTS E ÁUDIOS" com uma miniatura); "ESTADO E TEMA" (listas "Estado": Novo, Em análise, Planejado, Feito, Não vai entrar; "Tema": Jogos e registro, Relógio e saúde, Social e perfil, Conversas, Torneios e ligas, Rankings e conquistas, Arenas e reservas, Conta e acesso, Outros; "Nota interna (só a equipe vê)" com "Por que mudou, o que foi combinado"; "Mudar o estado avisa a pessoa no chat da Vel e por push. Feito ou Não vai entrar devolve a conversa para a Vel."; botão "Salvar alterações"); "HISTÓRICO DO REGISTRO" ("Novo · 21/12 às 17:24 · Vel").
- **No celular:** os cards da direita vêm antes da conversa; tudo em uma coluna.
- **Cliques:** "Responder como Time Velloo" envia ("Resposta enviada. A pessoa recebe no chat da Vel e por push."). "Devolver para a Vel" devolve ("A conversa voltou para a Vel."). "Salvar alterações" grava estado, tema e nota ("Registro salvo."). A miniatura abre o print ("Abrir o print").
- **Estados capturados:** Página inteira: [computador](13-admin/16-suporte-conversa-com-o-time-inteira-desktop.jpg).
- **Observações:** o "print" da captura é a foto de uma quadra ao pôr do sol, não um comprovante. Registro inexistente: "Registro não encontrado." com "Volte para a lista e escolha outro." Erros: "Não foi possível carregar o registro.", "Não foi possível salvar o registro. Tente de novo.", "Não foi possível enviar a resposta. Tente de novo.", "Não foi possível devolver a conversa. Tente de novo."

### 13.18 Suporte: registro de erro
![Registro de erro (computador)](13-admin/17-suporte-registro-de-erro-desktop.jpg)
![Registro de erro (celular)](13-admin/17-suporte-registro-de-erro-mobile.jpg)

- **Rota:** `/admin/suporte/:id` (na captura, o erro nº 211)
- **Como se chega:** clicando no card nº 211 em Suporte (13.16).
- **O que aparece (de cima para baixo):** a mesma tela de 13.17, para um registro que ainda está com a Vel:
  - "Erro nº 211" com "Em análise" e "Jogos e registro"; título "Placar não salvou o 3º set"; Paula Nunes, "Aberto em 20/12 às 15:30".
  - "CONVERSA" com "Com a Vel.": "Oi, Paula! Sou a Vel. Como posso ajudar?", a mensagem da Paula com a etiqueta "Versão 1.14.0 · iPhone · tela GameLive", e "Anotei e passei para o time do Velloo. Você recebe aqui quando o estado mudar." com a etiqueta "Registro nº 211 · Erro".
  - "Responder como Time Velloo" com a caixa e "0/2000", sem o botão "Devolver para a Vel" (a conversa não está com o time).
  - À direita: o que a pessoa contou, contexto, "ATUALIZADO 20/12 às 18:30" (sem prints nesta imagem, embora a lista diga "2 prints"), "ESTADO E TEMA" com "Em análise" e "Jogos e registro", e "HISTÓRICO DO REGISTRO" com "Novo · 20/12 às 15:30 · Vel" e "Em análise · 20/12 às 18:30 · Marcelo Duarte".
- **No celular:** igual a 13.17, em uma coluna.
- **Cliques:** iguais aos de 13.17. Responder aqui passa a conversa para o time.
- **Estados capturados:**
- **Observações:** na lista (13.16) o nº 211 mostra "2 prints", mas o card "O QUE A PESSOA CONTOU" deste registro não tem a parte "PRINTS E ÁUDIOS".

### 13.19 Pessoa (denunciada, ativa)
![Pessoa denunciada (computador)](13-admin/18-pessoa-denunciada-desktop.jpg)
![Pessoa denunciada (celular)](13-admin/18-pessoa-denunciada-mobile.jpg)

- **Rota:** `/admin/pessoas/:id` (na captura, Bruno Lima)
- **Como se chega:** clicando no nome de qualquer pessoa no /admin (Fila, Histórico, Avaliações, Vrating, Análises, Suporte) ou em "Ver pessoa" numa denúncia de perfil.
- **O que aparece (de cima para baixo):**
  - Botão quadrado de voltar "<" e o título "Pessoa".
  - Card da pessoa: avatar com inicial "B", "Bruno Lima", "@bruno.lima" e a etiqueta verde "Ativa" à direita. Três quadros bege: "3 posts", "2 denúncias contra", "0 imagens bloqueadas". Botões "Pôr em destaque" (contorno) e "Suspender conta" (vermelho).
  - Card "AVALIAÇÕES DEPOIS DO JOGO (ACHAR JOGO)": "Reputação: 2 jogos avaliados por 3 pessoas · 2 faltas · 1 atraso · 0% jogariam de novo"; quadros "3 recebidas", "3 com comentário", "3 negativas", "0 anuladas", "0 feitas"; três linhas com as contagens ("Chegou no horário 0 · Atrasou 1 · Não veio 2" etc.); "ÚLTIMAS RECEBIDAS" com "Ver todas" e as três avaliações (com "Anular").
  - Mais abaixo (página inteira): "DENÚNCIAS CONTRA" (Spam ou golpe 20/12 às 22:30; Assédio ou bullying 12/12 às 18:30) e "POSTS RECENTES" ("Aulas particulares de beach tennis, chama no direct", "Treino de saque hoje cedo", "Última vaga na turma de quinta").
- **No celular:** quadros empilhados, uma coluna.
- **Cliques:** "<" volta para a tela anterior. "Pôr em destaque" liga na hora ("Agora aparece primeiro em "Perfis pra seguir"."). "Suspender conta" abre a janela. "Ver todas" abre Avaliações da pessoa (13.11). "Anular" abre a janela de anular.
- **Estados capturados:**
  - [Suspender](13-admin/18-pessoa-denunciada-suspender-desktop.jpg) — janela "Suspender conta": "A pessoa não consegue entrar no app, publicar, comentar nem mandar mensagem até a suspensão sair."; "Motivo*" ("O que a pessoa fez"); caixa "Esconder os posts desta pessoa" com "Tira do feed tudo o que ela publicou."; "Cancelar" e "Suspender" vermelho. Sem motivo: "Escreva o motivo da suspensão." Ao suspender: "Conta suspensa."
  - Página inteira: [computador](13-admin/18-pessoa-denunciada-inteira-desktop.jpg).
- **Observações:** erros: "Não foi possível carregar a pessoa.", "Não foi possível suspender a conta.", "Não foi possível mudar o destaque." O quadro "2 denúncias contra" conta a antiga de 12/12; na Fila só há 1 denúncia aberta contra ele.

### 13.20 Pessoa (suspensa)
![Pessoa suspensa (computador)](13-admin/19-pessoa-suspensa-desktop.jpg)
![Pessoa suspensa (celular)](13-admin/19-pessoa-suspensa-mobile.jpg)

- **Rota:** `/admin/pessoas/:id` (na captura, Thiago Ramos)
- **Como se chega:** pelo nome da pessoa (ex.: avaliações de Henrique Castro, onde aparece com a etiqueta "Suspensa") ou "ver pessoa" no Histórico ("Suspendeu").
- **O que aparece (de cima para baixo):** a mesma ficha de 13.19, com:
  - etiqueta vermelha "Suspensa"; quadro bege "SUSPENSA EM 18/12 ÀS 20:30" com o motivo "Ofensas repetidas em comentários depois de dois avisos.";
  - quadros "2 posts", "3 denúncias contra", "1 imagens bloqueadas"; um botão só, "Tirar suspensão";
  - avaliações: "Ainda sem reputação: ela só existe com avaliações de 3 pessoas diferentes nos últimos 180 dias."; 1 recebida, 1 feita; "ÚLTIMAS RECEBIDAS" e "ÚLTIMAS FEITAS", cada uma com "Ver todas";
  - (página inteira) três denúncias contra e dois posts recentes, ambos com a etiqueta "Escondido".
- **No celular:** uma coluna.
- **Cliques:** "Tirar suspensão" tira na hora, sem janela de confirmação ("Suspensão retirada."; erro "Não foi possível tirar a suspensão.").
- **Estados capturados:** Página inteira: [computador](13-admin/19-pessoa-suspensa-inteira-desktop.jpg).
- **Observações:** "1 imagens bloqueadas" sai no plural com 1.

### 13.21 Pessoa (em destaque)
![Pessoa em destaque (computador)](13-admin/20-pessoa-em-destaque-desktop.jpg)
![Pessoa em destaque (celular)](13-admin/20-pessoa-em-destaque-mobile.jpg)

- **Rota:** `/admin/pessoas/:id` (na captura, Camila Reis)
- **Como se chega:** pelo nome da pessoa, ou "ver pessoa" no Histórico ("Pôs em destaque").
- **O que aparece (de cima para baixo):** a mesma ficha, com as etiquetas "Ativa" e "Destaque"; "2 posts", "0 denúncias contra", "0 imagens bloqueadas"; botões "Tirar do destaque" e "Suspender conta"; "Ainda sem reputação…"; 1 recebida (Julia Moura, "A Camila explica tudo, ótima de jogar junto.") e 1 feita (para Bruno Lima); sem "DENÚNCIAS CONTRA"; "POSTS RECENTES" ("Exercício de voleio para quem está começando", "Turma das 7h completa, obrigada galera").
- **No celular:** uma coluna.
- **Cliques:** "Tirar do destaque" tira na hora ("Saiu dos perfis em destaque."). Os demais como em 13.19.
- **Estados capturados:** Página inteira: [computador](13-admin/20-pessoa-em-destaque-inteira-desktop.jpg).
- **Observações:** sem denúncias, a parte "DENÚNCIAS CONTRA" some.
