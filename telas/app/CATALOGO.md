# Catálogo de telas do App do jogador (Velloo)

Este catálogo mostra e descreve todas as telas do app do jogador como estão na `main` em **21/12/2026**, no visual "Vidro". Serve para fazer vídeo e ajustar o replay sem abrir o código.

- **Imagens**: cada tela é um JPG de iPhone com 393 × 852 pt a @2x (786 × 1704 px), na pasta da área (`01-entrada-e-cadastro/…`).
  - `-inteira.jpg` é a tela rolada até o fim, numa imagem alta.
  - `<tela>-<estado>.jpg` é a mesma tela num estado diferente: aba trocada, folha aberta, vazia, preenchida.
- **Dados**: todos fictícios, de uma conta de teste.
  - Bruno Lima é quem está logado. Marina, Gustavo, Camila, Diego e os outros são inventados, assim como a "Arena Pé na Areia".
  - Os avatares saem como círculos vazios de propósito, porque não usamos rosto de ninguém.
  - O relógio do topo sempre marca 9:41.
  - A data simulada é domingo, 20/12/2026, à noite. As telas do Velloo+ usam segunda, 21/12, de manhã.
- **Peças repetidas** (post, cards do relógio, barra de abas, botões, stickers), com cores, fontes e medidas: `../../componentes/app/COMPONENTES.md`.
- **Nome técnico**: cada entrada traz a rota técnica (ex.: `GameDetail`), que é o nome da tela no código. Ajuda a pedir mudança para o Claude que tem o código.

## Como o app se organiza

- **Abertura**: animação do logo (01.0) e, para quem não está logado, a tela de boas-vindas.
- **Barra de abas** (pílula flutuante embaixo): **Início** · **Quadras** · bússola central = **Explorar** · **Torneios** · **Perfil**.
- **Início**: o "palco".
  - A foto da quadra ocupa a tela, com a saudação e três ações: a pílula **Registrar**, **Achar jogo** e **Velloo+**.
  - A **gaveta** sobe em três paradas (fechada, meia, aberta) e traz o que importa agora: jogo do relógio esperando, torneios, sua semana, sua arena, desafio do mês.
- **Social**: fica "ao lado" do Início (pílula **Social**). É um feed em tela cheia, um post por página, com as abas **Seguindo** e **Descobrir**.
- **Folha "Tudo"**: abre pelo Explorar ou pela gaveta e tem atalho para todas as funções.
- **Vidro**: a foto de quadra desfocada é o fundo de quase toda tela, os cards são vidro escuro translúcido, o texto é branco e a cor de ação é o ciano `#4FD4E3`.

## O que não tem imagem (e por quê)

| Tela / momento | Motivo |
|---|---|
| Editor de sticker sobre foto (`PhotoStickerEditor`) | Só abre depois de escolher uma foto da galeria do celular, o que não existe na captura. Nele dá para arrastar, pinçar e girar o sticker sobre a foto, e o resultado vai para o post/story |
| `ConnectWatch` | É o nome antigo da tela Dispositivos, e o app não chama mais. A imagem é a de Dispositivos (10.2) |
| Folhas do sistema: câmera, galeria, escolher vídeo | São nativas do iPhone/Android e não têm imagem. Em "Foto do jogo" (Reação) aparece só a moldura da câmera do app |
| Pagamento com cartão / Apple Pay (Stripe) e compra do plano na loja | Folhas nativas. No teste, Planos mostra "A loja não respondeu" no lugar dos preços da loja |
| Login com Apple / Google, conexão Garmin / WHOOP no navegador, permissões (Saúde, localização, notificação), Bluetooth da pulseira | Telas do sistema |
| Folha de compartilhar do sistema (WhatsApp, Instagram etc.) | Nativa. O Velloo também aparece nela: fotos abrem o Postar foto, vídeo abre a Nova análise |

## Limites desta captura (para não estranhar)

- **Mapas**: no teste o mapa aparece como um quadriculado bege com os pinos. No celular é o mapa de verdade (Apple/Google).
- **Vídeos** (análises do Velloo+, Toque da semana): o player aparece com o quadro parado ou vazio, porque o vídeo não toca na captura.
- **Algumas fotos de teste** não batem com o esporte (ex.: saibro num post de beach tennis). As fotos são de exemplo.
- **Telas marcadas "aparece vazia no teste"**: o servidor de teste não tinha dados para elas. Com dados reais, a estrutura é a mesma.
- **Telas "(teste)"** em Configurações (Posts do relógio, Pulseira QC) são de desenvolvimento e não aparecem para o público.

## Índice

| Área | Telas (entradas) | Imagens de tela e estado | Imagens no total (com as "inteiras") |
|---|---|---|---|
| [01 · Entrada e cadastro](#01--entrada-e-cadastro) | 9 | 28 | 29 |
| [02 · Início](#02--início) | 9 | 12 | 14 |
| [03 · Social e posts](#03--social-e-posts) | 22 | 25 | 28 |
| [04 · Explorar e achar jogo](#04--explorar-e-achar-jogo) | 10 | 13 | 19 |
| [05 · Quadras e reservas](#05--quadras-e-reservas) | 14 | 23 | 31 |
| [06 · Torneios e ligas](#06--torneios-e-ligas) | 15 | 24 | 32 |
| [07 · Rankings](#07--rankings) | 12 | 22 | 31 |
| [08 · Registrar jogo](#08--registrar-jogo) | 18 | 19 | 27 |
| [09 · Perfil e confrontos](#09--perfil-e-confrontos) | 16 | 20 | 35 |
| [10 · Desempenho e relógio](#10--desempenho-e-relógio) | 9 | 10 | 13 |
| [11 · Conversas e Vel](#11--conversas-e-vel) | 4 | 8 | 8 |
| [12 · Configurações](#12--configurações) | 7 | 15 | 18 |
| [13 · Planos e Velloo+](#13--planos-e-velloo) | 14 | 21 | 29 |
| [14 · Compartilhar e stickers](#14--compartilhar-e-stickers) | 9 | 13 | 13 |
| **Total** | **168** | | **327** |

---

## 01 · Entrada e cadastro

O que a pessoa vê antes de estar logada: a animação do logo, a abertura com a foto de quadra, a folha que sobe para entrar pelo número de WhatsApp (senha ou código), o cadastro de conta nova e as telas que dá para abrir sem login (Termos de uso, convite de torneio por link) e o "Complete seu cadastro" de quem tem conta antiga incompleta.

### 01.0 Abertura (animação do logo)
![Abertura](01-entrada-e-cadastro/01-abertura-quadro-01-0300ms.jpg)

- **Rota técnica:** `Loader`
- **Como se chega:** é a primeira tela de quem abre o app, logado ou não.
- **O que aparece:** fundo azul-marinho quase preto nas bordas, com um borrão marrom-bege no meio (foto de quadra bem desfocada, como atrás de um vidro fosco). No centro, o logo "velloo" branco com o traço ciano por baixo. Os dois "o" do fim rolam para a esquerda e vão engolindo as letras; sobram só os dois "o", que crescem e viram um rostinho (os "o" são os olhos, o traço ciano é o sorriso). O olho da direita pisca, e então a luz acende e entra a tela de Boas-vindas (01.1) — ou o Início, se a pessoa já está logada. Sem barra de abas, sem texto.
- **Toques:** um toque em qualquer lugar pula a animação.
- **Estados capturados (quadro a quadro, tempo contado desde que o app abre):**
  - [0,30 s](01-entrada-e-cadastro/01-abertura-quadro-01-0300ms.jpg) — logo inteiro parado no centro, "velloo" com o último "o" desenhado como bolinha (com as costuras) e o traço ciano embaixo.
  - [0,55 s](01-entrada-e-cadastro/01-abertura-quadro-02-0550ms.jpg) — os dois "o" começam a rolar para a esquerda: o primeiro "o" já cobre o segundo "l" (lê-se algo como "velb" + bolinha); a bolinha gira.
  - [0,80 s](01-entrada-e-cadastro/01-abertura-quadro-03-0800ms.jpg) — os dois "l" foram engolidos; sobram "v", "e" (meio coberta pelo "o") e a bolinha girando. O traço ciano continua embaixo.
  - [1,05 s](01-entrada-e-cadastro/01-abertura-quadro-04-1050ms.jpg) — o "e" sumiu: só "v", o "o" e a bolinha; o traço ciano fica mais curto e começa a se curvar.
  - [1,55 s](01-entrada-e-cadastro/01-abertura-quadro-05-1550ms.jpg) — o "v" também foi engolido: só os dois "o" lado a lado, um pouco à esquerda do centro, com o traço ciano curto embaixo.
  - [2,05 s](01-entrada-e-cadastro/01-abertura-quadro-06-2050ms.jpg) — os dois "o" crescem e se centralizam: viram dois olhos, e o traço ciano embaixo vira um sorriso. É o rostinho.
  - [2,55 s](01-entrada-e-cadastro/01-abertura-quadro-07-2550ms.jpg) — piscadinha: o olho da direita (a bolinha) se fecha numa linha fina; o da esquerda continua aberto.
  - [2,80 s](01-entrada-e-cadastro/01-abertura-quadro-08-2800ms.jpg) — o olho reabre; rostinho igual ao de 2,05 s, um instante antes de a luz acender.
  - [3,05 s](01-entrada-e-cadastro/01-abertura-quadro-09-3050ms.jpg) — a luz acendeu: já é a tela de Boas-vindas inteira (logo no topo, "A comunidade é que move o jogo!", foto da quadra de areia na praia, "Beach tennis" aceso, botão "Entrar com WhatsApp"), com a barrinha do esporte ainda vazia.
  - [3,55 s](01-entrada-e-cadastro/01-abertura-quadro-10-3550ms.jpg) — Boas-vindas parada; a barrinha embaixo de "Beach tennis" começou a encher (o revezamento dos esportes já está correndo).
- **Observações:** a animação dura ~2,7 s, do logo inteiro até a luz acender. Com "Reduzir movimento" ligado no celular, fica só o logo parado e a tela passa direto. Para vídeo, os momentos mais fortes são a bolinha engolindo as letras (0,55–1,55 s), o rostinho (2,05 s) e a piscadinha (2,55 s).

### 01.1 Boas-vindas (abertura deslogada)
![Boas-vindas](01-entrada-e-cadastro/02-boas-vindas.jpg)

- **Rota técnica:** `Login` (passo inicial, sem params)
- **Como se chega:** é a primeira tela de quem abre o app sem estar logado (depois da animação do logo, 01.0).
- **O que aparece (de cima para baixo):** fundo azul-marinho bem escuro. No topo, o logo "velloo" branco com o traço ciano por baixo. Título grande branco em duas linhas: "A comunidade é que move o jogo!", e embaixo, em cinza claro, "Desempenho, jogos, competições e muito mais!". No meio, a foto de uma quadra (na captura, quadra de saibro de tênis com rede e árvores ao fundo) que se dissolve no escuro em cima e embaixo. Abaixo da foto, os quatro esportes lado a lado — "Beach tennis", "Padel", "Tênis", "Pickleball" — cada um com uma barrinha embaixo; o esporte aceso fica branco e com a barrinha branca enchendo (na captura, "Tênis"), os outros em cinza. Linha com um ícone de relógio num círculo verde-petróleo: "Conecte seu smartwatch e acompanhe sua performance em quadra." Botão grande em pílula ciano com ícone do WhatsApp: "Entrar com WhatsApp". Rodapé em cinza: "Conta nova? Validamos seu número com um código no WhatsApp." Sem barra de abas.
- **Toques:** "Entrar com WhatsApp" sobe a folha "Entrar ou criar conta" (01.2).
- **Estados capturados:** só este.
- **Observações:** a tela se mexe sozinha: os quatro esportes se revezam a cada ~3,6 s — a foto do fundo troca para a quadra daquele esporte e a barrinha embaixo do nome enche até o próximo. No celular, se o servidor liga, aparecem também os botões "Continuar com a Apple" e "Continuar com o Google" (não aparecem na captura).

### 01.2 Entrar ou criar conta (número de WhatsApp)
![Entrar ou criar conta](01-entrada-e-cadastro/03-entrar-telefone.jpg)

- **Rota técnica:** `Login` (passo `phone`)
- **Como se chega:** Boas-vindas → "Entrar com WhatsApp".
- **O que aparece (de cima para baixo):** a tela de boas-vindas fica atrás, escurecida. De baixo sobe uma folha azul-marinho com cantos arredondados e alça cinza no topo: logo "velloo" pequeno em ciano, título "Entrar ou criar conta", subtítulo "Informe seu número de WhatsApp". Rótulo "Número com DDD" e um campo em pílula com "BR +55" à esquerda, uma divisória, e o número (exemplo apagado "(11) 91234-5678"); a borda do campo fica ciano quando está ativo. Abaixo, "Mesmo número para entrar no app e receber convites dos amigos." Botão ciano "Continuar". Rodapé: "Ao continuar você concorda com os **Termos de uso** e a **Política de privacidade**." (os dois em branco/negrito, tocáveis).
- **Toques:** "Continuar" confere o número: se a conta já tem senha, vai para "Que bom te ver de novo" (01.3); se não (conta nova ou conta sem senha), manda o código no WhatsApp e vai para "Confirme o código" (01.4). "Termos de uso" abre 01.6. Arrastar a alça para baixo fecha a folha.
- **Estados capturados:**
  - [vazio](01-entrada-e-cadastro/03-entrar-telefone.jpg) — campo com o exemplo apagado.
  - [preenchido](01-entrada-e-cadastro/03-entrar-telefone-preenchido.jpg) — número "(60) 99000-0001" digitado em branco.

### 01.3 Que bom te ver de novo (senha) e Esqueci minha senha
![Que bom te ver de novo](01-entrada-e-cadastro/04-entrar-senha.jpg)

- **Rota técnica:** `Login` (passos `password` e `forgot`)
- **Como se chega:** folha "Entrar ou criar conta" → "Continuar", com um número que já tem senha.
- **O que aparece (de cima para baixo):** mesma folha sobre a abertura escurecida. Logo ciano, título "Que bom te ver de novo", subtítulo "Digite sua senha para entrar". Rótulo "WhatsApp" e campo cinza travado com um check verde, "+55 (60) 99000-0001" e o link "Alterar" à direita. Rótulo "Senha", campo de senha com o ícone de olho à direita (mostrar/esconder). Link "Esqueci minha senha" alinhado à direita. Botão ciano "Entrar".
- **Toques:** "Entrar" faz o login e leva ao Início. "Alterar" volta para o número (01.2). "Esqueci minha senha" troca a folha para o estado abaixo. O olho mostra a senha.
- **Estados capturados:**
  - [senha](01-entrada-e-cadastro/04-entrar-senha.jpg) — pedindo a senha.
  - [esqueci a senha](01-entrada-e-cadastro/04-entrar-senha-esqueci-senha.jpg) — a folha muda: ícone de chave num círculo verde-petróleo, título "Esqueci minha senha", texto "Mandamos um código no WhatsApp da sua conta para você criar uma senha nova.", campo "Número com DDD" já preenchido, botão ciano com ícone do WhatsApp "Enviar código no WhatsApp", e embaixo os links "Lembrei a senha" (ciano, volta para a senha) e "Não uso mais esse número" (cinza; abre um e-mail pronto para o suporte, porque ainda não dá para trocar o número pelo app).
- **Observações:** depois do código do "esqueci", a folha pede "Crie a nova senha" (não capturado).

### 01.4 Confirme o código (WhatsApp)
![Confirme o código](01-entrada-e-cadastro/05-entrar-codigo-whatsapp.jpg)

- **Rota técnica:** `Login` (passo `code`)
- **Como se chega:** "Continuar" com número sem senha (conta nova ou antiga sem senha), ou "Enviar código no WhatsApp" do esqueci a senha.
- **O que aparece (de cima para baixo):** a abertura escurecida atrás. A folha de baixo traz o logo ciano, título "Confirme o código", "Enviado no WhatsApp para +55 (60) 99000-0001", seis quadradinhos arredondados com borda fina para os dígitos (o que está ativo ganha borda ciano), o link "Colar código" à direita, o botão ciano "Verificar", e embaixo a contagem "Reenviar código em 24 s" e o link "Alterar número".
- **Toques:** "Verificar" confere o código: conta nova segue para "Crie sua conta" (01.5); conta antiga sem senha pede "Crie sua senha" (não capturado) e depois entra. "Colar código" cola do WhatsApp. "Alterar número" volta para 01.2. Quando a contagem zera, vira "Reenviar código".
- **Estados capturados:** só este.
- **Observações:** logo que a folha abre, um aviso verde em pílula com check, "Enviamos um código no seu WhatsApp" (com X para fechar), aparece no topo por alguns segundos e some sozinho; na imagem ele já saiu.

### 01.5 Crie sua conta → O que você joga?
![Crie sua conta](01-entrada-e-cadastro/06-criar-conta.jpg)

- **Rota técnica:** `CreateAccount` (`{ phone, registrationToken }`)
- **Como se chega:** código verificado de um número que ainda não tem conta.
- **O que aparece (de cima para baixo):** fundo escuro liso (sem foto). Botão redondo de voltar no canto. Título grande "Crie sua conta". Campos em pílula com borda fina: "Nome completo" (exemplo "Nome e sobrenome"); "WhatsApp verificado" (cinza, travado, check verde e o número); "Tag" com "@" na frente (exemplo "seu.nome") e a regra "De 5 a 15 caracteres: letras, números, ponto e underline (_). É como os amigos te acham e te marcam."; linha com ícone de duas pessoas: "Seus amigos que já jogam no Velloo vão te encontrar por essa tag e pelo seu número.". Depois "Como conheceu o Velloo? (opcional)" com chips em pílula: "Influenciador", "Instagram do Velloo", "TikTok", "Amigo ou parceiro de jogo", "Na minha arena", "Num torneio", "Google", "Procurando na loja de apps", "Outro". Rolando: "Tem um código?" (campo "Opcional") e a caixinha "Li e aceito os Termos de uso e a Política de privacidade". Botão "Continuar" no rodapé, cinza apagado até tudo estar preenchido e branco quando libera.
- **Toques:** chip selecionado fica branco com texto escuro (só um). "Termos de uso" abre 01.6. "Continuar" cria a conta e passa para os passos seguintes.
- **Estados capturados:**
  - [vazio](01-entrada-e-cadastro/06-criar-conta.jpg) — tudo em branco, "Continuar" apagado.
  - [preenchido](01-entrada-e-cadastro/06-criar-conta-preenchido.jpg) — rolado para baixo: tag "bruno.lima", chip "Amigo ou parceiro de jogo" selecionado (branco), campo do código, caixinha marcada (quadrado branco com check) e "Continuar" branco aceso.
  - [passo 2, esportes](01-entrada-e-cadastro/06-criar-conta-passo-2-esportes.jpg) — no topo, barra de progresso com uma parte por passo (a primeira branca). Título grande "O que você joga?" e, em cinza, "Pode marcar mais de um." Quatro cartões escuros com borda fina em grade 2×2, cada um com ícone de raquete (no Pickleball, a raquetinha de pickleball) e o nome: "Beach tennis", "Padel", "Tênis", "Pickleball". Abaixo, "O primeiro que você marcar é o principal. Dá pra mudar depois." Botão "Continuar" cinza apagado no rodapé até marcar um esporte.
  - [passo 3, categoria](01-entrada-e-cadastro/06-criar-conta-passo-3-categoria.jpg) — uma tela por esporte marcado, com o nome do esporte em cima ("PADEL"). Título "Qual é a sua categoria?". No meio, a categoria escolhida em letra enorme ("4ª") e uma frase do que ela quer dizer ("Tem constância e começa a montar o ponto."). Embaixo, uma régua de barras que sobem da esquerda ("Começando") para a direita ("Profissional"); a escolhida fica ciano. Arrasta-se o dedo na régua. "Continuar" e "Ainda não sei".
  - [passo 4, sexo](01-entrada-e-cadastro/06-criar-conta-passo-4-sexo.jpg) — "Qual é o seu sexo?", dois cartões altos com símbolo: "Feminino" e "Masculino". Tocar já passa para a próxima. "Prefiro não dizer".
  - [passo 5, mão](01-entrada-e-cadastro/06-criar-conta-passo-5-mao.jpg) — "Com que mão você joga?", dois cartões com o desenho da mão: "Canhota" e "Destra". "Pular".
  - [passo 6, lado](01-entrada-e-cadastro/06-criar-conta-passo-6-lado.jpg) — "De que lado você joga?", cartões com a quadra vista de cima e a metade acesa: "Revés", "Os dois", "Drive" (no padel). Com outro esporte marcado, aparece o segundo grupo. Quem só joga tênis não vê esta tela. "Pular".
  - [fim, cartão](01-entrada-e-cadastro/06-criar-conta-passo-9-cartao.jpg) — "Seu perfil está pronto": cartão levemente inclinado com foto ou iniciais, nome, @tag, logo, a categoria de cada esporte, a mão e o lado. Botão "Ir pro Início".
- **Observações:** a barra do topo tem uma parte por passo (a quantidade muda com os esportes). Todas as perguntas podem ser puladas, menos os esportes. Entre o lado e o cartão há dois passos sem foto aqui: "Onde você joga?" (escolher a arena) e "Convide quem joga com você" (link pelo WhatsApp).

### 01.6 Termos de uso
![Termos de uso](01-entrada-e-cadastro/07-termos-de-uso.jpg)

- **Rota técnica:** `Terms`
- **Como se chega:** link "Termos de uso" na folha de entrada ou no cadastro; logado, em Configurações → "Termos de uso".
- **O que aparece (de cima para baixo):** fundo com degradê escuro no topo que clareia para cinza/bege (foto desfocada). Cabeçalho com botão redondo de voltar e o título em maiúsculas "TERMOS DE USO". "Versão 2.0" e o texto corrido em seções numeradas com subtítulo branco: "1. Aceitação dos termos", "2. Quem pode usar" (mínimo 13 anos), "3. Conteúdo publicado por você", "4. Tolerância zero com conteúdo e comportamento abusivos" e as seguintes. Só texto, sem botões além do voltar. Sem barra de abas.
- **Toques:** voltar.
- **Estados capturados:** [tela inteira rolada](01-entrada-e-cadastro/07-termos-de-uso-inteira.jpg) — o texto completo.

### 01.7 Convite de torneio
![Convite](01-entrada-e-cadastro/08-convite-de-torneio.jpg)

- **Rota técnica:** `TournamentInvite` (`{ code }`)
- **Como se chega:** abrindo um link `tournament-invite/<código>` que a organização do torneio manda (funciona logado ou não).
- **O que aparece (de cima para baixo):** cabeçalho com botão redondo de voltar e "CONVITE" em maiúsculas. Fundo de foto desfocada: azul-marinho escuro em cima, faixa clara no meio e cinza-bege embaixo. No meio, um card de vidro cinza translúcido com cantos bem arredondados: logo "velloo" apagado no topo, um círculo ciano com ícone de troféu, título branco "Bruno, você foi convidado!", o nome do torneio em ciano claro "Open de Verão Pé na Areia", a arena em cinza "Arena Pé na Areia", uma etiqueta em pílula cinza "Categoria: Masculino C", a linha "Este convite vale uma inscrição." e o botão grande ciano "Entrar e me inscrever".
- **Toques:** "Entrar e me inscrever" leva para a entrada e segue para a inscrição (logado, o botão vira "Fazer minha inscrição"). Voltar fecha.
- **Estados capturados:**
  - [convite válido](01-entrada-e-cadastro/08-convite-de-torneio.jpg) — o card acima.
  - [convite indisponível](01-entrada-e-cadastro/08-convite-de-torneio-indisponivel.jpg) — código que não existe ou já foi usado: mesmo card de vidro, sem troféu, com o logo apagado, título "Convite indisponível", a explicação que o servidor mandou (na imagem, "Convite não encontrado"; sem explicação, o app mostra "Não foi possível abrir este convite. Confira o código com a organização.") e um botão em pílula só de contorno "Entrar no Velloo" (quem está logado vê "Ir para o início").

### 01.8 Complete seu cadastro
![Complete seu cadastro](01-entrada-e-cadastro/09-complete-seu-cadastro.jpg)

- **Rota técnica:** `CompleteProfile`
- **Como se chega:** sozinha, logo depois da abertura, para quem tem conta antiga com o nome de uma palavra só ou sem @. A pessoa não entra no app até completar.
- **O que aparece (de cima para baixo):** fundo de foto desfocada (escuro em cima, cinza-bege no meio). Sem voltar. Título em maiúsculas "COMPLETE SEU CADASTRO" e o texto "As arenas precisam saber quem é você nas inscrições e no ranking, e o seu @ é como os amigos te acham no app." Rótulo "Nome completo" e campo em pílula já com o nome que existe ("Bruno"). Rótulo "Seu @ (5-15 caracteres: letras, números, . e _)" e campo com o exemplo apagado "@sua_tag". No rodapé, botão largo cinza apagado "Salvar" (acende quando nome e @ estão válidos) e o link "Sair da conta". Sem barra de abas.
- **Toques:** "Salvar" grava nome e @ e entra no Início; "Sair da conta" desloga e volta para as Boas-vindas.
- **Estados capturados:** só este (nome de uma palavra, @ vazio).

---

## 02 · Início

A primeira tela de quem está logado: uma quadra de areia vista de cima como fundo, com os três atalhos principais (Registrar, Achar jogo, Velloo+) e uma gaveta que sobe de baixo com o "seu dia" (o que precisa de resposta agora, torneios, semana, resultados, arena). Daqui saem também as notificações, a folha "Tudo", os níveis e os resumos da semana e do ano.

### 02.1 Início
![Início](02-inicio/01-inicio.jpg)

- **Rota técnica:** `Main` (`{ pane: 'inicio' }`)
- **Como se chega:** é a tela que abre depois do login; aba "Início" da barra de baixo.
- **O que aparece (de cima para baixo):** o fundo é uma foto de quadra de beach tennis vista de cima (areia, rede no meio, linhas laterais com brilho verde-limão, arquibancada escura nas bordas). No topo, fila de botões redondos de vidro escuro: avatar da pessoa (círculo com anel de nível), lupa (Buscar), logo "velloo" branco no centro, balão de conversa (com ponto laranja de não lida) e sino (com ponto vermelho). Saudação grande branca no meio da areia: "Boa noite, Bruno" (muda com a hora: "Bom dia", "Boa tarde"). Logo abaixo, pílula de vidro "Social" com três avatares sobrepostos à esquerda. Na parte de baixo da areia, o botão grande de vidro "Registrar" com ícone de relógio ciano e uma bolinha laranja no canto (há coisa esperando); embaixo dele, duas pílulas de vidro lado a lado: "Achar jogo / Perto de você" (ícone de bússola) e "Velloo+ / Top" (ícone de play; o "+" em ciano; o "Top" é o plano da pessoa). Gaveta fechada azul-marinho com alça cinza, mostrando duas linhas com ícone redondo verde-petróleo e seta ">": "CHEGOU DO RELÓGIO · Fim de jogo!" e "FECHA 30/12 · Open de Verão Pé na Areia" (troféu). Barra de abas flutuante em pílula escura: "Início" (aceso, branco), "Quadras", bússola central num círculo (Explorar), "Torneios", "Perfil" (avatar).
- **Toques:**
  - avatar → Perfil; lupa → Buscar (04.2); balão → Conversas; sino → Notificações (02.3).
  - "Social" → desliza para o feed Social (área 03).
  - "Registrar" → depende do momento: jogo ao vivo rolando → tela do jogo ao vivo; reserva para registrar → registrar jogo; jogo do relógio esperando → resumo do relógio; precisa conectar relógio → Dispositivos; senão "Novo jogo".
  - "Achar jogo" → Achar jogo (04.3). "Velloo+" → Minhas análises (plano pago) ou a tela de planos (plano grátis).
  - tocar a alça da gaveta sobe uma parada (fechada → meia → aberta); as linhas da gaveta abrem o que dizem.
- **Estados capturados:**
  - [gaveta no meio](02-inicio/01-inicio-gaveta-meia.jpg) — a gaveta sobe até a metade e cobre a rede; a saudação e o "Social" continuam visíveis. Aparece a seção "AGORA" (ver abaixo).
  - [gaveta aberta](02-inicio/01-inicio-gaveta-aberta.jpg) — a gaveta cobre quase tudo; o topo vira "Seu dia / domingo, 20 dez" embaixo do logo. Conteúdo: "AGORA" → card "PRIMEIROS PASSOS" com "3 de 4" (3 em ciano), quatro barrinhas (3 ciano, 1 cinza) e "Próximo: conectar seu relógio"; carrossel de cards de vidro que desliza para o lado (3 bolinhas embaixo): "Fim de jogo!" com "1h22" em número grande, chips "687 kcal", "146 bpm", "Beach tennis", "hoje, 17:05", "3 jogos do relógio pra publicar" e botão ciano "Publicar · +20 XP"; o segundo card (cortado) é "Confirma o resultado? 2–0 · Marina registrou o jogo de ontem · Ver os 3"; o terceiro, "Falta 1 · jogo da Gustavo amanhã, 20h30 · Quadra 3 · Arena Pé na Areia · Entrar". Depois "TORNEIOS" com "Ver todos" em ciano e o card "FECHA 30/12" (verde) "Open de Verão Pé na Areia · Arena Pé na Areia · 2 e 3 jan"; e começa "SUA SEMANA".
  - [gaveta aberta, rolada](02-inicio/01-inicio-gaveta-aberta-rolada.jpg) — a gaveta rolada até perto do fim; o topo continua "Seu dia / domingo, 20 dez". Aparecem, em cards de vidro escuro: o fim de "ÚLTIMOS RESULTADOS" (avatares da dupla adversária, "vs Rafael Mello / Lucas Nunes · sex · Rápido Super 8 duplas sorteadas · P…" e a etiqueta "D 0–1" à direita); "SUA ARENA" com o card "ONDE VOCÊ MAIS JOGA · Arena Pé na Areia · quadra livre agora" (ícone de pino e seta); "Cobrança em aberto · venceu 15/12 · Arena Pé na Areia · +1 co…" com "R$ 90" em negrito e botão branco "Pagar"; as reservas "Seg, 21 · 19h · Quadra 2 · Arena Pé na Areia" (etiqueta "confirmado") e "Qua, 23 · 7h · Quadra 1 · Arena Pé na Areia" (etiqueta "pendente"); "Desafio de Natal Pé na Areia · Arena Pé na Areia · ao vivo agora" com botão "Ver"; "DESAFIO DO MÊS" com o card "Dezembro no Velloo · divisão de 20" (a linha "8 de 12 jogos" fica atrás da barra de abas); e, cortado no rodapé, "Tudo do Velloo" (abre a folha Tudo, 02.5). A barra de abas flutua por cima do fim da lista.
- **Observações:** os avatares (o seu no topo, os do "Social", o da aba Perfil) aparecem como círculos vazios na captura porque as fotos de teste não carregaram; no app têm foto. A gaveta sobe com mola e o fundo de quadra fica parado atrás. O conteúdo de "AGORA" muda conforme o que a pessoa tem pendente (jogo ao vivo, reserva, marcação, torneio).

### 02.2 Início de dia (saudação da manhã)
![Início de dia](02-inicio/02-inicio-de-dia.jpg)

- **Rota técnica:** `Main` (`{ pane: 'inicio' }`)
- **Como se chega:** o mesmo Início, aberto de manhã.
- **O que aparece:** igual ao 02.1, com duas diferenças: a saudação é "Bom dia, Bruno" e a pílula Social mostra "Social  3 novos" (contador em cinza ao lado, quando há posts novos de quem a pessoa segue). A foto da quadra aparece um pouco mais clara.
- **Toques:** os mesmos do 02.1.
- **Estados capturados:** só este.

### 02.3 Notificações
![Notificações](02-inicio/03-notificacoes.jpg)

- **Rota técnica:** folha dentro de `Main` (`{ pane: 'inicio' }`)
- **Como se chega:** Início → sino no canto de cima.
- **O que aparece (de cima para baixo):** fundo escuro no topo que clareia para cinza-bege (foto desfocada). Cabeçalho com voltar, "NOTIFICAÇÕES" e o link ciano "Marcar tudo como lido". Seção "PARA VOCÊ CONFIRMAR" com o aviso cinza "fica aqui até você responder": cards de vidro com borda ciano — "**Marina Alves** marcou você num jogo · Beach tennis · Arena Pé na Areia · ontem, 09:00", miniatura de foto de quadra à direita, botões "Ver jogo" (ciano) e "Não estava" (contorno); e "**Gustavo Mello** marcou você em 2 jogos", etiqueta "2 jogos" e botão ciano largo "Ver jogos". Seção "HOJE" num card de vidro cinza com linhas separadas: avatar com selinho de ícone (coração ciano = curtida, balão = mensagem, pessoa = seguidor, raio laranja = desafio), texto com o nome em negrito, tempo ("25 min", "3 h", "6 h", "8 h") e bolinha ciano de não lida à direita. Exemplos: "Marina Alves curtiu seu jogo." (com miniatura), "Arena Pé na Areia: Reservado! Quadra 3, amanhã às 19h.", "Rafael Nunes começou a seguir você." com botão ciano "Seguir de volta", "Gustavo Mello desafiou você e Marina para uma dupla no ranking Galera de quinta."
- **Toques:** "Ver jogo"/"Ver jogos" abrem a confirmação da marcação ("Você estava nesse jogo?"); "Não estava" recusa; "Seguir de volta" segue; tocar uma linha abre o post, reserva, perfil ou desafio correspondente.
- **Estados capturados:** só este (primeira tela; a lista continua rolando).
- **Observações:** sem barra de abas. Avatares vazios na captura (fotos de teste não carregaram).

### 02.4 Pedido do Vrating
![Configure seu Vrating](02-inicio/04-pedido-do-vrating.jpg)

- **Rota técnica:** aviso dentro de `Main` (`{ pane: 'inicio' }`)
- **Como se chega:** aparece sozinho no Início para quem ainda não configurou o Vrating (nível de jogo).
- **O que aparece (de cima para baixo):** o Início fica escurecido atrás. Um card grande azul-petróleo escuro, com cantos arredondados, no meio da tela: no topo uma régua de 0 a 7 (números em Clash Display) com a parte até ~3,5 preenchida em ciano e um balão ciano "Você?" apontando para ela; embaixo da régua "Começando" à esquerda e "Profissional" à direita. Título "Configure seu Vrating", texto "É o seu nível de jogo, de 0 a 7. Com ele, o Achar jogo junta você com gente do seu nível. Leva 1 minuto." Botão ciano "Configurar agora" e link "Agora não". Atrás, a gaveta mostra "PRIMEIROS PASSOS · 2 DE 4 · Configurar seu Vrating · 1 min" e "SUA SEMANA · TERMINA HOJE · 4h45 de 4h em quadra".
- **Toques:** "Configurar agora" → "Configure seu Vrating" (passo a passo de perguntas). "Agora não" fecha o aviso.
- **Estados capturados:** só este.
- **Observações:** nesta captura a pílula do Velloo+ mostra "Vídeo e análise" (conta sem plano pago), em vez de "Top".

### 02.5 Tudo
![Tudo](02-inicio/05-tudo.jpg)

- **Rota técnica:** `Everything`
- **Como se chega:** Explorar → botão "Tudo"; gaveta do Início → "Tudo do Velloo".
- **O que aparece (de cima para baixo):** folha cinza-grafite que sobe quase até o topo, com alça. Título grande "TUDO", botões redondos de lupa e X à direita. Abas em pílula: "Jogar" (selecionada, fundo branco), "Competir", "Evoluir", "Galera", "Conta". Na aba Jogar, dois blocos de vidro: "JOGAR" com quatro ícones redondos e rótulo — "Registrar" (círculo ciano com "+"), "Postar foto" (câmera), "Jogos do relógio" (caixa de entrada), "Desafio rápido" (placar); e "QUADRAS E AULAS" — "Quadras", "Reservas" (calendário), "Aulas" (livro), "Cobranças" (cartão). O resto da folha fica vazio.
- **Toques:** cada ícone abre a tela com o mesmo nome. As outras abas trocam os blocos: **Competir** = Torneios (Torneios, Criar torneio), Rankings (Rankings, Criar ranking), Ligas (Ligas, Liga da semana, Equipes), Desafios (Desafios, Escadas); **Evoluir** = Progresso (Nível e XP, Conquistas, Desbloqueios, Sequência), Desempenho (Desempenho, Metas, Resumo da semana, Retrospectiva), Equipamento (Raquetes, Dispositivos); **Galera** = Pessoas (Conversas, Buscar gente, Convidar), No feed (Em alta, Marcações); **Conta** = Seu perfil (Perfil, Cartão do atleta, Editar perfil), Ajustes (Privacidade, Configurações, Suporte). A lupa filtra os atalhos; o X fecha.
- **Estados capturados:** só a aba Jogar.

### 02.6 Níveis do Velloo
![Níveis do Velloo](02-inicio/06-niveis.jpg)

- **Rota técnica:** `Levels` (`{ sport: 'Beach Tennis' }`)
- **Como se chega:** Início → linha do nível na gaveta ("Spinner · nível 4"); Tudo → "Nível e XP".
- **O que aparece (de cima para baixo):** folha azul-marinho sobre o Início escurecido. Título "NÍVEIS DO VELLOO", subtítulo "Faltam 258 XP para virar Kicker no beach tennis.", botão X redondo. Seletor de esporte em caixa com contorno: ícone de raquete + "Beach tennis" + seta. Lista dos níveis, cada um com um círculo colorido com bolinha dentro, o nome na cor do nível, a frase e o golpe, e o XP à direita: "Lobby" (cinza, 0 XP, "Chegou, calçou a sandália e já quer entrar em quadra." · golpe: primeiras trocas), "Dropper" (verde, 100 XP, golpe: drop shot), "Smasher" (azul, 300 XP, golpe: smash), "Spinner" (roxo, 800 XP) — destacado num cartão com borda roxa, etiqueta "você está aqui", barra de progresso e "742 / 1.000 XP" —, "Kicker" (laranja-bronze, 2.000 XP, golpe: saque com kick). Rodapé fixo com dois botões: "Ver extrato" (escuro, contorno) e "Registrar jogo" (ciano).
- **Toques:** seletor troca o esporte (cada esporte tem o seu XP e níveis). "Ver extrato" → Extrato de XP. "Registrar jogo" → registrar. X fecha.
- **Estados capturados:** só a primeira tela.
- **Observações:** rolando, vêm "Finisher" (4.000 XP, "Bola que passa por você é porque você deixou.") e o quadro "De onde vem o XP": "Jogo com prova" 20 XP, "Jogo sem prova" 10 XP (até 3 por dia), "Vitória" +5 XP, "Pódio de torneio" 50 · 30 · 20, "Treino ou aula" 10 · 5 XP, e o aviso "Post, curtida e seguidor não dão XP."

### 02.7 Você começou uma sequência!
![Sequência começou](02-inicio/07-sequencia-comecou.jpg)

- **Rota técnica:** `StreakStarted` (`{ weeks: 1 }`)
- **Como se chega:** ao tocar no aviso (push) de sequência semanal começada.
- **O que aparece (de cima para baixo):** o Início escurecido atrás; card azul-marinho centralizado com borda clara. "SEQUÊNCIA SEMANAL" em ciano espaçado; confetes coloridos (ciano, salmão, amarelo, verde-limão) em volta de um círculo ciano grande com um raio. Título "Você começou uma sequência!", texto "Registre pelo menos um jogo por semana pra manter. Ela entra nas suas metas da semana." Fileira de seis bolinhas "S1" a "S6": a S1 cheia em ciano com raio, as outras tracejadas vazias. Botão ciano "Ver minhas metas" e link ciano "Fechar".
- **Toques:** "Ver minhas metas" → Metas da semana. "Fechar" volta ao Início.
- **Estados capturados:** só este.
- **Observações:** os confetes provavelmente se mexem na entrada (a imagem é um quadro parado).

### 02.8 Sua semana (resumo da semana)
![Sua semana](02-inicio/08-resumo-da-semana.jpg)

- **Rota técnica:** `WeeklySummary` (`{ week: '2026-12-14' }`)
- **Como se chega:** Tudo → "Resumo da semana"; aviso (push) de resumo semanal.
- **O que aparece (de cima para baixo):** fundo escuro no topo clareando para cinza-bege. Cabeçalho "SUA SEMANA" com voltar. Navegador de semanas: setas redondas "<" e ">" e "14 a 20 dez" no meio. Card destaque com borda ciano e fundo petróleo: "XP DA SEMANA", "+95" enorme em ciano (Clash Display), "3 jogos · 4h46 em quadra". Dois cards de vidro lado a lado: "Vitórias 2 · 1 derrota" e "Sequência 12 · semanas seguidas". Pílula "2 de 3 metas batidas" com check e seta. "MELHOR JOGO": card com chip "Beach tennis", etiqueta "+30 XP", "Vitória · 6-4 · 7-5", "19 dez · Arena Pé na Areia". "COM QUEM VOCÊ JOGOU": avatares redondos com nome e contagem ("Marina 2 jogos", "Lucas 1 jogo"). "ONDE E O QUÊ": chip "Beach Tennis · 3 jogos" e linha "Arena Pé na Areia · 4 jogos". "CONQUISTAS DA SEMANA": etiquetas verde-petróleo "Rodado", "Madrugador". Botão de vidro largo "Ver a liga da semana" (ícone de medalha).
- **Toques:** setas trocam a semana; "2 de 3 metas batidas" → Metas; "Ver a liga da semana" → Torneios no ranking da liga da semana.
- **Estados capturados:**
  - [primeira tela](02-inicio/08-resumo-da-semana.jpg)
  - [tela inteira rolada](02-inicio/08-resumo-da-semana-inteira.jpg)
- **Observações:** sem barra de abas. Avatares vazios na captura.

### 02.9 Ano no Velloo (retrospectiva)
![Ano no Velloo](02-inicio/09-ano-no-velloo.jpg)

- **Rota técnica:** `YearRecap` (`{ year: 2026 }`)
- **Como se chega:** Tudo → "Retrospectiva"; Perfil (conquistas).
- **O que aparece (de cima para baixo):** cabeçalho "ANO NO VELLOO" com voltar e botão redondo de compartilhar à direita. Seletor de ano em pílula "2026 ⌄". Card destaque com borda ciano: "SEU 2026 EM QUADRA", "164" enorme em ciano, "jogos". Grade 2×3 de cards de vidro escuro com número grande branco: "Vitórias 97", "Em quadra 266h · horas jogadas", "Pódios 7", "Títulos 2", "Maior sequência 21 · semanas seguidas", "Melhor mês Outubro · 22 jogos". "QUEM MAIS JOGOU COM VOCÊ": avatares com nome e jogos (Marina 46, Gustavo 31, Camila 18, Lucas 12, Ana 9). "SEUS CLÁSSICOS" (adversários mais frequentes): Diego 24, Pedro 19, Thiago 15, Rafael 11, Júlia 8. "ESPORTES E ARENAS": chips com ícone do esporte "Beach Tennis · 128 jogos", "Padel · 30 jogos", "Pickleball · 6 jogos" e chips das arenas ("Arena Pé na Areia · 102 jogos" etc.). "23 CONQUISTAS NO ANO": etiquetas petróleo "Campeão", "Rodado", "Sem folga", "Boa dupla", "Turista", "Marcado". Rodapé "Primeiro jogo no Velloo: 4 jan 2026" e botão fixo ciano "Compartilhar no story".
- **Toques:** seletor troca o ano; compartilhar (topo) e "Compartilhar no story" → tela de compartilhar a retrospectiva (imagem para story).
- **Estados capturados:**
  - [primeira tela](02-inicio/09-ano-no-velloo.jpg)
  - [tela inteira rolada](02-inicio/09-ano-no-velloo-inteira.jpg)
- **Observações:** fundo escuro em cima clareando para cinza-bege embaixo; avatares vazios na captura.

---

## 03 · Social e posts

O feed do Velloo: uma tela cheia por post, com as abas "Seguindo" e "Descobrir". Cada post é um card de vidro escuro com o autor, etiquetas do tipo e do esporte, título, e o "card do jogo" (placar e dados do relógio) em vidro claro por cima da foto. Aqui também ficam a publicação aberta, os comentários, editar, Em alta e a tela de "Publicado!".

**Anatomia comum de um post (vale para 03.2 a 03.17):**
- **Cabeçalho:** avatar redondo, nome em branco, linha cinza "dia · hora · arena"; à direita, botão ciano "Seguir" (se ainda não segue a pessoa) e os três pontinhos "⋮" (menu: "Editar publicação", "Ocultar dados de saúde", "Excluir publicação" nos seus posts; "Denunciar post", "Denunciar usuário", "Bloquear usuário" nos dos outros).
- **Etiquetas:** chip do tipo com contorno colorido — "JOGO" (verde, ícone de bola), "TREINO" (ciano, ícone de relógio), "AULA" (lilás, ícone de relógio), "CAMPEÕES" (amarelo), "GALERA" (petróleo) — e chip cinza do esporte ("BEACH TENNIS", "PADEL", "TÊNIS", "PICKLEBALL").
- **Título** grande branco e o **comentário** do autor em cinza (menções "@bruno.lima" em ciano).
- **Card do jogo** (vidro claro/fosco, texto escuro): no alto o resultado com medalha amarela ("Vitória em dupla", "Vitória") ou o ícone de bola ("Jogo em dupla"), e à direita a etiqueta da origem — "Relógio" (veio do relógio) ou "Jogo" (registrado à mão), às vezes com o esporte ("PADEL · Relógio").
  - **Com foto:** o card fica *recolhido* por cima da borda de cima da foto: duplas com avatares, "Sets", placar grande "2–0" no meio e os sets "6-4 · 7-5" embaixo, e uma linha de dados ("1h18 em quadra • Ofensividade 72% • 143 bpm"). Botão "⌄" para abrir e setinhas "‹ ›" com bolinhas para passar os cards de métrica.
  - **Sem foto:** o card fica *aberto* em cima de uma ilustração desfocada da quadra do esporte (areia com linhas azuis no beach tennis; quadra azul com vidro no padel; saibro laranja no tênis; azul/verde no pickleball) e o vidro pega a cor dela. Mostra placar por set em tabela ("1º 2º"), a dupla vencedora em negrito, "Em quadra 1h34", "Intensidade Intenso", a raquete usada ("Heroe's Diamond 2026") e o link ciano "ver jogo completo"; botão "⌃" recolhe.
- **Linha de marcados:** avatares e "Marina no jogo · Gustavo e Camila marcados".
- **Barra de ações:** pílula com três reações sobrepostas (🔥 ❤️ 😬) e o total; balão de comentários com número; avião de papel (Encaminhar); e, à direita, o ícone de compartilhar.
- **Toques:** tocar no post abre a Publicação (03.18); a pílula de reações abre a bandeja de reações (🔥 👏 😂 😍 🥶 💪 🙌), toque longo ou no número mostra quem reagiu; o balão abre os comentários; o avião abre a folha "Encaminhar" (mandar para pessoas e arenas por mensagem); compartilhar gera a imagem/sticker do jogo; "ver jogo completo" abre o detalhe do jogo; "Ver torneio" abre o torneio.
- Entre os posts o feed intercala o módulo "Perfis pra seguir · ver todos · Gente que joga perto de você e nas suas arenas." com pessoas e botão "Seguir".

### 03.1 Social (feed Seguindo / Descobrir)
![Social](03-social-e-posts/01-social-seguindo.jpg)

- **Rota técnica:** `Main` (`{ pane: 'social' }`)
- **Como se chega:** Início → pílula "Social" (a tela desliza de lado).
- **O que aparece (de cima para baixo):** fundo escuro no topo clareando para cinza-bege. Seta "<" à esquerda (volta para o Início) e as abas "Seguindo" e "Descobrir" no centro (a ativa em branco com tracinho embaixo, a outra em cinza). Abaixo, um post ocupando a tela (ver anatomia acima). Barra de abas de baixo visível, mas nenhuma aba acesa.
- **Toques:** deslizar para cima passa para o próximo post; "Seguindo"/"Descobrir" trocam o feed; "<" volta ao Início.
- **Estados capturados:**
  - [Seguindo](03-social-e-posts/01-social-seguindo.jpg) — primeiro post do feed (o mesmo de 03.2).
  - [Descobrir, aviso de esportes](03-social-e-posts/01-social-seguindo-descobrir.jpg) — card de vidro cinza com check ciano: "Seu Descobrir mostra Beach tennis, Padel e Pickleball", "Para mudar os esportes, vá em Configurações do perfil › Esportes no feed.", link ciano "Abrir configurações" e X. Atrás, aparece vazia no teste (sem posts no Descobrir).
  - [Descobrir, pergunta dos esportes](03-social-e-posts/01-social-pergunta-esportes.jpg) — card de vidro com borda ciano: "Quais esportes você quer ver?", "Escolha um ou mais. O Descobrir e o Em alta mostram esses esportes, e dá para mudar depois nas configurações do perfil.", chips com check ("Beach tennis", "Padel", "Pickleball" marcados em petróleo com borda ciano; "Tênis" desmarcado, escuro) e botão ciano "Pronto". Aparece na primeira vez que a pessoa abre o Descobrir.

### 03.2 Post de jogo com foto e relógio
![Post de jogo com foto e relógio](03-social-e-posts/02-post-jogo-com-foto-e-relogio.jpg)

- **Rota técnica:** `Main` (`{ pane: 'social' }`)
- **O que distingue:** é o post "padrão" de um jogo vindo do relógio com foto. Autor Bruno Lima (o próprio, por isso sem "Seguir"), "qui, 17 dez · 20:05 · Arena Pé na Areia", chips "JOGO" + "BEACH TENNIS", título "Jogo de fim de tarde com a Marina", comentário "Último set foi no detalhe.". Card do jogo **recolhido** em vidro claro sobre a foto: "Vitória em dupla" com medalha, etiqueta "Relógio", "Bruno e Marina" × "Gustavo e Camila", "Sets 2–0", "6-4 · 7-5", linha "1h18 em quadra • Ofensividade 72% • 143 bpm", botão "⌄" e 4 bolinhas com setas (cards de métrica escolhidos). Embaixo, a foto grande (na captura, uma quadra de saibro com árvores) que continua abaixo da dobra; reações (31) e comentários (6) ficam cortados pela barra de abas.
- **Toques:** "⌄" abre o card mostrando os cards de métrica do relógio (ver 03.18); setas passam entre eles.
- **Observações:** as fotos dos posts de teste são fotos genéricas de quadra e nem sempre batem com o esporte (aqui, saibro num post de beach tennis).

### 03.3 Post de jogo sem foto
![Post de jogo sem foto](03-social-e-posts/03-post-jogo-sem-foto.jpg)

- **O que distingue:** sem foto, o card do jogo aparece **aberto** sobre a ilustração desfocada de uma quadra de areia vista de cima (linhas azuis). Autora Camila Reis com botão "Seguir". Título "Sábado puxado", comentário "Sem foto hoje, só o jogo.". Card: "Jogo em dupla" (ícone de bola, sem medalha — o autor não está no lado vencedor), "Relógio", tabela "1º 2º": "Camila e Josilene 6 5" / "Pedro e Gabriel 3 7"; "Em quadra 1h34", "Intensidade Intenso", "Heroe's Diamond 2026", "ver jogo completo", botão "⌃". Embaixo: "Josilene no jogo · Pedro e Gabriel marcados", reações 12, comentários 2.

### 03.4 Post de jogo com várias fotos
![Post com várias fotos](03-social-e-posts/04-post-jogo-varias-fotos.jpg)

- **O que distingue:** a foto vira um carrossel: a foto atual ocupa a largura e a próxima aparece espiando na borda direita; contador "1/3" em pílula escura no canto e bolinhas embaixo. Autora Marina Alves ("Seguir"), título "Quinta é dia de areia", comentário "Revanche paga com a @bruno.lima." (menção em ciano). Card recolhido: "Vitória em dupla · Relógio", "Marina e Bruno" × "Gustavo e Camila", "2–0", "6-4 · 7-5", "1h18 em quadra • 498 kcal • 143 bpm". Linha de baixo (cortada): "Bruno no jogo · 3 fotos do jogo".
- **Toques:** arrastar para o lado troca a foto.

### 03.5 Post de jogo de beach tennis (relógio, sem foto)
![Post beach tennis relógio](03-social-e-posts/05-post-jogo-beach-tennis-relogio.jpg)

- **O que distingue:** versão aberta (sem foto) do jogo de beach tennis do relógio, com a regra do jogo escrita em cima da tabela: "sem vantagem". Título "Quinta de areia". "Vitória em dupla · Relógio", "Bruno e Marina 6 7" (negrito) / "Gustavo e Camila 4 5", "Em quadra 1h18", "Intensidade Moderado-alto", raquete e "ver jogo completo". Fundo: areia desfocada com linhas azuis. Reações 31, comentários 6.

### 03.6 Post de jogo de padel
![Post de padel](03-social-e-posts/06-post-jogo-padel.jpg)

- **O que distingue:** card **escuro azulado** sobre a ilustração de quadra de padel azul com paredes de vidro; texto branco. Etiqueta "PADEL · Relógio", regra "ponto de ouro · tie-break no 3º", três sets "1º 2º 3º": "Diego e Lucas 6 4 7" / "Pedro e Gabriel 3 6 6⁴" (o número pequeno é o placar do tie-break). Três dados: "Em quadra 1h41", "Calorias 688 kcal", "FC média 143 bpm". Autor Diego Rocha, "Vidro Padel Santos", título "Revanche no vidro", comentário "Fechamos no tie-break do terceiro."

### 03.7 Post de jogo de tênis
![Post de tênis](03-social-e-posts/07-post-jogo-tenis.jpg)

- **O que distingue:** card **cor de pêssego/saibro** sobre a ilustração de quadra de saibro laranja. Jogo de simples (um avatar por lado, sem "em dupla"): "Vitória", etiqueta "TÊNIS · Jogo" (registrado à mão, sem relógio), regra "com vantagem · tie-break no 1º", "Rafael 7 6" / "Gustavo 6⁵ 4". "Em quadra 1h52", "Intensidade Moderado-alto". Autor Rafael Nunes, "Saibro Clube Embaré", título "Domingo no saibro", comentário "O Bruno não deu um ponto de graça.", "Gustavo no jogo".

### 03.8 Post de jogo de pickleball
![Post de pickleball](03-social-e-posts/08-post-jogo-pickleball.jpg)

- **O que distingue:** card escuro sobre a ilustração de quadra de pickleball azul com bordas verdes. Etiqueta "PICKLE · Relógio", regra "Melhor de 3 · a 11, por 2 · saque trad…", três games: "Thiago e Bruno 11 9 11" / "Gabriel e Josilene 7 11 5". "Em quadra 58min", "Calorias 389 kcal", "FC média 143 bpm". Autor Thiago Costa, "Pickle Bay Gonzaga", título "Melhor de 3 até o fim", comentário "Primeiro jogo da @bruno.lima no pickle."

### 03.9 Post de treino
![Post de treino](03-social-e-posts/09-post-treino.jpg)

- **O que distingue:** chip "TREINO" em ciano (ícone de relógio). Sem placar: o card (aberto, sobre areia desfocada) mostra "⏱ Treino", etiqueta "Treino", avatares + "com Marina e Ana", "Em quadra 1h", "Intensidade Intenso", raquete e "ver jogo completo". Sem comentário do autor e sem linha de marcados. Título "Treino de saque com a galera". Reações 22, comentários 3.

### 03.10 Post de treino com relógio
![Post de treino com relógio](03-social-e-posts/10-post-treino-com-relogio.jpg)

- **O que distingue:** igual ao treino, mas com etiqueta "Relógio" e, dentro do card, a área "Cards escolhidos · toque para abrir" com um mini-card de vidro "Resumo do jogo · 1h · em quadra"; setas "‹ ›" e bolinhas para passar os cards. Autora Marina Alves ("Seguir"), "com Josilene", título "Treino puxado antes do trabalho", "Intensidade Moderado-alto". Reações 15, comentário 1.

### 03.11 Post de aula
![Post de aula](03-social-e-posts/11-post-aula.jpg)

- **O que distingue:** chip "AULA" lilás. Card aberto sobre areia: "⏱ Aula", etiqueta "Aula", avatares + "Aula com Rafael Nunes · Bruno e …" (o professor e os alunos), "Em quadra 1h", "Intensidade Moderado-alto". Autora Ana Beatriz ("Seguir"), título "Aula de smash". Reações 11, comentários 0. Este post mostra também a área de comentário embaixo: avatar, "Adicione um comentário…", atalhos 🔥 👏 🥶 e "HÁ 1 DIA".

### 03.12 Post de aula com foto
![Post de aula com foto](03-social-e-posts/12-post-aula-com-foto.jpg)

- **O que distingue:** card recolhido em vidro claro sobre a foto (praia com quadra de areia e rede azul). Em vez de placar: "⏱ Aula", "Relógio", número grande "1h" + "em quadra", "Aula com Rafael Nunes · Ana", "438 golpes • Moderado-alto", "⌄" e bolinhas com setas. Autor Bruno Lima, título "Repetição até acertar". Reações 19, comentários 2.

### 03.13 Post de pódio de torneio (Campeões)
![Post de pódio](03-social-e-posts/13-post-podio-torneio.jpg)

- **O que distingue:** sem chips de tipo/esporte no alto. Card claro curto sobre a foto: etiqueta amarela "🏅 CAMPEÕES", título grande escuro "Circuito Litoral · etapa 6" e "Masculino B · sáb, 19 dez". Embaixo da foto: avatares "dupla Bruno e Marina", comentário "Primeiro título da temporada." e uma pílula de contorno com troféu "Circuito Litoral" + link ciano "Ver torneio". Reações 64, comentários 12. Cabeçalho só com "hoje, 10:12" (sem arena).

### 03.14 Post de foto da galera
![Post foto da galera](03-social-e-posts/14-post-foto-da-galera.jpg)

- **O que distingue:** foto de grupo sem jogo. Card claro curto com etiqueta petróleo "👤 GALERA", título "Sábado de areia" e "📍 Arena Pé na Areia · sáb, 19 dez". Embaixo, três avatares + "Marina, Josilene, Bruno e mais 5". Sem placar nem dados. Autora Marina Alves ("Seguir"). Reações 41, comentários 7.
- **Observações:** a foto de teste é uma quadra de pickleball ao pôr do sol, mesmo o título sendo de areia.

### 03.15 Post de reação (3º lugar em torneio rápido)
![Post de reação 3º lugar](03-social-e-posts/15-post-reacao-3o-lugar.jpg)

- **O que distingue:** o post de "reação" (foto tirada logo depois do torneio). Card claro com círculo amarelo de troféu, "SUPER 8 DE TERÇA", "Arena Pé na Areia · 15 dez · 8 jogadores", sigla "BT" à direita, e três números grandes: "3º colocação", "4 vitórias", "+3 saldo de games" (o +3 em verde). Embaixo da foto: "Bruno, Josilene e mais 6 na foto", comentário "Bronze com os melhores." e a pílula "🏆 Super 8 de terça · Ver torneio". Reações 37, comentários 6.
- **Observações:** a foto de teste é uma quadra de padel coberta, mesmo o torneio sendo de beach tennis.

### 03.16 Repost
![Repost](03-social-e-posts/16-post-repost.jpg)

- **O que distingue:** uma faixa no alto do card, acima do autor original: ícone de avião, "**Bruno Lima** repostou · "Perdemos, mas foi o melhor jogo do mês. Revanche semana que …"" (o comentário de quem repostou) e o link ciano "Desfazer". Depois vem o post original da Marina Alves ("Seguir"): "JOGO · BEACH TENNIS", "Jogo de fim de tarde", card recolhido "Vitória em dupla · Jogo", "Marina e Josilene" × "Bruno e Ronny", "2–0", "6-4 · 7-5", "1h18 em quadra • Moderado-alto", e carrossel de fotos "1/4" (praia com quadra de areia).
- **Observações:** o repost nasce da tela "E agora, posta?" depois de confirmar que estava num jogo em que foi marcado ("Repostar o post de …").

### 03.17 Post marcado pelo amigo
![Post marcado pelo amigo](03-social-e-posts/17-post-marcado-pelo-amigo.jpg)

- **O que distingue:** o post fica no nome de Bruno, mas foi criado pela marcação de outra pessoa: além de "JOGO · BEACH TENNIS" aparece um terceiro chip cinza com ícone de pessoa "marcado por Marina". Título "Revanche semana que vem". Card aberto (sem foto, areia): "Jogo em dupla · Relógio", "Bruno e Ronny 4 5" / "Marina e Josilene 6 7" (negrito, vencedoras), "Em quadra 1h18", "Intensidade Moderado-alto". Embaixo: "Marina e Josilene no jogo · Marina marcou você". Reações 8, comentário 1.

### 03.18 Publicação (post aberto) e comentários
![Publicação](03-social-e-posts/18-publicacao.jpg)

- **Rota técnica:** `PostDetail` (`{ postId }`)
- **Como se chega:** tocar num post do feed, na grade do Perfil, no Em alta ou abrir um link de post.
- **O que aparece (de cima para baixo):** cabeçalho com voltar e "PUBLICAÇÃO". O mesmo card de post do feed, mas com o card do jogo **aberto por cima da foto** (vidro claro rosado sobre a quadra de saibro): "Vitória em dupla · Relógio", tabela "1º 2º" com "Bruno e Marina 6 7" / "Gustavo e Camila 4 5", "Em quadra 1h18", "Intensidade Moderado-alto", e "Cards escolhidos · toque para abrir" com três mini-cards de vidro: "Ofensividade 72% ofensiva" (com régua de 4 tracinhos, o 3º roxo), "Batimentos 143 bpm médio" (com mini gráfico de linha rosa), "Calorias 512 kcal". Depois raquete + "ver jogo completo", "⌃" e as bolinhas. Linha de marcados, barra de ações (31 reações, 6 comentários), e a área de comentários: "Ver todos os 6 comentários", dois comentários ("marina.alves Boa!", "gustavo.mello Show") com coração, campo "Adicione um comentário…" com 🔥 👏 🥶 e "HÁ 2 DIAS". Sem barra de abas.
- **Toques:** tocar num mini-card de métrica abre o detalhe dela; "Ver todos os comentários" ou o balão abre a folha de comentários; coração curte o comentário.
- **Estados capturados:**
  - [primeira tela](03-social-e-posts/18-publicacao.jpg)
  - [tela inteira rolada](03-social-e-posts/18-publicacao-inteira.jpg) — mostra o fim: comentários e "HÁ 2 DIAS".
  - [comentários abertos](03-social-e-posts/18-publicacao-comentarios.jpg) — folha azul-marinho que sobe com alça, título "6 comentários" e X. Lista: avatar, @ em negrito, texto, "2 d" e "Responder", coração com contagem "0" à direita ("marina.alves Que jogo! Bora de novo quinta?", "gustavo.mello Revanche garantida. Quinta 19h, mesma quadra.", "camila.reis Esse segundo set foi tenso demais.", "josilene Quero ver esse card ao vivo na quinta." …). No rodapé, fileira de emojis rápidos 🔥 👏 😂 😍 🥶 💪 🙌, campo "Comente como bruno.lima…" e "Publicar".

### 03.19 Publicação de pódio
![Publicação de pódio](03-social-e-posts/19-publicacao-podio.jpg)

- **Rota técnica:** `PostDetail` (`{ postId }`)
- **Como se chega:** tocar no post de pódio (03.13).
- **O que aparece:** "PUBLICAÇÃO" com o post "CAMPEÕES · Circuito Litoral · etapa 6 · Masculino B · sáb, 19 dez" sobre a foto de saibro, "dupla Bruno e Marina", "Primeiro título da temporada.", pílula "Circuito Litoral · Ver torneio", 64 reações, 12 comentários, "Ver todos os 12 comentários", "camila.reis Isso", "josilene Vamo", campo de comentário e "HÁ 9 HORAS".
- **Estados capturados:**
  - [primeira tela](03-social-e-posts/19-publicacao-podio.jpg)
  - [tela inteira rolada](03-social-e-posts/19-publicacao-podio-inteira.jpg)

### 03.20 Editar publicação
![Editar publicação](03-social-e-posts/20-editar-post.jpg)

- **Rota técnica:** `EditPost` (`{ post }`)
- **Como se chega:** "⋮" num post seu → "Editar publicação".
- **O que aparece (de cima para baixo):** botão X redondo, título "EDITAR PUBLICAÇÃO" e subtítulo "Mesmo fluxo da postagem · tudo editável". Card-resumo com miniatura da foto, chip "JOGO", "Jogo de fim de tarde com a Marina" e "publicado qui, 17 dez · 20:05". Lista de vidro com linhas (ícone em quadrado arredondado, título, resumo cinza e ">"): "Fotos · 1 foto · trocar ou tirar", "Quem jogou · Bruno e Marina × Gustavo e Camila", "Onde e quando · Arena Pé na Areia · qui, 17 dez · 1h18", "Placar · Vitória 2–0 · 6-4 · 7-5", "Intensidade · Moderado-alto" (com tracinhos amarelos), "Cards do relógio · Ofensividade · Batimentos · Calorias", "Título e comentário · Último set foi no detalhe.". Bloco "Casual ou competitivo?" com seletor de duas posições ("Casual" selecionado em branco, "Competitivo"). Aviso com ícone "i": "Se mudar o placar, quem jogou ou se foi competitivo, os marcados recebem o jogo de novo para confirmar. Reações e comentários continuam no post." Link vermelho "Excluir publicação". Botão fixo ciano "Salvar alterações".
- **Toques:** cada linha abre o passo correspondente para editar; "Salvar alterações" grava; "Excluir publicação" apaga (com confirmação); X sai sem salvar.
- **Estados capturados:**
  - [primeira tela](03-social-e-posts/20-editar-post.jpg)
  - [tela inteira rolada](03-social-e-posts/20-editar-post-inteira.jpg)

### 03.21 Em alta
![Em alta](03-social-e-posts/21-em-alta.jpg)

- **Rota técnica:** `Trending`
- **Como se chega:** Explorar → "Em alta" (ver mais); Tudo → "Em alta"; Social.
- **O que aparece (de cima para baixo):** cabeçalho "EM ALTA" com voltar. Fileira de chips de esporte que rola para o lado ("Beach tennis", "Padel" e "Pickleball" marcados com check em petróleo/ciano; "Tênis" desmarcado). Título com chama vermelha "POSTS DO MOMENTO" e link "Ver feed". Card de vidro com a lista: avatar, nome, trecho do post + sigla do esporte, e uma pílula vermelha com coração e o número de reações à direita ("Bruno Lima · Último set foi no detalhe. · BT · 20", "Bruno Lima · Primeiro título da temporada. · BT · 42", "Diego Rocha · Fechamos no tie-break do terceiro. · Padel · 12", "Marina Alves · Treino puxado antes do trabalho · BT · 10"). Sem barra de abas.
- **Toques:** chips filtram por esporte; cada linha abre a Publicação; "Ver feed" vai para o Social.
- **Estados capturados:** só este.
- **Observações:** abaixo da lista a tela fica vazia no teste (no app podem vir torneios e a liga da semana em alta).

### 03.22 Publicado!
![Publicado](03-social-e-posts/22-publicado.jpg)

- **Rota técnica:** `Published` (`{ rewards: { xp: 25, total: 2315 }, postId, kind: 'game' }`)
- **Como se chega:** sobe de baixo logo depois de publicar um jogo/post.
- **O que aparece (de cima para baixo):** fundo de foto da quadra (a foto do post) que escurece para baixo. No topo: botão X redondo, pílula verde-menta "✓ Publicado!" no centro e botão de vidro "Ver o post" à direita. No meio, o título do post em maiúsculas espaçadas "JOGO DE FIM DE TARDE COM A MARINA" e "O post já está no feed e no seu histórico. Quem você marcou recebe para confirmar." Card de vidro "Sticker pro story · 5 modelos" com três miniaturas de sticker sobre fundo xadrez (transparente), cada uma com logo velloo, "BEACH TENNIS" e três números empilhados — modelo 1: "1h18 EM QUADRA · 512 KCAL · 143 BPM"; modelo 2: "2–0 VITÓRIA · 13–9 GAMES · 1h18 EM QUADRA"; modelo 3: "612 GOLPES · 72% OFENSIVIDADE (ciano) · 49% SAQUE/SMASH" — e um quarto bloco "+2 ver todos". Botão fixo ciano com ícone do Instagram "Criar sticker pro story".
- **Toques:** "Ver o post" abre a Publicação; um modelo ou "Criar sticker pro story" abre a tela de compartilhar (montar o sticker/imagem para o story); X fecha.
- **Estados capturados:** só este.
- **Observações:** o XP ganho (+25) vem nos parâmetros mas não aparece nesta captura.

---

## 04 · Explorar e achar jogo

A aba da bússola (Explorar) junta busca, o atalho para achar jogo, desafios, posts em alta e pessoas para seguir. Daqui (e da pílula "Achar jogo" do Início) sai o matchmaking: lista e mapa de quem quer jogar, jogos abertos, criar um jogo, o lobby do jogo e a avaliação depois dele. O desafio do mês também mora aqui.

### 04.1 Explorar
![Explorar](04-explorar-e-achar-jogo/01-explorar.jpg)

- **Rota técnica:** `Explore`
- **Como se chega:** bússola central da barra de baixo.
- **O que aparece (de cima para baixo):** fundo escuro no topo clareando para cinza-bege. Título grande "Explorar" à esquerda e três botões redondos de vidro à direita: "Velloo+ / Top" (pílula com o plano), grade de quadradinhos (Tudo) e mapa dobrado. Campo de busca em pílula "Atletas, arenas, torneios". Card grande "ACHAR JOGO" em vidro escuro com linhas de quadra desenhadas e brilho ciano: "4 procurando jogo" (o 4 em ciano), "5 jogos abertos perto · Beach tennis", botão branco "Ver os jogos" e pílula de contorno ciano com bolinha "Seu sinal · 39 h"; à direita, três círculos de avatar com borda ciano e um "+1". Seção "Desafios do Velloo" com "Ver todos" e carrossel lateral de cards: "VAI ATÉ 31 DEZ · Dezembro no Velloo · Divisão 3 · C · 214 participantes", barra de 12 tracinhos (8 em ciano), "Faltam 4 jogos" (ciano) / "8 de 12 jogos", chips "+500 XP" e "Selo do mês"; o próximo "COMEÇA 1 JAN · Janeiro na Areia · Meta de 15 jogos no mês · 37 participantes · +600 XP" com botão branco "Entrar". (O carrossel segue com "ACABA HOJE · Sua semana · meta de 5 jogos · Falta 1 jogo · 4 de 5" e cards de conquista: "Mês cheio", "Semana a semana", "Vencedor 92 de 100 vitórias", "Pódio 20 de 25 pódios".) Seção "Em alta" com "Ver mais" e cards verticais com a foto do post escurecida: "JOGO · QUI, 17 DEZ" com o placar enorme "6-4 7-5" (Clash Display), avatar "Bruno Lima", "♡ 20 · Arena Pé na Areia"; "FOTO · HOJE" com a frase "Primeiro título da temporada."; e outros (padel "6-3 4-6 7-6", treino "1h", pickleball "11-7 9-11 11-5"). Seção "Pessoas pra seguir" com "Ver mais" e cards verticais: avatar grande, nome, "De São Paulo" e botão branco "Seguir". Barra de abas com a bússola acesa (círculo branco).
- **Toques:** busca → Buscar (04.2); "Velloo+" → análises/planos; grade → folha Tudo; mapa → Quadras (arenas no mapa); card Achar jogo inteiro → Achar jogo (04.3); card de desafio do mês → Desafio do mês (04.10); "Sua semana" → Metas; "Ver todos" dos desafios → Torneios (segmento Desafios); card de conquista → compartilhar a conquista; "Em alta · Ver mais" → Em alta; card de post → Publicação; pessoa → perfil dela; "Seguir" segue.
- **Estados capturados:**
  - [primeira tela](04-explorar-e-achar-jogo/01-explorar.jpg)
  - [tela inteira rolada](04-explorar-e-achar-jogo/01-explorar-inteira.jpg)
- **Observações:** os círculos de avatar aparecem vazios na captura (fotos de teste não carregaram).

### 04.2 Buscar
![Buscar](04-explorar-e-achar-jogo/02-buscar.jpg)

- **Rota técnica:** `Search` (`{ q, segment }`)
- **Como se chega:** Início → lupa; Explorar → campo de busca.
- **O que aparece (de cima para baixo):** cabeçalho "BUSCAR" com voltar. Campo de busca em pílula com lupa: "Pesquise por pessoas, arenas, torneios e ligas" (a borda fica ciano ao digitar). Abas em pílula: "Tudo" (selecionada, branca), "Pessoas", "Arenas", "Torneios", "Ligas". Seletor "Todos os esportes ⌄". Na aba Tudo sem texto, seções com título, ícone e "Ver todos/Ver todas" em ciano, cada uma com cards de vidro em carrossel que desliza para o lado: "Torneios" (card com foto da quadra, etiqueta "Encerrado", nome e "arena · data": "Open de Verão · Arena Pé na Areia · 6 e 7 dez", "Super 8 Padel · Arena Pé na Areia · 30 nov"); "Sugestões pra você" (avatar redondo, nome, "BT C · São Paulo" ou "BT Iniciante · São P…" e botão ciano "Seguir": Isabela Teixeira, Ana Moura, Gabriela Freitas…); "Arenas perto de você" (logo da arena num quadrado, etiqueta "Club", nome e esportes: "Arena Pé na Areia · beach tennis, padel, tênis, pickl…", "Arena Mello Vencida · beach tennis"); e "Ligas" começando no rodapé.
- **Toques:** digitar busca na hora; abas filtram o tipo; seletor filtra o esporte; X no campo limpa; resultados abrem o perfil/arena/torneio/liga.
- **Estados capturados:**
  - [vazia](04-explorar-e-achar-jogo/02-buscar.jpg) — aba Tudo sem texto, com os carrosséis de Torneios, Sugestões, Arenas e Ligas.
  - [digitando](04-explorar-e-achar-jogo/02-buscar-digitando.jpg) — texto "mar" com X para limpar, aba "Pessoas" selecionada, "Pessoas · 1 encontrada": linha de vidro com avatar, "Marina Alves" (o "Mar" destacado com fundo petróleo), "@marina.alves" e botão ciano "Seguir". Abaixo, card com borda ciano "Convidar alguém pro Velloo · Quem joga com você ainda não está aqui? Mande o seu link." com ícone de compartilhar e ">".
  - [aba Pessoas](04-explorar-e-achar-jogo/02-buscar-pessoas.jpg) — sem texto: card "Convidar alguém pro Velloo" no topo e "Sugestões pra você" em lista de vidro: nome, "@tag · BT C · São Paulo" (esporte, categoria e cidade) e "Seguir" ciano em cada linha (Isabela Teixeira, Ana Moura, Gabriela Freitas, Hugo Costa, Joao Pires, Natalia Vieira…).

### 04.3 Achar jogo
![Achar jogo](04-explorar-e-achar-jogo/03-achar-jogo.jpg)

- **Rota técnica:** `FindGame` (`{ sport: 'Beach Tennis' }`)
- **Como se chega:** Início → pílula "Achar jogo"; Explorar → card "Achar jogo".
- **O que aparece (de cima para baixo):** fundo escuro liso (sem foto). Cabeçalho com voltar, título "Achar jogo" e botão redondo de mapa. Pílula branca do esporte "Beach Tennis" e pílula de contorno "Vrating 3,38 C+" (número em ciano). Card "Estou procurando jogo · Hoje 19h às 22h · até 10 km" com chave liga/desliga ciano ligada. "4 pessoas procurando perto de você". "JOGOS ABERTOS PERTO": cards escuros com dia/hora em destaque ("Hoje 20h"), distância à direita ("50 m"), "Vrating 2,5–3,5" (faixa em ciano) + categoria ("C"), "Arena Pé na Areia · Dupla", fileira de avatares com as vagas tracejadas e o aviso amarelo "falta 1"/"faltam 2"/"faltam 3", e o botão "Entrar" (ciano) ou "Ver" (contorno). Exemplos: "Amanhã 7h30 · 2,5 km · 1,5–3,5 D+C · Arena Vila Areia · Dupla"; "Sáb 8h · 2,5–4,5 C+B · Super 8"; "Qua 18h30 · 3,5–5,5 B+A · Jogo da casa · Clube Praia Paulista · Dupla". Rodapé fixo: "Ver no mapa" (escuro) e "+ Abrir um jogo" (ciano). Sem barra de abas.
- **Toques:** chave liga/desliga o seu sinal (aparecer para quem procura); pílula do esporte troca o esporte; "Entrar" pede a vaga / entra no jogo; "Ver" abre o Lobby (04.7); "Ver no mapa" e o ícone de mapa → Mapa de jogos (04.4); "Abrir um jogo" → Criar jogo (04.6).
- **Estados capturados:**
  - [primeira tela](04-explorar-e-achar-jogo/03-achar-jogo.jpg)
  - [tela inteira rolada](04-explorar-e-achar-jogo/03-achar-jogo-inteira.jpg)
  - [com o convite do guia](04-explorar-e-achar-jogo/03-achar-jogo-convite-do-guia.jpg) — na primeira vez, uma linha com borda ciano "Como achar jogo" e um X; abre o guia (12.7) e some depois de aberta ou fechada.
- **Observações:** os avatares nos cards aparecem como círculos cinza-claros vazios na captura.

### 04.4 Mapa de jogos
![Mapa de jogos](04-explorar-e-achar-jogo/04-mapa-de-jogos.jpg)

- **Rota técnica:** `MatchMap` (`{ sport: 'Beach Tennis' }`)
- **Como se chega:** Achar jogo → "Ver no mapa" ou ícone de mapa; gaveta do Início → "Ligar meu sinal".
- **O que aparece (de cima para baixo):** mapa em tela cheia (na captura é um quadriculado bege — no teste o mapa é um quadriculado; no celular é o mapa de verdade). No topo: botão voltar, a sua foto num círculo ciano com bolinha (o seu sinal), pílula "São Paulo" no centro, engrenagem à direita; abaixo, pílula "Beach tennis ⌄". Sobre o mapa: pinos escuros redondos com bolinha de tênis (arenas) com halo ciano translúcido; na arena "Arena Pé na Areia" (rótulo escuro), avatares empilhados com borda ciano e balões de quem procura ("Você · hoje 19h às 22h", "Bora jogar hoje à noite!", "Marina · hoje 19h às 21h", "Procuro dupla pra hoje", "+7") e uma pílula de jogo aberto "●●●○ hoje 20h · C · falta 1 · +2". Aviso azul-marinho (primeira vez): ícone de sinal, "Quem quer jogar perto de você", "As pessoas aparecem na arena onde jogam, nunca no lugar exato. Toque num rosto pra ver quem é. Pra aparecer também, toque na sua foto e ligue o seu sinal.", link ciano "Entendi" e X. Botão redondo de localização. Painel de vidro embaixo: "Beach tennis · 5 jogos abertos · 4 procurando jogo" (números em ciano), lupa e carrossel de rostos com borda ciano ("Seu sinal", "Marina", "Camila", "Júlia", "Thi…"), botões "Ver lista" (vidro) e "+ Abrir jogo" (ciano).
- **Toques:** tocar num rosto mostra quem é; tocar na sua foto liga/desliga o sinal; pílula do esporte troca o esporte; engrenagem → ajustes de matchmaking; "Ver lista" → Jogos sugeridos (04.5); "Abrir jogo" → Criar jogo (04.6); "Entendi" fecha o aviso.
- **Estados capturados:** só este (com o aviso de primeira vez aberto).
- **Observações:** na captura os balões da arena ficam amontoados atrás dos avatares (difícil de ler); os rostos aparecem como círculos ciano sem foto.

### 04.5 Abrir jogo (jogos sugeridos)
![Jogos sugeridos](04-explorar-e-achar-jogo/05-jogos-sugeridos.jpg)

- **Rota técnica:** `MatchSuggestions` (`{ sport: 'Beach Tennis' }`)
- **Como se chega:** Mapa de jogos → "Ver lista"; gaveta do Início.
- **O que aparece (de cima para baixo):** fundo escuro liso. Cabeçalho "Abrir jogo" com voltar. Título grande "Já tem jogo perto de você" e "Beach tennis · nível compatível com o seu · até 20 km". Cards escuros: nome da arena + distância, etiquetas em ciano maiúsculo espaçado ("COMPETITIVO", "PROCURAM UMA DUPLA"), "Vrating 2,5–3,5 Categoria C", "Dupla · 4 · Hoje 20:00", o recado em itálico entre aspas ("Falta 1 pra fechar a dupla mista!"), avatares com vagas tracejadas e "falta 1" (número em ciano), e o botão: "Entrar" (ciano), "Entrar em dupla" (ciano, quando procuram uma dupla), "Entrar na fila" (contorno, quando está "lotado · 1 na espera"). No fim: "Nenhum desses serve?" e botão largo de contorno "+ Criar o meu".
- **Toques:** "Entrar" / "Entrar em dupla" / "Entrar na fila" pedem a vaga; o card abre o Lobby; "Criar o meu" → Criar jogo (04.6).
- **Estados capturados:**
  - [primeira tela](04-explorar-e-achar-jogo/05-jogos-sugeridos.jpg)
  - [tela inteira rolada](04-explorar-e-achar-jogo/05-jogos-sugeridos-inteira.jpg)

### 04.6 Criar jogo
![Criar jogo](04-explorar-e-achar-jogo/06-criar-jogo-aberto.jpg)

- **Rota técnica:** `MatchCreate` (`{ sport: 'Beach Tennis', arena: { name: 'Arena Pé na Areia', … } }`)
- **Como se chega:** Achar jogo → "Abrir um jogo"; Mapa → "Abrir jogo"; Sugeridos → "Criar o meu".
- **O que aparece (de cima para baixo):** fundo escuro liso. Cabeçalho "Criar jogo" com voltar. "ESPORTE": seletor em pílula "BT" (selecionado, branco) / "Padel" / "Tênis" / "Pickle". Mini-mapa (quadriculado bege no teste) com a arena marcada por um quadrado escuro com check e borda ciano, rótulo "Arena Pé na Areia · 50 m", lupa, e a dica "Todo jogo é numa arena: toque nela no mapa". "QUANDO": chips "Hoje" (branco), "Amanhã", "Sáb" e "🕒 19:00". "FORMATO": "Dupla · 4" (branco) / "Simples · 2" / "Super 8". "CATEGORIA DO JOGO" com o resumo "Iniciante+D" à direita: chips "Iniciante", "D" (brancos, selecionados), "C", "B", "A", "Pro". "QUADRA": "Já tenho quadra" / "Reservar quando fechar" (selecionado). "CASUAL OU COMPETITIVO?": "Casual" / "Competitivo" (selecionado) e "Vale com o placar confirmado por um adversário." Chave "Eu aprovo quem entra" (desligada). Campo "Recado: ex. jogo leve, sem pressão" com contador "0/80". Botão fixo ciano "Continuar".
- **Toques:** cada seletor escolhe uma opção (selecionado = fundo branco, texto escuro); categoria aceita mais de um nível vizinho; "Continuar" cria o jogo e abre o Lobby (04.7).
- **Estados capturados:**
  - [primeira tela](04-explorar-e-achar-jogo/06-criar-jogo-aberto.jpg)
  - [tela inteira rolada](04-explorar-e-achar-jogo/06-criar-jogo-aberto-inteira.jpg)

### 04.7 Lobby
![Lobby](04-explorar-e-achar-jogo/07-lobby-do-jogo.jpg)

- **Rota técnica:** `MatchLobby` (`{ gameId }`)
- **Como se chega:** depois de criar o jogo; tocando num card de jogo aberto; link `jogo/:id`.
- **O que aparece (de cima para baixo):** fundo escuro liso. Cabeçalho "Lobby" com voltar e botão de compartilhar (caixa com seta). Título centralizado "Arena Pé na Areia · amanhã 19:00", "Beach tennis · Dupla · 4", "Vrating 2,5–4,5 Categoria C+B" (faixa grande em ciano) e "COMPETITIVO" em ciano. "Falta 1 pra fechar" (1 em ciano) e pílula "🕒 começa em 1 dia". Grade 2×2 de cards dos jogadores: avatar grande, nome, "Vrating 3,38 Cat. C" e "mão direita"; o seu tem a etiqueta "CRIOU" e o nome "Você"; "Marina · 3,29 · Cat. C · mão direita"; "Gustavo · 3,71 · Cat. B · mão esquerda"; a vaga é um card tracejado com "+" e "Vaga · Categoria C ou B". Card "PEDIDOS PRA ENTRAR · 1": "Lucas Prado · Cat. C · mão direita · Pontual em 8 de 9 jogos · 90% jogariam de novo" com "Aprovar" (ciano) e "Recusar" (contorno). Card "RECADO" com "“Jogo leve, bola nova. Quem topa fechar a dupla?”" em itálico. Linha "Lista de espera · 0 esperando · abre quando lotar". "💬 O chat abre quando o jogo fechar." Botão largo de contorno "Convidar alguém", link "Chamar quem joga com você", e no fim "Sair do jogo" (cinza) e "Cancelar jogo" (vermelho).
- **Toques:** "Aprovar"/"Recusar" decidem o pedido; vaga ou "Convidar alguém" convida; compartilhar manda o link do jogo; "Sair do jogo" / "Cancelar jogo" (o cancelar só para quem criou). Quando fecha, abre o chat do jogo; depois do jogo vem "Depois do jogo" (04.8).
- **Estados capturados:**
  - [primeira tela](04-explorar-e-achar-jogo/07-lobby-do-jogo.jpg)
  - [tela inteira rolada](04-explorar-e-achar-jogo/07-lobby-do-jogo-inteira.jpg)
- **Observações:** avatares vazios na captura.

### 04.8 Depois do jogo
![Depois do jogo](04-explorar-e-achar-jogo/08-depois-do-jogo.jpg)

- **Rota técnica:** `MatchAfter` (`{ gameId }`)
- **Como se chega:** Lobby → "Depois do jogo"; aviso (push) depois do jogo marcado.
- **O que aparece (de cima para baixo):** fundo escuro liso. Botão X redondo e, à direita, barra de progresso em 3 tracinhos (o 1º ciano). "Placar registrado · 6-4 · 7-6 (7-5) · Arena Pé na Areia" em cinza. Título "3 toques e o jogo conta pro seu Vrating". "1. O jogo foi pra valer?": seletor "Pra valer" / "Foi mais treino". "2. Como foi o nível do jogo?": "Fácil demais" / "Equilibrado" / "Difícil demais". "3. Em que categoria seus adversários jogaram hoje?": para cada adversário (avatar, "Camila Reis · adversário", "Diego Rocha · adversário") uma fileira de chips "Iniciante", "D", "C", "B", "A", "Pro". "Anônimo. Ninguém vê o que você respondeu." Botão "Enviar" (cinza apagado até responder) e link "Pular".
- **Toques:** escolher as respostas acende o "Enviar", que manda a avaliação (ela alimenta o Vrating); "Pular" sai sem responder; X fecha.
- **Estados capturados:** só este (nada respondido ainda).

### 04.9 Suas arenas (entrada no mapa)
![Suas arenas](04-explorar-e-achar-jogo/09-entrada-no-mapa.jpg)

- **Rota técnica:** `MatchEntry` (`{ sport: 'Beach Tennis', mapParams: {} }`)
- **Como se chega:** aparece na primeira vez que a pessoa abre o mapa de jogos.
- **O que aparece (de cima para baixo):** fundo escuro liso. Cabeçalho "Suas arenas" com voltar e barra de progresso em 3 partes (a 1ª ciano). Título "Onde você joga?" e "Marque as arenas onde você joga. Se a arena ainda não está no Velloo, peça o Velloo lá." Campo "Buscar arena". Lista de cards com caixinha de marcar (quadrado ciano com check quando marcada), nome, distância ("a 50 m") e uma faixa de status embaixo em ciano: "No Velloo · matchmaking aberto" (Arena Pé na Areia, Arena Vila Areia, Clube Praia Paulista) ou "Pedido feito · 3 de 5 pedidos" (Beach Point Pinheiros); para arena fora do Velloo ("Quadras de Areia Mooca · Fora do Velloo · 1 de 5 pedidos") aparece "Pedir o Velloo aqui". Rodapé fixo: botão ciano "Continuar" e link "Agora não".
- **Toques:** marcar/desmarcar arenas; "Pedir o Velloo aqui" soma um pedido para a arena entrar; "Continuar" segue para os próximos passos ("Seus amigos" e "Pronto", não capturados) e depois abre o mapa; "Agora não" pula.
- **Estados capturados:** só este.

### 04.10 Desafio do mês
![Desafio do mês](04-explorar-e-achar-jogo/10-desafio-do-mes.jpg)

- **Rota técnica:** `MonthlyChallenge` (`{ id }`)
- **Como se chega:** Explorar → card do desafio; gaveta do Início → "Desafio do mês"; link `desafio/:id`.
- **O que aparece (de cima para baixo):** fundo escuro liso. Cabeçalho "Desafio do mês" com voltar. "VAI ATÉ 31 DEZ", título grande "Dezembro no Velloo", "Meta de 12 jogos no mês · 214 participantes", chips "☆ +500 XP" e "Selo Dezembro no Velloo". Card de progresso: "8 de 12 jogos" / "Faltam 4 jogos", barra ciano em 2/3, "Divisão 3 · C · você está em 4º". Card "SUA DIVISÃO · DIVISÃO DE 20" com o ranking: posição, avatar, nome e número de jogos à direita (1º Camila Reis 13 e 2º Diego Rocha 12 com ícone de selo ciano — já bateram a meta; 3º Marina Alves 10; a sua linha "4º Você 8" destacada com fundo petróleo e posição em ciano; até 11º Gustavo Mello 2). Card "COMO FUNCIONA" com três tópicos: "Contam os jogos do mês no esporte do desafio que outro jogador confirmou: marque quem jogou com você.", "Você entra numa divisão de até 20 pessoas da sua categoria.", "Quem bate a meta ganha o XP e o selo do mês no perfil." Botão largo de contorno "Avisar o grupo" (ícone de compartilhar) e link "Sair do desafio".
- **Toques:** linha da divisão abre o perfil da pessoa; "Avisar o grupo" compartilha o desafio; "Sair do desafio" sai.
- **Estados capturados:**
  - [primeira tela](04-explorar-e-achar-jogo/10-desafio-do-mes.jpg)
  - [tela inteira rolada](04-explorar-e-achar-jogo/10-desafio-do-mes-inteira.jpg)
- **Observações:** avatares vazios na captura.

---

## 05 · Quadras e reservas

A parte do app onde o jogador acha uma arena (no mapa ou na lista), vê o perfil dela, reserva e paga uma quadra, acompanha as próprias reservas, aulas e cobranças, e convida amigos para dividir a quadra. Arenas que ainda não estão no Velloo Club aparecem com um perfil mais simples, que convida a arena a entrar.

### 05.1 Quadras (mapa)
![Quadras (mapa)](05-quadras-e-reservas/01-quadras-mapa.jpg)

- **Rota técnica:** `Arenas` (param opcional `sport`)
- **Como se chega:** aba "Quadras" da barra de baixo (segundo ícone, duas metades de quadra); também pelo mapa do Explorar e pelo atalho "Quadras" do menu Tudo.
- **O que aparece (de cima para baixo):** tela sem cabeçalho, com o mapa ocupando o fundo inteiro. No topo, uma barra de busca de vidro escuro "Buscar arena ou cidade" com o botão "Filtros" (ícone de controles deslizantes) à direita. Logo abaixo, uma fileira de chips de esporte que rola para o lado: "Todos", "Beach tennis" (selecionado = chip branco com texto escuro), "Padel", "Tênis", "Pickleball". À direita, dois botões redondos flutuantes: camadas do mapa (branco) e "minha localização" (alvo, escuro). No mapa, pinos redondos ciano com o símbolo da bola do Velloo, um por arena. Embaixo, uma folha de vidro escuro com alça, que sobe e desce: dentro dela, um seletor de duas posições "Velloo Club · 3" (selecionado, branco) e "Perto de você · 5"; depois um carrossel horizontal de cards grandes de arena com foto de fundo (praia, quadra de padel azul), selo ciano "Velloo Club" no canto, nome da arena em branco grande ("Arena Pé na Areia"), bairro e distância ("Santa Cecília · 0,0 km") e, em ciano, "3 horários livres hoje". Abaixo do carrossel, três pílulas de atalho: "Minhas reservas" com contador ciano "2", "Aulas" e "Cobranças" (com ponto laranja de aviso). Barra de abas embaixo com "Quadras" aceso.
- **Toques:** pino ou card de arena → perfil da arena (05.3) se ela for do Velloo Club; arena fora do Club → 05.9. "Filtros" abre uma folha com filtros (entre eles "Velloo Club", "Aberta agora", "Horário hoje"; a folha não foi capturada). Chips de esporte filtram mapa e lista. "Perto de você" troca o carrossel para as arenas mais próximas (inclui as fora do Club). "Minhas reservas", "Aulas", "Cobranças" → Minhas reservas (05.5) na aba correspondente.
- **Estados capturados:** só o estado inicial com a folha na posição do meio.
- **Observações:** no teste o mapa aparece como um quadriculado bege sem ruas; no celular é o mapa de verdade, com ruas e os mesmos pinos ciano.

### 05.2 Alugar quadra (lista)
![Alugar quadra](05-quadras-e-reservas/02-alugar-quadra-lista.jpg)

- **Rota técnica:** `ArenaList` (sem params)
- **Como se chega:** hoje nenhum botão do app abre esta tela (é uma tela antiga que ficou sem entrada; o caminho atual é a aba Quadras, 05.1).
- **O que aparece (de cima para baixo):** cabeçalho com botão de voltar redondo e o título "ALUGAR QUADRA". Campo de busca "Buscar pelo nome ou cidade", botão-pílula "Perto de mim" (ícone de alfinete) e chips de esporte com contorno: "Todos" (selecionado, borda e fundo ciano), "Beach Tennis", "Padel", "Tênis", "Pickleball". Em seguida, cards grandes de vidro para as arenas do Velloo: área de foto (no teste aparece só o logo "velloo" em cinza no lugar da foto), nome ("Arena Pé na Areia") com selo de verificado ciano e botão redondo de WhatsApp, estrelas amarelas com "4,0 · 1 avaliação", endereço com alfinete, horário em vermelho ("Abre segunda-feira às 07:00") e etiquetas cinzas de comodidades ("Estacionamento", "Bar", "Vestiário", "+1"). Depois vem a seção "Outras arenas — Ainda fora do Velloo: fale direto com elas", com cards menores de vidro: nome, distância e cidade ("700 m · São Paulo - SP"), etiqueta do esporte ("Tênis", "Beach Tennis") e botões-pílula "Ligar", "WhatsApp", "Como chegar", "Site" (ou "Instagram"). No fim, botão largo "Ver mais arenas". Sem barra de abas.
- **Toques:** card de arena do Velloo → perfil da arena (05.3). Botão de WhatsApp abre a conversa com a arena. Nas outras arenas, "Ligar" abre o discador, "WhatsApp" o WhatsApp, "Como chegar" o app de mapas e "Site"/"Instagram" o navegador. "Ver mais arenas" carrega mais da lista.
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/02-alugar-quadra-lista-inteira.jpg) — mostra o segundo card do Velloo ("Arena Mello Vencida") e cerca de 20 arenas de fora em sequência, até "Ver mais arenas".

### 05.3 Perfil da arena (Arena Pé na Areia)
![Perfil da arena](05-quadras-e-reservas/03-perfil-da-arena.jpg)

- **Rota técnica:** `ProfileArena` (`gymId`, opcional `tab`)
- **Como se chega:** card ou pino de arena na aba Quadras; card de arena em qualquer lugar do app; Buscar; gaveta "Sua arena" do Início; "Ver a arena" na tela da reserva.
- **O que aparece (de cima para baixo):** fundo escuro. No topo, voltar (esquerda), estrela de favoritar e compartilhar (direita), todos redondos com contorno. Um card grande de vidro concentra o cabeçalho da arena: área de capa (no teste mostra só o logo "velloo"), selo ciano "Reserva no app", nome "Arena Pé na Areia" com selo de verificado ciano, estrelas amarelas "4,0 · 1 avaliação · Avaliar" (Avaliar em ciano), três linhas em pílulas de vidro (endereço "Rua das Areias, 123 — São Paulo, SP"; horário em vermelho "Abre segunda-feira às 07:00"; "A partir de R$ 80 por hora"), uma pílula por esporte com ícone colorido e o número e o piso das quadras ("Beach tennis · 2 quadras de areia", "Padel · 1 quadra de sintético", "Tênis · 1 quadra de saibro", "Pickleball · 1 quadra de cimento"), etiquetas de comodidades, "1 seguidor" com botão "Seguir" contornado em ciano e, embaixo, os botões "Reservar quadra" (ciano, principal), "Conversar" (vidro, ícone de balão) e um botão redondo de WhatsApp.
  Rolando para baixo (ver tela inteira):
  - "TORNEIOS E EVENTOS" com "Ver todos · 53": carrossel de cards com ícone de calendário, rótulo "LIGA", nome ("Liga Velloo de Verão"), "Etapa 1 de 2" e botão branco "Ver".
  - "RANKINGS DA ARENA": linhas de vidro com ícone redondo, ex.: "Pontos corridos de dezembro · Masculino C — Todos contra todos · Rodada 4 de 5 · Você está em 4º de 6" (seta) e "Pirâmide Pé na Areia · Mista — Pirâmide · Inscrição aberta · 5 vagas" com botão verde "Entrar".
  - "GOLPES MAIS FORTES": linha "Smash: 107 km/h — Gustavo · masculino".
  - Card "Agendamento rápido · hoje" ("Toque num horário livre. Dá para marcar vários.", link "Ver agenda"), com seletor de esporte "Beach tennis ▾"; no teste diz "Hoje está cheio." e o link ciano "Ver os próximos dias"; rodapé "Abertas R$ 80/h · cobertas R$ 100/h".
  - "FOTOS DA GALERA" com "Ver todas · 6": três miniaturas quadradas.
  - Abas em pílula "Social · Quadras · Eventos · Ranking".
  - Na aba Quadras: grupos por esporte ("Beach tennis", "Padel", "Tênis", "Pickleball") com cards de quadra em duas colunas: foto da quadra com o preço na foto ("R$ 80/h"), nome ("Quadra 1 - Areia"), horário em verde ("08:00 às 20:00"), etiquetas ("Areia", "LED", "Coberta", "Sintético") e o link ciano "Reservar".
  - No fim, card "Quem joga aqui — 16 atletas do Velloo" com fileira de avatares redondos (Marina, Gustavo, Bruno, Camila) e um círculo "+9 ver todos".
  Sem barra de abas.
- **Toques:** "Reservar quadra" ou "Reservar" num card de quadra → Reservar quadra (05.4). "Conversar" abre o chat com a arena; o botão de WhatsApp abre o WhatsApp. Estrela favorita a arena; compartilhar abre a folha de compartilhar. "Avaliar" abre a avaliação. "Seguir" segue a arena. Card de liga/torneio → tela da liga ou do torneio (área 06). Linha de ranking → o ranking (área 07); "Entrar" entra na pirâmide. Linha de golpe → Rankings dos golpes. Horário livre no Agendamento rápido → reserva já com o horário marcado; "Ver agenda"/"Ver os próximos dias" → Reservar quadra. Miniatura de foto → visor de fotos (05.11). "Quem joga aqui"/"ver todos" → 05.10.
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/03-perfil-da-arena-inteira.jpg) — perfil completo com a aba Quadras aberta.
  - [aba Quadras](05-quadras-e-reservas/03-perfil-da-arena-quadras.jpg) — rolado até as abas: cards de quadra de beach tennis com foto de praia, preço R$ 80/h e R$ 100/h.
  - [aba Eventos](05-quadras-e-reservas/03-perfil-da-arena-eventos.jpg) — sub-seletor "Torneios | Ligas" e lista de torneios em linhas de vidro com troféu: "Super 8 Padel — 30 nov · encerrado", "K3 Dupla eliminatória…", "Rápido Super 8 duplas sorteadas…", "Rápido Super 8 · BT individual — 28 nov · encerrado".
  - [aba Ranking](05-quadras-e-reservas/03-perfil-da-arena-ranking.jpg) — filtros "Sexo ▾" e "Categoria ▾" e a lista da arena: cada linha é um card de vidro com a posição numa medalha (1º amarela, 2º prata, 3º bronze; do 4º em diante só o número), avatar, nome e os pontos numa pílula ("Caio Almeida 355 pts", "Bruno Lima 337 pts", "Felipe Martins 326 pts"…).
- **Observações:** a aba Social (posts marcados na arena) não foi capturada. As fotos de capa e os avatares aparecem vazios no teste.

### 05.4 Reservar quadra
![Reservar quadra](05-quadras-e-reservas/04-reservar-quadra.jpg)

- **Rota técnica:** `ArenaBooking` (`arena`/`gymId`, opcional `courtId`, `date`)
- **Como se chega:** perfil da arena (05.3), botão "Reservar quadra", "Reservar" num card de quadra ou um horário livre do Agendamento rápido.
- **O que aparece (de cima para baixo):** no topo, o mapa com o pino ciano redondo da arena (logo da bolinha) e o botão redondo escuro de voltar. De baixo sobe uma folha de vidro escuro com alça cinza que ocupa dois terços da tela:
  - linha da arena: logo quadrado ciano, "Arena Pé na Areia", em cinza "Abre segunda-feira às 07:00", e o link ciano "Perfil" à direita;
  - "Agendamento rápido" com, à direita, "pode marcar vários · desde R$ 80";
  - pílula de contorno com ícone de raquete "Beach tennis ⌄" (troca o esporte) e, à direita, "2 quadras · desde R$ 80/h";
  - "Dia" (à direita, "dezembro · janeiro"): fileira de quadradinhos que desliza para o lado, com o dia da semana pequeno e o número grande — "Hoje 20", "Seg 21" (selecionado, fundo branco e texto escuro), "Ter 22", "Qua 23", "Qui 24"…;
  - "Quadra" (à direita, "arraste para ver todas"): carrossel de cards com a foto da quadra de areia na praia, etiqueta escura sobre a foto ("areia", "areia · coberta"), nome e "preço/h · livres": "Quadra 1 - Areia · R$ 80/h · 16 livres" (selecionada: borda ciano e check ciano no canto) e "Quadra 2 - Areia cob… · R$ 100/h · 16 livres";
  - "Horários · Quadra 1 - Areia" (à direita, "pode marcar vários seguidos"): grade de 4 colunas com quadradinhos de contorno, hora grande e preço embaixo — 07:00 a 11:00 a R$ 80, 12:00 a 17:00 a R$ 90, 18:00 a 22:00 a R$ 120;
  - linha com ícone "i": "Cancelamento gratuito até 12h antes do horário.";
  - botão largo fixo no rodapé, cinza apagado, "Escolha um horário" (acende em ciano quando marca um horário).
  Sem barra de abas.
- **Toques:** dia, quadra e horário marcam a escolha (dá para marcar vários horários seguidos). "Perfil" abre o perfil da arena. Com horário marcado, o botão de baixo avança para os passos seguintes, que trocam o título:
  1. **"CONFIRMAR RESERVA":** resumo da quadra, do dia e do horário (com "editar"); "Quantos vão jogar?" (número de 2 a 12 com "−", "+" e atalhos 2, 4, 6 e 8; já vem 4, e mostra a parte de cada um); "Pagamento" com as formas que a arena aceita (PIX, cartão, pagar na arena); "Dividir o valor?" quando a forma é PIX ou cartão e a arena aceita dividir; o valor com "Taxa de serviço" e "Custo do pagamento" quando houver, e a regra de cancelamento. Link "Falar com a arena".
  2. **"PAGAR COM PIX":** código PIX para copiar, esperando a confirmação.
  3. **"RESERVA" (sucesso):** quadro com "Arena", "Quadra", "Data", "Horário", "Total da reserva" e "Pagamento".
  Pagar com cartão abre a folha nativa de pagamento (cartão/Apple Pay). Sair no meio do pagamento pergunta "Sair sem pagar?" ("Continuar pagando" / "Sair").
- **Estados capturados:**
  - [primeira tela](05-quadras-e-reservas/04-reservar-quadra.jpg) — a grade de horários começa escondida atrás do botão do rodapé.
  - [tela inteira rolada](05-quadras-e-reservas/04-reservar-quadra-inteira.jpg) — com a grade completa de horários (07:00 a 22:00) e a linha do cancelamento gratuito.
- **Observações:** no teste o mapa do topo aparece como uma grade bege lisa, sem ruas. Os passos de confirmar, pagar e sucesso não têm imagem.

### 05.5 Minhas reservas · Minhas aulas · Minhas cobranças
![Minhas reservas](05-quadras-e-reservas/05-minhas-reservas.jpg)

- **Rota técnica:** `MyBookings` (`tab`: 'bookings' | 'classes' | 'invoices')
- **Como se chega:** pílulas "Minhas reservas", "Aulas" e "Cobranças" na aba Quadras (05.1); atalhos "Reservas", "Aulas", "Cobranças" do menu Tudo.
- **O que aparece (de cima para baixo):** abre de baixo para cima, com "X" para fechar. Título muda com a aba: "MINHAS RESERVAS", "MINHAS AULAS" ou "MINHAS COBRANÇAS". Seletor de três abas em pílula "Reservas · Aulas · Cobranças" (Cobranças com ponto laranja quando há conta em aberto). Na aba Reservas, um segundo seletor "Próximas | Anteriores". Cada reserva é um card de vidro: miniatura da quadra, nome da arena, quadra ("Quadra 2 · areia"), dia e horário com relógio ("Amanhã · 19:00 às 20:30"), valor à direita ("R$ 180,00") e selo de situação no canto ("Confirmada" verde, "Aguardando a arena" laranja). Quando a conta está sendo dividida aparece em ciano "Dividindo · 1 de 2 pagaram". Embaixo, botões contornados "Chamar pra dividir" (ou "Chamar +1"), a regra "Cancelamento grátis até seg, 21/12 às 07:00." e "Cancelar reserva". Fundo com a foto desfocada.
- **Toques:** card → detalhe da reserva (05.6). "Chamar pra dividir"/"Chamar +1" abre a folha de compartilhar o link de convite (que abre 05.7 para quem recebe). "Cancelar reserva" pede confirmação e cancela. Na aba Cobranças, card → Cobrança (05.8).
- **Estados capturados:**
  - [Anteriores](05-quadras-e-reservas/05-minhas-reservas-anteriores.jpg) — reservas passadas sem botões, com selo cinza "Finalizada" ou vermelho "Cancelada" (ex.: "Sex, 18/12 · 19:00 às 20:30 · R$ 180,00").
  - [aba Aulas](05-quadras-e-reservas/05-minhas-reservas-aulas.jpg) — "MINHAS TURMAS" (cards com a turma "Intermediário C", "Ter e Qui · 19:00 · Prof. Júlia Castro" e selo verde "Ativa"), "REPOSIÇÕES — Faltas que viraram direito a repor" (card com selo laranja "Reposição a agendar") e "PRÓXIMAS AULAS" (lista com um quadradinho de dia e hora, ex.: "Ter 19:00", e "Arena Pé na Areia · Quadra 2 · Prof. Júlia Castro").
  - [aba Cobranças](05-quadras-e-reservas/05-minhas-reservas-cobrancas.jpg) — "Em aberto: R$ 690,00" e cards de cobrança com "Aulas · dezembro", vencimento e selo "Vencida" (vermelho), "Em aberto" (laranja) ou "Paga" (verde), com o valor à direita.
- **Observações:** na aba Aulas, o card de reposição mostra a validade com a data quebrada ("vale até 17T02:59:00.000Z/01"): parece erro de formatação de data no app, não da captura.

### 05.6 Reserva (detalhe)
![Reserva](05-quadras-e-reservas/06-reserva.jpg)

- **Rota técnica:** `ReservationDetail` (`reservationId`)
- **Como se chega:** card de reserva em Minhas reservas (05.5); card da reserva na gaveta "Agora" do Início; avisos de reserva.
- **O que aparece (de cima para baixo):** cabeçalho "RESERVA" com o nome da arena embaixo, voltar à esquerda e compartilhar à direita. Card de vidro com o nome da arena, selo verde "Confirmada", "Quadra 2 · areia", "Amanhã · 19:00 às 20:30" em negrito e "R$ 45 por pessoa · cada um paga a parte no app". Card "QUEM VAI · 3 DE 4": linhas com avatar e nome ("Bruno (você)" com "reservou" à direita, "Marina", "Gustavo") e uma linha de vaga com círculo tracejado "+", "Vaga" e o link ciano "Chamar". Card "DIVIDIR O PAGAMENTO": "R$ 45 por pessoa" grande, "A quadra de R$ 180 dividida em 4.", explicação ("Você já pagou tudo. Quem entrar pelo seu link paga a parte pelo app e o valor volta pra você. Quem acertar por fora, você marca aqui."), "Falta 1 vaga", "1 de 2 pagaram" e a lista de quem pagou ("Marina — Pagou no PIX · R$ 45 voltaram pra você") e de quem falta ("Gustavo — Falta pagar" em laranja, com o link ciano "Pagou por fora"). Card "COMO CHEGAR" com o endereço e os botões "Google Maps" e "Waze". Texto "Cancelamento grátis até seg, 21/12 às 07:00.", botão contornado "Cancelar reserva" e a linha "Ver a arena ›". Botão fixo embaixo, ciano: "Chamar pra dividir" (ícone de compartilhar).
- **Toques:** "Chamar"/"Chamar pra dividir"/compartilhar → folha de compartilhar com o link do convite (quem recebe vê 05.7). "Pagou por fora" marca aquela pessoa como paga. "Google Maps"/"Waze" abrem a rota. "Cancelar reserva" cancela (com confirmação). "Ver a arena" → perfil da arena (05.3).
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/06-reserva-inteira.jpg) — mostra toda a divisão do pagamento, Como chegar e o cancelamento.
  - [reserva passada](05-quadras-e-reservas/06-reserva-passada.jpg) — selo cinza "Finalizada", "Sex, 18/12 · 19:00 às 20:30", "R$ 45 por pessoa · 4 na reserva", "QUEM VAI · 4 DE 4" (Bruno, Camila, Thiago, Ana) e só "Ver a arena"; sem divisão, sem cancelamento e sem botão embaixo.

### 05.7 Convite da reserva
![Convite da reserva](05-quadras-e-reservas/07-convite-da-reserva.jpg)

- **Rota técnica:** `ReservationShare` (`code`, ex.: R8TWX2HN)
- **Como se chega:** tocando no link de convite que alguém mandou (vellooclub.com/reserva/CÓDIGO).
- **O que aparece (de cima para baixo):** "X" para fechar, título "CONVITE" e "Reserva R8TWX2HN". Avatar redondo de quem convidou e a frase "Gustavo te chamou pra jogar". Card de vidro com a foto da quadra, "Arena Pé na Areia · Quadra 3", "Amanhã · 20:30 às 22:00", três bolinhas brancas sobrepostas (quem já vai) e "falta 1 vaga", "R$ 45 por pessoa · você paga a sua parte pelo app" e o endereço. Três linhas com ícones ciano explicando o que acontece ao entrar: "Você aparece na reserva para todo mundo que vai jogar.", "Recebe os avisos dela: o lembrete antes e o "começa em 30 min".", "Dá para sair quando quiser, na tela da reserva." Embaixo, dois botões: "Agora não" (vidro escuro) e "Entrar" (ciano).
- **Toques:** "Entrar" entra na reserva (e leva a pagar a parte quando a reserva é dividida pelo app); "Agora não" e "X" fecham.

### 05.8 Cobrança
![Cobrança](05-quadras-e-reservas/08-cobranca.jpg)

- **Rota técnica:** `InvoiceDetail` (`invoiceId`)
- **Como se chega:** card de cobrança na aba Cobranças (05.5).
- **O que aparece (de cima para baixo):** "X" para fechar, título "COBRANÇA" com o nome da arena. Card de vidro escuro com "Aulas · dezembro", selo laranja "Em aberto", o valor enorme em Clash Display ("R$ 600,00") e "Vence terça, 22/12". "Como quer pagar?" com dois botões grandes lado a lado: "Cartão — Crédito ou débito" (selecionado: borda ciano e fundo ciano translúcido) e "PIX — Confirma em instantes". Card "DETALHES": "Arena", "Referente a Dezembro/2026", "Vencimento 22/12/2026", um traço, os itens cobrados com o valor ("Intermediário C — Mensalidade · Intermediário C (2x por semana) — R$ 380,00"; "Treino de saque e smash — Mensalidade · Treino de saque e smash — R$ 220,00"), "Subtotal" e "Total" (valor grande em Clash Display). Botão fixo ciano embaixo: "Pagar R$ 600,00 com cartão" (o texto muda para PIX quando PIX está marcado).
- **Toques:** "Cartão"/"PIX" trocam a forma. Botão de pagar: com cartão abre a folha nativa de pagamento (cartão/Apple Pay), que não tem imagem; com PIX mostra o código PIX para copiar e espera a confirmação.
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/08-cobranca-inteira.jpg) — a mesma cobrança vista até o fim.
  - [cobrança paga](05-quadras-e-reservas/08-cobranca-paga.jpg) — selo verde "Paga", "R$ 550,00", "Paga em 09/11/2026"; sem "Como quer pagar?" e sem botão; nos detalhes entra a linha "Paga em" e um item "Proporcional · Treino de saque e smash (07 a 30/11)".

### 05.9 Arena fora do Velloo Club (Quadras do Parque Areia)
![Arena fora do Club](05-quadras-e-reservas/09-arena-fora-do-club.jpg)

- **Rota técnica:** `ArenaListing` (`listingId`, `distanceKm`, `preview`)
- **Como se chega:** pino ou card de uma arena que ainda não usa o Velloo Club (aba Quadras, "Perto de você"); Buscar; gaveta do Início.
- **O que aparece (de cima para baixo):** foto grande no topo ocupando a largura toda (no teste, quadra de padel azul coberta), com voltar e compartilhar redondos por cima e a legenda "Foto enviada por atletas · 1 de 3". Selo cinza "Sem reserva no app", nome grande "Quadras do Parque Areia", endereço e "4,2 km de você", pílulas de esporte com ícone ("Beach tennis", "Pickleball"). Dois botões de vidro lado a lado: "Como chegar" (seta) e "WhatsApp". Card com borda ciano e fundo esverdeado: ícone do Velloo, "Esta arena ainda não está no Velloo Club", "Reserva pelo app, horários livres, torneios e ranking da arena aparecem aqui quando ela entrar.", botão ciano "Pedir para a arena entrar" (ícone de WhatsApp), "Abre o WhatsApp da arena com uma mensagem pronta. 17 atletas já pediram." e o botão escuro "É sua? Reivindicar esta arena". Mais abaixo (ver tela inteira): card "Movimento no Velloo · dezembro" com o selo "• REGISTRO" e três números grandes em Clash Display ("46 jogos registrados", "23 atletas", "sáb dia mais cheio") e um gráfico de barras "Jogos por dia da semana" (S T Q Q S S D, com a barra do sábado em ciano e as outras cinza); card "Quem joga aqui — Ver todos" com três atletas, nível e jogos ali ("Rafael Nunes — A · 11 jogos aqui") e botão ciano "Seguir"; "FOTOS DA GALERA — 3 posts marcaram a arena" com três miniaturas; card "Informações" com o endereço e "Horários, preços e número de quadras aparecem quando a arena entrar no Velloo Club." Sem barra de abas.
- **Toques:** "Como chegar" abre o app de mapas; "WhatsApp" abre a conversa com a arena. "Pedir para a arena entrar" abre o WhatsApp da arena com a mensagem pronta. "É sua? Reivindicar esta arena" → Essa arena é sua? (05.12). "Ver todos" → Quem joga aqui (05.10). "Seguir" segue o atleta. Miniatura de foto → visor de fotos.
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/09-arena-fora-do-club-inteira.jpg) — mostra o movimento do mês, quem joga, as fotos e as informações.

### 05.10 Quem joga aqui
![Quem joga aqui](05-quadras-e-reservas/10-quem-joga-aqui.jpg)

- **Rota técnica:** `ArenaPlayers` (`kind`: 'club' | 'listing', `id`, `arenaName`, `sport`)
- **Como se chega:** card "Quem joga aqui" / "ver todos" no perfil da arena (05.3) ou na arena fora do Club (05.9).
- **O que aparece (de cima para baixo):** voltar, título "QUEM JOGA AQUI" com o nome da arena embaixo. Lista de cards de vidro, um por atleta, em ordem de quem mais joga ali: avatar redondo, nome, nível e jogos ali ("Marina Alves — B · 24 jogos aqui") e, à direita, "Seguindo" (pílula escura) ou "Seguir" (pílula ciano). A própria pessoa logada (Bruno Lima) aparece sem botão.
- **Toques:** linha → perfil do atleta. "Seguir"/"Seguindo" segue ou deixa de seguir.
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/10-quem-joga-aqui-inteira.jpg) — os 13 atletas da Arena Pé na Areia, até "Felipe Andrade — Iniciante · 4 jogos aqui".
  - [arena fora do Club](05-quadras-e-reservas/10-quem-joga-aqui-arena-fora-do-club.jpg) — "Quadras do Parque Areia", com um seletor de esporte "Beach tennis ▾" no topo (aparece quando a arena tem mais de um esporte) e seis atletas, todos com "Seguir".

### 05.11 Fotos da arena (visor)
![Fotos da arena](05-quadras-e-reservas/11-fotos-da-arena.jpg)

- **Rota técnica:** `ArenaPhotos` (`kind`, `id`, `arenaName`, `index`)
- **Como se chega:** tocando numa miniatura de "FOTOS DA GALERA" no perfil da arena (05.3 ou 05.9).
- **O que aparece (de cima para baixo):** tela cheia preta. No topo, "X", o contador "1 de 6 · Arena Pé na Areia", compartilhar e menu de três pontos. A foto no meio, na largura toda (no teste, quadra de pickleball azul ao pôr do sol). Embaixo, quem postou: avatar ciano, "Marina Alves", "Spinner · ontem às 17:40" e o botão "Seguindo"; a legenda "Domingo de sol e quadra cheia na Pé na Areia ☀️"; "Com Camila Reis · Bruno Lima"; coração vermelho "34" e balão "6". Fileira de miniaturas das 6 fotos no rodapé, a atual com borda branca.
- **Toques:** arrastar para o lado ou tocar numa miniatura troca a foto. Nome/avatar → perfil de quem postou. Coração curte; balão abre os comentários. Quando a foto vem de um jogo ou post, aparecem os links "Ver o jogo" / "Ver publicação" (não aparecem nesta captura). Três pontos abre opções (denunciar etc.).

### 05.12 Essa arena é sua? (reivindicar)
![Essa arena é sua?](05-quadras-e-reservas/12-essa-arena-e-sua.jpg)

- **Rota técnica:** `ArenaClaim` (`listingId`)
- **Como se chega:** botão "É sua? Reivindicar esta arena" na arena fora do Club (05.9).
- **O que aparece (de cima para baixo):** voltar e uma barra de progresso em três traços (o primeiro ciano). "Etapa 1 de 3 · Reivindicar arena", título "ESSA ARENA É SUA?", "Reivindique o perfil e receba agendamentos pelo Velloo. Começa grátis." e o selo verde "Leva só 5 minutos". Card da arena com miniatura: "Quadras do Parque Areia — Ibirapuera, São Paulo · sem reserva no app · 46 jogos registrados". Card "SOBRE VOCÊ" com os campos "Nome completo" (já preenchido "Bruno Lima"), "O que você é da arena" (seletor "Proprietário(a) ▾"), "E-mail" ("É o seu login no Velloo Club e no painel.") e a faixa verde "Seu WhatsApp (60) 99000-0001 já está verificado no Velloo." Mais abaixo: "COMO QUER CADASTRAR A ARENA?" com duas opções de rádio — "Com o assistente virtual — Cola o link que você já usa para agendar e o Vel monta tudo. Você só confere." (marcada, card com borda ciano e o mascote Vel) e "Manualmente — Arena, esportes, quadras e horário de funcionamento. E pronto." — e a nota "Usamos seus dados só para confirmar que a arena é sua. Eles já ficam salvos no Velloo Club, sem precisar preencher de novo." Botão fixo ciano "Continuar com o assistente".
- **Toques:** o botão avança para a etapa 2 (assistente ou cadastro manual). O texto do botão acompanha a opção marcada.
- **Estados capturados:**
  - [tela inteira rolada](05-quadras-e-reservas/12-essa-arena-e-sua-inteira.jpg) — mostra as duas opções de cadastro e a nota de privacidade.

### 05.13 Velloo Club (leve a sua arena)
![Velloo Club para arena](05-quadras-e-reservas/13-velloo-club-para-arena.jpg)

- **Rota técnica:** `ClubStart` (`goal`: 'arena', ou torneio/liga)
- **Como se chega:** na aba Torneios, "Criar torneio/liga com o Velloo Club"; também por entradas do app para quem cuida de uma arena.
- **O que aparece (de cima para baixo):** voltar e título "VELLOO CLUB". Chamada grande "LEVE A SUA ARENA PARA O VELLOO CLUB" e o texto "Agenda, reservas, torneios e ligas no app de quem cuida da arena, com os jogadores do Velloo achando você. Primeiro, encontre a sua arena." Campo de busca "Nome da arena ou cidade". "Perto de você" (alfinete) e uma lista de vidro com uma linha por arena: ícone de alfinete num quadrado, nome e "São Paulo - SP", seta à direita. Mais abaixo (pelo texto da tela): "Já no Velloo Club — Estas arenas já têm acesso ao Club. Abra o Velloo Club para cuidar da arena." com a "Arena Pé na Areia" e o botão "Abrir o Club", e no fim "Não achou a sua arena? Fale com a gente".
- **Toques:** linha de arena → começa a reivindicar a arena (05.12). "Abrir o Club" abre o app Velloo Club. "Fale com a gente" abre a conversa com o Velloo.

### 05.14 Jogo entre amigos (convite)
![Jogo entre amigos](05-quadras-e-reservas/14-jogo-entre-amigos-convite.jpg)

- **Rota técnica:** `FriendlyInvite` (`code`, ex.: K4M9TQ)
- **Como se chega:** só pelo link de convite (amigos/CÓDIGO) que alguém mandou.
- **O que aparece (de cima para baixo):** voltar e título "JOGO ENTRE AMIGOS". Um card de vidro escuro com a faixa do esporte ("Beach tennis", com ícone), o nome em maiúsculas "SUPER 8 DE DOMINGO", "Criado por Marina · Super 8 · dom, 27 dez" e "5 de 16 pessoas · 2 quadras". Logo abaixo, botão ciano largo "Entrar no jogo". O resto da tela é o fundo desfocado.
- **Toques:** "Entrar no jogo" coloca a pessoa no jogo e abre a tela do torneio amistoso.

---

## 06 · Torneios e ligas

A aba Torneios e tudo o que sai dela: o resumo do que é do jogador ("Seus"), a página de cada torneio com a linha do tempo das fases, a chave em fluxograma, as ligas com o ranking da temporada, a inscrição, as equipes, criar um torneio entre amigos e publicar um torneio no feed. Os rankings e os desafios (os dois últimos segmentos da aba) estão na área 07.

### 06.1 Torneios (aba) · segmento "Seus"
![Torneios · Seus](06-torneios-e-ligas/01-torneios-seus.jpg)

- **Rota técnica:** `Challenges` (`segment`: 'mine' | 'tournaments' | 'leagues' | 'ranking' | 'challenges'; opcional `sport`)
- **Como se chega:** aba "Torneios" da barra de baixo (troféu). O troféu ganha um ponto vermelho/branco quando um torneio do jogador está ao vivo ou perto.
- **O que aparece (de cima para baixo):** sem barra de título comum: o nome da aba "Torneios" grande à esquerda, e à direita um botão redondo de busca (lupa) e o botão-pílula "+ Criar". Embaixo, uma cápsula de vidro com os cinco segmentos: "Seus" (selecionado, pílula branca), "Torneios", "Ligas", "Ranking" e "Desafios" (com bolinha vermelha "2" de pendências). Seletor "Todos os esportes ▾". No segmento Seus:
  - Card grande de vidro "VOCÊ NO TORNEIO" com selo verde da categoria ("Masculino C"), um quadrado branco com troféu, "Copa Pé na Areia · grupo A", "Você e Caio × Diego e Enzo" e dois botões: "Ver a chave" (ciano) e "Abrir torneio" (vidro).
  - Faixa de desafio recebido: avatar, "Gustavo e Diego te d…" (desafiaram), "Beach tennis · melhor de 3", botão ciano "Aceitar" e um "X" redondo.
  - Faixa "Placar pra você confirmar" com ícone de check laranja e "Pedro lançou o placar · hoje" em laranja, com seta.
  - Lista em um bloco de vidro com linhas: "Liga da semana — 418 XP · Arena Pé na Areia · fecha amanhã às 0h" com a posição grande em Clash Display à direita ("3º"); rankings da galera ("Galera de quinta — Ranking da galera · mensal · agosto · 10 membros", "2º"; "Liga do Ibirapuera — Ranking da galera · trimestral · jul a set · 8 membros", "4º"); equipes com ícone de escudo ("Time A — K15 Equipes · BT", "Time A — Próximo: vs Time B") e "Minhas equipes — 4 equipes".
  Barra de abas embaixo com "Torneios" aceso.
- **Toques:** "Ver a chave" → Chave (06.3/06.4); "Abrir torneio" → página do torneio (06.2). "Aceitar"/"X" no desafio aceita ou recusa. "Placar pra você confirmar" → segmento Desafios (área 07). "Liga da semana" e os rankings → telas de ranking (área 07). Linhas "Time A" → Equipe (06.10); "Minhas equipes" → 06.9. Lupa → Buscar. "+ Criar" abre uma lista com "Torneio" (→ Criar torneio, 06.11), "Desafio" (→ Desafio rápido) e "Ranking" (→ Criar ranking). Seletor de esporte filtra tudo.
- **Estados capturados:**
  - [tela inteira rolada](06-torneios-e-ligas/01-torneios-seus-inteira.jpg) — mostra a lista inteira até "Minhas equipes · 4 equipes".
  - [segmento Ligas](06-torneios-e-ligas/01-torneios-seus-ligas.jpg) — "LIGAS PERTO DE VOCÊ — Entre pela arena e comece a pontuar": carrossel de cards com foto de quadra de praia, selo "Em andamento", "Liga Velloo de Verão", "Arena Pé na Areia", etiqueta "Etapa 1 de 2" e botão "Ver liga"; ao lado, um card com borda ciano "Para quem tem arena — Criar liga com o Velloo Club" com botão ciano "Começar". Nota embaixo: "Ligas acontecem nas arenas do Velloo Club. Cada liga é de um esporte e soma as suas melhores etapas."
  - [segmento Desafios](06-torneios-e-ligas/01-torneios-seus-desafios.jpg) — mesma tela de desafios descrita na área 07 (07.1): "RECEBIDOS" e "PLACAR PARA CONFIRMAR".
  - [segmento Torneios](06-torneios-e-ligas/01-torneios-seus-torneios.jpg) — "Torneios" aceso na cápsula. Seção "ENCERRADOS · Os últimos 30 dias": lista de cards de vidro, um por torneio que o jogador disputou, com um círculo de troféu à esquerda (amarelo quando foi campeão, branco no 2º lugar, cinza nos demais), o nome cortado com reticências, "dia · colocação" e o botão "Publicar" à direita. Exemplos: "Rápido Super 8 duplas so… · sex, 27 nov · 2º lugar"; "Rápido Super 8 · BT indivi… · sex, 27 nov · 7º lugar"; "K16 Mexicano · Padel indi… · 7º lugar"; "K15 Equipes · BT · qui, 26 nov · campeão" (troféu amarelo); "Rápido Super 12 · Tênis in… · campeão"; "Rápido Super 8 duplas so… · qui, 26 nov · 8º lugar"; a lista continua atrás da barra de abas. "Publicar" abre Publicar torneio no feed.
- **Observações:** o segmento Ranking está na área 07 (07.1). "Criar com o Velloo Club" (torneio ou liga) leva à tela Velloo Club (05.13).

### 06.2 Torneio (página do torneio)
![Torneio · Copa Pé na Areia](06-torneios-e-ligas/02-torneio-grupos.jpg)

- **Rota técnica:** `Events` (`tournamentId`; amistoso: `type: 'friendly'`; opcional `initialTab`)
- **Como se chega:** "Abrir torneio" no card Você no torneio; cards de torneio no segmento Torneios; gaveta do Início; Buscar; Em alta; card de torneio no perfil da arena; link de torneio.
- **O que aparece (de cima para baixo):**
  - Cabeçalho "TORNEIO" com voltar e, à direita, dois botões redondos: enviar/compartilhar (avião de papel) e chat do torneio (balão).
  - **Card-capa** em vidro azul-petróleo (degradê verde-azulado com arcos decorativos): quadrado de vidro com troféu, a linha de status com bolinha ("• TORNEIO · ENCERRADO"; ao vivo fica verde), o nome grande ("Copa Pé na Areia"), avatar da arena + "Arena Pé na Areia · 27 e 28 nov" e a pílula do esporte ("Beach tennis").
  - **Linha do tempo do torneio** dentro do mesmo card: rótulo "TORNEIO" à esquerda e o status à direita ("Encerrado"); embaixo, bolinhas brancas numeradas ligadas por uma linha horizontal — "1 Inscrições" → "2 Chaves" → "3 Grupos" → e a última com um troféu, "Final". O número de etapas muda com o formato: só grupos (Inscrições, Chaves, Grupos, Final), grupos + mata-mata (Inscrições, Chaves, Grupos, Mata-mata, Final) ou só mata-mata/rápido (Inscrições, Chaves, Mata-mata, Final). A fase atual fica destacada enquanto o torneio está rolando.
  - **Abas** em pílula: "Detalhes · Jogos · Social · Pódio".
  - Na aba **Pódio** (a que abre de cara quando o torneio já acabou): seletor em pílula "Categoria Masculino C ⌄" e, enquanto não há final decidida, um troféu ciano num círculo verde-petróleo com "Pódio ainda não definido — Os campeões desta categoria aparecem aqui assim que a final for decidida."
  - Rodapé fixo: frase de situação da inscrição ("Sua inscrição neste torneio está feita.", "As inscrições deste torneio estão encerradas." ou "Este torneio já foi encerrado.") e o botão contornado "Falar com a organização". Quando as inscrições estão abertas, o rodapé traz o botão de inscrever-se.
- **Toques:** avião → compartilhar o torneio; balão → chat do torneio. Abas trocam o conteúdo. Seletor de categoria troca a categoria. Na aba Jogos, "Abrir a chave em tela cheia" → Chave (06.3/06.4) e "Ver confrontos" → Confrontos do grupo (06.5). Nome de jogador → perfil (ou "Confronto com…" → Confronto direto). "Falar com a organização" abre a conversa com a arena. Botão de inscrição → Inscrição (06.7).
- **Estados capturados:**
  - [aba Pódio](06-torneios-e-ligas/02-torneio-grupos.jpg) — a imagem principal: Copa Pé na Areia encerrada, linha do tempo "1 Inscrições · 2 Chaves · 3 Grupos · Final", pódio ainda não definido, rodapé "Sua inscrição neste torneio está feita." e "Falar com a organização".
  - [aba Detalhes](06-torneios-e-ligas/02-torneio-grupos-detalhes.jpg) — card de vidro "MINHA INSCRIÇÃO" com cada categoria em que o jogador está e o parceiro: "Masculino C · Dupla com Caio Almeida" e "Masculino 40+ · Dupla com Caio Almeida". Abaixo, botão largo de contorno com ícone de compartilhar "Avisar o grupo" (manda o torneio para a turma).
  - [aba Jogos](06-torneios-e-ligas/02-torneio-grupos-jogos.jpg) — card "VOCÊ NO TORNEIO" com etiqueta "Masculino C", a posição gigante "1º" e "no Grupo A · de 3", dois avatares sobrepostos "Dupla com Caio Almeida" e o card interno com borda ciano "PRÓXIMO JOGO · GRUPO — vs Diego Ramos / Enzo Moura". Rolando, vêm: "Aguardando horário", o link "Abrir a chave em tela cheia", filtros "Categoria Masculino C" e "Situação Todos", a lista de fases ("Fase de grupos · 3 jogos", "Final"), o card "GRUPO A · 0/3 JOGOS" com a "CLASSIFICAÇÃO" (1 Bruno Lima/Caio Almeida, 2 Diego Ramos/Enzo Moura, 3 Felipe Martins/Gabriel Duarte; "AINDA SEM JOGOS"), "Ver confrontos (3)" e os cards de jogo ("JOGO 1 · Arena Pé na Areia · Agendado", dupla × dupla).
  - [aba Social](06-torneios-e-ligas/02-torneio-grupos-social.jpg) — botão largo ciano com ícone de câmera "Postar foto neste torneio" e, embaixo, os posts marcados no torneio no mesmo card do feed (área 03): "Bruno Lima · qui, 17 dez · 20:05 · Arena Pé na Areia", etiquetas "JOGO" (verde) e "BEACH TENNIS", título "Jogo de fim de tarde com a Marina".
  - [tela inteira](06-torneios-e-ligas/02-torneio-grupos-inteira.jpg) — a aba Pódio vista até o rodapé: abaixo do "Pódio ainda não definido" só sobra espaço vazio até a faixa fixa da inscrição.
  - [torneio com grupos + mata-mata (Open de Verão)](06-torneios-e-ligas/03-torneio-chave.jpg) — linha do tempo com cinco etapas "1 Inscrições · 2 Chaves · 3 Grupos · 4 Mata-mata · Final"; avatar da arena com as iniciais "PA"; aba Pódio vazia com "O pódio sai no fim — O pódio aparece quando o torneio acabar."; rodapé "As inscrições deste torneio estão encerradas."
  - [torneio rápido Super 8](06-torneios-e-ligas/04-torneio-rapido-super-8.jpg) — "Rápido Super 8 · BT individual", "Arena Pé na Areia · 28 nov", linha do tempo "1 Inscrições · 2 Chaves · 3 Mata-mata · Final" e a aba Pódio com o **pódio em degraus**: três avatares redondos sobre três blocos — no centro e mais alto o bloco amarelo "1º Campeão" (Felipe Martins, com um troféu amarelo acima do avatar), à esquerda o bloco cinza-claro "2º Vice" (Gabriel Duarte) e à direita o bloco laranja "3º 3º lugar" (Caio Almeida); números grandes em Clash Display.
  - [torneio rápido Super 8, tela inteira](06-torneios-e-ligas/04-torneio-rapido-super-8-inteira.jpg) — abaixo do pódio, a tabela "CLASSIFICAÇÃO" com a coluna "V · SALDO": linhas numeradas com avatar e nome e, à direita, vitórias e saldo ("1 Felipe Martins 7 · +15", "2 Gabriel Duarte 3 · -1", … "7 Bruno Lima 3 · -3", "8 Enzo Moura 3 · -3"). Rodapé "Este torneio já foi encerrado."
- **Observações:** na Copa Pé na Areia o torneio aparece como encerrado, mas a aba Jogos ainda mostra "próximo jogo" e o grupo sem jogos, e o pódio não está definido: os jogos não foram lançados nesse torneio de teste. No Super 8 o título do card do pódio aparece como "CATEGORIA #6B09ADF92E2A3A0BB7F0…" (o código da categoria no lugar do nome); parece dado de teste sem nome de categoria, vale conferir. No teste os avatares aparecem como círculos vazios.

### 06.3 Chave (torneio sem fluxograma)
![Chave · Open de Verão](06-torneios-e-ligas/05-chave.jpg)

- **Rota técnica:** `Bracket` (`tournamentId`, `categoryId`)
- **Como se chega:** "Ver a chave" no card Você no torneio (06.1); "Abrir a chave em tela cheia" na aba Jogos do torneio; gaveta do Início ("Chave").
- **O que aparece (de cima para baixo):** voltar redondo, título "Open de Verão" e "chave do torneio" embaixo. No centro, troféu ciano num círculo escuro, "A chave em fluxograma sai com grupos e mata-mata" e "Este torneio ainda não tem os dois: os jogos e a classificação ficam na página do torneio." Botão ciano "Voltar".
- **Toques:** "Voltar" volta para o torneio.
- **Observações:** é o estado vazio da chave, quando o torneio ainda não tem grupos e mata-mata montados no teste. A chave preenchida está em 06.4.

### 06.4 Chave em fluxograma (grupos → final)
![Chave · Copa Pé na Areia](06-torneios-e-ligas/06-chave-grupos.jpg)

- **Rota técnica:** `Bracket` (`tournamentId`, `categoryId`)
- **Como se chega:** igual a 06.3, num torneio que tem grupos e final.
- **O que aparece (de cima para baixo):** voltar redondo, título "Copa Pé na Areia · 3 duplas" e a legenda "Masculino C · cheia 1º · tracejada 2º" (as linhas cheias levam o 1º colocado, as tracejadas o 2º). Pílulas de fase no topo: "• Grupos" (selecionada, branca) e "Final". O corpo é um **fluxograma que rola para o lado**: coluna "GRUPOS" com o card do "Grupo A" (selo "a jogar"), três linhas com posição ("1º", "2º", "3º"), avatares de dupla sobrepostos, nome ("Você e Caio" em destaque com contorno branco, "Diego e Enzo", "Felipe e Gabriel") e pílulas "→ F" indicando quem vai para a Final; link "Ver confrontos ›". Do card saem linhas pontilhadas (uma mais grossa = 1º, outra fina tracejada = 2º) para a direita, em direção à coluna "FINAL" ("F · 1º A × 2º A", com "?" no lugar das duplas ainda não definidas) e depois "CAMPEÃO — Campeão a definir". Uma setinha "›" na borda direita indica que há mais colunas. Rodapé fixo em vidro: avatares da dupla, "Seu caminho • Grupo A" e o botão branco "Meu grupo".
- **Toques:** pílulas "Grupos"/"Final" pulam o fluxograma para aquela coluna. "Ver confrontos" → Confrontos do grupo (06.7). "Meu grupo" leva o fluxograma até o grupo do jogador. Arrastar para o lado percorre as colunas Grupos → Final → Campeão.
- **Estados capturados:**
  - [primeira tela](06-torneios-e-ligas/06-chave-grupos.jpg) — a coluna dos grupos; Final e Campeão ficam fora da tela, à direita.
  - [arrastada até o fim](06-torneios-e-ligas/06-chave-grupos-arrastada-ate-a-final.jpg) — o fluxograma arrastado para a esquerda até a última coluna: título "CAMPEÃO" no topo, a borda do card da Final saindo pela esquerda, uma linha pontilhada que termina numa bolinha e o card de vidro escuro com troféu, "Campeão" em letra grande e "a definir" em cinza. As pílulas "Grupos"/"Final" e o rodapé "Seu caminho · Grupo A · Meu grupo" continuam fixos. O resto da tela abaixo do fluxograma é só o fundo desfocado.

### 06.5 Confrontos do grupo
![Grupo A · confrontos](06-torneios-e-ligas/07-confrontos-do-grupo.jpg)

- **Rota técnica:** `BracketMatches` (`tournamentId`, `categoryId`, `group`)
- **Como se chega:** "Ver confrontos" no card do grupo (chave em fluxograma 06.4 ou aba Jogos do torneio).
- **O que aparece (de cima para baixo):** voltar, título "Grupo A · confrontos" e "Copa Pé na Areia · 0 de 3 jogos". Seletor de duas posições "A" (o grupo, selecionado) e "Mata" (mata-mata). Jogos agrupados por "RODADA 1", "RODADA 2", "RODADA 3": cada jogo é um card de vidro com "JOGO 1" e a etiqueta "Agendado" à direita, e duas faixas (uma por dupla) com dois avatares empilhados e os dois nomes ("Bruno Lima / Caio Almeida"), separadas por uma bolinha "x" no meio.
- **Toques:** "Mata" mostra os jogos do mata-mata. Card de jogo abre o jogo (placar, quando houver).

### 06.6 Liga
![Liga Velloo de Verão](06-torneios-e-ligas/08-liga.jpg)

- **Rota técnica:** `League` (`league`: {_id, name})
- **Como se chega:** cards de liga no segmento Ligas (06.1, "Ver liga"); card de liga no perfil da arena; Buscar; página de um torneio que é etapa de liga.
- **O que aparece (de cima para baixo):** cabeçalho "LIGA" com voltar e compartilhar. Card-capa no mesmo vidro azul-petróleo do torneio: quadrado com uma coroa de louros, status com bolinha verde "• LIGA · EM ANDAMENTO", nome "Liga Velloo de Verão", avatar da arena + "Arena Pé na Areia" e pílula "BT". **Linha da temporada**: rótulo "TEMPORADA" e "Etapa 2 de 2 · em andamento"; uma linha horizontal com bolinhas das etapas — a atual em ciano com anel e "agora" embaixo, a última tracejada. Abas "Ranking · Etapas · Social · Sobre". Na aba Ranking: seletores "Masculino B ▾" e "Temporada 2026 ▾", um "i" de informação e "Contam as 4 melhores etapas". Lista do ranking em cards de vidro: posição numa medalha (1 amarela, 2 prata, 3 bronze, depois só o número), avatar, nome, "1 etapa · 1 vitória" e os pontos numa pílula ("100 pts", "75 pts", "50 pts").
- **Toques:** compartilhar → imagem/link do ranking (Compartilhar ranking). Abas trocam o conteúdo (Etapas lista os torneios da liga; Sobre traz as regras e a anuidade). Seletores trocam categoria e temporada. "i" explica a pontuação. Linha de jogador → perfil. A anuidade da liga leva a 06.8.
- **Estados capturados:**
  - [tela inteira rolada](06-torneios-e-ligas/08-liga-inteira.jpg) — ranking completo com 8 jogadores (ze1, ze2, joaozin, João Pedro Alves, ze6, ze7, ze3, ze4).
- **Observações:** os nomes "ze1", "ze2", "joaozin" vêm do servidor de teste. As abas Etapas, Social e Sobre não foram capturadas.

### 06.7 Inscrição
![Inscrição](06-torneios-e-ligas/09-inscricao.jpg)

- **Rota técnica:** `TournamentSubscribe` (`event`, opcional `categoryId`)
- **Como se chega:** botão de inscrever-se na página do torneio; "Fazer minha inscrição" no convite de torneio (06.12); liga.
- **O que aparece (de cima para baixo):** voltar, título "INSCRIÇÃO" e "Open de Verão · 6 e 7 dez". "Categoria": opções de rádio em cards de vidro com nome, descrição e lotação ("Feminino B — Feminino · nível B · duplas · gratuita — 8 duplas"; "Masculino Open — Masculino · nível Open · duplas · gratuita — 8 duplas", esta marcada com borda e fundo ciano). Logo abaixo, aviso em vermelho quando a categoria não serve para a pessoa ("Feminino B: você não pode entrar numa categoria feminina."). "Você": card com avatar, "Bruno Lima", "@bruno.lima · beach tennis Iniciante" e check verde. "Seu parceiro": busca "Buscar no Velloo" e o link ciano "Não tem Velloo? Inscrever pelo WhatsApp". "Cada um paga a sua parte pelo app." Card de valores: "Sua inscrição · Masculino Open — gratuita", "Parte da sua dupla — gratuita" e "Você paga — R$ 0,00" (grande, Clash Display). Nota "Inscrições até 4 dez. Cancelamento e reembolso são com a arena." Botão fixo ciano: "Escolha seu parceiro" (vira o botão de confirmar/pagar quando a dupla está escolhida).
- **Toques:** categoria marca a escolha. Busca acha o parceiro no Velloo. "Inscrever pelo WhatsApp" manda o convite para quem não tem o app. O botão de baixo confirma; se houver valor, segue para o pagamento ("Pagar com PIX" ou cartão na folha nativa, que não tem imagem).
- **Estados capturados:**
  - [tela inteira rolada](06-torneios-e-ligas/09-inscricao-inteira.jpg) — mostra o card de valores inteiro e a nota de prazo.

### 06.8 Anuidade da liga
![Anuidade da liga](06-torneios-e-ligas/10-anuidade-da-liga.jpg)

- **Rota técnica:** `LeagueAnnuity` (`tournamentId`, `leagueName`, `sport`)
- **Como se chega:** pela Liga (06.6) ou pela Inscrição de um torneio que é etapa de liga com anuidade.
- **O que aparece (de cima para baixo):** voltar, título "ANUIDADE DA LIGA" e "Liga Velloo de Verão". Um card de vidro com check verde, "Nenhuma anuidade a pagar" e "Não há nada a pagar nesta liga agora." Botão fixo ciano "Voltar".
- **Toques:** "Voltar" volta.
- **Observações:** aparece vazia no teste (sem anuidade cobrada). Quando há anuidade, a tela mostra o valor e o pagamento.

### 06.9 Minhas equipes
![Minhas equipes](06-torneios-e-ligas/11-minhas-equipes.jpg)

- **Rota técnica:** `MyTeams` (sem params)
- **Como se chega:** "Minhas equipes" no segmento Seus (06.1); menu Tudo "Equipes"; Configurações "Minhas equipes".
- **O que aparece (de cima para baixo):** voltar e título "MINHAS EQUIPES". Um card de vidro por equipe: quadrado azul-petróleo com as iniciais ("TA"), nome "Time A", "K15 Equipes · BT · Equipes Livre", "Arena Pé na Areia", seta; etiquetas "Capitão" (azul), "Inscrição confirmada" (verde) e "6 no elenco" (com ícone de pessoas); embaixo, "Sem confronto marcado por enquanto." ou o próximo confronto ("GRUPO A — vs Time B" com a etiqueta "Agendado").
- **Toques:** card → Equipe (06.10).
- **Estados capturados:**
  - [tela inteira rolada](06-torneios-e-ligas/11-minhas-equipes-inteira.jpg) — os quatro cards e a nota final "Equipes são montadas pela arena no Velloo Club. Entradas, saídas e substituições no elenco são feitas pela arena."
- **Observações:** no teste as quatro equipes têm o mesmo nome ("Time A").

### 06.10 Equipe (Time A)
![Equipe](06-torneios-e-ligas/12-equipe.jpg)

- **Rota técnica:** `TeamDetail` (`tournamentId`, `categoryId`, `squadId`)
- **Como se chega:** card de equipe em Minhas equipes (06.9) ou linha "Time A" no segmento Seus.
- **O que aparece (de cima para baixo):** voltar e o nome da equipe como título ("Time A"). "K15 Equipes · BT · Equipes Livre", etiqueta "Capitão" e "Inscrição confirmada" em verde. Seletor de abas "Elenco · Confrontos · Classificação". Na aba Elenco, um card por jogador com nome e "Masculino · Ativo"; o capitão leva a etiqueta ciano "Capitão". Nota: "Elenco de 6 a 8 jogadores. Entradas, saídas e substituições são feitas pela arena."
- **Toques:** abas trocam para os confrontos da equipe e a classificação do grupo. Jogador → perfil.
- **Observações:** só a aba Elenco foi capturada.

### 06.11 Criar torneio
![Criar torneio](06-torneios-e-ligas/13-criar-torneio.jpg)

- **Rota técnica:** `CreateChallenge` (opcional `tournamentId` para editar)
- **Como se chega:** "+ Criar" → "Torneio" na aba Torneios; menu Tudo "Criar torneio".
- **O que aparece (de cima para baixo):** voltar e "CRIAR TORNEIO". Capa em vidro azul-petróleo com o logo "velloo" e o botão "Trocar capa". Formulário em campos de vidro: "Nome do torneio" ("Super 8 domingo à noite"); "Esporte" ("Beach tennis ▾", com a nota "O placar e as regras abaixo seguem o esporte escolhido."); "Data" e "Hora" lado a lado; "Tipo" em dois cartões de rádio — "Individual (dupla nova a cada rodada)" e "Duplas fixas (a dupla joga junta)"; "Formato" ("Super 8 ▾") seguido do quadro com borda ciano "Como funciona — Cada jogador joga com todos os outros em 7 rodadas, 2 jogos ao mesmo tempo. Quem tiver mais vitórias no fim vence." Botão fixo ciano "Criar torneio".
- **Toques:** "Trocar capa" escolhe uma foto. Campos abrem teclado, calendário, relógio ou lista. Os cartões de rádio marcam a opção (borda e bolinha ciano). Os "−"/"+" de quadras mudam o número. "Convidar" abre a folha de compartilhar o convite (WhatsApp para quem não tem o app); "Adicionar" põe um nome de quem não tem o app. "Criar torneio" cria e abre a página do torneio.
- **Estados capturados:**
  - [tela inteira rolada](06-torneios-e-ligas/13-criar-torneio-inteira.jpg) — mostra o formulário inteiro: "Quem lança os resultados" ("Qualquer participante", "Só eu (organizador)", "Cada um lança, o adversário confirma — sem resposta, vale em 10 min; você decide o contestado"); "Quadras" ("Sem quadra" com "−  0  +" e "Sem quadra: a tabela de sempre."); "Quem vence o torneio" ("Vitórias — mais jogos ganhos" ou "Games — conta cada game", com o quadro "Exemplo · vitórias: 6-2 · 6-4 · 3-6 → 2 vitórias. O saldo (+5) só desempata."); "Desempate" em pílulas ("Saldo de games", "Confronto direto"); "Placar de cada jogo · beach tennis" ("Set até 6" com "Com vantagem"/"Sem vantagem", "Set curto até 4", "Até 6 sem tie-break", "Melhor de 7 games", "Melhor de 9 games", "Outro"); "Jogadores 1 de 8" (pílula "Você", busca "Pesquisar jogador", botão ciano "Convidar", campo "Nome de quem não tem o app" + "Adicionar", e "Faltam 7 jogadores para fechar o Super 8."); "Valer para um ranking (opcional)" ("Nenhum ▾", "Se o ranking não for seu, quem criou precisa aprovar."); "Observações (opcional)".

### 06.12 Convite de torneio
![Convite de torneio](06-torneios-e-ligas/14-convite-de-torneio.jpg)

- **Rota técnica:** `TournamentInvite` (`code`, ex.: VERAO26C)
- **Como se chega:** pelo link de convite de torneio (tournament-invite/CÓDIGO), com ou sem login.
- **O que aparece (de cima para baixo):** voltar e "CONVITE". No meio da tela, um card de vidro centralizado: logo "velloo", círculo ciano com troféu, "Bruno, você foi convidado!", o nome do torneio em ciano ("Open de Verão Pé na Areia"), "Arena Pé na Areia", pílula "Categoria: Masculino C", "Este convite vale uma inscrição." e o botão ciano "Fazer minha inscrição".
- **Toques:** "Fazer minha inscrição" → Inscrição (06.7) já com a categoria do convite (sem login, passa antes pelo cadastro).

### 06.13 Publicar torneio
![Publicar torneio](06-torneios-e-ligas/15-publicar-torneio.jpg)

- **Rota técnica:** `TournamentPost` (opcional `tournament`, `sport`)
- **Como se chega:** menu do torneio "Postar foto neste torneio"; "Publicar a tabela do torneio" em Torneio encerrado (06.14).
- **O que aparece (de cima para baixo):** voltar, "PUBLICAR TORNEIO" e "Etapa 1 de 3 · qual torneio", com a barra de progresso em três traços (o primeiro ciano). "SEUS ÚLTIMOS TORNEIOS": cards de vidro com um quadrado à esquerda com a colocação embaixo ("2º", "7º", "1º"), o nome do torneio ("Rápido Super 8 duplas sorteadas…", "K15 Equipes · BT"), "Categoria · sex, 27 nov" (ou "Livre · com Caio · qui, 26 nov") e o resultado com ícone de medalha ("2º de 16 · 3 vitórias") — quando foi campeão, o resultado fica laranja com troféu ("Campeão · 3 vitórias", "Campeões · 2 vitórias"). Rodapé fixo com o link ciano "+ Torneio de fora do Velloo".
- **Toques:** card → etapa 2 (montar o post com o card do torneio). "Torneio de fora do Velloo" deixa preencher um torneio que não foi no app.
- **Estados capturados:**
  - [tela inteira rolada](06-torneios-e-ligas/15-publicar-torneio-inteira.jpg) — dez torneios e a nota "Aqui aparecem os torneios do Velloo que você jogou. Um torneio ainda em andamento entra quando o seu último jogo acabar."

### 06.14 Torneio encerrado
![Torneio encerrado](06-torneios-e-ligas/16-torneio-encerrado.jpg)

- **Rota técnica:** `TournamentFinished` (`tournament`)
- **Como se chega:** sobe de baixo quando o torneio acaba (menu do torneio, para quem organizou; aviso de momento na gaveta do Início).
- **O que aparece (de cima para baixo):** "X" e "TORNEIO ENCERRADO". Círculo grande amarelo com troféu. Linha espaçada "SUPER 8 · 8 JOGADORES · BEACH TENNIS", o nome "Super 8 de domingo" e "Você ficou em 2º lugar, com 5 vitórias". Card "PÓDIO" com três faixas: 1º (medalha amarela, faixa dourada) "Marina Alves — Campeão · 6V · +15"; 2º (medalha prata, faixa com borda ciano porque é a pessoa logada) "Bruno Lima · você — Vice · 5V · +9"; 3º (medalha laranja) "Gustavo Mello — 4V · +4". Abaixo, card com borda ciano "Manda uma foto de reação — O card do torneio já vem junto. O pedido vale por 12 horas." Botões: "Publicar com a foto da galera" (ciano, ícone de câmera), "Publicar a tabela do torneio" (vidro) e o link "Depois".
- **Toques:** "Manda uma foto de reação" e "Publicar com a foto da galera" abrem a câmera para a foto de reação (Reaction). "Publicar a tabela do torneio" → Publicar torneio (06.13). "Depois" e "X" fecham.

### 06.15 Fim da aula (momento pra postar)
![Fim da aula](06-torneios-e-ligas/17-momento-pra-postar.jpg)

- **Rota técnica:** `PostMoment` (`moment`: aula, amistoso ou torneio)
- **Como se chega:** gaveta "Agora" do Início ou aviso de fim de aula / fim de amistoso.
- **O que aparece (de cima para baixo):** "X" e "FIM DA AULA" (num amistoso vira "TORNEIO ENCERRADO"). "Como foi a aula?" e um card de vidro com o logo da arena, "Turma das 18h", "com Rafael Nunes" e "Arena Pé na Areia · Quadra 2 · 18:00 – 19:00". "Legenda sugerida: Aula de hoje com Rafael Nunes na Arena Pé na Areia." e a nota "Arena, horário e duração já vêm preenchidos. Você ajusta o resto no próximo passo." Embaixo, botão ciano "Postar a aula" (ícone de bola) e o link "Agora não".
- **Toques:** "Postar a aula" abre o registro/post já preenchido; "Agora não" e "X" fecham.

---

## 07 · Rankings

Tudo o que é disputa contínua entre jogadores: a Liga da semana da arena (por XP), os rankings da galera (entre amigos, por pontos), as escadas e a pirâmide de desafio, os pontos corridos (todos contra todos) e os desafios rápidos com placar confirmado pelo outro lado. Boa parte vive nos segmentos "Ranking" e "Desafios" da aba Torneios.

### 07.1 Torneios (aba) · segmentos "Desafios" e "Ranking"
![Torneios · Desafios](07-rankings/00-torneios-segmento-desafios.jpg)

- **Rota técnica:** `Challenges` (`segment`: 'challenges' ou 'ranking'; opcional `challengeId`, `rankingTab`)
- **Como se chega:** aba "Torneios" da barra de baixo, tocando em "Desafios" ou "Ranking" na cápsula de segmentos; o número vermelho em "Desafios" ("2") conta o que espera resposta. "Placar pra você confirmar" e "Liga da semana" no segmento Seus também levam para cá.
- **O que aparece (de cima para baixo):** mesmo topo da aba (título "Torneios", lupa, "+ Criar", cápsula "Seus · Torneios · Ligas · Ranking · Desafios", seletor de esporte). No segmento **Desafios**, seções com título em maiúsculas e um contador vermelho:
  - "RECEBIDOS 1": card de vidro com a origem ("Ranking Galera de quinta · duplas", ícone de raio) e a pílula do esporte; duas duplas frente a frente com avatares sobrepostos ("Você e Marina" vs "Gustavo e Diego"); a mensagem em itálico entre aspas ("Revanche de quinta? Terça às 19h, quadra 2 já reservada 😎"); dia, hora e arena com calendário; botões "Recusar" (vermelho translúcido) e "Aceitar" (ciano).
  - "PLACAR PARA CONFIRMAR 1": "Pedro lançou o placar · hoje", os dois lados com avatar e o placar enorme em Clash Display ("Você 4 × Pedro 6"), a faixa "Ao confirmar, vale no ranking Galera de quinta", botões "Contestar" (vidro) e "Confirmar placar" (ciano) e a regra "Sem resposta em 24 horas, o placar vale como lançado."
  - "ROLANDO": card com selo verde "Aceito" ("Você vs Thiago", "Beach tennis · 1 set", "sáb, 19 dez · 18:00 · Arena Pé na Areia") e botões "Editar" e "Registrar placar"; faixa de desafio enviado ("Você desafiou Júlia — Beach tennis · individual · esperando resposta", selo laranja "Enviado").
  - "FINALIZADOS": linhas com ícone do esporte, "Você × Rafael — qua, 16 dez · individual · 6-3 · 4-6 · 6-4" com selo verde "Vitória", e "Você e Marina × Lucas e Camila — dom, 13 dez · 5-6" com selo vermelho "Derrota".
  Barra de abas embaixo com "Torneios" aceso.
- **Toques:** "Aceitar"/"Recusar" respondem o desafio. "Confirmar placar" fecha o jogo (vale XP e ranking); "Contestar" abre a contestação. "Registrar placar" → Placar do desafio (07.11); "Editar" muda data/local. Card de desafio de ranking → Desafio do ranking (07.4). "+ Criar" → "Desafio" abre Desafio rápido (07.10).
- **Estados capturados:**
  - [Desafios, tela inteira rolada](07-rankings/00-torneios-segmento-desafios-inteira.jpg) — todas as seções, de Recebidos a Finalizados.
  - [segmento Ranking](07-rankings/00-torneios-segmento-ranking.jpg) — seletor "Beach tennis ▾", seletor de duas posições "Liga da semana | Meus rankings" com botão redondo de compartilhar, filtros "Arena Pé na Areia" (alfinete) e "Categoria C", a regra "Fecha amanhã às 0h · ordem pelo XP de jogo da semana na arena.", card "LENDA DA ARENA — Gustavo Mello — 34 jogos em 90 dias · Lenda desde 2 nov" (avatar com selo dourado de louros), a frase ciano "Você está em 3º de 10 · faltam 34 XP para o 2º" e a lista: medalha 1 amarela, 2 prata, 3 laranja e depois só número; avatar, nome, "6 jogos" e o XP numa pílula ("486 XP"). A linha da pessoa logada tem fundo ciano translúcido, borda ciano e a etiqueta "você".
  - [segmento Ranking, tela inteira](07-rankings/00-torneios-segmento-ranking-inteira.jpg) — lista completa (10 pessoas, até "Lucas Prado 60 XP") e o card de borda ciano "Como a liga da semana funciona" com cinco tópicos: conta o XP dos jogos da semana nesta arena, de segunda a domingo; cada grupo junta quem é da mesma categoria (sem categoria = Livre); empate: quem jogou mais, depois quem chegou primeiro ao total; os 3 primeiros de grupos com 3 ou mais pessoas ganham medalha; fecha segunda às 3h e zera.
- **Observações:** o segmento Ranking mostra a mesma coisa que a tela Ranking (07.2), só que dentro da aba.

### 07.2 Ranking (Liga da semana · Meus rankings)
![Ranking · Liga da semana](07-rankings/01-ranking-liga-da-semana.jpg)

- **Rota técnica:** `Ranking` (opcional `rankingId`, `joinCode`, `rankingTab`)
- **Como se chega:** só por aviso (push) e links; a mesma tela existe como o segmento Ranking da aba Torneios (07.1).
- **O que aparece (de cima para baixo):** voltar, título "RANKING" com "Liga da semana e rankings da galera, por esporte." e, à direita, um botão redondo ciano "+". Seletor "Beach tennis ▾". Seletor "Liga da semana | Meus rankings" e botão de compartilhar. O resto é igual ao segmento Ranking (07.1): filtros de arena e categoria, Lenda da arena, "Você está em 3º de 10 · faltam 34 XP para o 2º" e a lista por XP com a linha "você" em ciano.
- **Toques:** "+" → Criar ranking (07.9). Compartilhar → imagem do ranking para compartilhar. Filtros trocam arena e categoria. Linha → perfil do jogador.
- **Estados capturados:**
  - [tela inteira rolada](07-rankings/01-ranking-liga-da-semana-inteira.jpg) — lista completa e o quadro "Como a liga da semana funciona".
  - [Meus rankings](07-rankings/01-ranking-liga-da-semana-meus-rankings.jpg) — no lugar dos filtros, um seletor do ranking da galera ("Galera de quinta — mensal · agosto · 10 membros ▾", com ícone do esporte), botão de compartilhar e um botão redondo ciano de pessoas (abre o ranking completo); a lista é por pontos ("Marina Alves 31 pts", "Bruno Lima 27 pts" em ciano, "Gustavo Mello 24 pts"…). Pelo texto da tela, no fim vêm "Abrir ranking: participantes, torneios e ajustes" e "Recebeu um código? Entrar com código".

### 07.3 Ranking da galera (Galera de quinta)
![Galera de quinta](07-rankings/02-ranking-da-galera.jpg)

- **Rota técnica:** `RankingGroup` (`rankingId`)
- **Como se chega:** linha do ranking no segmento Seus ou em Meus rankings; "Abrir ranking"; Criar ranking (ao terminar); gaveta do Início.
- **O que aparece (de cima para baixo):** voltar, título "GALERA DE QUINTA" com "Ranking entre amigos · você organiza" e botão de compartilhar. Card de vidro com ícone do esporte num círculo azul-petróleo, "Beach tennis · mensal", "10 participantes", um "i" e o seletor "Ciclo Dezembro 2026 ▾". Abas "Ranking · Participantes · Torneios · Ajustes". Faixa "Escada de desafio — Abrir ou criar". A lista: posição num círculo (1 amarelo, 2 branco, 3 laranja, depois cinza), avatar, nome, "13 jogos" e os pontos grandes em Clash Display à direita ("31 pts"); a linha "Bruno Lima · você" em ciano translúcido com borda ciano.
- **Toques:** "Ciclo" troca o mês. Abas trocam para participantes, torneios que contam e ajustes (só quem organiza). "Escada de desafio" → Escadas (07.5). "Desafiar" → Desafiar no ranking (07.3b). "Contar pontos" → Contar pontos (07.7; para quem não é admin o botão é "Solicitar pontos"). "Recusar"/"Contar" num pedido de contagem respondem o pedido. Linha de desafio → Desafio do ranking (07.4). Compartilhar → imagem do ranking.
- **Estados capturados:**
  - [tela inteira rolada](07-rankings/02-ranking-da-galera-inteira.jpg) — abaixo da lista: card "PEDIDOS DE CONTAGEM · 1" com "só admins veem", "Torneio · Rei da Quadra de Domingo — dom, 20/12 · pedido por Gustavo" e botões "Recusar"/"Contar"; card "DESAFIOS ROLANDO" com três linhas de raio ("Você e Marina × Gustavo e Diego — esperando resposta", "Você × Thiago — aceito · falta o placar", "Você × Pedro — placar para confirmar"); dois botões lado a lado "Desafiar" (ciano, raio) e "+ Contar pontos" (vidro); e a nota "Desafiar: só gente do ranking, e vale quando o placar for confirmado. Contar pontos: torneio de fora que teve gente do ranking. Para participantes, o botão é Solicitar pontos."

#### 07.3b Desafiar no ranking
![Desafiar no ranking](07-rankings/03-desafiar-no-ranking.jpg)

- **Rota técnica:** `RankingChallenge` (`ranking`)
- **Como se chega:** botão "Desafiar" no ranking da galera (07.3).
- **O que aparece (de cima para baixo):** voltar, título "DESAFIAR NO RANKING" e, em cinza, "Só com quem está no Galera de quinta". Card com borda ciano e fundo verde-petróleo, ícone de medalha: "Galera de quinta · beach tennis — vencedor +3 · perdedor +1 · vale quando o placar for confirmado". Card de vidro "SUA DUPLA" (à direita, "toque em 1"): grade de avatares redondos com o primeiro nome embaixo — Marina, Gustavo, Thiago, Camila, Diego, Pedro, Júlia, Rafael, Lucas (todo mundo do ranking). Card "CONTRA" (à direita, "toque em 2") com a mesma grade, para escolher a dupla adversária. Botão largo fixo no rodapé, cinza apagado, "Desafiar" (acende quando a dupla e os dois adversários estão escolhidos).
- **Toques:** tocar um avatar em "Sua dupla" escolhe o parceiro; tocar dois em "Contra" escolhe os adversários; "Desafiar" manda o desafio, que aparece em "Desafios rolando" no ranking e no segmento Desafios.
- **Estados capturados:**
  - [com o ranking](07-rankings/03-desafiar-no-ranking.jpg) — a Galera de quinta, com as duas grades.
  - [vazio](07-rankings/03-desafiar-no-ranking-vazio.jpg) — ranking sem ninguém para desafiar: só o título "DESAFIAR NO RANKING", um ícone ciano de pessoas num círculo verde-petróleo, "Ninguém pra desafiar ainda" e "Convide a galera pro ranking: o desafio daqui só vale com quem está nele."
- **Observações:** os avatares aparecem como círculos vazios no teste.

### 07.4 Desafio do ranking
![Desafio do ranking](07-rankings/04-desafio-do-ranking.jpg)

- **Rota técnica:** `RankingChallengeDetail` (`challenge`)
- **Como se chega:** linha de "DESAFIOS ROLANDO" no ranking da galera (07.3) ou card de desafio no segmento Desafios.
- **O que aparece (de cima para baixo):** voltar, "DESAFIO DO RANKING" e o nome do ranking. Faixa com borda ciano e ícone de medalha: "Galera de quinta · beach tennis — desafio do ranking · vencedor +3 · perdedor +1". Card dos dois lados ("Thiago × Você", avatares brancos) com "sáb, 19 dez · 18:00 · Arena Pé na Areia". **Linha do tempo vertical do desafio** em cinco passos numerados, ligados por uma linha: "1 Convite — você desafiou Thiago no Galera de quinta", "2 Marcado — Thiago aceitou", "3 Placar — quem jogou lança o placar", "4 Confirmação — o outro lado confirma", "5 Pontos no ranking — entram sozinhos". Os passos feitos ficam em círculo ciano cheio, o passo atual com anel ciano e os próximos em cinza. Nota: "Desafio feito dentro do ranking vale sozinho: não precisa de aprovação dos admins." Botão fixo ciano "Registrar placar".
- **Toques:** "Registrar placar" → Placar do desafio (07.11).
- **Estados capturados:**
  - [placar para confirmar](07-rankings/04-desafio-do-ranking-confirmar.jpg) — "Pedro × Você", "hoje, 10:00"; passos 1 a 3 cheios e o 4 "Confirmação" com anel (atual); embaixo dois botões: "Contestar" (vidro) e "Confirmar placar" (ciano).
- **Observações:** no estado "confirmar", o placar lançado (6-4 nos dados do teste) não aparece na tela; vale conferir se o app deveria mostrá-lo.

### 07.5 Escadas (lista e escada da galera)
![Escada da Galera de quinta](07-rankings/05-escadas.jpg)

- **Rota técnica:** `Ladder` (`ladderId`; sem ele mostra a lista; `model: 'pyramid'` para a pirâmide)
- **Como se chega:** menu Tudo "Escadas"; faixa "Escada de desafio" no ranking da galera; card de ranking no perfil da arena.
- **O que aparece (de cima para baixo):** voltar, título "ESCADA DA GALERA DE QUI…" (cortado) e "Você está em 4º de 8". Regras numa linha: "desafie até 3 acima · 7 dias para jogar · 3 dias de descanso depois de jogar". "A ESCADA": uma coluna de cards de vidro, um degrau por pessoa, com a posição grande em Clash Display à esquerda ("1º"…"8º"), avatar e nome, e o estado embaixo do nome: "Essa pessoa acabou de jogar e está protegida por uns dias." (Marina, 1º), "Essa pessoa já tem um desafio aberto." (Gustavo, 2º), "Em desafio" (Diego, 5º). Quem pode ser desafiado tem o botão ciano "Desafiar" (Thiago, 3º). A linha da pessoa logada ("Bruno — Você", 4º) tem borda ciano.
- **Toques:** "Desafiar" cria o desafio contra aquela pessoa. Nos desafios abertos, "Venceu Diego"/"Venceu Gustavo" lançam o resultado.
- **Estados capturados:**
  - [tela inteira rolada](07-rankings/05-escadas-inteira.jpg) — abaixo da escada: "DESAFIOS ABERTOS" (card "Diego desafiou Gustavo — Joguem até qui, 24 dez" com os botões "Venceu Diego" e "Venceu Gustavo") e "ÚLTIMOS RESULTADOS" ("Thiago venceu Bruno e subiu", "Marina venceu Gustavo", "Camila venceu Diego por W.O. e subiu", "Bruno venceu Gustavo e subiu").
  - [lista de rankings](07-rankings/05-escadas-lista.jpg) — título "RANKINGS" e duas pílulas de vidro: "Escada da Galera de quinta · Escada · 4º de 8" e "Pontos corridos de dezembro · Masculino C · …" (cada uma abre a escada ou os pontos corridos, 07.6).
  - [pirâmide da arena](07-rankings/05-escadas-piramide-da-arena.jpg) — ver 07.5b.

#### 07.5b Pirâmide (Pirâmide Pé na Areia · Mista)
![Pirâmide](07-rankings/05-escadas-piramide-da-arena.jpg)

- **Rota técnica:** `Ladder` (`ladderId`, `model: 'pyramid'`)
- **Como se chega:** linha "Pirâmide Pé na Areia · Mista" em "RANKINGS DA ARENA" no perfil da arena (botão "Entrar") ou na lista de escadas.
- **O que aparece (de cima para baixo):** voltar, "PIRÂMIDE PÉ NA AREIA…" com "Arena Pé na Areia" e compartilhar. "De 1 dez a 28 fev · Inscrição aberta · 5 vagas" em negrito; a regra "Pirâmide: você desafia quem está à sua esquerda na mesma fileira ou qualquer um da fileira de cima. Quem desafia e vence troca de lugar com o desafiado."; "7 dias para jogar · 3 dias de descanso depois de jogar · 21 dias sem jogar desce 1". Botão ciano "Entrar na escada". "A PIRÂMIDE": blocos de vidro empilhados em forma de pirâmide, centralizados — 1 bloco no topo (1º Pedro), 2 na segunda fileira (2º Gustavo "Em desafio", 3º Ana "Descansando"), 3 na terceira (4º Marina, 5º Thiago "Em desafio", 6º Júlia) e 4 na base (7º Diego, 8º Camila, 9º Lucas, 10º Rafael). Cada bloco tem a posição em Clash Display em cima, avatar redondo branco no meio e o nome embaixo, com o estado em cinza quando houver.
- **Toques:** "Entrar na escada" inscreve a pessoa (ela entra na base). Compartilhar → imagem da pirâmide. Quando a pessoa está na pirâmide, os blocos que ela pode desafiar ganham o botão de desafiar.
- **Estados capturados:**
  - [tela inteira rolada](07-rankings/05-escadas-piramide-da-arena-inteira.jpg) — abaixo da pirâmide: "DESAFIOS ABERTOS" ("Thiago desafiou Gustavo — Placar lançado, esperando a confirmação") e "ÚLTIMOS RESULTADOS" ("Gustavo venceu Ana", "Marina venceu Júlia").

### 07.6 Pontos corridos (todos contra todos)
![Pontos corridos](07-rankings/06-pontos-corridos.jpg)

- **Rota técnica:** `RoundRobin` (`roundRobinId`)
- **Como se chega:** lista de escadas (07.5) ou "RANKINGS DA ARENA" no perfil da arena ("Pontos corridos de dezembro · Masculino C").
- **O que aparece (de cima para baixo):** voltar, "PONTOS CORRIDOS DE…" (cortado; nome completo "Pontos corridos de dezembro · Masculino C") com "Você está em 4º de 6" e compartilhar. "De 23 nov a 27 dez", "Todos contra todos: cada um joga contra todos os outros." e "Vitória vale 3, derrota 1 e W.O. 0 · 1 set · sem vantagem". "SEUS JOGOS": card com borda ciano "Rodada 4" com os dois nomes um embaixo do outro e os games à direita em Clash Display ("Thiago 4 / Bruno 6"), o aviso "O outro lado lançou este placar. Confira: sem resposta em 24 horas, ele vale." e os botões "Confirmar placar" (ciano) e "Contestar" (vermelho). Sanfona "Próximos jogos · 1 ▾". "RODADA 4 DE 5 · ATÉ DOM, 20 DEZ": cards dos outros jogos da rodada ("Diego 3 / Gustavo 6"; "Rafael / Pedro — Ainda não jogaram").
- **Toques:** "Confirmar placar"/"Contestar" respondem o placar. "Próximos jogos" abre os jogos que faltam. Cada rodada anterior abre e mostra os jogos.
- **Estados capturados:**
  - [tela inteira rolada](07-rankings/06-pontos-corridos-inteira.jpg) — mostra a "TABELA": linhas com a posição em Clash Display ("1º"…"6º"), avatar, nome, a linha de números "3V 0D · sets +3 · games +8" e os pontos à direita ("9 pts"); a linha do Bruno (4º, 7 pts) com borda ciano. No fim, "RODADAS ANTERIORES" em sanfonas: "Rodada 3 · 7–13 dez", "Rodada 2 · 30 nov–6 dez", "Rodada 1 · 23–29 nov".

### 07.7 Contar pontos · Solicitar pontos
![Contar pontos](07-rankings/07-contar-pontos.jpg)

- **Rota técnica:** `RankingPoints` (`ranking`, `mode`)
- **Como se chega:** botão "Contar pontos" no ranking da galera (07.3) para admin; "Solicitar pontos" para participante.
- **O que aparece (de cima para baixo):** voltar e "CONTAR PONTOS" com "Você é admin: conta direto". Faixa de borda ciano com medalha: "Galera de quinta · beach tennis — só torneio de beach tennis com gente do ranking". Seletor "Torneio | Desafio". Card "SEUS TORNEIOS RECENTES" com opções de rádio: "Super 8 do Feriado — qui, 10/12 · Pedro 1º · você 3º · Júlia 4º · Lucas 5º · Marina 6º · Diego 7º · Rafael 8º" (marcada, ciano); as que não podem ser escolhidas aparecem apagadas com o motivo ("Rei da Quadra de Domingo — pedido já enviado", "Super 8 da Quinta — já conta neste ranking"). Card "SE CONTAR, ENTRA ASSIM": "Pedro +5 · Você +3 · Júlia +3 · Lucas +2 · Marina +2 · Diego +2 · Rafael +2" e "Pela pontuação do ranking; só quem está no ranking soma." Botão fixo ciano "Contar no ranking".
- **Toques:** opção de torneio marca qual contar (a prévia dos pontos muda). "Desafio" troca para escolher um desafio. O botão conta na hora (admin) ou manda o pedido aos admins (participante).
- **Estados capturados:**
  - [Solicitar pontos](07-rankings/07-solicitar-pontos.jpg) — mesmo formato para quem não é admin, na "Liga do Ibirapuera": subtítulo "Os admins aprovam antes de contar", três torneios disponíveis ("Rei da Quadra de Domingo" marcado), prévia "Você +4 · Marina +3 · Lucas +3 · Camila +2 · Júlia +2" e botão "Solicitar aos admins".

### 07.8 Convite de ranking
![Convite de ranking](07-rankings/08-convite-de-ranking.jpg)

- **Rota técnica:** `RankingInvite` (`joinCode`, ex.: B41D9E)
- **Como se chega:** pelo link de convite de ranking (/r/CÓDIGO) ou "Entrar com código" em Meus rankings.
- **O que aparece (de cima para baixo):** "X", "CONVITE" e "Código B41D9E". Avatar de quem convidou e "Camila te chamou para o ranking". Card de vidro: ícone do esporte num quadrado azul-petróleo, "Rei da Areia · Pinheiros — Beach tennis · ranking entre amigos", cinco bolinhas brancas sobrepostas e "5 participantes"; tabela de regras ("Ciclo: Mensal · zera todo dia 1º", "Pontua: Desafio +3 quem vence, +1 quem perde · torneios da galera até +5", "Privacidade: O pódio aparece no perfil"); "AGORA EM DEZEMBRO" com o top 3 ("1 Camila Reis 28 pts", "2 Ana Beatriz 25 pts", "3 Júlia Castro 21 pts"). Três linhas com ícones ciano: "Você entra zerado e já soma no ciclo que está rolando.", "Seus desafios e torneios de beach tennis com a galera passam a contar aqui.", "Dá para sair quando quiser, nos ajustes do ranking." Botões "Recusar" (vidro) e "Entrar no ranking" (ciano).
- **Toques:** "Entrar no ranking" entra e abre o ranking da galera; "Recusar"/"X" fecham.

### 07.9 Criar ranking
![Criar ranking](07-rankings/09-criar-ranking.jpg)

- **Rota técnica:** `CreateRanking` (opcional `chatRoom`)
- **Como se chega:** "+" na tela Ranking (07.2); "+ Criar" → "Ranking" na aba Torneios.
- **O que aparece (de cima para baixo):** voltar, "CRIAR RANKING" e "Tudo numa tela; dá para mudar depois". Card "O BÁSICO": "Nome" (exemplo "Ex.: Galera da terça") com sugestões em pílulas tracejadas ("Galera da semana", "Rei e rainha da quadra", "Turma da Pé na Areia"); "Esporte" ("Beach tennis ▾", "Os pontos vêm dos jogos desse esporte; ele não muda depois."). Card "GALERA · 1 COM VOCÊ" com o link "Todos": "Jogaram beach tennis com você" e uma grade de avatares para tocar (Marina, Gustavo, Diego, Camila, Pedro), busca "Buscar no Velloo" e botão "Convidar" (WhatsApp). Botão fixo ciano "Criar ranking" com o resumo embaixo ("beach tennis · 1 jogador · mensal").
- **Toques:** sugestões preenchem o nome. Avatar marca/desmarca a pessoa. "Convidar" abre o WhatsApp com o convite. "Criar ranking" cria e abre o ranking da galera (07.3).
- **Estados capturados:**
  - [tela inteira rolada](07-rankings/09-criar-ranking-inteira.jpg) — o resto do formulário: "PONTUAÇÃO · padrão do Velloo" com três cartões marcáveis "Torneios (da galera)", "Desafios (entre participantes)" e "Jogos registrados (com placar)"; "Torneios · pontos por colocação" com "−/+" ("1º lugar +5", "2º lugar +4", "3º e 4º +3", "5º ao 8º +2", "Participou +0"); "Desafios dentro do ranking" ("Vencedor +3", "Perdedor +1") com três passos numerados de como funciona; "Formatos de torneio que contam" com interruptores ("Todos os formatos", "Super 8 / Super X", "Todos contra todos" e "Mata-mata" ligados com "Peso ×1", "Mexicano", "Rei da quadra / King of the Court", "Escada de desafio"); "+ Contar torneio de fora" ("Participantes pedem, admins aprovam ▾"); "TORNEIOS NO RANKING · Criar torneio" com caixas de marcar ("Super 8 da Quinta", "Rei da Quadra de Domingo", "Super 8 do Feriado"); "CICLO E ACESSO" ("Ciclo: Mensal ▾", "Quem entra: Link aberto ▾") e o interruptor "Aparecer nos perfis".

### 07.10 Desafio rápido
![Desafio rápido](07-rankings/10-desafio-rapido.jpg)

- **Rota técnica:** `QuickChallenge` (opcional `sport`, `opponent`)
- **Como se chega:** "+ Criar" → "Desafio" na aba Torneios; "Desafiar {nome}" no perfil de alguém; chat; menu Tudo "Desafio rápido".
- **O que aparece (de cima para baixo):** voltar e "DESAFIO RÁPIDO". Seletor "Individual | Duplas". "Esporte" ("Beach Tennis ▾"). "Quem joga": card "Você — Beach Tennis Iniciante". Divisória "CONTRA". Caixa tracejada ciano "+ Escolher o adversário". Busca "Pesquisar jogador" e botão ciano "Convidar" (compartilhar). Card "Formato · beach tennis" com a etiqueta "muda com o esporte": "Quantos sets" em pílulas ("1 set" marcado em ciano, "Melhor de 3", "Melhor de 5") e "Sets a 6 games · sem vantagem · tie-break no 6-6". "Mensagem (opcional)". Botão fixo ciano "Enviar desafio".
- **Toques:** "Individual/Duplas" muda os lugares. "Escolher o adversário"/busca escolhe quem desafiar; "Convidar" manda o link para quem não tem o app. Pílulas de sets mudam o formato. "Enviar desafio" envia (a outra pessoa recebe em Torneios › Desafios › Recebidos).
- **Estados capturados:**
  - [Duplas](07-rankings/10-desafio-rapido-duplas.jpg) — "Você" ganha a etiqueta "Sua dupla abaixo", aparece "+ Adicionar a sua dupla" (tracejado ciano) e, depois de "CONTRA", duas caixas tracejadas cinza "Adicionar o adversário" e "Adicionar o segundo adversário".
  - [tela inteira rolada](07-rankings/10-desafio-rapido-inteira.jpg) — campo de mensagem com o exemplo "Bora jogar? 🏖️🎾" e o card de borda ciano "Como funciona" com três passos: "Você envia e quem você desafiar aceita ou recusa."; "Depois do jogo, qualquer um lança o placar em Torneios › Desafios."; "O outro lado confirma e o jogo vale XP no seu nível de beach tennis. Sem resposta em 24 horas, vale como lançado."

### 07.11 Placar do desafio
![Placar do desafio](07-rankings/11-placar-do-desafio.jpg)

- **Rota técnica:** `ChallengeScore` (`challenge`)
- **Como se chega:** "Registrar placar" num desafio Rolando (segmento Desafios) ou no Desafio do ranking (07.4).
- **O que aparece (de cima para baixo):** voltar, "PLACAR DO DESAFIO" e a pílula do esporte "BT". Card com calendário "sáb, 19 dez · Arena Pé na Areia — 1 set · sem vantagem". Card do placar: coluna "SET 1" à direita; uma linha por lado com avatar e nome ("Você", "Thiago") e uma caixa quadrada escura com um traço ("—") onde vão os games; "Os games de cada lado no set." Nota: "Thiago recebe o placar para confirmar. Se ninguém contestar em 24 horas, ele vale como lançado." Botão fixo ciano "Registrar placar".
- **Toques:** cada caixa abre o teclado/seletor de games. Em melhor de 3/5 aparecem mais colunas de set. "Registrar placar" envia o placar para o outro lado confirmar e abre o Fim de jogo (07.12).

### 07.12 Fim de jogo (depois do desafio)
![Fim de jogo](07-rankings/12-fim-do-desafio-depois-da-comemoracao.jpg)

- **Rota técnica:** `PostGame` (`won`, `myScore`, `opponentScore`, `opponent`, `myPartner`…)
- **Como se chega:** depois de registrar ou confirmar o placar de um desafio rápido.
- **O que aparece (de cima para baixo):** "X" e "FIM DE JOGO". Troféu ciano num círculo e "Vitória!" em ciano. Placar: avatares da dupla em ciano "Você e Marina", uma caixa escura com "2 × 1" em Clash Display e os avatares cinza "Diego e Pedro". Pílula "Beach tennis". Card ciano translúcido "XP GANHO NO BEACH TENNIS +25" (número enorme). Dois cards menores: "Nível no beach tennis — Spinner" (com anel roxo de progresso; pelo texto da tela, "1265 de 2000 para Kicker") e "Sequência — 12 semanas" (chama ciano; "Esta semana já contou"). Botões: "Publicar com a foto da galera" (ciano, câmera), "Compartilhar" (contornado) e o link "Voltar ao início".
- **Toques:** "Publicar com a foto da galera" abre a câmera para a foto de reação. "Compartilhar" gera a imagem do resultado. "Voltar ao início"/"X" vão para o Início.
- **Estados capturados:**
  - [com a comemoração de meta por cima](07-rankings/12-fim-do-desafio.jpg) — ao abrir, quando o jogo fecha uma meta da semana, sobe por cima um card escuro com confetes coloridos: "META BATIDA", um anel verde-limão grande com "4h em quadra", "4 horas em quadra esta semana!", "Falta 353 kcal para fechar todas.", três mini-anéis ("tempo · ok" verde, "jogos · ok" ciano, "kcal · 86%" coral) e os botões "Compartilhar no story" (ciano) e "Fechar". A tela de Fim de jogo fica escurecida atrás.
- **Observações:** só o caso de vitória foi capturado.

---

## 08 · Registrar jogo

Tudo o que acontece entre "vou jogar" e "o jogo está no meu perfil": começar a contar o tempo, registrar à mão (jogo, treino, torneio), os jogos que chegaram do relógio, o resumo com batimentos e golpes, e as marcações que os amigos fazem (confirmar, repostar, corrigir o placar). É o caminho que gera os posts e os stickers do relógio.

**Visual comum:** fundo "Vidro" (azul-marinho quase preto no alto, clareando para um cinza-bege desfocado de quadra embaixo), cabeçalho com botão redondo de contorno fino ("×" ou "<") e título em maiúsculas brancas, botões principais em pílula ciano #4FD4E3 com texto escuro, secundários em pílula de contorno. Nenhuma destas telas mostra a barra de abas de baixo.

### 08.1 Novo jogo
![Novo jogo](08-registrar-jogo/01-novo-jogo.jpg)

- **Rota técnica:** `RegisterStart` (`sport` opcional)
- **Como se chega:** Início → pílula "Registrar" (quando não há jogo rolando, reserva pendente nem jogo do relógio esperando).
- **O que aparece (de cima para baixo):** fundo azul-marinho liso (sem foto). "×" e título "NOVO JOGO". Quatro chips de esporte: "Beach Tennis", "Padel", "Tênis", "Pickleball" — o escolhido fica com fundo petróleo e borda ciano. No meio, um "radar": três círculos concêntricos finos em volta de um ícone de relógio de pulso cinza. Card escuro de contorno com duas linhas: pino de mapa + "Arena" / "Arena Pé na Areia · pela sua localização" (com ">") e bonequinho + "Dupla e adversários" / "Marcar no fim do jogo". Embaixo, botão redondo grande ciano com ▶ e "Iniciar" (anel escuro em volta). Rodapé: lápis + "Registrar manualmente" (branco, em destaque) | câmera + "Postar foto" (cinza).
- **Toques:** chips trocam o esporte; a linha da arena abre a escolha de arena; "Iniciar" começa a contar o jogo (abre 08.2; se o relógio não está conectado pergunta antes "Jogo ou treino?"); "Registrar manualmente" abre o registro de uma tela (08.3) para jogo que já aconteceu; "Postar foto" abre 08.11; "×" fecha.
- **Estados capturados:**
  - [Beach Tennis](08-registrar-jogo/01-novo-jogo.jpg) — esporte padrão.
  - [Padel](08-registrar-jogo/01-novo-jogo-padel.jpg) — só muda o chip aceso; o resto é igual.

### 08.2 Jogo rolando (contando no celular)
![Jogo rolando](08-registrar-jogo/02-jogo-rolando.jpg)

- **Rota técnica:** `GameLive` (`sport: 'Beach Tennis'`, `place: Arena Pé na Areia`, `startedAt`)
- **Como se chega:** "Iniciar" em Novo jogo, ou a pílula do Início enquanto um jogo está rolando.
- **O que aparece (de cima para baixo):** fundo azul-marinho liso. Botão redondo "⌄" no canto (minimiza e volta ao app). Bolinha branca + "Contando no celular". "Beach Tennis · Arena Pé na Areia" em branco. Cronômetro gigante "38:16" (números largos, Clash Display) e "em quadra" embaixo. Frase cinza: "O celular conta o tempo e o jogo salva igual, só sem batimento." Embaixo, dois botões redondos: "Pausar" (contorno, ícone ‖) e "Finalizar" (branco cheio, ícone ■).
- **Toques:** "Pausar" vira "Retomar"; "Finalizar" pergunta "Finalizar o jogo?" e abre o registro (08.3) já com o tempo e a arena preenchidos, faltando placar e parceiros.
- **Observações:** esta é a versão sem relógio. Com relógio conectado a mesma tela mostra batimento, calorias e intensidade ao vivo, e "Pausar/Finalizar" valem aqui e no relógio (não capturado).

### 08.3 Registrar jogo (aba Jogo)
![Registrar jogo](08-registrar-jogo/03-registrar-jogo.jpg)

- **Rota técnica:** `RegisterGame` (`mode: 'jogo'`)
- **Como se chega:** Novo jogo → "Registrar manualmente"; "Finalizar" do jogo rolando; Tudo → "Registrar"; "Editar jogo".
- **O que aparece (de cima para baixo):** "×" e um seletor de três abas em pílula: "Jogo" (branca, ativa) · "Treino" · "Torneio". Título editável "Jogo de fim de tarde" com lápis e linha embaixo. **Prévia do card do post:** vidro claro sobre a ilustração de quadra de areia (linhas azuis) — ícone de bola + "Jogo", chip cinza "Jogo" à direita, "1h30" grande + "em quadra", linha, "Moderado" em negrito e o botão "⌄". Linha cinza "Agora há pouco · 18:00 às 19:30" + link ciano "foi outro dia?". Dois botões-card lado a lado: "Puxar do relógio / 3 jogos esperando" (borda ciano, ícone de relógio com ponto ciano de aviso) e "Adicionar foto / até 10 no post" (câmera). Painel grande de vidro cinza com: chips com seta "Beach Tennis ▾", "1h30 ▾", "Arena…" (rola de lado); "Como foi a intensidade?" / "você escolhe" com régua em degradê azul → ciano → laranja → vermelho e a bolinha branca em "Moderado" (rótulos "Leve · Moderado · Moderado-alto · Intenso"); "Com quem?" com duas fileiras de círculos — "Sua dupla": Marina, Pedro, Camila, "+ Buscar" (quadrado tracejado) — e "Adversários": Gustavo, Diego, Camila, "+ Buscar"; frase "Um contra é simples; dois, dupla. Quem você marcar recebe para confirmar."; botão tracejado "Placar" (ícone de placar, texto ciano); "Casual ou competitivo?" com seletor "Casual" (ativo) / "Competitivo"; "+ comentário" (ciano); "Quem vê": "Todo mundo" (ativo) · "Seguidores" · "Só eu". Rodapé fixo: "Publicar e criar stick…" (ciano, texto cortado) e "Só publicar" (contorno).
- **Toques:** abas trocam o tipo; o lápis renomeia; "⌄" abre a prévia do card; "foi outro dia?" muda data/hora; "Puxar do relógio" abre os jogos do relógio (08.7) para preencher com eles; "Adicionar foto" abre a galeria; tocar num círculo marca a pessoa; "Buscar" procura perfis; "Placar" abre o lançamento de sets; "Publicar e criar sticker" publica e abre a tela de compartilhar (área 14); "Só publicar" publica e vai para "Publicado!".
- **Estados capturados:**
  - [Topo](08-registrar-jogo/03-registrar-jogo.jpg)
  - [Tela inteira rolada](08-registrar-jogo/03-registrar-jogo-inteira.jpg) — mostra adversários, Placar, Casual/Competitivo, comentário e Quem vê.
- **Observações:** o texto do botão principal sai cortado ("Publicar e criar stick…") na largura do iPhone de 393 pt.

### 08.4 Registrar treino (aba Treino)
![Registrar treino](08-registrar-jogo/04-registrar-treino.jpg)

- **Rota técnica:** `RegisterGame` (`mode: 'treino'`)
- **Como se chega:** aba "Treino" do registro; "Finalizar" de um jogo marcado como treino.
- **O que aparece (de cima para baixo):** mesma estrutura do 08.3, com a aba "Treino" ativa. Título "Treino de fim de tarde". Prévia: ícone de relógio + "Treino", chip "Treino", "1h em quadra", "Moderado". "Agora há pouco · 18:30 às 19:30 · foi outro dia?". Mesmos botões "Puxar do relógio" e "Adicionar foto". No painel: chips "Beach Tennis ▾", "1h ▾", "Arena P…"; **"Foco do treino"** / "opcional · muda com o esporte" com chips escuros "Saque", "Voleio", "Smash", "Devolução", "Lob", "Defesa", "Físico", "Jogo livre"; régua de intensidade em "Moderado"; **"Com professor?"** / "opcional · vira aula" com um quadrado tracejado "+ Professor"; **"Quem treinou com você?"** com uma fileira só (Marina, Gustavo, Diego, Camila, Pedro) e a frase "Treino não tem lados nem "contra". Quem você marcar recebe para confirmar."; "+ comentário"; "Quem vê"; nota cinza "Treino não conta no ranking. Conta para hábito, metas da semana e recordes." Rodapé igual.
- **Toques:** chips do foco ligam/desligam (podem ser vários); "+ Professor" escolhe o professor e transforma o treino em aula.
- **Estados capturados:**
  - [Topo](08-registrar-jogo/04-registrar-treino.jpg)
  - [Tela inteira rolada](08-registrar-jogo/04-registrar-treino-inteira.jpg)
- **Observações:** treino não tem placar nem "Casual/Competitivo".

### 08.5 Registrar torneio (aba Torneio)
![Registrar torneio](08-registrar-jogo/05-registrar-torneio.jpg)

- **Rota técnica:** `RegisterGame` (`mode: 'torneio'`)
- **Como se chega:** aba "Torneio" do registro.
- **O que aparece (de cima para baixo):** abas com "Torneio" ativa (sem título editável). Prévia do card em vidro claro sobre a areia: chip "🏆 7º LUGAR" (contorno petróleo), à direita "BT · TORNEIO", círculo do avatar, "Rápido Super 8 · BT individual" em negrito, "Bruno · Categoria · sex, 27 nov", linha e "3 vitórias • −3 saldo". Painel: chips "Beach Tennis ▾" e "Arena Pé na Areia"; **"Qual torneio?"** — lista em card: "Rápido Super 8 · BT individual / Categoria · sex, 27 nov · do Velloo" (troféu em quadrado amarelo, rádio ciano marcado), "K15 Equipes · BT / Equipes Livre · qui, 26 nov · do Velloo", "Placar do jogador · BT / Livre · qui, 26 nov · do Velloo" (troféus cinza, rádio vazio), link ciano "Ver mais 7 torneios" e "+ Outro torneio / de fora do Velloo"; **"Colocação"** / "veio do torneio" com seletor "Campeão · Vice · 3º · Participei" ("Participei" aceso); **"Sua dupla"**: "Sem dupla na inscrição."; nota "Torneio do Velloo: colocação, dupla e placares vêm da mesa de resultados. Você só confere."; botão tracejado "📷 Adicionar foto do pódio" (ciano); "+ comentário"; "Quem vê". Rodapé igual.
- **Toques:** escolher um torneio do Velloo preenche colocação, dupla e placares sozinho; "Outro torneio" abre os campos para um torneio de fora; "Adicionar foto do pódio" abre a galeria.
- **Estados capturados:**
  - [Topo](08-registrar-jogo/05-registrar-torneio.jpg)
  - [Tela inteira rolada](08-registrar-jogo/05-registrar-torneio-inteira.jpg)
- **Observações:** o chip diz "7º LUGAR" enquanto o seletor de colocação marca "Participei" (dado de teste).

### 08.6 Registrar aula
![Registrar aula](08-registrar-jogo/06-registrar-aula.jpg)

- **Rota técnica:** `RegisterGame` (`mode: 'aula'`)
- **Como se chega:** aviso de fim de aula da turma (push) ou momento "Fim da aula" do Início.
- **O que aparece (de cima para baixo):** no app, aula é um **treino com professor**: abre a aba "Treino" (08.4) já ligada à aula do professor. Mesma estrutura do treino, com estas diferenças: o título vem "Treino com Rafael" (o nome do professor); a prévia mostra "Treino · 1h em quadra · Moderado" com o chip "Treino"; "Agora há pouco · 18:30 às 19:30 · foi outro dia?". Em **"Com professor?"** / "opcional · vira aula", o professor já vem marcado: avatar redondo com anel ciano e check ciano, "Rafael", ao lado do quadrado tracejado "+ Professor" (para trocar ou somar outro). O resto é igual ao treino: "Puxar do relógio · 3 jogos esperando" (com borda ciano e ponto ciano) e "Adicionar foto · até 10 no post"; chips "Beach Tennis ▾", "1h ▾", "Arena P…"; "Foco do treino" com os oito chips; régua de intensidade em "Moderado"; "Quem treinou com você?" (Marina, Gustavo, Diego, Camila, Pedro) e "Treino não tem lados nem "contra". Quem você marcar recebe para confirmar."; "+ comentário"; "Quem vê" com "Todo mundo" (ativo) · "Seguidores" · "Só eu"; nota "Treino não conta no ranking. Conta para hábito, metas da semana e recordes." Rodapé fixo: "Publicar e criar stick…" (ciano) e "Só publicar" (contorno).
- **Toques:** os mesmos do treino; tocar no Rafael desmarca o professor (vira treino comum).
- **Estados capturados:**
  - [Topo](08-registrar-jogo/06-registrar-aula.jpg) — até a régua de intensidade.
  - [Tela inteira rolada](08-registrar-jogo/06-registrar-aula-inteira.jpg) — com "Com professor?" (Rafael marcado), quem treinou, comentário e Quem vê.
- **Observações:** o post sai como treino com a aula do professor ligada; o avatar do Rafael aparece vazio no teste.

### 08.7 Jogos do relógio
![Jogos do relógio](08-registrar-jogo/07-jogos-do-relogio.jpg)

- **Rota técnica:** `WatchInbox`
- **Como se chega:** Registrar → "Puxar do relógio"; Tudo → "Jogos do relógio"; tela do jogo rolando.
- **O que aparece (de cima para baixo):** "<", título "JOGOS DO RELÓGIO" e subtítulo "Ficam aqui até você conferir". Card de vidro escuro: "3 de 10 espaços usados" + chip laranja de contorno "3 sem publicar"; barra de 10 tracinhos (3 laranja, 7 cinza); "O relógio guarda os últimos 10 jogos. Quando lotar, o mais antigo sai da caixa e fica só no histórico." Seção **HOJE** (card com duas linhas): ícone de raquete amarela num quadrado escuro + "Beach tennis · 17:05 · 1h22" / "146 bpm · 687 kcal · 412 golpes" / "braço da raquete" e botão **"Publicar" ciano cheio**; segunda linha "Beach tennis · 08:10 · 48 …" / "128 bpm · 351 kcal · 236 golpes" / "treino · braço da raquete" com "Publicar" de contorno. Seção **ONTEM**: "Beach tennis · 18:40 · 1h18" / "143 bpm · 498 kcal · 389 golpes" / "braço da raquete" + "Publicar". Dica cinza: "Jogo que não valeu? Arraste para a esquerda para apagar." Seção **RECENTES** (já saíram da caixa): "Qui, 17 dez · 20:30 · 1h18 / 143 bpm · 498 kcal" com botões "Editar post" e "Criar sticker" e chip verde "publicado"; "Qua, 16 dez · 19:20 · 33 min / 135 bpm · 241 kcal" com "Publicar" e chip cinza "sem post"; "Seg, 14 dez · 18:50 · 1h05 / 139 bpm · 455 kcal" com "Editar post", "Criar sticker" e "publicado". Rodapé: botão largo ciano "Publicar o jogo de hoje".
- **Toques:** "Publicar" abre o "Depois do jogo" (08.9) daquele jogo; arrastar a linha para a esquerda mostra "Apagar"; "Editar post" abre a edição do post; "Criar sticker" abre o compartilhar do jogo (área 14); tocar num recente publicado abre a publicação.
- **Estados capturados:**
  - [Topo](08-registrar-jogo/07-jogos-do-relogio.jpg)
  - [Tela inteira rolada](08-registrar-jogo/07-jogos-do-relogio-inteira.jpg) — mostra os RECENTES e o botão final.
- **Observações:** "braço da raquete" quer dizer que o relógio estava no braço que segura a raquete (é o que libera golpes e ofensividade). A duração do segundo jogo sai cortada ("48 …").

### 08.8 Resumo do relógio — "Foi jogo ou treino?"
![Resumo do relógio](08-registrar-jogo/08-resumo-do-relogio.jpg)

- **Rota técnica:** `GameSummary` (`source: 'watch'`, `sessionId`, `gameLogId`, `fresh: true`)
- **Como se chega:** aviso "Fim de jogo!" do relógio no Início ("CHEGOU DO RELÓGIO"), ou a pílula do Início quando há jogo do relógio esperando.
- **O que aparece (de cima para baixo):** folha escura que sobe por cima do Início (atrás, apagado, dá para ver o topo do Início com o logo "velloo" e os botões redondos). Alça cinza no topo. Miniatura da praia + "Jogo mais recente" / "Beach tennis · ontem, 18:40 – 19:58" e "×" redondo. Os quatro esportes em chips ("Beach Tennis" marcado, "Padel", "Tênis", "Pickleball"): vem o que o relógio marcou e dá para trocar. Campo com título editável "Beach tennis da noite · Arena Pé na Areia" (lápis). Campo "Descrição (opcional)". No jogo que acabou de chegar, balão branco "Salvou no relógio · a foto começa aqui" (não está na foto). Duas miniaturas lado a lado: a **foto padrão** (praia com rede, céu azul) com "1h18" grande, "512 kcal · 142 bpm" e "BT" no canto; e o quadrado petróleo com borda ciano "📷 Adicionar foto". "Foi jogo ou treino?" com seletor "Jogo" (ativo) / "Treino". "Quem jogou com você" — chips com bolinha de avatar: "Lucas ✓", "Gustavo ✓", "Camila ✓" (marcados: fundo petróleo, borda ciano e check ciano) e, desmarcados, "Marina", "Gustavo", "Diego", "Camila", "Pedro", "🔍 Buscar"; legenda "Sugeridos pelo jogo e por quem mais joga com você." "Quem vê": "Todos" (ativo) · "Seguidores" · "Somente você". "Detalhes no post" / "oculto = só você vê", começando a lista de chips tracejados ("512 kcal · oculto", "142 bpm · oculto" com ícone de olho riscado, e mais abaixo "Reset 9 s", "612 golpes"), e depois os botões "Agora não" e "Publicar" e a nota "Este jogo ainda não está no feed. Fechar guarda só no seu histórico." (essa parte final fica abaixo da dobra).
- **Toques:** "Adicionar foto" abre a galeria; tocar em outro esporte troca o esporte do jogo (título automático, quadra e stickers mudam junto); "Jogo/Treino" muda o tipo; chips marcam quem jogou; cada chip de "Detalhes no post" liga/oculta o dado no post (oculto = só você vê); "Publicar" posta o jogo; "Agora não"/"×" guarda só no histórico.
- **Estados capturados:**
  - [Folha aberta](08-registrar-jogo/08-resumo-do-relogio.jpg)
- **Observações:** o aviso "META BATIDA / 4h em quadra" **não** aparece nesta imagem (correto). Na lista de pessoas, "Gustavo" e "Camila" aparecem duas vezes (uma marcada, sugerida pelo jogo, e outra desmarcada, da lista de quem mais joga) — pode ser dado de teste com dois perfis de mesmo nome, mas vale conferir. A imagem vai até o começo de "Detalhes no post"; não há versão rolada até o fim da folha.

### 08.9 Depois do jogo (jogo salvo do relógio)
![Depois do jogo](08-registrar-jogo/09-depois-do-jogo-relogio.jpg)

- **Rota técnica:** `PostWorkout` (`sessionId`, `item` com o jogo do relógio: beach tennis, 78 min, braço da raquete)
- **Como se chega:** "Publicar" num jogo de Jogos do relógio (08.7); aviso do relógio no Início; convite do relógio ao terminar a atividade (Apple Watch, Wear OS, Garmin, Saúde/Health Connect).
- **O que aparece (de cima para baixo):** pílula de contorno com relógio "Jogo salvo do relógio" e "×" redondo. Título grande "Que jogo, Bruno!" e "Beach tennis · ontem, 18:40 às 19:58". **Card "SEU DESEMPENHO"** (vidro escuro), links ciano "calor do coração" e "ver tudo"; grade 3×2 de números grandes (Clash Display) com rótulo cinza embaixo: "1h18" branco / "em quadra"; "142" **coral-avermelhado** / "bpm médio"; "512" **verde-limão** / "kcal"; "72" **lilás** / "ofensividade"; "612" branco / "golpes"; "4.860" branco / "passos". Linha "Meta da semana" com 5 tracinhos (4 ciano, 1 cinza) e "4 de 5" em ciano. **"CARDS DO JOGO"** + "3 de 3" (ciano) e "Já no formato do post. Toque para escolher até 3; com foto, eles viram o card recolhido no topo dela." Carrossel de cards do relógio no formato do post: cada card é vidro claro sobre a quadra de areia com logo "velloo" e chip "Relógio"; os escolhidos têm **borda ciano grossa** e um selo ciano no alto com o número da ordem. O primeiro visível é **Ofensividade (C7)** com selo "3": raio + "Ofensividade", "72%" enorme + "ofensiva", "439 de 612 golpes acima do ombro", régua de 4 trechos "Defensiva · Equilibrada · **Ofensiva** · Ataque" com o trecho "Ofensiva" em roxo-azulado e a bolinha preta no fim dele. Espiando à direita, o card de **Batimentos (C3)** (coração vermelho, número grande, "pic…" e uma linha vermelha de gráfico).
  Passando o carrossel, vêm: **Batimentos** (selo 2) "142 bpm médio · pico 178 · 19 min em zona alta"; **Calorias (C5)** "512 kcal no jogo · 6,6 kcal por minuto"; **Resumo do jogo (C2)** "Tempo em quadra 1h18 · Calorias 512 kcal · FC média 142 bpm · FC máxima 178 bpm · Passos 4.860"; **Golpes no jogo (C9)** "612 golpes · 72% ofensivos · Ofensivos 72% · Neutros 12% · Defesa 16%"; **Movimento (C6)** "4.860 passos · 2,4 km em quadra"; **Contato no ar (C10)** "612 GOLPES · 72% acima do ombro · a mancha mais quente fica à direita, a 1,8 m do chão", com régua "1 m / 2 m", "ESQUERDA · VISTO DE TRÁS · DIREITA" e legenda "menos → mais contatos"; **Reset (C13)** "9 s reset médio · melhor 5 s · fôlego ótimo · 71 pontos medidos", eixo 0–70 e "Quanto tempo seu coração leva para voltar depois de cada ponto. Quanto menor, mais rápido você se recupera."; **Esforço (C4)** (selo 1) "83% do jogo entre a zona 3 e a 5 · Z1–Z2 leve 17% · Z3 moderada 59% · Z4–Z5 forte 24%".
  Depois do carrossel, **"SUAS FOTOS"** / "Da sua galeria, quantas quiser. Sem foto, o card cobre a quadra do esporte." e um quadro tracejado alto "📷 Adicionar". Rodapé fixo: "Usar nos stickers" (contorno, ícone do Instagram) e "Postar no Velloo" (ciano), e embaixo check verde + "Mesmo sem postar, o jogo já entrou no seu perfil: histórico, metas e desempenho."
- **Toques:** "calor do coração" abre 08.10; "ver tudo" abre o detalhe do jogo; tocar num card liga/desliga (até 3; o número mostra a ordem em que aparecem no post); "Adicionar" abre a galeria; "Usar nos stickers" abre o compartilhar do jogo (área 14) com a chave "Publicar também no Velloo"; "Postar no Velloo" vai para o passo de parceiros e placar.
- **Estados capturados:**
  - [Topo](08-registrar-jogo/09-depois-do-jogo-relogio.jpg)
  - [Tela inteira rolada](08-registrar-jogo/09-depois-do-jogo-relogio-inteira.jpg) — mostra o card de Ofensividade inteiro e "SUAS FOTOS"; os outros cards só aparecem passando o carrossel de lado (não capturados um a um).
- **Observações:** na tela inteira sobra uma **faixa vazia grande** (~150 pt) entre o carrossel e "SUAS FOTOS" — parece altura reservada para um card mais alto do carrossel; vale conferir no aparelho. Os cards de Batimentos e Esforço (selos 2 e 1) não aparecem por inteiro em nenhuma imagem.

### 08.10 Fim de jogo — Calor do coração
![Fim de jogo](08-registrar-jogo/10-batimentos-do-jogo.jpg)

- **Rota técnica:** `HeartHeat` (`sessionId`)
- **Como se chega:** Depois do jogo (08.9) → link "calor do coração".
- **O que aparece (de cima para baixo):** fundo de foto noturna de quadra de areia na praia (mar escuro, rede com faixa azul). "×" e título "FIM DE JOGO". **Card do topo** (vidro escuro): logo "velloo" e "BT · JOGO · ONTEM"; três colunas — "Tempo em quadra" / "1h18" (grande), "Intensidade" / "Moderado-al…" (cortado) com medidor de 3 tracinhos (2 amarelos, 1 cinza), "Golpes" + chip **"Beta"** laranja-âmbar / "612". **Card "Calor do coração"** (coração coral de contorno) com chip cinza "bpm a cada 10 min": "153" enorme + "bpm no trecho mais quente", "entre 70 e 78 min · 30 golpes nesse trecho". Grade de calor: colunas "min" à esquerda e "golpes" à direita; uma linha por bloco de 10 min (0', 10', 20' … 70'), cada linha com **6 quadradinhos arredondados** (cada um ≈ 1min40) pintados pelo batimento daquele pedaço em tons de petróleo/ciano — do mais escuro ao ciano vivo: "até 133", "133–144", "145–160", "161+" (legenda embaixo). Golpes por bloco: 0' **58**, 10' **66**, 20' **70**, 30' **76**, 40' **88**, 50' **104**, 60' **120**, 70' **30** (somam os 612). A linha **70'** (o trecho mais quente) ganha contorno branco; o 6º quadradinho dela é tracejado porque o jogo acabou aos 78 min. **Card "Saúde"** (coração ciano) com chip "1h18": "178" enorme + "bpm no pico", "**142 bpm** de média · pico aos 64 min"; gráfico de linha ciano com área preenchida em degradê, linha tracejada "média 142" e bolinha coral no pico com "máx. 178"; eixo "0 min" … "78 min". Embaixo, três números: "512 kcal / energia ativa", "2,4 km / distância", "4.860 / passos". Botões: "⚽ Postar jogo" (ciano, ícone de bola), "Adicionar placar e parceiros" (contorno) e "Agora não" (texto ciano).
- **Toques:** "Postar jogo" volta ao Depois do jogo pronto para postar; "Adicionar placar e parceiros" vai direto ao passo de placar e parceiros; "Agora não" fecha (o jogo continua no histórico).
- **Estados capturados:**
  - [Topo](08-registrar-jogo/10-batimentos-do-jogo.jpg) — a linha 70' fica atrás dos botões.
  - [Tela inteira rolada](08-registrar-jogo/10-batimentos-do-jogo-inteira.jpg) — grade completa com legenda e o card Saúde.
- **Observações:** a palavra "Moderado-alto" sai cortada ("Moderado-al…") no card do topo. O selo "Beta" aqui é laranja-âmbar (não o roxo #B7A3FF). Régua de cores do calor é fixa: até 133 / 133–144 / 145–160 / 161+ bpm.

### 08.11 Postar foto
![Postar foto](08-registrar-jogo/11-postar-foto.jpg)

- **Rota técnica:** `PhotoPost` (`source` opcional)
- **Como se chega:** Novo jogo → "Postar foto"; Tudo → "Postar foto".
- **O que aparece (de cima para baixo):** "<", "POSTAR FOTO" e "Escolha o que é; o resto a gente preenche." "Fotos" + "0 de até 10". Um quadrado tracejado "+ Escolher". "Escolha a foto. A data dela ajuda o Velloo a achar o que foi." O resto vazio sobre o fundo desfocado. Botão "Publicar" cinza (desligado até ter foto).
- **Toques:** "Escolher" abre a galeria do celular; com a foto, o Velloo usa a data dela para sugerir o jogo/arena e liberar "Publicar".
- **Estados capturados:**
  - [Sem foto](08-registrar-jogo/11-postar-foto.jpg)
- **Observações:** a galeria é nativa e não tem imagem aqui; o passo com foto escolhida não foi capturado.

### 08.12 Foto do jogo (câmera)
![Foto do jogo](08-registrar-jogo/12-quem-esta-na-foto.jpg)

- **Rota técnica:** `Reaction` (`source: 'watch'`, `gameLogId`, `postId`, `suggested: [Marina Alves]`)
- **Como se chega:** resumo do relógio → "Adicionar foto"/foto do jogo; gaveta do Início (torneio); push "reaction_request".
- **O que aparece (de cima para baixo):** câmera em tela cheia (na captura, uma foto noturna de quadra de areia com rede de faixa azul fazendo o papel da imagem da câmera). "×" redondo e "Foto do jogo" no topo. Embaixo, pílula escura "Tirou, escolhe uma frase pronta", botão de galeria (quadrado de borda branca, ícone de imagens), botão de disparo branco grande, botão de virar a câmera, e "FOTO" em maiúsculas.
- **Toques:** disparo tira a foto e abre as frases prontas; galeria escolhe uma foto; depois vêm "Quem?"/"Quem está na foto?" (marcar quem aparece; a Marina vem sugerida) e conferir.
- **Estados capturados:**
  - [Câmera](08-registrar-jogo/12-quem-esta-na-foto.jpg)
- **Observações:** **nome não bate com a imagem**: o arquivo se chama "quem está na foto", mas mostra o passo da câmera. A tela "Quem está na foto?" (lista para marcar pessoas) só aparece depois de tirar/escolher a foto e não foi capturada. No celular de verdade aqui aparece a câmera ao vivo.

### 08.13 Para você confirmar
![Para você confirmar](08-registrar-jogo/13-para-voce-confirmar.jpg)

- **Rota técnica:** `PendingTags`
- **Como se chega:** Tudo → "Marcações"; gaveta do Início.
- **O que aparece (de cima para baixo):** "<", "PARA VOCÊ CONFIRMAR" / "Fica aqui até você responder". Texto: "Confirme os jogos em que você estava. "Não estava" tira a marcação e ninguém é avisado." Card petróleo com borda ciano: avatar, "**Marina Alves** marcou você num jogo", "Beach tennis · Arena Pé na Areia · ontem, 09:00", miniatura da praia à direita, botões "Ver jogo" (ciano) e "Não estava" (escuro). Segundo card (vidro mais claro, borda ciano): "**Gustavo Mello** marcou você em 2 jogos", "Beach tennis · Arena Pé na Areia · qui, 17 dez", chip "2 jogos" e botão largo "Ver jogos".
- **Toques:** "Ver jogo" abre 08.14; "Não estava" remove a marcação sem avisar; "Ver jogos" abre os dois jogos do Gustavo para confirmar.
- **Estados capturados:**
  - [Com duas marcações](08-registrar-jogo/13-para-voce-confirmar.jpg)

### 08.14 Você estava nesse jogo?
![Você estava nesse jogo?](08-registrar-jogo/14-voce-estava-nesse-jogo.jpg)

- **Rota técnica:** `TagConfirm` (`tagId`)
- **Como se chega:** Para você confirmar → "Ver jogo"; gaveta do Início; push "game_logged".
- **O que aparece (de cima para baixo):** "<", "Você estava nesse jogo?" / "Marina Alves marcou você". **Card do jogo recolhido** em vidro claro: medalha amarela "Vitória em dupla", chip "Jogo", "Marina e Bruno" × "Diego e Pedro" (pares de círculos), "Sets" "2–0" grande e "6-3 · 7-5", linha "1h15 em quadra • Moderado-alto", "pressione pra mover" e "⌄". Logo abaixo, a foto grande da praia (rede com linhas azuis, mar turquesa) com pílulas "foto da Marina" e "2 FOTOS · ARRASTE"; espiando à direita, a 2ª foto (quadra azul/verde com céu roxo). Card de vidro cinza começando: "BEACH TENNIS · ARENA PÉ NA AREIA" / "ontem · 1h15" e "Diego e Pedro 3 5" (cortado). Rodapé fixo: "Confirmar, eu estava" (ciano) e "Não estava nesse jogo" (texto ciano).
  Abaixo da dobra: o card do placar completo — "Diego e Pedro 3 5" e "Você e Marina 6 7" (os números do vencedor em branco forte, os do perdedor apagados), etiquetas "VITÓRIA" (verde) e "Competitivo" e o link ciano "Placar errado? Sugerir correção" (cortado na borda); depois o card **"ACHAMOS ESSE JOGO NO SEU RELÓGIO"** com a chave ciano ligada "Usar meus dados do relógio", "09:02 – 10:16 · braço da raquete" e quatro números grandes coloridos: "142" coral / "bpm", "612" verde-limão / "kcal", "1h14" branco / "em quadra", "58%" lilás / "ofensividade", e a nota "Seus números são seus. Só aparecem no jogo se você escolher. O jogo do relógio sai da sua caixa de jogos do relógio."
- **Toques:** arrastar a foto troca entre as 2; pressionar o card permite movê-lo sobre a foto; "⌄" abre o card; "Sugerir correção" abre a sugestão de placar; "Usar meus dados do relógio" junta o seu jogo do relógio ao jogo marcado; "Confirmar, eu estava" vai para 08.15; "Não estava nesse jogo" tira a marcação.
- **Estados capturados:**
  - [Topo](08-registrar-jogo/14-voce-estava-nesse-jogo.jpg)
  - [Tela inteira rolada](08-registrar-jogo/14-voce-estava-nesse-jogo-inteira.jpg) — com o placar completo e o bloco do relógio inteiro, até os botões do rodapé.
- **Observações:** o link "Placar errado? Sugerir correção" sai cortado na borda direita do card. A 2ª foto é de uma quadra azul/verde (não de areia) num jogo de beach tennis. "612 kcal" no bloco do relógio parece trocado com golpes (nos outros jogos 612 = golpes) — dado de teste.

### 08.15 E agora, posta?
![E agora, posta?](08-registrar-jogo/15-e-agora-posta.jpg)

- **Rota técnica:** `TagPost` (`tagId`, `watchUsed: true`, `canRepost: true`, `ownerPostId`, `rewards` com +30 XP)
- **Como se chega:** depois de "Confirmar, eu estava" em 08.14.
- **O que aparece (de cima para baixo):** "<", "E agora, posta?" e, em verde, "✓ Jogo confirmado · já está no seu histórico". Três opções em cards com rádio: **"Repostar o post da Marina"** (ícone de avião de papel) — "Aparece para os seus seguidores como "Bruno repostou". Um toque."; **"Postar o jogo com os seus dados"** (selecionada: fundo petróleo, borda ciano, rádio ciano; ícone de relógio; chip "seu relógio") — "O mesmo card do jogo (placar, arena, duplas), com os seus números." — e abaixo dela a prévia do card em vidro claro sobre a areia: "Vitória em dupla", chip "Relógio", "Bruno e Marina" × "Diego e Pedro", "Sets 2–0", "6-3 · 7-5", linha "**1h15** em quadra • **9 s** reset • **512** kcal", "⌄", e a nota "Na próxima tela você escolhe suas fotos (quantas quiser) e até 3 cards. Mais de um passa de lado no post."; **"Só no meu histórico"** (ícone de relógio) — "Conta no seu histórico e no desempenho, sem post." Começando a aparecer embaixo: Instagram + "Sticker com os seus dados" / "para o seu story, a qualquer momento" e "Criar". Rodapé: "Escolher fotos e cards" (ciano).
- **Toques:** o rádio escolhe o caminho; o botão do rodapé muda conforme a escolha (aqui, "Escolher fotos e cards" leva à escolha de fotos e até 3 cards do relógio); "Criar" abre o sticker do jogo com os seus dados (área 14).
- **Estados capturados:**
  - [Postar com os seus dados](08-registrar-jogo/15-e-agora-posta.jpg)
- **Observações:** repare que o card agora traz os números do relógio do Bruno (reset e kcal) no lugar da intensidade do post da Marina.

### 08.16 Você já tem jogos esperando
![Jogos esperando](08-registrar-jogo/16-jogos-esperando.jpg)

- **Rota técnica:** `GamesWaiting`
- **Como se chega:** automático logo depois de criar a conta / entrar, quando amigos já tinham marcado o número.
- **O que aparece (de cima para baixo):** círculo do avatar e pílula verde "✓ (60) 99000-0001 verificado". Título grande "Você já tem 2 jogos esperando." Texto "Seus amigos te marcaram antes de você entrar. Confirme os que você jogou e eles vão para o seu histórico." Card petróleo de borda ciano: miniatura da praia, "2 jogos no mesmo dia", "Beach tennis · Arena Pé na Areia · qui, 17 dez", avatar + "marcado pelo Gustavo" e quadradinho ciano com check. Olho riscado + "Desmarque o que não foi você. Ninguém é avisado." Botões "Confirmar 2 jogos" (ciano) e "Ver depois" (texto).
- **Toques:** o check desmarca o grupo; "Confirmar 2 jogos" põe os jogos no histórico; "Ver depois" segue para o app (ficam em Para você confirmar).
- **Estados capturados:**
  - [Dois jogos](08-registrar-jogo/16-jogos-esperando.jpg)

### 08.17 Jogo (aberto por link)
![Jogo por link](08-registrar-jogo/17-jogo-por-link.jpg)

- **Rota técnica:** `GameLink` (`code: 'K7MPQ2XA'`)
- **Como se chega:** link de jogo (`j/<código>`) recebido por mensagem, quando alguém marca um número de telefone.
- **O que aparece (de cima para baixo):** "×" e "JOGO". Faixa marrom-dourada "Esse convite foi para outro número." Card de vidro escuro: "O Gustavo marcou alguém num jogo", "Beach tennis · Arena Pé na Areia · qui, 17 dez · 1h05", tabela de placar "Gustavo e TC 4 6" / "**Lucas e convidado** 6 7" (vencedores em negrito) e duas fotos lado a lado (praia com rede; quadra azul ao entardecer). Nota "Um convite vale só para o número que recebeu. Os seus jogos marcados ficam em Para você confirmar." Botão "Voltar ao início".
- **Toques:** "Voltar ao início" vai para o Início.
- **Estados capturados:**
  - [Convite de outro número](08-registrar-jogo/17-jogo-por-link.jpg) — o estado de aviso; o estado em que o convite é seu (com "Confirmar") não foi capturado.
- **Observações:** a 2ª foto é de quadra azul (pickleball/tênis) num jogo de beach tennis — foto de teste.

### 08.18 Correção do placar
![Correção do placar](08-registrar-jogo/18-correcao-do-placar.jpg)

- **Rota técnica:** `TagCorrection` (`gameId`, `correctionId`)
- **Como se chega:** só pelo push de quando alguém marcado sugere outro placar.
- **O que aparece (de cima para baixo):** "<", "CORREÇÃO DO PLACAR" / "Marina sugeriu outro placar". "Beach tennis · Arena Pé na Areia · ontem, 16:00". Dois cards lado a lado: "Você registrou" / "6-4 · 7-5" e "Marina sugere" / "**6-4 · 5-7 · 10-8**" (em negrito). Card com o recado entre aspas: "O segundo set foi 5-7 pra eles e a gente fechou no super tie-break, 10-8." Nota: "Aceitar muda o placar do jogo, e quem já confirmou recebe o jogo de novo para confirmar. Sem resposta em 7 dias, fica o seu placar." Botões "Aceitar correção" (ciano) e "Manter o meu placar" (texto ciano).
- **Toques:** "Aceitar correção" troca o placar e reenvia para confirmação; "Manter o meu placar" recusa.
- **Estados capturados:**
  - [Sugestão da Marina](08-registrar-jogo/18-correcao-do-placar.jpg)

---

## 09 · Perfil e confrontos

O perfil do jogador: o seu ("Meu perfil", com o painel de desempenho que junta hábito, esforço, estilo de jogo e recordes) e o de outras pessoas. Daqui saem os confrontos (head to head), o histórico de federação, a sequência, as metas da semana, o extrato de XP, as raquetes e o Vrating.

### 09.1 Meu perfil
![Meu perfil](09-perfil-e-confrontos/01-meu-perfil.jpg)

- **Rota técnica:** `Profile` (sem params; aceita `tab` 'achievements'/'performance' e `sport`)
- **Como se chega:** aba "Perfil" (avatar) da barra de baixo; avatar com anel de nível no topo do Início; folha "Tudo" → "Perfil"/"Conquistas"/"Desempenho".
- **O que aparece (de cima para baixo):**
  - **Topo:** título "MEU PERFIL" em maiúsculas brancas; à direita, pílula "Velloo+ / Top" (o "+" em ciano), pílula "Cartão" com ícone de QR e botão redondo de engrenagem (Configurações). Fundo: foto desfocada de quadra (escuro em cima, cinza-bege no meio).
  - **Cartão do atleta** (vidro escuro): avatar grande (círculo vazio) com anel ciano e botãozinho ciano de câmera; "Bruno Lima", "@bruno.lima · São Paulo, SP"; botão "Editar". Números "47 posts · 238 seguidores · 161 seguindo". Chips de esporte com ícone colorido: "Beach tennis · Iniciante" (raquete laranja), "Padel · Iniciante" (raquete azul), "Pickleball · 2.0" (raquete verde). Chip "4º na Arena Pé na Areia" com ícone de medalha e chip de pódios com bolinhas ouro/prata/bronze "2 · 3 · 1". Linha do nível: ícone de raquete laranja + "Spinner" grande e "742 / 1.000 XP" à direita, com barra de progresso (aparece quase vazia/cinza na captura). Três números: "⚡ 0 semanas seguidas", "11/40 conquistas", "1/3 metas da semana". Pílula dourada/âmbar "a nova · grip no fim" (raquete padrão com o grip perto de trocar). Faixa "Seu plano / Top · Highlights sem limite" com estrela e "Ver plano ›".
  - **Abas em pílula:** "Desempenho" (ativa, fundo branco) · "Jogos" · "Posts" · "Conquistas".
  - Barra de abas de baixo com "Perfil" aceso (bolinha branca).
- **Aba Desempenho (tela inteira rolada):**
  - Filtro de esporte "Beach tennis ⌄" à esquerda e seletor de período "Sem · Mês · Ano" (Sem ativo, branco) à direita.
  - **Vrating · Beach tennis** (card escuro): selo amarelo "BETA" e "⌄"; número grande ciano "3,38" e "Categoria C+ · Provisório · +0,21 em 30 dias".
  - **HÁBITO** — "Quanto e com que frequência você joga". Card "Esta semana na areia · 14 a 20 dez" com etiqueta "● REGISTRO" (ponto ciano): "4 dias" enorme em ciano e "4h45 em quadra". Gráfico de barras ciano por dia "S T Q Q S S D" com os minutos em cima: 60, –, 75, –, 90, 60, – (dias sem jogo = tracinho cinza no chão). Legenda "Minutos em quadra por dia".
  - Dois cards lado a lado: **"Meta de tempo"** — anel verde-limão completo com "Batida / meta de 4h" no meio e "285 de 240 min" embaixo; **"Sequência"** — "6" grande, "semanas seguidas jogando", 8 quadradinhos (2 cinza + 6 ciano) e "Recorde: 8 semanas".
  - **ESFORÇO** — "Quanto o seu corpo trabalhou". Card "Carga da semana" (● REGISTRO): "1.620" grande, "+14% vs. sua média" em verde-limão; barra dividida em azul-acinzentado/ciano/salmão com legenda "1 leve · 2 moderados · 1 intenso"; "Minutos × intensidade de cada jogo, comparado com a sua média das últimas 6 semanas."
  - Card "Zonas de frequência cardíaca" (● RELÓGIO, ponto salmão): "61% do tempo em esforço moderado a alto"; 5 barras horizontais: Z5 4% (≥ 178 bpm), Z4 19% (160–177), Z3 38% (142–159), Z2 31% (124–141), Z1 8% (< 124 bpm). Z5–Z3 em salmão/vermelho, Z2 ciano, Z1 azul-acinzentado. "Calculadas pela sua FC máxima estimada pela idade."
  - **ESTILO DE JOGO** com selo "BETA" amarelo — "Como você bate na bola · relógio no braço da raquete".
    - "Ofensividade · últimos 30 dias" (● BRAÇO DA RAQUETE): "68%" + "ofensiva" em roxo/lilás, "+7 vs. mês passado" em verde-limão; régua de 4 faixas "Defensiva · Equilibrada · Ofensiva · Ataque" com a faixa "Ofensiva" acesa em roxo; "% dos contatos acima do ombro. É altura, não intenção: um lob alto também conta."
    - "Zona de contato · últimos 30 dias": "34% acima do ombro"; barras "Acima do ombro 34%" (roxo), "Na altura 33%", "Abaixo 33%" (cinza-lilás).
    - "Contato no ar · últimos 30 dias": "1,7 m a altura em que você mais bate"; desenho de um boneco de contorno branco visto de trás com linhas tracejadas "1m" e "2m", e um mapa de calor em tons de petróleo→ciano→quase branco ao redor (manchas mais claras no alto à direita e à esquerda na altura do quadril). Eixo "ESQUERDA · VISTO DE TRÁS · DIREITA"; legenda "menos ■■■■ mais contatos".
    - "Golpes · últimas 6 semanas": "668 nesta semana", "+16%" em verde-limão; 6 barras (petróleo apagado, a última ciano viva): 410 (9 nov), 465 (16 nov), 372 (23 nov), 520 (30 nov), 576 (7 dez), 668 (14 dez). Faixa escura "Ritmo médio · 8,4 golpes por minuto".
  - **RECORDES** — "Suas melhores marcas no beach tennis": 6 quadradinhos de vidro: "2h10 jogo mais longo", "5 dias semana mais ativa", "8 sem. maior sequência", "812 golpes num jogo", "84 maior ofensividade", "640 kcal num jogo".
- **Aba Jogos (tela inteira rolada):**
  - Filtro "Beach tennis ⌄" e seletor "Mês · Ano" (Ano ativo).
  - **COMPETIÇÃO** — "Placares, torneios, desafios e rankings". Faixa de três números: "4 jogos no ano", "4 com placar", "0 em torneio". Card "Aproveitamento · todas as arenas": "75%" enorme em ciano, "3V · 1D nos 4 jogos com placar", barra ciano e "Só entram os jogos com placar confirmado por alguém do outro lado." Card "Seus rankings": quadrado petróleo "4º", "Arena Pé na Areia · Categoria Masculino C · de 37 · subiu 2 esta semana" e a nota "Rankings aparecem nas arenas e ligas que usam o Velloo…". Card "Torneios": linhas com a colocação num quadrado colorido (amarelo = 1º, branco = 2º, laranja = 3º), nome, "data · colocação" e seta — "Rápido Super 8 duplas sorteadas · … · 27 nov · vice", "Rápido Super 12 · Tênis individual · 26 nov · campeão", "Rápido Super 8 · BT individual · 26 nov · 3º lugar", "K6 Grupos+Mata-mata+Consolaçã… · campeão", "K2 Grupos+Mata-mata · BT duplas · 3º lugar".
  - **ONDE VOCÊ JOGA** — "23 jogos em 3 arenas": linhas com ícone de pino, nome, "último jogo em …", barra ciano proporcional e o total à direita — "Arena Pé na Areia · 20 dez · 14 jogos", "Arena Vila Areia · 15 dez · 6 jogos", "Clube Praia Paulista · 9 dez · 3 jogos".
  - **COM QUEM VOCÊ JOGA** — "Parceiros e adversários": avatar, nome, "Em dupla · 12 jogos" ou "Contra · 9 jogos" e, à direita, o placar do confronto (verde quando a pessoa está na frente) com "juntos"/"contra": Marina Alves "9V · 5D juntos", Gustavo Mello "4V · 6D contra", Diego Rocha "5V · 4D contra", Camila Reis "3V · 3D juntos", Pedro Souza "3V · 2D juntos". Botão largo de contorno "Todos os confrontos" (→ Confrontos) e o link ciano "Importar meu histórico" (→ histórico de federação).
  - **HISTÓRICO** — "Tudo o que você registrou ou em que foi marcado, em qualquer arena". Chips "Todos" (aceso, petróleo) · "Jogos" · "Treinos". Lista com a data grande à esquerda ("19 dez"), etiquetas "JOGO" (verde) / "TREINO" / "relógio" / "PADEL", título, "arena · placar" e duração à direita: "Jogo de sábado à noite · Arena Pé na Areia · dupla com Lucas · 6-4 7-5 · 1h18", "Jogo de quinta à noite · 1h18", "Treino de domingo à noite · 1h00", "Padel de quarta à noite · Clube Beira-Mar · 6-3 6-4 · 1h30". Botão "Ver os 47 jogos" e link "Limpar histórico".
  - Depois, chips "Todos · 45", "Casual · 2", "Competitivo · 43" e os cards de cada jogo de desafio ou torneio rápido: ícone de raio, "Desafio rápido · 16/12, 21:15" ou o nome do torneio, etiqueta "Finalizado", "Você" (ou "Você e …") × adversários com o placar grande no meio ("2 x 1", "5 x 6", "1 x 0", "0 x 1"; o lado vencedor tem os avatares com anel verde) e os botões "Criar post" (ciano) e "Compartilhar". A lista é longa (45 jogos).
- **Aba Posts (tela inteira rolada):** seletor "Meus posts · 47" (ativo) | "Marcados"; "As fotos ficam recolhidas por mês. Toque numa para abrir com o jogo ou o torneio."; "Dezembro · 5 posts" em fileira de miniaturas que desliza para o lado (praia com rede, quadra de padel azul com o selo "PADEL 2–1 VITÓRIA" em verde, saibro, e uma quarta cortada); "Novembro · 3 posts" (praia, quadra azul ao entardecer, praia com "6–2 VITÓRIA"). A barra de abas embaixo, com "Perfil" aceso.
- **Aba Conquistas (tela inteira rolada):**
  - **NÍVEL POR ESPORTE** + link ciano "Ver níveis" — "Cada esporte tem o seu nível. O XP vem dos jogos dele: registrados, desafios e torneios." Um card com uma linha por esporte, ícone da raquete num anel colorido, nome do nível na cor do esporte, barra e "Faltam … XP para …": "Beach tennis · Spinner 742 / 1.000 · Faltam 258 XP para Kicker" (lilás), "Padel · Waller 210 / 300 · Faltam 90 XP para Bandeja" (verde), "Pickleball · Lobby 40 / 100 · Faltam 60 XP para Driver" (cinza).
  - **TORNEIOS** — "Seus pódios no Velloo": carrossel de cards com medalha (branca = vice, troféu amarelo = campeão, laranja = 3º), nome e "data · colocação" ("Rápido Super 8 duplas sorteada… · 27 nov · vice", "Rápido Super 12 · Tênis individual · 26 nov · campeão", "Rápido Super 8 · BT individual · 26 nov · 3º lugar").
  - **SELOS DO MÊS** — "Um desafio do mês cumprido": card petróleo com medalha, "Novembro no Velloo · 2º na divisão".
  - **MARCOS E SEQUÊNCIAS** — "O que você já fez e o que está perto": grade 3×2; os conquistados em card cheio, os que faltam com borda tracejada: "100 · 100 jogos · nov 2026", "0 · 0 semanas · jogue esta semana", relógio "Estilo de jogo · faltam 3 jogos", "250 · 250 jogos · faltam 86", estrela "Ano no Velloo · ver 2026", "1 · 1 semana · seu recorde".
  - **CONQUISTAS** — "As medalhas do app, em todos os esportes": card "11/40 conquistas desbloqueadas" com anel "28%"; "Recentes" com quatro medalhas redondas (Campeão, Rodado, Clássico em amarelo; Vencedor em prata). Depois, listas por grupo com contador à direita; cada linha tem o ícone num anel (amarelo = ouro, prata, ciano = feita, cinza = falta), nome, descrição ou "grau · data" e, à direita, o progresso ("164 de 250") ou um check: **Jogo · 7 de 14** (Primeiro saque, Rodado "Ouro · 164 de 250", Vencedor "Prata · 92 de 100", Pneu, Virada "0 de 1", Sangue frio "0 de 1", Dupla de todo mundo "Prata · 13 de 25", Clássico "Ouro", Rodando as arenas "1 de 3", Quatro raquetes "Ouro", Maratona, Madrugador, Corujão, Fim de semana cheio); **Torneio · 4 de 6** (Estreia, Pódio "Ouro · 20 de 25", Campeão "Ouro", Invicto, Liga completa, Organizador "0 de 1"); **Constância · 0 de 3** (Semana a semana "1 de 4", Meta batida "1 de 4", Mês cheio); **Relógio · 0 de 7** e **Relógio · saúde · 0 de 3**, cada um com a faixa "Pedem relógio. Conecte o seu e elas começam a contar." e o botão "Conectar relógio" (No pulso, Braço solto, Milhar, Lá de cima, Voleador, Ataque total, Ritmo; Fôlego, Fornalha, Quilômetros); **Equipamento · 0 de 1** (Fiel à raquete "0 de 50"); **Social · 0 de 5** (Primeiro post, Marcado, Compartilhador, Recrutador, Seguidores "0 de 10"); **Arena · 0 de 1** (Lenda da arena "Quem mais jogou na arena nos últimos 90 dias").
- **Toques:** "Velloo+ Top" → Minhas análises (plano pago) ou Planos; "Cartão" → Cartão do atleta (compartilhar perfil); engrenagem → Configurações; "Editar" → Editar perfil (09.3); câmera do avatar → trocar foto (galeria/câmera nativas); seguidores/seguindo → folha com a lista; linha do nível → folha "Níveis do Velloo"; números de sequência/conquistas/metas → abrem a aba ou tela correspondente; "Ver plano" → Planos; filtro de esporte e "Sem/Mês/Ano" trocam o painel; card Vrating "⌄" abre detalhes.
- **Estados capturados:**
  - [Desempenho (topo)](09-perfil-e-confrontos/01-meu-perfil.jpg) — aba padrão.
  - [Tela inteira rolada](09-perfil-e-confrontos/01-meu-perfil-inteira.jpg) — todo o painel de Desempenho, até os Recordes.
  - [Jogos](09-perfil-e-confrontos/01-meu-perfil-jogos.jpg) — aba Jogos acesa (topo); atrás da barra aparecem o filtro de esporte, o seletor "Mês · Ano" e o título "COMPETIÇÃO".
  - [Jogos, tela inteira](09-perfil-e-confrontos/01-meu-perfil-aba-jogos-inteira.jpg) — Competição, Onde você joga, Com quem você joga, Histórico e a lista de jogos.
  - [Posts](09-perfil-e-confrontos/01-meu-perfil-posts.jpg) — aba Posts acesa (topo); atrás da barra, o seletor "Meus posts · 47 | Marcados".
  - [Posts, tela inteira](09-perfil-e-confrontos/01-meu-perfil-aba-posts-inteira.jpg) — as fotos de Dezembro e Novembro.
  - [Conquistas](09-perfil-e-confrontos/01-meu-perfil-conquistas.jpg) — aba Conquistas acesa (topo); só se vê o começo de "NÍVEL POR ESPORTE · Ver níveis" atrás da barra.
  - [Conquistas, tela inteira](09-perfil-e-confrontos/01-meu-perfil-aba-conquistas-inteira.jpg) — níveis, pódios, selos, marcos e todas as 40 medalhas por grupo.
- **Observações:** na primeira tela de cada aba o conteúdo fica atrás da barra de baixo; é preciso rolar. Dados de teste não batem entre si: o cartão diz "0 semanas seguidas" e o card de Sequência diz "6 semanas seguidas jogando · Recorde: 8 semanas" (e a tela Sequência, 09.9, diz 0 e recorde 1); o nível "Spinner 742 XP" do perfil difere do "Kicker 2.290 XP" do Extrato de XP (09.8). O card "Meta de tempo · Batida" é do painel normal (não é o aviso "META BATIDA").

### 09.2 Perfil de outra pessoa
![Perfil de outra pessoa](09-perfil-e-confrontos/02-perfil-de-outra-pessoa.jpg)

- **Rota técnica:** `AnotherProfile` (`profile: { _id, name: 'Marina Alves' }`)
- **Como se chega:** tocando no avatar ou no nome de qualquer pessoa (post, comentário, ranking, busca, confrontos).
- **O que aparece (de cima para baixo):** topo com "<" e o @ da pessoa como título ("@marina.alves") e botão "⋮" à direita (denunciar/bloquear). Cartão de vidro: avatar com anel ciano, "Marina Alves", "Santos, SP · destra · lado direito", "31 posts · 412 seguidores · 198 seguindo", pílula com estrela "Smasher no beach tennis" (o estilo/nível dela), chips "Beach tennis · B" e "Padel · 6ª", "2º na Arena Pé na Areia" e pódios "1 · 1 · 2". Botões: "Seguir" (ciano), "Mensagem" (contorno) e botão redondo com a raquete do esporte principal (desafiar). Logo abaixo do cartão, o **card de confronto** em vidro: dois avatares sobrepostos (Bruno e Marina), "Vocês jogaram **9 vezes** juntos · Arena Pé na Areia" e, à direita, "5V · 4D". Abas "Posts" (ativa) · "Marcados" · "Jogos" · "Conquistas". Texto "As fotos ficam recolhidas por mês. Toque numa para abrir com o jogo ou o torneio." Grade por mês: "Dezembro · 5 posts" (miniaturas: quadra de areia, quadra de padel azul com selo "PADEL 2–1 VITÓRIA" em verde, saibro, e uma quarta cortada) e "Novembro · 3 posts" (areia, quadra azul ao entardecer, areia com "6–2 VITÓRIA"). Sem barra de abas embaixo.
- **Toques:** "Seguir" segue (ou pede para seguir, se a conta for privada); "Mensagem" abre a conversa direta; raquete → Desafio rápido contra a pessoa; "⋮" → denunciar/bloquear; miniatura → abre o post com o jogo/torneio; card de confronto → Confronto direto entre os dois.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/02-perfil-de-outra-pessoa.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/02-perfil-de-outra-pessoa-inteira.jpg) — mostra a linha de Novembro inteira (praia, quadra azul ao entardecer, praia com "6–2 VITÓRIA").
- **Observações:** o card de confronto só aparece quando os dois já jogaram juntos ou um contra o outro. Os avatares aparecem vazios no teste.

### 09.3 Editar perfil
![Editar perfil](09-perfil-e-confrontos/03-editar-perfil.jpg)

- **Rota técnica:** `EditProfile`
- **Como se chega:** Meu perfil → "Editar"; Configurações → "Editar perfil".
- **O que aparece (de cima para baixo):** "<" e "EDITAR PERFIL". Capa (retângulo ciano liso com botão de câmera) e foto redonda ciana com câmera, sobrepostas. Campos: "Nome" (Bruno Lima), "Tag" (@bruno.lima, cinza, "A tag não pode ser alterada."), "Bio" ("Escreva uma bio sobre você", contador "0/200"). **SEUS ESPORTES** — "O nível de cada um entra nas categorias e no chaveamento": "Seu esporte principal" (4 botões grandes; "Beach Tennis" marcado em petróleo com borda ciano), "Joga outro também? (opcional)" (chips Padel e Pickleball marcados, Tênis não), "Categoria no beach tennis" (Iniciante marcado · D · C · B · A · Pro), "Categoria no padel" (Iniciante marcado · 7ª … 2ª · 1ª / Profissional), "Categoria no pickleball" (2.0 marcado … 5.5+; "Seu rating. Começando agora? Marque 2.0."). **SOBRE VOCÊ**: "Mão" (Destra marcada / Canhota), "Lado na dupla" (Direita marcada / Esquerda / Tanto faz), "Lado no padel" (Drive / Revés / Os dois, nenhum marcado), "Sexo" (Masculino marcado / Feminino; "Usado para categorias e chaveamento de torneios."), "Altura (opcional)" 181, "Estado" e "Cidade" (São Paulo, com "⌄"), linha "Raquetes · 4 cadastradas · Heroe's Diamond 2026 é a padrão ›". Botão fixo embaixo "Salvar" (ciano).
- **Toques:** câmeras trocam capa/foto (galeria/câmera nativas, sem imagem aqui); chips marcam; "Raquetes" → Equipamentos (09.12); "Salvar" grava e volta.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/03-editar-perfil.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/03-editar-perfil-inteira.jpg)
- **Observações:** capa e foto aparecem como blocos ciano lisos porque o teste não tem imagem.

### 09.4 Confrontos
![Confrontos](09-perfil-e-confrontos/04-confrontos.jpg)

- **Rota técnica:** `HeadToHeadAll`
- **Como se chega:** Meu perfil → "Todos os confrontos".
- **O que aparece (de cima para baixo):** "<" e "CONFRONTOS". Texto: "Contam desafios, jogos de torneio, jogos registrados que os dois confirmaram, com placar, e os jogos de federação contra quem também importou o histórico." Lista em vidro, uma linha por rival (avatar, nome, esporte(s), "Último: data · vitória/derrota", saldo à direita e "⌄"): Marina Alves "4V · 3D", Gustavo Mello (Padel · Beach tennis) "3V · 2D", Camila Reis "2V · 2D · 1E" (branco, empate), Diego Rocha "3V · 0D", Thiago Costa "1V · 2D" (último "derrota · FPT", branco), Ana Beatriz "1V · 0D". Saldo positivo em verde, negativo/igual em branco. Nota "Mais 2 confrontos com contas privadas que você não segue." Card "Histórico de federação": "Beach tennis · FPT — 34 jogos importados · 21V · 13D — 31 desses jogos foram contra quem ainda não está no Velloo."; "Padel · COBRAPA — Importando seus jogos. Avisamos quando terminar."; link ciano "Importar ou mudar o histórico". Sem barra de abas.
- **Toques:** linha → abre o Confronto direto (09.5) / "⌄" expande; "Importar ou mudar o histórico" → 09.6.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/04-confrontos.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/04-confrontos-inteira.jpg)

### 09.5 Confronto direto
![Confronto direto](09-perfil-e-confrontos/05-confronto-direto.jpg)

- **Rota técnica:** `Duel` (`opponentId`, `opponent: Marina Alves`)
- **Como se chega:** card de confronto no perfil da pessoa; linha em Confrontos; no torneio, "Confronto com …".
- **O que aparece (de cima para baixo):** "<" e "CONFRONTO DIRETO". Card azul-petróleo escuro em formato de peça de compartilhar: logo "velloo" e "CONFRONTO DIRETO"; avatar ciano "Bruno" à esquerda, avatar cinza "Marina" à direita, placar enorme "4x3" e "7 jogos" no meio; frase "Bruno está na frente"; linha divisória e "Último jogo · Open de Verão Pé na Areia · Bruno venceu · 6/4 7/5". Botões "Pedir revanche" (ciano) e "Ver perfil" (contorno). "Os jogos de vocês": lista com nome (torneio, "Desafio" ou "Jogo registrado"), detalhe ("Mista B · Semifinal · 19 dez"), sets à direita e "Vitória" (verde) / "Derrota" (vermelho): 6/4 7/5 V; 4/6 D; 6/3 4/6 10/7 V; 4/6 6/7 D; 5/7 6/4 8/10 D (Copa Arena Vila Areia, Final); 6/2 6/4 V; 6/3 7/5 V. Barra fixa embaixo: "Story do Instagram" (ciano, ícone do Instagram) e três botões redondos "WhatsApp", "Salvar", "Mais".
- **Toques:** "Pedir revanche" → Desafio rápido contra a pessoa; "Ver perfil" → perfil dela; "Story do Instagram"/"WhatsApp"/"Salvar"/"Mais" compartilham a imagem do card (folhas nativas, sem imagem aqui).
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/05-confronto-direto.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/05-confronto-direto-inteira.jpg)

### 09.6 Importar meu histórico
![Importar meu histórico](09-perfil-e-confrontos/06-importar-historico.jpg)

- **Rota técnica:** `ImportHistory` (`federation`: lista de perfis de federação ligados)
- **Como se chega:** Confrontos → "Importar ou mudar o histórico"; Perfil.
- **O que aparece:** "<" e "IMPORTAR MEU HISTÓRICO". Texto: "Traga os seus jogos de torneio federado. Eles contam no seu Vrating e, se você quiser, aparecem nos seus Confrontos os jogos contra quem também está no Velloo. Quem não está no Velloo nunca aparece por nome." Card com três blocos: **Beach tennis** — "Federação Paranaense de Tênis", "34 jogos importados · 21V · 13D", "31 desses jogos foram contra quem ainda não está no Velloo.", chave ligada (ciano/verde) "Mostrar nos Confrontos", link "Tirar este perfil"; **Padel** — "Confederação Brasileira de Padel", "Importando seus jogos. Avisamos quando terminar.", chave ligada, "Os jogos aparecem nos Confrontos quando a importação terminar.", "Tirar este perfil"; **Tênis** — "Federação Paranaense de Tênis (FPT)" com botão "Importar". Rodapé: "Por enquanto: Federação Paranaense de Tênis (beach tennis e tênis) e Confederação Brasileira de Padel."
- **Toques:** chave liga/desliga os jogos nos Confrontos; "Tirar este perfil" desliga a federação; "Importar" começa a ligar o perfil da federação.
- **Estados capturados:** [Tela](09-perfil-e-confrontos/06-importar-historico.jpg)

### 09.7 Pedidos para seguir
![Pedidos para seguir](09-perfil-e-confrontos/07-pedidos-para-seguir.jpg)

- **Rota técnica:** `FollowRequests`
- **Como se chega:** Configurações → "Pedidos para seguir" (conta privada); aviso nas notificações.
- **O que aparece:** "<" e "PEDIDOS PARA SEGUIR". "Quem você confirmar passa a ver seus posts, seus jogos e suas conquistas." Três cards de vidro: avatar, nome, "@tag · N amigos em comum" e botões "Confirmar" (ciano) e "Excluir" (contorno): Júlia Castro (6 amigos em comum), Pedro Souza (3), Lucas Prado (1). Resto da tela vazio, sem barra de abas.
- **Toques:** "Confirmar" aceita; "Excluir" recusa; avatar/nome abre o perfil.
- **Estados capturados:** [Tela](09-perfil-e-confrontos/07-pedidos-para-seguir.jpg)

### 09.8 Extrato de XP
![Extrato de XP](09-perfil-e-confrontos/08-extrato-de-xp.jpg)

- **Rota técnica:** `XpStatement` (`sport: 'Beach Tennis'`)
- **Como se chega:** folha "Níveis do Velloo" (linha do nível no Início/Perfil) → "Ver extrato"; folha "Tudo" → "Nível e XP".
- **O que aparece:** "<", "EXTRATO DE XP" e subtítulo "Beach Tennis". Chips de esporte "Beach Tennis" (ativo, petróleo com borda ciano) · "Padel" · "Pickleball". Card escuro "XP NO BEACH TENNIS": "2.290" grande, selo do nível com anel laranja e bola "Kicker", barra ciano curta e "Faltam 1.710 XP para Finisher". "DE ONDE VEIO": lista longa, uma linha por ganho, com nome à esquerda, data embaixo e o XP em ciano-claro à direita — ex.: "Rápido Super 8 · BT individual · 27 nov · +20 XP", "… · vitória · +5 XP", "Dia do torneio · BT", "K15 Equipes · BT", "Placar do jogador · BT", "Pódio · 3º lugar · +20 XP", "Pódio · campeão · +50 XP". Numa linha aparece o marco "Subiu para Kicker" em verde-água embaixo da data.
- **Toques:** chips trocam o esporte.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/08-extrato-de-xp.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/08-extrato-de-xp-inteira.jpg)
- **Observações:** regra visível nos dados: jogo = +20 XP, vitória = +5 XP, pódio 3º = +20, campeão = +50. O número daqui (Kicker, 2.290) não bate com o perfil (Spinner, 742) — dados de teste.

### 09.9 Sequência
![Sequência](09-perfil-e-confrontos/09-sequencia.jpg)

- **Rota técnica:** `Frequency`
- **Como se chega:** número de sequência na linha do nível do Início ou do Perfil; folha "Tudo" → "Sequência".
- **O que aparece:** "<", "SEQUÊNCIA", "Semanas seguidas em quadra". Ícone de chama ciano, número enorme branco "0" e "SEMANAS SEGUIDAS" espaçado. Pílula com borda laranja e raio: "Jogue esta semana para começar a sequência". Bolinhas dos dias "seg ter qua qui sex sáb" (cinza) e "hoje" (dourado com borda laranja). "Hoje é o último dia da semana." e "Seu recorde: 1 semana". Botão grande ciano "+ Registrar jogo". Card "Folgas · 0 de 1" (ciano): "Faltam 4 semanas para a próxima folga." / "A cada 4 semanas jogadas você ganha 1 folga, e guarda até 1." Card "Próximo marco · 0/4 semanas" com barra vazia e "Mais 4 semanas e você ganha Semana a semana · bronze." **SEMANA A SEMANA** — "A conquista dos marcos da sequência, pelo seu recorde": 4 linhas com ícone de chama apagado: "4 semanas · Bronze · faltam 4" (ciano), "12 semanas · Prata", "26 semanas · Ouro", "52 semanas · Diamante". Rodapé: "Conta jogo, treino ou aula registrados em qualquer esporte. A semana vai de segunda a domingo; a atual sem jogo ainda não quebra nada."
- **Toques:** "Registrar jogo" → Novo jogo; o compartilhar da sequência leva a "Compartilhar" (ShareStreak).
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/09-sequencia.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/09-sequencia-inteira.jpg)
- **Observações:** estado "sequência zerada" (0 semanas). Contradiz o card "Sequência 6 semanas" do painel de Desempenho (09.1) — dados de teste.

### 09.10 Metas da semana
![Metas da semana](09-perfil-e-confrontos/10-metas-da-semana.jpg)

- **Rota técnica:** `Goals`
- **Como se chega:** gaveta do Início "Sua semana"; "metas da semana" no Perfil; folha "Tudo" → "Metas".
- **O que aparece:** "<", "METAS DA SEMANA", "Já vêm prontas. Muda quando quiser." "Qual o seu ritmo?" com três cards: "Leve · 2 jogos · 2h", "Regular · 4 jogos · 4h · ajustada por você" (marcado, petróleo com borda ciano), "Puxado · 5 jogos · 7h". Card com três anéis concêntricos (estilo anéis de atividade): externo ciano (jogos, quase completo), do meio verde-limão (tempo, completo) e interno salmão (calorias, ~80%); no centro "1 de 3 esta semana"; legenda "● jogos ● tempo ● calorias". Lista com barrinha de cor à esquerda e seletor "− valor +": "Jogos · esta semana: 4" → 5; "Tempo em quadra · esta semana: 4h45 · batida" → 4h; "Calorias · esta semana: 1.640 kcal · relógio" → 2.000; "Distância em quadra · opcional · só com relógio" com chave desligada. "As metas somam todos os seus esportes. Calorias e distância só contam jogos com relógio." Card com borda ciano e ícone de gráfico subindo: "Metas no seu ritmo — Pelas suas últimas 4 semanas, o Velloo sugere 5 jogos, 4h30 em quadra e 2.000 kcal." e link "Usar a sugestão". Botão fixo "Salvar metas" (cinza, apagado até mudar algo).
- **Toques:** cards de ritmo preenchem as metas; "−/+" ajustam; chave liga a meta de distância; "Usar a sugestão" aplica; "Salvar metas" grava.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/10-metas-da-semana.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/10-metas-da-semana-inteira.jpg)
- **Observações:** "1 de 3" no centro, embora jogos 4/5 e calorias 1.640/2.000 — só tempo está batido.

### 09.11 O que seus jogos liberam
![O que seus jogos liberam](09-perfil-e-confrontos/11-o-que-seus-jogos-liberam.jpg)

- **Rota técnica:** `Unlocks` (`sport`)
- **Como se chega:** folha "Tudo" → "Desbloqueios"; aba Desempenho do Perfil.
- **O que aparece:** "<", "O QUE SEUS JOGOS LIBERAM", "Beach tennis · 4 jogos registrados". Filtro "Beach tennis ⌄". Card de destaque com borda ciano: "Cada jogo que você registra vira dado seu." + texto, "2 de 3 jogos com relógio" e "falta 1 para o próximo" em laranja, barra ciano ~2/3. Três cards pequenos: "Saúde" (coração salmão; "Calorias, batimentos, zonas e recuperação"), "Desempen…" (raio roxo; "Estilo, ofensividade e evolução"), "Jogo" (troféu verde-água; "Ranking da arena e aproveitamento"). **SUA TRILHA** — "O que abre a cada passo": linha do tempo vertical com círculos numerados (o nº de jogos necessário) e cards:
  - "2" (círculo ciano cheio) **Batimento médio e zonas pessoais** — selo verde "liberado", etiqueta vermelha "⌚ relógio", texto sobre zonas pessoais e faixa "Batimento médio 143 bpm".
  - "3" (círculo e card com borda amarela) **Calorias da semana** — selo laranja "próximo", "relógio", "2 de 3".
  - Bloqueados (cards apagados, selo cinza "bloqueado"): "3" Calorias do mês (2 de 3); "5" Evolução mês a mês (4 de 5); "5" Seu estilo de jogo (braço da raquete, 2 de 5); "5" Ofensividade ("Quanto do seu jogo é por cima do ombro, de 0 a 100.", 2 de 5); "5" Zona de contato ("Onde você encontra a bola: a zona de contato no ar.", 2 de 5); "5" Batimento no mesmo esforço (relógio, 2 de 5).
  - Tabela "Com relógio você vê muito mais" (colunas "Sem" / "Com relógio", checks verdes e tracinhos): Tempo e dias em quadra ✓✓; Metas da semana ✓✓; Calorias por semana e mês —✓; Batimentos e zonas pessoais —✓; Estilo de jogo e ofensividade — "braço da raquete"; Distância e movimento —✓. "No outro braço ficam de fora golpes, ralis, estilo de jogo e conquistas de golpe."
  - Rodapé: "O nível (Lobby a Finisher) vem dos seus jogos, em cada esporte. Esta trilha também vem dos jogos registrados, e cada esporte tem a sua."
- **Toques:** filtro troca o esporte.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/11-o-que-seus-jogos-liberam.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/11-o-que-seus-jogos-liberam-inteira.jpg)

### 09.12 Equipamentos
![Equipamentos](09-perfil-e-confrontos/12-equipamentos.jpg)

- **Rota técnica:** `Equipment`
- **Como se chega:** Configurações → "Raquetes"; Editar perfil → "Raquetes"; pílula da raquete no Perfil.
- **O que aparece:** "<", "EQUIPAMENTOS", "Perfil · suas raquetes", botão redondo ciano "+". Filtro "Beach tennis · 2 ⌄". **BEACH TENNIS**: card "Heroe's Diamond 20…" com selo "Padrão", "“a nova” · desde jun 2026", números "86h em quadra · 64 jogos · 61% vitórias*", "Grip · 34 de 40 h" com "troca em breve" e barra laranja quase cheia; card "Kona Carbon Pro · desde dez 2025", "31h · 22 jogos · 60% vitórias*", "Grip · 12 de 40 h · ok" com barra ciano curta. "* Só conta jogos com placar. Sem placar, a raquete mostra horas e jogos." **PADEL**: "Bullpadel Vertex 04 · Padrão · raquete · 14 h · 11 jogos · desde set 2026" (ícone azul). **PICKLEBALL**: "Selkirk Vanguard Po… · Padrão · paddle · 9 h · 8 jogos · desde out 2026" (ícone verde). Botão tracejado "+ Adicionar raquete". **APOSENTADAS · 1**: "Drop Shot Conquer… · 142 h · 118 jogos · abr 2024 a jun 2026" com botão "Reativar". Card "Mostrar minhas raquetes no perfil" com chave ligada: "Quem visita vê só a padrão de cada esporte, sem horas nem números."
- **Toques:** "+"/"Adicionar raquete" → Adicionar raquete (09.13); card → Raquete (09.14); "Reativar" volta a raquete; chave mostra/esconde no perfil.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/12-equipamentos.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/12-equipamentos-inteira.jpg)

### 09.13 Adicionar raquete
![Adicionar raquete](09-perfil-e-confrontos/13-adicionar-raquete.jpg)

- **Rota técnica:** `EquipmentForm` (`sport: 'Beach Tennis'`)
- **Como se chega:** Equipamentos → "+" ou "Adicionar raquete"; Raquete → lápis (editar).
- **O que aparece:** "<", "ADICIONAR RAQUETE", "Leva menos de 1 minuto". "Esporte" (seletor "Beach tennis ⌄"). "Raquete": busca "Buscar marca ou modelo" e chips de marca "Heroe's · Kona · Drop Shot · Quicksand · Mormaii"; card "+ Não encontrei minha raquete / Escreva a marca e o modelo"; "Modelos de 2023 a 2027 de cada marca, do mais novo para o mais antigo." "Apelido · opcional" (campo "Ex.: a nova") e "Desde quando usa" ("Dezembro de 2… ⌄"). Card "Padrão no beach tennis — Já vem marcada quando você registrar um jogo." com chave desligada. "Me avisar para trocar o grip a cada": "20 h · 40 h (marcado) · 60 h · Não avisar"; "Conta as horas dos jogos registrados com esta raquete, com ou sem relógio." Botão fixo "Salvar raquete" (cinza até escolher a raquete).
- **Toques:** chip de marca abre os modelos; "Não encontrei" abre campo livre; "Salvar raquete" grava.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/13-adicionar-raquete.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/13-adicionar-raquete-inteira.jpg)

### 09.14 Raquete
![Raquete](09-perfil-e-confrontos/14-raquete.jpg)

- **Rota técnica:** `EquipmentDetail` (`equipmentId`)
- **Como se chega:** toque num card de Equipamentos.
- **O que aparece:** "<" e lápis (editar) no topo. Ícone da raquete (laranja) num quadrado escuro, "Heroe's · beach tennis", "Diamond 2026" grande, selo "Padrão", "“a nova” · desde jun 2026". Três quadros: "86 h em quadra", "64 jogos", "61% vitórias"; "Vitórias em 33 jogos com placar. Os outros 31 contam só as horas." Card **Grip**: "aviso a cada 40 h", "34 h" grande em laranja, "desde a última troca · 7 nov", barra laranja ~85%, botão "Troquei o grip hoje". Card **Horas por mês · 2026**: barras petróleo com a maior em ciano — mai 8, jun 14, jul 16, ago 18 (ciano), set 17, out 13. Card **Seu jogo com cada raquete** com selo "BETA" amarelo: "Só jogos com relógio no braço da raquete: 18 com a Diamond 2026, 7 com a Carbon Pro."; legenda roxo = Heroe's Diamond 2026, cinza = Kona Carbon Pro; pares de barras (roxa em cima, cinza embaixo): "Ofensividade 72 vs 61", "Contato acima do ombro 35% vs 28%", "Golpes por hora 471 vs 455"; "Com poucos jogos a diferença pode ser acaso. A comparação fica firme a partir de 10 jogos com cada raquete." **ÚLTIMOS JOGOS COM ELA**: "Arena Pé na Areia · 1h18 — dom, 20 de dez · com Marina — V 6-4 7-5" (verde); "Clube Beira-Mar · 1h — qui, 17 de dez · treino — sem placar"; "Clube Beira-Mar · 1h30 — dom, 13 de dez · com Camila — D 4-6 6-7" (vermelho). Link ciano "Aposentar raquete".
- **Toques:** lápis → editar (Adicionar raquete preenchido); "Troquei o grip hoje" zera o contador; jogo → detalhe do jogo; "Aposentar raquete" move para Aposentadas.
- **Estados capturados:**
  - [Topo](09-perfil-e-confrontos/14-raquete.jpg)
  - [Tela inteira rolada](09-perfil-e-confrontos/14-raquete-inteira.jpg)

### 09.15 Configure seu Vrating
![Configure seu Vrating](09-perfil-e-confrontos/15-configurar-vrating.jpg)

- **Rota técnica:** `RatingSetup` (`sport: 'Beach Tennis'`)
- **Como se chega:** card do Vrating no Perfil; pedido que aparece no Início.
- **O que aparece:** fundo azul-marinho escuro liso (sem foto). Botão "<" e "Vrating · 1 de 4" no topo. "Configure seu Vrating" grande; "É o seu nível de jogo, um número de 0 a 7. Com ele, o Achar jogo mostra partidas e pessoas do seu nível." Card "Beach tennis" com "Trocar" em ciano. "EM QUE CATEGORIA VOCÊ JOGA TORNEIO?" com lista de rádio: "Não jogo torneio / Duas perguntas rápidas acham o seu nível", "Iniciante" (marcado), "D", "C", "B", "A", "Pro". Botão branco "Continuar".
- **Toques:** "Trocar" muda o esporte; escolher e "Continuar" vai para o passo 2 de 4.
- **Estados capturados:** [Passo 1 de 4](09-perfil-e-confrontos/15-configurar-vrating.jpg)
  - [Vídeo que acerta os decimais](09-perfil-e-confrontos/15-configurar-vrating-video.jpg) — "Mostre o seu jogo": "Categoria D vai de 1,50 a 2,49. Um vídeo seu jogando acerta os decimais." Card com "Pelas suas respostas", o número grande em ciano ("2,13") e uma régua de 1,50 a 2,49 com a bolinha onde ele está. "COMO FILMAR" com três dicas. "Escolher vídeo" e "Agora não". Só aparece quando a IA de vídeo estiver ligada (em 21/12/2026 ainda não está).

### 09.16 Vrating revelado
![Vrating revelado](09-perfil-e-confrontos/16-vrating-revelado.jpg)

- **Rota técnica:** `RatingReveal` (`sport: 'Beach Tennis'`, `rating: '3.38'`, `category: 'C+'`, `mode: 'validated'`)
- **Como se chega:** só por notificação (rating validado ou subiu de categoria).
- **O que aparece:** "X" e "VRATING" no topo; fundo de foto desfocada. "Seu Vrating no beach tennis foi validado", "temporário 3,12 →" (3,12 em ciano), número gigante ciano "3,38", "Categoria C+". Linha "Provisório" / "confiabilidade 42%" (42% em ciano) com barra ciano ~42%. "Calculado com 5 jogos validados e 6 torneios da federação. Fica mais preciso a cada jogo." Botão ciano "Compartilhar" e link sublinhado "Ver no perfil".
- **Toques:** "Compartilhar" → imagem do Vrating para story (RatingShare); "Ver no perfil" → Perfil; "X" fecha.
- **Estados capturados:** [Validado](09-perfil-e-confrontos/16-vrating-revelado.jpg)

---

## 10 · Desempenho e relógio

Onde o jogo gravado pelo relógio vira números: a tela do jogo com Reset, golpes, ofensividade, contato no ar, ralis, batimentos e zonas, e as telas para ligar o relógio (Apple Watch/Wear, Garmin, WHOOP, Saúde). Fecha com duas telas de desenvolvimento (Posts do relógio e Pulseira QC).

**Como ler as cores dos números (valem para o app todo):** ciano #4FD4E3 = destaque e "dado do registro"; salmão/coral #FF8A7A = batimento (FC); verde-limão = calorias; lilás #B7A3FF = métrica Beta (golpes); etiqueta amarela "BETA" = medida ainda em teste. Cada card tem à direita a origem do dado: bolinha coral + "RELÓGIO" (veio do relógio), bolinha coral + "BRAÇO DA RAQUETE" (só existe com o relógio no braço que segura a raquete) ou bolinha ciano + "REGISTRO" (o que a pessoa digitou: placar, duplas, intensidade).

**Os cards do post (C1–C13), para comparar:** esta tela de jogo NÃO é o post; ela mostra os mesmos dados em blocos maiores. Os blocos correspondem aos cards do post assim: Reset → C13 Reset; Golpes → C9 Golpes; FC média e "Batimentos no jogo" → C3 Batimentos; "Zonas de FC" → C4 Esforço; Calorias → C5 Calorias (passos → C6 Movimento); Ofensividade → C7 Ofensividade; "Contato no ar" → C10 Contato no ar; "Quem jogou" → C1 Jogo. "Ralis" e "Golpes a cada 10 minutos" só existem aqui (não viram card de post).

### 10.1 Jogo (detalhe de um jogo com relógio)
![Jogo com relógio](10-desempenho-e-relogio/01-jogo-com-relogio.jpg)

- **Rota técnica:** `GameDetail` (`{ gameId }`)
- **Como se chega:** Perfil → lista de jogos; Início → "Seu último jogo"; Resumo do relógio → "Como foi o jogo?"; "ver jogo completo" num post.
- **O que aparece (de cima para baixo):**
  - Cabeçalho "JOGO" com "<" à esquerda e, à direita, dois botões redondos: "⋮" (mais opções) e lápis (editar). Fundo: quadra desfocada (escuro em cima, cinza-bege embaixo).
  - Chips "JOGO" (contorno verde, ícone de bola, letras verdes) e "BEACH TENNIS" (cinza). Abaixo, pílula escura com ícone de relógio "Relógio no braço da raquete" e o link ciano "Corrigir braço". Linha cinza: "Arena Pé na Areia · sáb, 19 dez · 18:40 · dupla com Lucas".
  - **Reset** (card grande, etiqueta "● RELÓGIO"; = C13): número enorme branco "9 s" + "reset médio"; à direita "melhor 5 s · 71 pontos". Três colunas separadas por linhas finas: "10 s / na 1ª metade", "9 s / na 2ª metade", "8 s / depois dos ralis longos". Gráfico de **8 barras verticais** verde-petróleo (#5A8A90 aprox., cantos arredondados), uma a cada 10 minutos, com o valor em cima e o minuto embaixo: 0' = 13 s, 10' = 10 s, 20' = 9 s, 30' = 8 s, 40' = 9 s, 50' = 9 s, 60' = 8 s, 70' = 12 s (barra mais alta = recuperação mais lenta). Rodapé: "Quanto tempo seu coração leva para voltar depois de cada ponto. Quanto menor, mais rápido você se recupera."
  - **Quatro ladrilhos em grade 2×2:** "Duração" **1h18** (ciano claro) "medida pelo relógio"; "Golpes" + selo amarelo "BETA" **612** (lilás) "7,8 por minuto"; "FC média" **142 bpm** (salmão) "pico de 178"; "Calorias" **512 kcal** (verde-limão) "4.860 passos".
  - **Ofensividade** ("BETA" + "● BRAÇO DA RAQUETE"; = C7): **72%** "ofensiva"; à direita "sua média: 68%". Régua horizontal em 4 trechos — "Defensiva" (0–25), "Equilibrada" (25–50), "Ofensiva" (50–75, aceso em lilás #B7A3FF, rótulo lilás), "Ataque" (75–100) — os outros trechos em cinza-escuro. Texto: "439 de 612 contatos acima do ombro. É altura, não intenção: um lob alto também conta."
  - **Contato no ar** ("BETA" + "● BRAÇO DA RAQUETE"; = C10): mapa de calor em **grade 5 × 5** de retângulos arredondados, visto de trás do jogador. Eixo vertical "alto" (em cima) a "baixo" (embaixo); eixo horizontal "Esquerda" a "Direita". Cor vai do cinza-escuro (nenhum contato; toda a coluna da esquerda) ao petróleo e ao ciano vivo (#4FD4E3, mais contatos). As células mais claras ficam nas duas linhas de cima, nas colunas do meio e meio-direita. Texto: "A mancha mais quente fica à sua frente, no alto. Visto de trás de você."
  - **Ralis** ("BETA" + "● BRAÇO DA RAQUETE"; sem card de post): **195** "ralis"; à direita "38 min de bola rolando · 49%". Quatro números em 2×2: "~54 s / maior rali · 13 toques seus", "~12 s / rali médio", "79 / ralis longos, de 10 s ou mais", "151 bpm / pico de batimento no maior rali". Texto: "Rali aqui é o ponto em que você tocou na bola: o ponto que o seu parceiro jogou sozinho não entra. Os segundos são estimados pelos seus golpes. O maior rali não conta o aquecimento, no começo do jogo."
  - **Golpes a cada 10 minutos** ("BETA" + "● BRAÇO DA RAQUETE"): 8 barras verticais petróleo, com o número em cima: 0' = 58, 10' = 66, 20' = 70, 30' = 76, 40' = 88, 50' = 104, 60' = **120** (a única barra acesa em ciano vivo, a maior), 70' = 30 (trecho final curto). Rodapé: "Ritmo mais alto entre 60 e 70 min: 120 golpes."
  - **Batimentos no jogo** ("● RELÓGIO"; = C3): **142** "bpm de média · pico de 178 aos 64 min". Gráfico de linha coral/salmão (#FF8A7A) serrilhado com área preenchida em degradê coral transparente para baixo; começa baixo à esquerda, sobe rápido, oscila no meio e tem o pico marcado com uma bolinha coral perto do fim (64 min). Eixo de tempo só nas pontas: "0" e "1h18".
  - **Zonas de FC neste jogo** ("● RELÓGIO"; = C4 Esforço): barra horizontal única dividida pelo tempo em cada zona — Z1 azul-acinzentado #6BA1C5 (fiapo), Z2 ciano #4FD4E3, Z3 coral apagado (55%), Z4 coral médio (80%), Z5 coral cheio #FF8A7A. Embaixo os números: "1% Z1", "16% Z2", "59% Z3", "22% Z4", "3% Z5". Frase: "84% do jogo em esforço moderado a alto."
  - **Quem jogou** ("● REGISTRO"; = C1): "Duplas", colunas "1º" e "2º". Linha 1: dois avatares (círculos claros sobrepostos), "Bruno e Lucas" em negrito, selo verde "Vitória", placar **6** e **7** em branco. Linha 2: "Gustavo e Camila", **4** e **5** em cinza. Rodapé: "O placar vem do registro, nunca do relógio."
  - **Como foi a intensidade** ("● REGISTRO"): régua de 4 trechos "Leve · Moderado · Moderado-alto · Intenso"; os três primeiros acesos em ciano, "Moderado-alto" em negrito, "Intenso" apagado. Texto: "Carga = 78 min × 3 (moderado-alto) = 234. Entra na carga da sua semana."
  - Botão ciano largo no fim: ícone do Instagram + "Compartilhar no story". Sem barra de abas.
- **Toques:** "⋮" abre a folha com "Puxar do relógio" (quando há jogo do relógio para juntar), "Excluir jogo" e "Cancelar"; o lápis abre o registro em modo edição (`RegisterGame` mode 'edit'); "Corrigir braço" pergunta "O relógio estava no outro braço?" e, confirmando, apaga golpes, ofensividade, contato no ar e ralis desse jogo (batimento, calorias e passos ficam; não dá para desfazer); "Compartilhar no story" abre a tela de sticker do jogo (`ShareGame`, ver área 14). Quem foi marcado (não é o dono) vê só o lápis "Minha marcação".
- **Estados capturados:**
  - [Topo (Reset e ladrilhos)](10-desempenho-e-relogio/01-jogo-com-relogio.jpg)
  - [Tela inteira rolada](10-desempenho-e-relogio/01-jogo-com-relogio-inteira.jpg) — todos os blocos acima, de Reset até "Compartilhar no story".
- **Observações:** jogo de teste de beach tennis com relógio no braço da raquete; é a tela de referência mais completa dos números do relógio. Sem relógio no braço da raquete (ou no padel/tênis sem modelo de golpe), somem os blocos com "BRAÇO DA RAQUETE" e o ladrilho de golpes.

### 10.2 Dispositivos
![Dispositivos](10-desempenho-e-relogio/02-dispositivos.jpg)

- **Rota técnica:** `Devices` (`{ brand, fromRegister }` opcionais)
- **Como se chega:** Configurações → "Dispositivos"; Metas → "Conectar relógio"; registro do jogo → "Puxar do relógio"; pílula Registrar do Início quando falta relógio.
- **O que aparece (de cima para baixo):** fundo azul-marinho quase preto, cabeçalho "DISPOSITIVOS". Pergunta grande em fonte fina: "Com o que você joga?". Linha larga "Sem relógio / O celular conta o tempo" com ">". Grade de 2 colunas de cartões escuros com contorno, cada um com o logotipo da marca em branco: "GARMIN", "HUAWEI" (com a flor), "amazfit", "POLAR", "xiaomi" (com o quadradinho "mi"), "COROS", "SAMSUNG" e "Outra marca". Sem barra de abas.
- **Toques:** cada marca abre o passo a passo dela (tutorial com desenhos) e o pedido de permissão do Saúde; Garmin leva à tela 10.4; WHOOP à 10.5; "Sem relógio" deixa o celular contar o tempo (jogo sem batimento); "Outra marca" ensina a ligar pelo Saúde/Health Connect.
- **Estados capturados:** [Escolher aparelho](10-desempenho-e-relogio/02-dispositivos.jpg); [com o convite do guia](10-desempenho-e-relogio/02-dispositivos-convite-do-guia.jpg), a linha "O que o relógio faz no seu jogo" com X, só na primeira vez (guia em 12.7).
- **Observações:** na captura não aparecem o cartão do Apple Watch (só aparece no iPhone de verdade; no Android vira Wear OS) nem o do WHOOP (só quando a integração está liberada para a conta). Com um aparelho já ligado, aparece também uma linha de estado em cima da lista.

### 10.3 Ajustes do relógio
![Ajustes do relógio](10-desempenho-e-relogio/03-ajustes-do-relogio.jpg)

- **Rota técnica:** `Watch`
- **Como se chega:** Dispositivos → "Ajustes do relógio" (quando já há relógio ligado).
- **O que aparece (de cima para baixo):** cabeçalho "AJUSTES DO RELÓGIO". Card de vidro escuro de estado com só "último jogo há 1 h" no rodapé (a linha de cima, com o nome do relógio e o estado, sai em branco na captura). Card de lista: "WHOOP / Conectado · último treino em 20 de dez" com botão-pílula "Gerenciar"; linha "Outra marca · tempo, batimento e calorias pelo Saúde" com ">". Resto da tela vazio (quadra desfocada).
- **Toques:** "Gerenciar" abre a tela do WHOOP (10.5) — ou a do Garmin, quando houver Garmin; "Outra marca…" volta para a grade de Dispositivos.
- **Estados capturados:** [WHOOP conectado](10-desempenho-e-relogio/03-ajustes-do-relogio.jpg)
- **Observações:** com Apple Watch/Wear/Garmin ligado aparece também a seção "Braço da raquete" ("Você troca o braço no próprio relógio, antes do jogo ou na pausa.") e, com o Saúde liberado, a seção "Saúde" com botão "Abrir"; não aparecem nesta captura.

### 10.4 Relógio Garmin
![Relógio Garmin](10-desempenho-e-relogio/04-relogio-garmin.jpg)

- **Rota técnica:** `GarminWatch` (`{ confirm, section }`)
- **Como se chega:** Dispositivos → Garmin; Ajustes do relógio → "Gerenciar" no Garmin.
- **O que aparece (de cima para baixo):** cabeçalho "RELÓGIO GARMIN". Duas partes:
  1. "RELÓGIO COM O APP DO VELLOO" — "Com o app do Velloo no Garmin, a partida vai do relógio direto pra sua conta: tempo, batimento e golpes, prontos pra postar." Card com 3 passos numerados em bolinhas petróleo: "No celular, abra o app Connect IQ e instale o Velloo no seu relógio.", "Abra o Velloo no relógio. Ele mostra um código de 6 números.", "Digite o código aqui embaixo." Campo "Código do relógio" com o modelo "000 000" em cinza grande. Nota cinza: "O contador de golpes do Garmin ainda está em teste: o sensor dele é mais lento que o do Apple Watch e alguns golpes ficam de fora." Link ciano "Tem pulseira Garmin? Ela tem um caminho próprio ›".
  2. "PULSEIRA OU RELÓGIO SEM O APP DO VELLOO" — "Conecte sua conta do Garmin Connect e seus jogos de tênis, padel e pickleball chegam no Velloo sozinhos, prontos pra postar. Cardio e Outro esperam você dizer se foi jogo." Card com 4 passos (conectar, autorizar no navegador deixando "Atividades" marcado, tocar "Voltar para o Velloo", "Pronto…"). Três notas cinza: só tempo, batimento e calorias ("golpes não, porque o Garmin não manda"); "No Garmin não tem beach tennis. Grave como Tênis e troque o esporte na hora de registrar…"; "Joga também com o relógio do Velloo? O jogo do relógio vale. O do Garmin Connect só entra quando o relógio não gravou, até 12 h depois." Botão ciano "Conectar conta Garmin".
  - Barra fixa embaixo: botão cinza (apagado até digitar o código) "Ligar relógio".
- **Toques:** digitar os 6 números e "Ligar relógio" pareia o relógio com o app do Velloo; "Conectar conta Garmin" abre o login do Garmin Connect no navegador; o link da pulseira rola para a segunda parte.
- **Estados capturados:**
  - [Topo (código do relógio)](10-desempenho-e-relogio/04-relogio-garmin.jpg)
  - [Tela inteira rolada](10-desempenho-e-relogio/04-relogio-garmin-inteira.jpg) — mostra a parte da pulseira e o botão "Conectar conta Garmin".
- **Observações:** o login do Garmin abre no navegador do celular e não tem imagem.

### 10.5 WHOOP
![WHOOP](10-desempenho-e-relogio/05-whoop.jpg)

- **Rota técnica:** `Whoop` (`{ confirm }`)
- **Como se chega:** Dispositivos → WHOOP; Ajustes do relógio → "Gerenciar".
- **O que aparece (de cima para baixo):** cabeçalho "WHOOP". Card de vidro: "WHOOP conectado" e, à direita, selo verde com check "Conectado"; "Conectado desde 18 de nov"; "Último treino importado: beach tennis, 20 de dez às 19:30"; botão-pílula "Sincronizar agora" e link ciano "Desconectar". Texto branco: "Seus treinos de tênis, padel e pickleball chegam sozinhos em Jogos do relógio, com tempo, batimento e calorias. Batimento e calorias só aparecem num post se você escolher mostrar." Duas notas cinza: "Na lista de esportes do WHOOP não tem beach tennis. Registre lá como Tennis…" e "Joga também com o relógio do Velloo? O jogo do relógio vale. O do WHOOP só entra quando o relógio não gravou, até 12 h depois."
- **Toques:** "Sincronizar agora" busca os treinos novos; "Desconectar" desliga a conta.
- **Estados capturados:** [Conectado](10-desempenho-e-relogio/05-whoop.jpg)
- **Observações:** desconectado, a tela mostra o botão de conectar (login do WHOOP no navegador, sem imagem).

### 10.6 Pra funcionar sozinho (permissões)
![Pra funcionar sozinho](10-desempenho-e-relogio/06-permissoes.jpg)

- **Rota técnica:** `Permissions` (`{ platform, next }`)
- **Como se chega:** sozinha, ao conectar um relógio; também em Configurações → área de desenvolvimento "Permissões (pedir uma vez)".
- **O que aparece (de cima para baixo):** cabeçalho "PRA FUNCIONAR SOZINHO" com subtítulo "você libera uma vez e pronto". Texto: "Com isso o Velloo monta o seu jogo sozinho: sabe onde você jogou, lê o relógio e te pergunta como foi na hora certa." Card com três linhas, cada uma com ícone em quadrado colorido: coração-pulso coral em fundo vinho "Saúde e relógio — Batimento, calorias, passos, distância e treinos. Para o Reset, as zonas e o card do jogo."; pino em fundo petróleo "Localização — Para saber em qual arena você está, pôr o local no post e mostrar arenas e atletas perto."; sino em fundo cinza "Notificações — Para perguntar como foi o jogo e você responder sem abrir o app." Caixa clara com escudo: "Seus dados de saúde ficam só no seu perfil. Você muda isso quando quiser em Configurações." Embaixo: botão ciano "Permitir tudo" e link "Escolher um por um".
- **Toques:** "Permitir tudo" dispara os pedidos nativos do sistema em sequência (Saúde, localização, notificações); "Escolher um por um" deixa pedir cada um.
- **Estados capturados:** [Pedido único](10-desempenho-e-relogio/06-permissoes.jpg)
- **Observações:** os pedidos de permissão do iPhone/Android são nativos e não têm imagem.

### 10.7 Faltou o coração
![Faltou o coração](10-desempenho-e-relogio/07-faltou-o-coracao.jpg)

- **Rota técnica:** `HealthPermission` (`{ gameLogId }`)
- **Como se chega:** no jogo, aviso "Sem batimento. Liberar"; notificação push; Configurações → área de desenvolvimento "Faltou o batimento".
- **O que aparece (de cima para baixo):** cabeçalho "FALTOU O CORAÇÃO" com subtítulo "jogo de ontem, 18:40". Texto: "O relógio gravou o jogo, mas o celular não deixou o Velloo ler o batimento. Sem ele, não dá para calcular o Reset nem a zona de esforço." Card-lista com 4 linhas: check verde "Tempo em quadra 1h18"; check verde "Calorias e passos 512 kcal · 4.860 passos"; X vermelho "Batimentos — acesso negado no Saúde"; X vermelho "Reset — depende do batimento". "Como liberar" com o caminho em pílulas claras e setas: "Ajustes › Saúde › Acesso a dados › Velloo". Nota: "Liberou, a gente busca o batimento desse jogo de novo. Vale para os próximos também." Botão ciano com engrenagem "Abrir os ajustes do Saúde" e link "Agora não".
- **Toques:** o botão abre os Ajustes do iPhone (Saúde); "Agora não" fecha.
- **Estados capturados:** [Sem batimento](10-desempenho-e-relogio/07-faltou-o-coracao.jpg)

### 10.8 Posts do relógio (teste)
![Posts do relógio (teste)](10-desempenho-e-relogio/08-posts-do-relogio-teste.jpg)

- **Rota técnica:** `WatchPostsLab`
- **Como se chega:** Configurações → seção de desenvolvimento "TESTAR COMPARTILHAMENTO (DEV)" → "Posts do relógio". **É tela de desenvolvimento**: só existe no build de teste, não aparece para o jogador.
- **O que aparece (de cima para baixo):** cabeçalho "POSTS DO RELÓGIO (TESTE)" e aviso "Dados falsos montados da aula de 05/10. Curtir e comentar não funcionam aqui." Depois, uma lista de 14 posts de mentira, um embaixo do outro, no mesmo visual do feed (autor, chips, título, subtítulo que explica o caso, card do jogo em vidro claro sobre a quadra de areia desfocada com rede azul, barra com coração/comentário "0"/avião/compartilhar). Todos os cards estão **recolhidos** (botão "⌄" embaixo):
  1. 18:30 · "Jogo de teste" — "Jogo 58 min · saúde ligada · 3 cards padrão": medalha "Vitória", "Relógio", avatar "Bruno", "Sets 2–0", "6-4 · 7-5", linha "58min em quadra • 640 kcal • 134 bpm".
  2. 17:30 · "Jogo de teste" — "Jogo 58 min · saúde ligada · os 8 cards": mesmo card recolhido do 1.
  3. 16:30 · "Treino de teste" (chip "TREINO" ciano com relógio) — "Aula 05/10 · saúde DESLIGADA (pulse cai)": card "Treino · Relógio", **8min** "em quadra", embaixo só "Intenso" (sem kcal nem bpm, porque a saúde está desligada).
  4. 15:30 · "Treino de teste" — "Aula 05/10 · post de app antigo (sem escolha)": "8min em quadra", "50 kcal • 131 bpm".
  5. 14:30 · "Jogo de teste" — "Nenhum card escolhido": igual ao 1.
  6. 13:30 · "Treino de teste" — "Sessão curta · 7 golpes": **3min** "em quadra", "50 kcal • 131 bpm".
  7. 12:30 · "Jogo de teste" — "Detector antigo · sem família nem lado": "Vitória · Relógio", "2–0", "8min em quadra • 50 kcal • 131 bpm".
  8. 11:30 · "Jogo de teste" — "Relógio sem batimento": "8min em quadra • 50 kcal • Intenso" (a intensidade entra no lugar do bpm).
  9. 10:30 · Moove Arena · "Torneio de 09/10 · Rodada 7" — "Torneio · vitória em dupla 4×3 (sem relógio)": "Vitória em dupla · Jogo", "Bruno e José **4–3** Ronny e Felipe"; linha "José no jogo · Ronny e Felipe marcados".
  10. 09:30 · mesmo torneio — "Torneio · derrota 3×4 (sem relógio)": ícone de bola "Jogo em dupla", "**3–4**", "Johnatan e Willi…" (perdedor em cinza, vencedor em preto).
  11. 08:30 · mesmo torneio — "Jogo com sets e FOTO (faixa estreita)": card "Vitória em dupla · Jogo", "Sets **2–1**", "6-4 · 3-6 · 10-8", "Bruno e José" × "Ana e Bia", por cima da borda de cima de uma foto — a foto sai como um retângulo cinza vazio.
  12. 07:30 · "Treino" — "Treino 1 h moderado (sem relógio)": etiqueta "Treino" (não "Relógio"), **1h** "em quadra", "Moderado".
  13. 06:30 · Cleudi Bertão · Aloha Beach Sports · chip "TORNEIO" (verde, troféu) · "Masculino 60+ · Grupo A": "Jogo em dupla · Torneio", "Cleudi e Mateus **6–7** Juan e Marcus"; faixa com troféu "Grupo A · Masculino 60+ / Torneio Aloha Beach - 15 a 18 de O…" e link ciano "Ver torneio".
  14. 05:30 · Moove Arena · "Jogo de segunda à tarde" — "Jogo livre 1 h intenso, dupla sem placar": "Jogo em dupla · Jogo", **1h** "em quadra", avatares "Bruno e José • Intenso"; "José no jogo".
- **Toques:** "⌄" abriria o card do jogo e os cards de métrica escolhidos (setas e bolinhas para passar); compartilhar gera o sticker; curtir e comentar não funcionam aqui.
- **Estados capturados:**
  - [Topo](10-desempenho-e-relogio/08-posts-do-relogio-teste.jpg)
  - [Tela inteira rolada](10-desempenho-e-relogio/08-posts-do-relogio-teste-inteira.jpg) — os 14 posts.
- **Observações:** serve para conferir no aparelho como o post do relógio fica em cada caso (saúde ligada/desligada, sem batimento, detector antigo, sem relógio). Na captura **nenhum card foi aberto**, então os cards de métrica (C3 Batimentos, C4 Esforço, C7, C10, C13 etc.) não aparecem aqui; só a faixa recolhida. A foto do caso 11 vem da internet e não carregou.

### 10.9 Pulseira QC (teste)
![Pulseira QC (teste)](10-desempenho-e-relogio/09-pulseira-qc-teste.jpg)

- **Rota técnica:** `QcBandLab`
- **Como se chega:** Configurações → seção de desenvolvimento → "Pulseira QC". **É tela de desenvolvimento** (teste da pulseira QC por Bluetooth), não aparece para o jogador.
- **O que aparece:** cabeçalho "PULSEIRA QC (TESTE)" e só o texto "O módulo da pulseira não está neste build. Ele só entra no build de desenvolvimento, num celular de verdade (no iPhone, não no simulador)." Resto vazio.
- **Estados capturados:** [Sem o módulo](10-desempenho-e-relogio/09-pulseira-qc-teste.jpg)
- **Observações:** a tela de verdade (conectar a pulseira e ver os dados ao vivo) só funciona num iPhone com o build de desenvolvimento; aqui aparece vazia.

---

## 11 · Conversas e Vel

As mensagens do app: a lista de conversas (pessoas, arenas e grupos), a conversa aberta, a Vel (assistente com IA do Velloo, que tira dúvida, registra sugestão e até reserva quadra) e a criação de grupo. Tudo no visual Vidro: fundo escuro no alto clareando para um cinza-bege desfocado, balões de vidro escuro para quem fala com você e balões ciano #4FD4E3 com texto escuro para o que você mandou.

### 11.1 Conversas
![Conversas](11-conversas-e-vel/01-conversas.jpg)

- **Rota técnica:** `ChatList` (`requests: true` abre direto os pedidos de mensagem)
- **Como se chega:** Início → botão de chat no topo; Tudo → "Conversas".
- **O que aparece (de cima para baixo):**
  - **Cabeçalho:** "<" e o título "CONVERSAS" em maiúsculas brancas; à direita, botão redondo "+".
  - **Seletor de duas abas** em pílula escura: "Conversas 3" e "Grupos 2" (a aba ativa fica branca com texto escuro; o número da inativa aparece em ciano).
  - **Aba Conversas:** campo "Buscar conversas" com lupa. Depois, a **Vel fixa no topo** num card de vidro petróleo com borda ciano: mascote ciano, "Vel" + etiqueta "IA", a última frase ("Boa ideia! Anotei e passei pro time de …") e a bolinha ciano "1" de não lida. Abaixo, card "Pedidos de mensagem (1)" com ícone de envelope com pontinho e seta ">". Rótulo "SUAS CONVERSAS" em letras espaçadas cinza e um bloco de vidro cinza com uma linha por conversa: avatar (círculo vazio para pessoas; foto quadrada da quadra de areia para a arena, com selo azul de verificada), nome em negrito, última mensagem cortada com "…", hora em ciano quando há não lidas ("18:40", "16:05") e bolinha ciano com o número ("2", "1"); sem não lidas a hora fica cinza ("ontem") e a prévia também. Linhas: "Marina Alves — Leva aquela raquete nova pra eu test…", "Arena Pé na Areia — Reservado! Quadra 3, amanhã às 19h. …", "Gustavo Mello — Fechou 👊". Sem barra de abas.
  - **Aba Grupos:** grade de cards de grupo lado a lado. Cada card tem um mosaico 2×2 de iniciais em quadradinhos pastel (laranja, pêssego, lilás, verde-água, azul — "MA GM / TC CR"), o tempo da última mensagem no canto ("há 19 min" em ciano quando tem não lida, com bolinha "2"; "há 8 h" em cinza), o nome ("Galera de quinta", "Beach de domingo"), "10 pessoas"/"6 pessoas", a última mensagem ("Gustavo: Quadra 2 reservada pra quinta 19h …" em branco se não lida; "Bruno: Vou sim, conta comigo!" em cinza) e, se o grupo tem ranking, a pílula "🏆 Ranking · 2º" (troféu amarelo). O card com novidade tem borda ciano. Abaixo, um card de borda tracejada "Criar grupo" com botão "+" petróleo e "Junte a galera pra combinar jogos e ter um ranking."
- **Toques:** linha/card abre a conversa (11.2); Vel abre a conversa da Vel (11.3); "Pedidos de mensagem" abre a lista de pedidos; "+" e "Criar grupo" levam a Nova mensagem / Novo grupo (11.4); a pílula "Ranking" abre o ranking do grupo.
- **Estados capturados:**
  - [Conversas](11-conversas-e-vel/01-conversas.jpg) — aba Conversas com a Vel, o pedido e 3 conversas.
  - [Grupos](11-conversas-e-vel/01-conversas-grupos.jpg) — aba Grupos com 2 grupos e "Criar grupo".
  - [Pedidos de mensagem](11-conversas-e-vel/01-conversas-pedidos.jpg) — título "PEDIDOS DE MENSAGEM", aviso em card de vidro "De quem você não segue. Quem mandou não sabe que você viu até você aceitar ou responder.", busca e uma linha: "Lucas Prado — Oi, Bruno! Te vi no torneio de sábado. …", "18/12" em ciano e bolinha "1".

### 11.2 Conversa (grupo, pessoa e arena)
![Conversa de grupo](11-conversas-e-vel/02-conversa.jpg)

- **Rota técnica:** `Chat` (`roomId`, `title`, `participantType` = `group` | `user` | `gym`, `kind` = `group` | `direct`)
- **Como se chega:** Conversas → tocar numa linha; Perfil de outra pessoa → "Mensagem"; Perfil da arena → "Conversar".
- **O que aparece (de cima para baixo):**
  - **Cabeçalho** escuro com linha fina embaixo: botão redondo "<" (voltar), avatar (no grupo, dois círculos sobrepostos; na pessoa, um círculo vazio; na arena, a foto quadrada da arena com cantos arredondados — na captura, uma quadra de areia com rede e mar), o nome em branco negrito e, no grupo, "10 pessoas" em cinza. À direita, botões redondos: no grupo, um selo/medalha com contorno ciano (ranking do grupo); na conversa com pessoa, um raio (desafiar); sempre os três pontinhos "⋮".
  - **Faixa do ranking (só no grupo):** pílula de vidro logo abaixo do cabeçalho com três avatares (o do meio em ciano), "Ranking · Dezembro", "1º Marina · 2º Você · 3º Gusta…" e, à direita, "Você" com "2º" em ciano e uma setinha "^" para recolher.
  - **Mensagens:** separadores de dia em pílula cinza no centro ("18/12/2026", "Ontem", "Hoje"); balões dos outros à esquerda em vidro escuro, com o nome da pessoa em cinza acima no grupo ("Thiago", "Marina", "Júlia", "Gustavo"); seus balões à direita em ciano com texto escuro; hora pequena no canto de cada balão; "Lida" em cinza embaixo da sua última mensagem lida. Avisos do sistema em cinza no centro ("Marina adicionou Júlia").
  - **Mensagem da Vel no grupo:** balão maior em vidro azul-petróleo, com "Vel" em ciano acima e o mascote pequeno ao lado: "Marina venceu o Rafael por 6/2 e segue na ponta do ranking Galera de quinta! Bruno está a 4 pontos dela, e o Thiago ainda tem um desafio pra jogar com ele. 🏆".
  - **Embaixo:** campo arredondado "Escreva uma mensagem" e botão redondo com o aviãozinho de enviar. Sem barra de abas.
- **Toques:** "<" volta; avatar/nome abre o perfil da pessoa ou da arena; o raio abre o Desafio rápido contra a pessoa; a medalha abre o ranking do grupo (ou "Criar ranking do grupo" se ainda não tem); a faixa do ranking abre/recolhe; "⋮" abre o menu (silenciar/reativar notificações, sair do grupo, denunciar, e para quem administra a chave "Vel no grupo" — a Vel comenta os jogos e o ranking do grupo); toque em post encaminhado abre a publicação.
- **Estados capturados:**
  - [Grupo "Galera de quinta"](11-conversas-e-vel/02-conversa.jpg) — faixa do ranking, mensagens de Thiago ("Quem topa um rei da quadra domingo que vem?"), Marina, a entrada da Júlia, a mensagem da Vel e Gustavo ("Quadra 2 reservada pra quinta 19h ✅ R$ 30 por pessoa"). Mais acima na conversa (fora da imagem) há um post encaminhado pela Camila: card "Bruno Lima · Beach Tennis / Jogo de sábado / Beach Tennis · 6/4 6/3 · Arena Pé na Areia" com a legenda "Olha o jogo do Bruno ontem 😂".
  - [Conversa com pessoa (Marina Alves)](11-conversas-e-vel/02-conversa-direta.jpg) — conversa sobre fechar dupla pro torneio de janeiro ("Bora! Categoria B?", "Isso, mista B. As inscrições abrem amanhã") até "Leva aquela raquete nova pra eu testar 😅"; botão de raio no cabeçalho.
  - [Conversa com a arena (Arena Pé na Areia)](11-conversas-e-vel/02-conversa-com-a-arena.jpg) — foto da arena no cabeçalho, sem raio; pedido de quadra ("Oi! Tem quadra livre amanhã às 19h?") até "Reservado! Quadra 3, amanhã às 19h. Te esperamos 😉". Conversa curta: a metade de cima fica vazia (só o fundo).
- **Observações:** a tela abre no fim da conversa; mensagens antigas ficam acima (rolar para cima).

### 11.3 Vel (assistente do Velloo)
![Vel](11-conversas-e-vel/03-vel.jpg)

- **Rota técnica:** `VelChat`
- **Como se chega:** Conversas → linha da Vel fixa no topo; Configurações → Ajuda e suporte.
- **O que aparece (de cima para baixo):**
  - **Cabeçalho:** "<", o mascote da Vel (bolinha ciano com olhos e sorriso, como uma bola de tênis), "Vel" com etiqueta "IA" em pílula petróleo, e "Suporte do Velloo · responde na hora".
  - **Conversa (fim dela na imagem):** o final de um **cartão de reserva** que a Vel montou ("R$ 120,00 (pague na arena)", "• Cancelamento grátis até 6 h antes.", e "Feito" em cinza, indicando que já foi confirmado); balão "Pronto! Quadra 3 reservada para amanhã às 19h. Chama a galera pela reserva pra dividir o valor. 🎾" com botão-pílula "Ver reserva" (contorno ciano, fundo petróleo); seu balão ciano "Sugestão: dava pra ter um modo noturno no placar do relógio" com a linha cinza "Anexado: versão 2.14.0 (iPhone) · tela Início"; resposta "Boa ideia! Anotei e passei pro time de produto. Você recebe aqui quando ela mudar de status."; pílula de confirmação com check ciano "Sugestão registrada · nº 1284".
  - **Atalhos:** quatro pílulas com contorno ciano: "Tenho uma dúvida", "Quero sugerir", "Algo deu errado", "Falar com uma pessoa".
  - **Embaixo:** botão redondo de imagem (mandar print), campo "Escreva pra Vel" e enviar.
- **Mais acima na conversa (fora da imagem, pelos textos da tela):** boas-vindas de 17/12 ("Oi, Bruno! Sou a Vel, do Velloo. Pra achar jogo com gente do seu nível perto de você, configure o seu Vrating…") com botões "Configurar meu Vrating" e "Achar jogo"; pergunta "Como faço pra registrar um jogo de dupla e marcar meu parceiro?" com a resposta passo a passo e botão "Ver marcações"; o pedido "Reserva a quadra 3 da Arena Pé na Areia amanhã às 19h pra mim?" e o cartão "Reservar quadra" com linhas Arena "Arena Pé na Areia", Quadra "Quadra 3", Quando "seg 21/12 · 19h–20h", Valor "R$ 120,00 (pague na arena)".
- **Toques:** os atalhos começam cada tipo de conversa (dúvida, sugestão, problema, pedir uma pessoa do time — aí o campo vira "Mensagem para o time"); "Ver reserva" abre a reserva; botões dos cartões confirmam a ação; imagem anexa um print (até 4 MB); dá para gravar áudio.
- **"Ajudou?":** embaixo da última resposta aparece a linha pequena "Ajudou?" com as pílulas "Sim" e "Não". O "Não" faz a Vel pedir o que faltou e oferecer uma pessoa.
- **Sugestões no "Oi":** no lugar dos quatro atalhos, a conversa pode abrir com até três sugestões da conta ("Ver minha próxima reserva", "Configurar meu Vrating", "Como foi a minha semana?").
- **A Vel nas outras telas:** o mascote fica no canto direito do topo em Dispositivos, Achar jogo, Vrating (primeiro passo), Inscrição em torneio e Reserva. O toque abre esta conversa com as dúvidas daquela tela.
- **Estados capturados:** [Vel](11-conversas-e-vel/03-vel.jpg) — fim da conversa com reserva feita e sugestão registrada; [Ajudou?](11-conversas-e-vel/03-vel-ajudou.jpg) — dúvida de relógio respondida, com o botão da tela e a avaliação (captura em tamanho menor).

### 11.4 Novo grupo
![Novo grupo](11-conversas-e-vel/04-novo-grupo.jpg)

- **Rota técnica:** `NewChatGroup`
- **Como se chega:** Conversas → "Nova mensagem" / "Criar um grupo".
- **O que aparece (de cima para baixo):** título "NOVO GRUPO" em maiúsculas com "<"; campo "Nome do grupo (ex.: Dupla de sábado)"; campo de busca com lupa "Buscar por nome ou @tag"; rótulo "Quem você segue"; no meio, círculo petróleo com ícone de pessoas em ciano, "Busque quem vai no grupo" e "Quem você segue aparece aqui. Busque pelo nome ou @tag."; embaixo, a nota "Quem não segue você recebe um convite e entra quando aceitar." e o botão largo "Criar grupo" apagado (cinza) até escolher alguém. Sem barra de abas.
- **Toques:** buscar e tocar em pessoas para incluí-las; "Criar grupo" cria e abre a conversa do grupo.
- **Estados capturados:** [Novo grupo](11-conversas-e-vel/04-novo-grupo.jpg) — sem ninguém escolhido.
- **Observações:** a lista "Quem você segue" aparece vazia no teste (só o aviso do meio).

---

## 12 · Configurações

O menu da conta: editar perfil, plano, esportes, aparelhos, metas, raquetes, privacidade, senha, ajuda e termos. Todas as telas seguem o visual Vidro (fundo escuro no topo clareando para a quadra desfocada, cards de vidro, destaque ciano) e não têm barra de abas.

### 12.1 Configurações
![Configurações](12-configuracoes/01-configuracoes.jpg)

- **Rota técnica:** `Settings` (`{ openFeedSports }` opcional)
- **Como se chega:** Perfil → "Configurações" (engrenagem); folha "Tudo" → Conta.
- **O que aparece (de cima para baixo):** cabeçalho "CONFIGURAÇÕES". Avatar redondo vazio, "Olá, Bruno Lima" e "@bruno.lima". Depois listas em cards de vidro, cada linha com ícone em quadradinho escuro à esquerda e ">" ou chave à direita:
  - **CONTA:** "Editar perfil" (lápis); "Meu plano / Top" (estrela); "Esportes e níveis / Beach tennis, padel e pickleball" (raquete); "Esportes no feed / Beach tennis, Padel e Pickleball" (filtro); "Perfis pra seguir na Home / Sugestões de quem seguir no topo da Home" com chave ciano ligada; "Dispositivos" (relógio); "Metas da semana / 5 jogos · 4h · 2.000 kcal" (medalha); "Raquetes / 4 cadastradas".
  - **PRIVACIDADE E AVISOS:** "Privacidade / O que quem visita vê · quem pode te marcar" (escudo); "Reset nos posts / O post do jogo mostra quanto seu coração leva para voltar" (coração, chave ligada); e, pelo texto da tela (não visível nas imagens), "Juntar os relógios do jogo / Quem jogou com você vê seus toques, nunca o batimento", "Avisos de reserva / Lembrete antes do jogo e o “começa em 30 min”" e "Trocar senha".
  - **COMUNIDADE:** "Compartilhar app". **AJUDA:** "Ver o tour do Início", "Termos de uso", "Política de privacidade", "Ajuda e suporte".
  - Duas seções de desenvolvimento (só no build de teste, o jogador não vê): "TESTAR COMPARTILHAMENTO (DEV)" — "Streak", "Jogo Registrado", "Desafio Rápido", "Jogo de Torneio", "Posts do relógio", "Pulseira QC", "Ranking"; e "REGISTRO AUTOMÁTICO (DEV)" — "Post resumido (jogo do relógio)", "Como foi o jogo? (fim da reserva)", "Push com Puxado / Tranquilo / Fraco", "Quem jogou com você? + comemoração", "Foto + frase (no seu último jogo)", "Sequência começou", "Permissões (pedir uma vez)", "Faltou o batimento".
  - No fim: "Sair da conta", "Excluir conta" e "Versão 2.0".
- **Toques:** "Editar perfil" e "Esportes e níveis" abrem Editar perfil; "Meu plano" abre os planos Velloo+ (área 13); "Esportes no feed" abre a escolha de esportes do Descobrir; "Dispositivos" abre a área 10; "Metas da semana" abre Metas; "Raquetes" abre Equipamentos; "Privacidade" → 12.2; "Trocar senha" → 12.4; "Ajuda e suporte" → 12.5; "Termos de uso" → 12.6; "Política de privacidade" abre o site do Velloo; "Compartilhar app" abre a folha de compartilhar do sistema; "Ver o tour do Início" refaz o tour; "Excluir conta" pede confirmação. As linhas de teste abrem os stickers da área 14 e as telas 10.6–10.9.
- **Estados capturados:**
  - [Topo](12-configuracoes/01-configuracoes.jpg)
  - [Tela inteira rolada](12-configuracoes/01-configuracoes-inteira.jpg) — **quebrada**: depois de "Reset nos posts" a imagem fica só com o fundo desfocado; o resto da lista não foi desenhado.
- **Observações:** conforme a conta, aparecem também "Idioma", "Pedidos para seguir" (conta privada) e "Contas conectadas" (12.3).

### 12.2 Privacidade
![Privacidade](12-configuracoes/02-privacidade.jpg)

- **Rota técnica:** `Privacy`
- **Como se chega:** Configurações → "Privacidade".
- **O que aparece (de cima para baixo):** cabeçalho "PRIVACIDADE".
  - "O QUE QUEM VISITA VÊ" — "No seu perfil, dentro do Resumo da aba Jogos. Só o que estiver ligado." Card com 6 chaves: "Semana e hábito / dias e tempo em quadra" (ligada, ciano), "Onde você joga / arenas e quantos jogos em cada" (ligada), "Placares e aproveitamento / vitórias, derrotas e torneios" (ligada), "Estilo de jogo / ofensividade e zona de contato · relógio" (desligada, branca), "Batimentos e calorias / só você vê, a não ser que ligue aqui" (desligada), "Raquetes / a padrão de cada esporte, sem horas" (ligada).
  - "QUEM PODE TE MARCAR EM JOGOS" — três opções em cards com bolinha de seleção: "Todo mundo / com confirmação sua" (selecionada: fundo petróleo com borda ciano), "Só quem eu sigo / os outros não conseguem te marcar", "Ninguém / você registra os próprios jogos". Card "Entrar direto no histórico / Quando quem marcou é alguém que você segue, sem pedir confirmação." com chave desligada.
  - "MAPA DE JOGADORES" — "No Explorar, em Achar jogo. Você aparece na arena onde joga, nunca no lugar exato. Vem desligado." Card "Aparecer no mapa de jogadores" com seletor de 3 partes "Todos" (branco, escolhido) · "Quem eu sigo" · "Ninguém"; "Quem abre o mapa perto te vê, na arena onde você joga."; linha "Minha arena / Arena Pé na Areia não tem beach tennis: no beach …" com link ciano "Trocar".
  - "AVISOS DE JOGO PERTO" — "Quando tem gente procurando jogo que combina com você, perto de onde você joga. No máximo 1 por dia e 3 por semana, nunca das 22h às 8h." Chave "Beach tennis" ligada.
  - "CONTA" — cadeado "Conta privada / Só seguidores aprovados veem seus posts." (desligada) e a explicação "Com a conta privada, quem quer te seguir pede e você aprova…".
  - "CONTAS BLOQUEADAS" — "Quem você bloqueou não vê seu perfil nem seus posts e não fala com você." e caixa "Você não bloqueou ninguém."
  - Rodapé: "Seus batimentos e o seu estilo de jogo nunca entram num post sem você escolher na hora de publicar."
- **Toques:** cada chave/opção grava na hora; "Trocar" escolhe a arena do mapa.
- **Estados capturados:**
  - [Topo](12-configuracoes/02-privacidade.jpg)
  - [Tela inteira rolada](12-configuracoes/02-privacidade-inteira.jpg)
- **Observações:** o texto da "Minha arena" sai contraditório no teste ("Arena Pé na Areia não tem beach tennis: no beach tennis vale Arena Pé na Areia") — dado de teste, vale conferir.

### 12.3 Contas conectadas
![Contas conectadas](12-configuracoes/03-contas-conectadas.jpg)

- **Rota técnica:** `ConnectedAccounts` (`{ phoneFor }`)
- **Como se chega:** Configurações → "Contas conectadas".
- **O que aparece:** cabeçalho "CONTAS CONECTADAS"; card "Telefone / +55 (60) 99000-0001 · confirmado"; nota centralizada "Entrar com Apple ou Google ainda não está disponível nesta versão do app." Resto vazio.
- **Estados capturados:** [Só telefone](12-configuracoes/03-contas-conectadas.jpg)

### 12.4 Trocar senha
![Trocar senha](12-configuracoes/04-trocar-senha.jpg)

- **Rota técnica:** `ChangePassword`
- **Como se chega:** Configurações → "Trocar senha".
- **O que aparece (de cima para baixo):** cabeçalho "TROCAR SENHA". Texto: "Você entra com o número e a senha. O código no WhatsApp fica só pra quando esquecer." Campo "Senha atual" (com olho para mostrar), link ciano "Esqueci a senha atual". "Senha nova (pelo menos 8 caracteres)" com dois campos, "Senha nova" e "Repita a senha" (cada um com olho). Botão fixo embaixo "Salvar senha" (cinza, apagado até preencher).
- **Toques:** "Esqueci a senha atual" manda o código pelo WhatsApp; "Salvar senha" grava.
- **Estados capturados:** [Vazia](12-configuracoes/04-trocar-senha.jpg)

### 12.5 Ajuda e suporte
![Ajuda e suporte](12-configuracoes/05-ajuda-e-suporte.jpg)

- **Rota técnica:** `Support`
- **Como se chega:** Configurações → "Ajuda e suporte".
- **O que aparece (de cima para baixo):** cabeçalho "AJUDA E SUPORTE". Card de vidro petróleo com borda ciano: mascote da Vel (bolinha ciano com olhos e sorriso), "Vel" + selo "IA", "Dúvida, sugestão ou reclamação? Fal…" e ">". Texto: "Prefere mandar uma mensagem? Conta pra gente o que aconteceu. Ela chega direto na equipe do Velloo e respondemos em até 24 h." "Sobre o quê?" com 5 cartões de escolha: "Algo não funciona", "Dúvida", "Sugestão", "Segurança de crianças e adolescentes / Abuso, exploração ou conteúdo impróprio envolvendo menores", "Outro assunto". "Mensagem" com caixa grande "Escreva aqui" e contador "0/2000". Link sublinhado "Nossos padrões de segurança infantil vellooclub.com/seguranca-infantil". Botão fixo "Enviar" (apagado).
- **Toques:** o card da Vel abre a conversa com a Vel (área 11); escolher o assunto + escrever libera "Enviar".
- **Estados capturados:**
  - [Topo](12-configuracoes/05-ajuda-e-suporte.jpg)
  - [Tela inteira rolada](12-configuracoes/05-ajuda-e-suporte-inteira.jpg) — mostra a caixa de mensagem e o link de segurança infantil.

### 12.6 Termos de uso
![Termos de uso](12-configuracoes/06-termos-de-uso.jpg)

- **Rota técnica:** `Terms`
- **Como se chega:** Configurações → "Termos de uso"; também pela tela de login.
- **O que aparece:** cabeçalho "TERMOS DE USO", "Versão 2.0" e o texto corrido em seções numeradas com título branco e parágrafos cinza: "1. Aceitação dos termos", "2. Quem pode usar" (mínimo 13 anos), "3. Conteúdo publicado por você", "4. Tolerância zero com conteúdo e comportamento abusivos", "5. Denúncia e bloqueio", "6. Partidas, rankings e pontuação", "7. Reservas e pagamentos em arenas", "8. Encerramento da conta", "9. Limitação de responsabilidade", "10. Alterações e contato".
- **Estados capturados:** [Topo](12-configuracoes/06-termos-de-uso.jpg)
- **Observações:** o texto ainda descreve o Velloo como "rede social gamificada para jogadores de beach tennis" (sem citar padel, tênis e pickleball).

---

### 12.7 Guias: Achar jogo, Relógio e Velloo+
![Guia do Achar jogo](12-configuracoes/07-guia-achar-jogo-1.jpg)

- **Rota técnica:** `Guide` (`{ topic: 'match' | 'watch' | 'plus' }`)
- **Como se chega:** convite de uma linha no Achar jogo (04.3) e em Dispositivos (10.2); botão na tela Velloo+ (13.1); Configurações → Ajuda.
- **O que aparece:** fundo escuro, X e o título em maiúsculas; um desenho animado no meio, título, uma ou duas frases, três pontinhos e o botão ciano "Próximo". No último passo o botão leva à função.
- **Estados capturados:**
  - Achar jogo: [Entre num jogo com vaga](12-configuracoes/07-guia-achar-jogo-1.jpg), [Avise que quer jogar](12-configuracoes/07-guia-achar-jogo-2.jpg), [Ou abra o seu jogo](12-configuracoes/07-guia-achar-jogo-3.jpg)
  - Relógio: [Comece no pulso](12-configuracoes/07-guia-relogio-1.jpg), [Jogue, ele mede](12-configuracoes/07-guia-relogio-2.jpg), [O jogo chega no celular](12-configuracoes/07-guia-relogio-3.jpg)
  - Velloo+: [Seus lances viram highlights](12-configuracoes/07-guia-velloo-mais-1.jpg), [Filme e mande o vídeo](12-configuracoes/07-guia-velloo-mais-2.jpg), [Veja onde melhorar](12-configuracoes/07-guia-velloo-mais-3.jpg)
- **Observações:** pessoas, placares e notas dos desenhos são exemplos. O guia do Velloo+ só aparece em Configurações para quem já vê o Velloo+.

## 13 · Planos e Velloo+

O Velloo+ é a parte paga do app: os planos Básico, Regular e Top (assinatura mensal pela loja), e o que eles liberam — highlights dos seus lances, análise de vídeo de jogo ou aula, revisão do Vrating, plano de evolução e os rankings de golpes medidos no vídeo. Competir continua grátis (torneios, ligas, ranking, achar jogo, registro e relógio). No teste, Bruno Lima está no plano Top.

**Anatomia comum:** cabeçalho com botão redondo de voltar "<" e título em maiúscula branca (Creato Display); fundo Vidro (azul petróleo no alto, descendo para cinza e grafite); cards de vidro escuro; números grandes em Clash Display; barras de progresso finas em ciano #4FD4E3 sobre trilho cinza; chips de status com contorno verde ("Ativo", "Pronta", "Feito") ou cinza ("Analisando", "Depois"). Nenhuma tela desta área mostra a barra de abas de baixo.

### 13.1 Velloo+ (Meus planos)
![Velloo+](13-planos-e-velloo-plus/01-planos.jpg)

- **Rota técnica:** `Plans` (sem params; aceita `offer` para destacar um plano)
- **Como se chega:** botão Velloo+ do Início (quando a pessoa está no plano grátis; no pago ele abre Minhas análises), Perfil, Explorar, Configurações "Meu plano", "Meu plano" em Minhas análises, "Comparar os 4 planos" na folha de limite.
- **O que aparece (de cima para baixo):**
  - Título "VELLOO+".
  - Card grande "SEU PLANO": nome do plano em letra enorme ("Top") e chip verde "Ativo" à direita; "Renova em 14 de janeiro pelo Google Play.". Três quadros de uso, cada um com rótulo à esquerda e número em negrito à direita: "Highlights hoje — 6 feitos, sem limite"; "Análise de jogo ou aula nesta semana — 38 de 120 min" com barra ciano em cerca de 1/3; "Revisão do Vrating neste mês — 0 de 2" com barra vazia. Embaixo, "As horas de análise voltam a zero em 28 de dezembro." e botão contornado "Gerenciar assinatura".
  - Card com duas linhas com setinha ">": "Minhas análises — Highlights, análise de jogo ou aula e revisão do Vrating" e "Aparelhos — Onde as análises do plano valem".
  - Aviso com ícone "i": "A loja não respondeu neste aparelho. Os preços abaixo são os do Velloo; para assinar, entre na sua conta da loja e abra esta tela de novo."
  - (abaixo da dobra) Três cards de plano, cada um com nome, preço grande "R$ xx,xx por mês" e um círculo de seleção à direita:
    - "Básico" — "R$ 29,90 por mês" · "2 highlights por dia" · "1 h de análise de jogo ou aula por mês" · "Rastro da bola, recordes e rankings".
    - "Regular" — "R$ 49,90 por mês" · "4 highlights por dia" · "1 h de análise de jogo ou aula por semana" · "Nota de cada golpe e dicas de melhoria".
    - "Top" (o atual: contorno ciano, fundo petróleo, chip "Seu plano" e círculo ciano com ✓) — "R$ 99,90 por mês" · "Highlights ilimitados" · "2 h de análise por semana, com a da dupla" · "Plano de treino e revisão de cada rali".
  - "O que vem no Top", lista com ícones de check em círculo: "Tudo do Regular", "Plano de treino, sozinho ou com a dupla", "Revisão de cada rali dos seus vídeos", "O que fechar pra chegar na próxima categoria", "2 revisões do Vrating por mês".
  - Textos em cinza: "Highlights dos seus lances e análise de jogo ou aula. Competir continua grátis: torneios, ligas, ranking, achar jogo, registro e relógio."; "Para voltar ao Grátis, cancele a assinatura em Gerenciar assinatura. O plano pago vale até o fim do mês que você já pagou."; e o texto legal da assinatura mensal com renovação automática pelo Google Play.
  - Links ciano "Termos de uso • Política de privacidade".
  - Barra fixa embaixo com o botão de texto "Restaurar compras".
- **Toques:** tocar num plano seleciona (e mostra a lista "O que vem no …" dele) e leva à compra pela loja; "Gerenciar assinatura" abre a assinatura na loja; "Minhas análises" → 13.4; "Aparelhos" → 13.2; "Termos de uso" → Termos; "Restaurar compras" busca compras antigas na loja.
- **Estados capturados:**
  - [Topo (plano Top)](13-planos-e-velloo-plus/01-planos.jpg)
  - [Tela inteira rolada](13-planos-e-velloo-plus/01-planos-inteira.jpg) — os três cards de plano, "O que vem no Top", textos legais e links.
  - [Plano Regular](13-planos-e-velloo-plus/13-planos-plano-regular.jpg) — "SEU PLANO Regular" com chip "Ativo"; as barras aparecem cheias ou quase: "Highlights hoje 4 de 4" (barra ciano cheia), "Análise de jogo ou aula nesta semana 25 de 60 min" (barra em cerca de 40%), "Revisão do Vrating neste mês 1 de 1" (cheia).
  - [Plano Regular, tela inteira rolada](13-planos-e-velloo-plus/13-planos-plano-regular-inteira.jpg) — o card "Regular" é o destacado (contorno ciano, "Seu plano", ✓) e Básico e Top ficam com círculo vazio. A lista vira "O que vem no Regular": "Tudo do Básico", "Vídeo dos seus melhores momentos", "Nota de 0 a 10 por golpe, comparada com você mesmo", "Dicas de melhoria e posicionamento dentro do jogo", "Modo treino com o esqueleto do movimento", "1 revisão do Vrating por mês".
  - [Planos ainda fechados](13-planos-e-velloo-plus/01-planos-em-breve.jpg) — "Velloo+ em breve", o exemplo de highlight (rastro da bola e "SMASH 92 km/h") e o botão "Ver como vai funcionar", que abre o guia (12.7). Com os planos abertos há o link "Como funciona o Velloo+" abaixo da lista do que vem no plano.
- **Observações:** a compra na loja é nativa e não tem imagem; no teste a loja não responde, por isso aparece o aviso "A loja não respondeu neste aparelho" e os preços são os do Velloo. O texto legal fala de Google Play mesmo na moldura de iPhone (dado de teste).

### 13.2 Aparelhos
![Aparelhos](13-planos-e-velloo-plus/02-aparelhos-do-plano.jpg)

- **Rota técnica:** `PlanDevices` (`blocked` quando vem do limite)
- **Como se chega:** Velloo+ → "Aparelhos"; ou automático ao tentar uma análise num terceiro aparelho.
- **O que aparece (de cima para baixo):** título "APARELHOS"; texto "As análises do seu plano valem em até 2 aparelhos. Para usar em outro, remova um daqui."; card de vidro com duas linhas: "iPhone 15 — Usado hoje" com chip ciano contornado "Este aparelho", e "Pixel 8 — Android · Usado em 17 de dezembro" com botão "Remover". O resto da tela é fundo vazio.
- **Toques:** "Remover" pede confirmação e libera a vaga do aparelho.
- **Estados capturados:** [Dois aparelhos](13-planos-e-velloo-plus/02-aparelhos-do-plano.jpg).

### 13.3 Limite do plano (folha "Você usou os 4 de hoje")
![Limite do plano](13-planos-e-velloo-plus/03-limite-do-plano.jpg)

- **Rota técnica:** `PlanLimit` (`{ kind: 'highlights' }`; outros tipos: análise, revisão do Vrating)
- **Como se chega:** ao pedir mais um highlight/análise quando a cota do plano acabou (Nova análise, highlights).
- **O que aparece (de cima para baixo):** a tela de trás fica escurecida e desfocada (azul-marinho); folha que sobe de baixo, azul-marinho quase preto, com alça cinza no topo. Título grande branco "Você usou os 4 de hoje"; "No Regular, são 4 highlights por dia. Amanhã você tem mais 4."; card contornado com a oferta "Top — sem limite · 2 h de análise por semana · + dupla" e o preço "R$ 99,90" à direita; link ciano "Comparar os 4 planos ›"; embaixo, botão ciano largo "Mudar para o Top · R$ 99,90/mês" e o texto ciano "Agora não".
- **Toques:** "Mudar para o Top" leva à compra; "Comparar os 4 planos" fecha a folha e abre Velloo+ (13.1); "Agora não" fecha.
- **Estados capturados:** [Highlights do dia esgotados no Regular](13-planos-e-velloo-plus/03-limite-do-plano.jpg).
- **Observações:** nesta captura a pessoa está no plano Regular (as outras telas da área mostram o Top).

### 13.4 Minhas análises
![Minhas análises](13-planos-e-velloo-plus/04-minhas-analises.jpg)

- **Rota técnica:** `Analyses` (sem params)
- **Como se chega:** botão Velloo+ do Início quando o plano é pago; Velloo+ → "Minhas análises".
- **O que aparece (de cima para baixo):**
  - Título "MINHAS ANÁLISES".
  - Card "PLANO TOP" com link ciano "Meu plano" à direita: "Highlights hoje — 6 feitos, sem limite"; "Análise de jogo ou aula nesta semana — 38 de 120 min" com barra ciano em cerca de 1/3; "Revisão do Vrating neste mês — 0 de 2" com barra vazia; botão ciano largo "+ Nova análise".
  - Card com duas linhas e setinha: "Plano de evolução — O que fechar até a próxima categoria" e "Rankings dos golpes — Na arena, entre amigos e os seus recordes".
  - Seção "ANÁLISES": lista com ícone quadrado à esquerda (raio = análise de jogo ou aula; câmera = highlights), título, linha "Beach tennis · data · duração" e chip de status:
    - "Treino de saque com o Ped…" — "Beach tennis · 21 dez · 38 min" — chip cinza "Analisando" e uma barra ciano de progresso (cerca de 60%) embaixo da linha.
    - "Jogo de domingo com a Marina" (ícone de câmera) — "21 dez · 21 min" — chip verde "Pronta".
    - "Dupla com a Marina na Pé na …" (raio) — "18 dez · 47 min" — chip verde "Pronta".
- **Toques:** "Meu plano" → 13.1; "Nova análise" → 13.5; "Plano de evolução" → 13.8; "Rankings dos golpes" → 13.10; cada linha abre a análise (13.6) ou, se for de highlights, o vídeo dos melhores momentos.
- **Estados capturados:** [Lista com 3 análises](13-planos-e-velloo-plus/04-minhas-analises.jpg).

### 13.5 Nova análise
![Nova análise](13-planos-e-velloo-plus/05-nova-analise.jpg)

- **Rota técnica:** `AnalysisNew` (`{ kind: 'class_analysis', sport: 'Beach Tennis' }`)
- **Como se chega:** Minhas análises → "+ Nova análise"; plano de evolução → "Mandar vídeo para o plano"; rankings dos golpes (quando vazio).
- **O que aparece (de cima para baixo):**
  - Título "NOVA ANÁLISE".
  - "O QUE VOCÊ QUER": três cards com ícone à esquerda — "Highlights do jogo / Sem limite no seu plano" (câmera); "Análise de jogo ou aula / Restam 82 min nesta semana" (raio; é o selecionado: fundo petróleo e contorno ciano); "Revisão do Vrating / Restam 2 neste mês" (calendário). Abaixo: "Mande o vídeo de um jogo, de um treino ou de uma aula. Você recebe os seus números, o que foi bem e o que levar para o próximo jogo."
  - "O QUE É O VÍDEO": seletor de dois lados "Jogo" (ativo, pílula branca) | "Treino ou aula"; "A análise olha os ralis do jogo inteiro."
  - "VÍDEO": botão largo contornado "Escolher vídeo da galeria"; "Até 2 horas, com a câmera parada e a quadra inteira no vídeo."
  - "COMO FILMAR" (card com marcadores): "Deixe o celular parado e deitado, num tripé ou preso na grade." · "Ponha atrás do fundo da quadra, no meio, o mais alto que der: 3 metros ou mais." · "A quadra inteira tem que aparecer, com as linhas e a rede." · "Filme em 1080p e 60 quadros por segundo, sem zoom e com som." · "Mande o vídeo original, sem passar pelo WhatsApp."
  - (abaixo da dobra) "ESPORTE": chips "Beach Tennis" (ativo, ciano) e "Padel"; "Nos outros esportes a leitura do vídeo ainda não está pronta."
  - "ARENA": card com pino "Arena Pé na Areia · pela sua localização" / "Os seus golpes entram no ranking dela." e link "Trocar".
  - Card com chave desligada "Analisar a dupla também — A análise olha você e quem joga do seu lado."
  - "NOME (OPCIONAL)": campo com o exemplo "Ex.: Treino de quinta com o professor".
  - "Restam 82 min de análise nesta semana." e botão ciano largo "Escolher vídeo".
- **Toques:** os três cards trocam o tipo de pedido; "Escolher vídeo da galeria"/"Escolher vídeo" abrem a galeria do celular; depois de escolher, o app segue para marcar quem está no vídeo (13.7) e envia; "Trocar" muda a arena; a chave liga a análise da dupla (Top).
- **Estados capturados:**
  - [Topo](13-planos-e-velloo-plus/05-nova-analise.jpg)
  - [Tela inteira rolada](13-planos-e-velloo-plus/05-nova-analise-inteira.jpg) — esporte, arena, dupla, nome e botão final.
- **Observações:** a galeria é nativa e não tem imagem.

### 13.6 Análise (relatório de um vídeo)
![Análise](13-planos-e-velloo-plus/06-analise.jpg)

- **Rota técnica:** `Analysis` (`{ analysisId }`)
- **Como se chega:** Minhas análises → linha da análise; push "análise pronta"; plano de evolução → "Vídeos deste plano"; Meus recordes nos rankings.
- **O que aparece (de cima para baixo):**
  - Título em maiúscula com o nome da análise, cortado com "…" ("DUPLA COM A MARINA NA …"); linha "Beach tennis · 18 dez · 47 min · Arena Pé na Areia" e chip verde "Pronta".
  - "SEUS 6 MELHORES MOMENTOS": vídeo em destaque com cantos arredondados (na captura, foto de uma quadra de areia na praia com rede e linhas azuis, mar ao fundo), botão de play redondo cinza no centro e duração "0:52" numa pílula escura no canto.
  - Card "O QUE FOI BEM" com ícones de check: "Seu smash saiu melhor que o seu normal." · "Quando você subiu depois do saque, vocês ganharam 9 de 13 pontos." · "Você fechou 7 pontos com uma bola direta." · "Uma curta sua chegou a 92 de precisão."
  - Grade 2×2 de recordes do vídeo (número enorme em Clash Display, unidade pequena ao lado, e o rali com minuto do vídeo): "Saque mais rápido 104 km/h — Rali 12 · 8:32"; "Smash mais rápido 121 km/h — Rali 31 · 24:40"; "Melhor precisão 92 de 100 — Curta cruzada — Rali 8 · 5:01"; "Maior rali 21 toques — Rali 27 · 20:10". Link "Como a precisão é medida?".
  - Card "SEUS GOLPES" com "186 golpes" à direita e "A nota vai de 0 a 10 e compara você com você mesmo: 5 é o seu golpe de sempre." Lista de golpes com contagem; os que têm nota mostram o número grande à direita e uma barra ciano proporcional: "Voleio 48 golpes" (sem nota); "Smash 31 golpes" com chip verde "Acima do seu normal" e nota **6,4**; "Saque 27 golpes" **5,6**; "Esquerda 22 golpes"; "Curta 19 golpes" **5,2**; "Lob 14 golpes" com "Faltam 6 golpes medidos para a sua nota."; "Direita 13 golpes"; "Golpe por cima 8 golpes" **4,6**; "Outros golpes 4 golpes".
  - Card "NOS RANKINGS" com troféus e setas: "1º da Arena Pé na Areia na semana — 121 km/h"; "Recorde pessoal — 92 precisão"; "2º entre os amigos na semana — 104 km/h".
  - "PARA O PRÓXIMO JOGO": três cards de dica, cada um com título em negrito, a dica, os números que a justificam em cinza e os ralis de exemplo:
    - "Curta mais rente à rede" — "No próximo jogo, vale soltar a curta mais baixa, mesmo que ela caia um palmo mais longe da rede." — "11 de 19 curtas passaram a mais de 1 m da rede." / "O rival alcançou 8 das 11 que passaram altas e 2 das 8 mais baixas." — "Rali 14 · 10:40", "Rali 22 · 16:52".
    - "Combinar a bola do meio" — "Vale combinar antes do ponto quem pega a bola do meio, e falar alto na hora." — "4 pontos foram perdidos com a bola passando entre vocês." — "Rali 5 · 3:08", "Rali 19 · 14:30".
    - "Do fundo, ganhar a rede antes de bater" — "Quando a bola pegar você no fundo, vale o lob alto para chegar na rede com a sua dupla e guardar o smash para a próxima." — "6 de 17 smashes saíram do fundo da quadra." / "Dos smashes batidos do fundo, 4 voltaram; dos batidos perto da rede, 2." — "Rali 2 · 1:11".
  - "RALI A RALI": card com 4 ralis, cada um com "Rali N · minuto", a descrição e "**Outra saída:** …": "Rali 2 · 1:11 — 5 toques, você no fundo da quadra. Smash na cruzada, que parou na rede." (Outra saída: lob alto para chegar os dois na rede); "Rali 14 · 10:40 — 7 toques, você no meio da quadra. Curta cruzada, e o ponto foi para o outro lado." (a curta passou a 1,4 m da rede); "Rali 19 · 14:30 — 9 toques, você na rede. Voleio…" (a bola passou entre vocês); "Rali 22 · 16:52 — 11 toques, você no fundo da quadra. Lob, que foi para fora." Link ciano "Ver os 8 ralis".
  - Card "QUEM MAIS DECIDIU" (avatares vazios): "Marina Alves — Fechou 4 pontos no voleio."; "Gustavo Mello — Fechou 5 pontos com o smash." + "O smash decidiu 5 pontos contra você. Vale dar mais altura na bola para esse lado."; "Diego Rocha — Fechou 3 pontos com a curta." + "A curta decidiu 3 pontos contra você. Vale ficar meio passo mais perto da rede."
  - Texto ciano "Apagar análise" no fim.
- **Toques:** play toca o vídeo dos melhores momentos; "Rali N · minuto" abre o vídeo naquele instante quando o vídeo está neste celular (senão fica só o texto cinza, como na captura); "Como a precisão é medida?" abre a explicação no lugar: "A precisão vai de 0 a 100 e junta três medidas: a zona da quadra em que a bola caiu, a distância da lateral e o ângulo."; linhas de "Nos rankings" abrem os Rankings dos golpes (13.10); "Ver os 8 ralis" mostra todos; "Apagar análise" pede confirmação ("Apagar esta análise?").
- **Estados capturados:**
  - [Topo](13-planos-e-velloo-plus/06-analise.jpg) — vídeo, o que foi bem e recordes.
  - [Tela inteira rolada](13-planos-e-velloo-plus/06-analise-inteira.jpg) — golpes com notas, rankings, dicas, rali a rali, quem mais decidiu.
- **Observações:** o vídeo não toca na captura (é uma foto de quadra no lugar). Os nomes de golpe aqui são os da análise de vídeo (Voleio, Smash, Saque, Esquerda, Curta, Lob, Direita, Golpe por cima), diferentes das famílias do relógio.

### 13.7 Quem está no vídeo
![Quem está no vídeo](13-planos-e-velloo-plus/07-quem-esta-no-video.jpg)

- **Rota técnica:** `AnalysisPeople` (`{ video, sport, people }`)
- **Como se chega:** Nova análise, depois de escolher o vídeo; ou Análise ("quem está no vídeo").
- **O que aparece (de cima para baixo):** título "QUEM ESTÁ NO VÍDEO"; "Os quatro estão marcados. Arraste um anel para acertar a posição."; quadro do vídeo (aqui um retângulo azul-marinho escuro com a mensagem "Não deu para abrir este momento do vídeo. Tente outro, ou siga sem marcar: a análise sai do mesmo jeito."); abaixo, setas redondas "‹ ›" com o tempo "2:06" e "Alguém escondido? Troque o momento."; card com 4 linhas numeradas: "1 Você" (círculo ciano), "2 Marina Alves", "3 Gustavo Mello", "4 Diego Rocha — Não aceita marcação: a jogada conta, sem o nome no vídeo.", cada uma com link "Trocar"; botão ciano largo "Salvar".
- **Toques:** setas trocam o momento do vídeo; arrastar os anéis numerados sobre o quadro acerta quem é quem; "Trocar" escolhe outra pessoa para aquele número; "Salvar" volta com as marcações.
- **Estados capturados:** [Quatro marcados, quadro sem imagem](13-planos-e-velloo-plus/07-quem-esta-no-video.jpg).
- **Observações:** no teste o vídeo não abre, então o quadro aparece sem a imagem e sem os anéis sobre os jogadores (o vídeo é nativo).

### 13.8 Plano de evolução (lista)
![Planos de evolução](13-planos-e-velloo-plus/08-planos-de-evolucao.jpg)

- **Rota técnica:** `EvolutionPlans` (sem params)
- **Como se chega:** Minhas análises → "Plano de evolução".
- **O que aparece (de cima para baixo):** título "PLANO DE EVOLUÇÃO"; "Fechar o que te separa da próxima categoria, um foco de cada vez."; card de convite: "Gustavo chamou você para um plano em dupla" / "Aceitando, vocês dois veem o Vrating e os focos um do outro neste plano." com botões "Agora não" (contornado) e "Aceitar" (ciano); card com dois planos, cada um com chip verde "Ativo" e seta: "Fechar o que te separa da próxima categoria — Beach tennis" e "Fechar o que separa vocês da próxima categoria — Padel · com Marina"; botão largo contornado "+ Novo plano".
- **Toques:** "Aceitar"/"Agora não" respondem ao convite; cada plano abre o detalhe (13.9 e 13.12); "Novo plano" abre a escolha "Só eu" / "Eu e a minha dupla" e o esporte (sem Vrating configurado, avisa "Falta o seu Vrating" e leva para configurar; fora do Top, leva aos planos).
- **Estados capturados:** [Com convite e dois planos ativos](13-planos-e-velloo-plus/08-planos-de-evolucao.jpg).

### 13.9 Plano de evolução (sozinho)
![Plano de evolução](13-planos-e-velloo-plus/09-plano-de-evolucao.jpg)

- **Rota técnica:** `EvolutionPlan` (`{ planId }`)
- **Como se chega:** Plano de evolução (lista) → primeiro plano.
- **O que aparece (de cima para baixo):**
  - Título "PLANO DE EVOLUÇÃO"; manchete branca grande "Fechar o que te separa da próxima categoria" e "Beach tennis".
  - Card de progresso: categoria atual "C" à esquerda e a próxima "B" à direita (letras grandes; o B em ciano claro), barra ciano quase cheia entre elas. Tabela com colunas "Hoje" e "Meta" (meta em ciano): "Vrating 3,38 → 3,50"; "Curtas que passam baixas 52% → 70%"; "Subida à rede depois do saque 38% → 55%"; "Lobs no fundo da quadra 49% → 65%".
  - "O FOCO DE AGORA": card "Curta mais rente à rede" — "No próximo jogo, vale soltar a curta mais baixa, mesmo que ela caia um palmo mais longe da rede." — barra ciano pela metade e "2 de 4 vídeos com este foco".
  - Lista dos próximos focos: "Ir junto com o saque — Depois"; "Lob mais fundo — Depois"; "Smash um pouco mais solto" com chip verde "Feito". "A ordem muda conforme as revisões dos vídeos."
  - Card "VÍDEOS DESTE PLANO": "Dupla com a Marina na Pé na Areia — Beach tennis · 18 dez · 47 min" com seta; "Mais 2 vídeos contam para este plano."
  - Links ciano "Encerrar o plano" e "Apagar o plano"; botão ciano fixo embaixo "Mandar vídeo para o plano".
- **Toques:** o vídeo abre a Análise (13.6); "Mandar vídeo para o plano" abre Nova análise (13.5) ligada a este plano; "Encerrar o plano" pergunta "Encerrar este plano?" ("Ele fica guardado com o que os vídeos mostraram…"); "Apagar o plano" pergunta "Apagar este plano?".
- **Estados capturados:**
  - [Topo](13-planos-e-velloo-plus/09-plano-de-evolucao.jpg)
  - [Tela inteira rolada](13-planos-e-velloo-plus/09-plano-de-evolucao-inteira.jpg) — próximos focos, vídeos do plano, encerrar/apagar.

### 13.10 Rankings dos golpes
![Rankings dos golpes](13-planos-e-velloo-plus/10-rankings-dos-golpes.jpg)

- **Rota técnica:** `ShotRankings` (`{ scope: 'arena', arenaId, arenaName: 'Arena Pé na Areia', sport: 'Beach Tennis', kind: 'smash', period: 'month', sex: 'male' }`)
- **Como se chega:** Minhas análises → "Rankings dos golpes"; Análise → linhas de "Nos rankings"; card na página da arena; push.
- **O que aparece (de cima para baixo):**
  - Título "RANKINGS DOS GOLPES".
  - Seletor de três partes "Arena | Amigos | Meus" (ativo em pílula branca).
  - Chips de esporte "Beach Tennis" (ativo, ciano), "Padel", "Pickleball".
  - (Arena) card com pino "Arena Pé na Areia" e link "Trocar".
  - Chips de golpe que rolam de lado: "Smash" (ativo), "Saque", "Curta paralela", "Curta cruz…" (continua com Lob paralelo e Lob cruzado; no padel entram "Bandeja" e "Víbora"). Smash e saque são medidos em velocidade (km/h); curtas e lobs em precisão (0 a 100).
  - Seletor "Semana | Mês | Sempre" (Mês ativo); (Arena) seletor "Feminino | Masculino" (Masculino ativo); (Arena) chips "Câmera 1" (ativo) e "Câmera 2" — o ranking da arena só compara golpes medidos na mesma câmera.
  - Lista de cards: posição (1º com medalha amarela, 2º prata/cinza claro, 3º laranja, depois número em círculo cinza), avatar vazio, nome e @, e o valor numa pílula à direita. Arena/Smash/Mês/Masculino: "1 Gustavo Mello 104 km/h", "2 Diego Rocha 101 km/h", "3 Bruno Lima · você 99 km/h" (card destacado em petróleo com contorno ciano), "4 Thiago Costa 95 km/h", "5 Pedro Souza 92 km/h", "6 Rafael Nunes 90 km/h", "7 Lucas Prado 87 km/h".
  - No fim, card "Toque da semana — Curtas e lobs dos seus amigos, para você votar." com seta.
- **Toques:** abas, chips e seletores trocam o ranking; "Trocar" escolhe outra arena; tocar numa pessoa abre o perfil dela; "Toque da semana" → 13.11. Em "Meus", tocar num recorde abre o histórico dele e o link para a análise onde ele saiu.
- **Estados capturados:**
  - [Arena](13-planos-e-velloo-plus/10-rankings-dos-golpes.jpg) — smash no mês, masculino, Câmera 1.
  - [Tela inteira rolada (Arena)](13-planos-e-velloo-plus/10-rankings-dos-golpes-inteira.jpg) — os 7 da lista e o card Toque da semana.
  - [Amigos](13-planos-e-velloo-plus/10-rankings-dos-golpes-amigos.jpg) — sem arena, sem sexo e sem câmera; "1 Gustavo Mello 104 km/h", "2 Marina Alves 101 km/h", "3 Diego Rocha 99 km/h", "4 Bruno Lima · você 95 km/h" (destacado), "5 Camila Reis 92 km/h", "6 Thiago Costa 90 km/h", "7 Ana Beatriz 87 km/h".
  - [Meus](13-planos-e-velloo-plus/10-rankings-dos-golpes-meus.jpg) — "Meus recordes" num card só, com o valor em número grande à direita: "Smash — Arena Pé na Areia · 19 dez — 99 km/h"; "Saque — 16 dez — 84 km/h"; "Curta paralela — 13 dez — 88 de 100"; "Curta cruzada — 10 dez — 81 de 100"; "Lob paralelo — 7 dez — 86 de 100"; "Lob cruzado — 4 dez — 79 de 100"; e o card Toque da semana.

### 13.11 Toque da semana
![Toque da semana](13-planos-e-velloo-plus/11-toque-da-semana.jpg)

- **Rota técnica:** `TouchOfWeek` (`{ sport: 'Beach Tennis' }`)
- **Como se chega:** Rankings dos golpes → "Toque da semana"; post.
- **O que aparece (de cima para baixo):** título "TOQUE DA SEMANA"; "A curta ou o lob mais bonito da semana, escolhido entre amigos. Você tem um voto e pode trocar até domingo."; cards altos divididos em dois: à esquerda, o vídeo do lance (quadro azul-marinho com o triângulo de play branco), à direita o título do lance, avatar + primeiro nome do autor com ">", total de votos em negrito e o botão:
  - "Curta cruzada em Diego" — Marina — "7 votos" — botão cinza desativado "Seu voto".
  - "Lob paralelo" — Gustavo — "5 votos" — botão ciano "Votar".
  - "Curta paralela em Thiago" — Camila — "3 votos" — "Votar".
  - "Lob cruzado" — Você — "2 votos" — "O seu toque está na votação." (sem botão).
  - No fim, card com troféu: "O da semana passada — Diego · Curta cruzada em Pedro — 9 votos" e seta.
- **Toques:** play toca o lance; nome do autor abre o post; "Votar" passa o seu voto para aquele lance; o card da semana passada abre o post vencedor.
- **Estados capturados:**
  - [Topo](13-planos-e-velloo-plus/11-toque-da-semana.jpg)
  - [Tela inteira rolada](13-planos-e-velloo-plus/11-toque-da-semana-inteira.jpg) — os 4 lances e o da semana passada.
- **Observações:** os vídeos não tocam na captura (quadros escuros só com o play).

### 13.12 Plano de evolução em dupla
![Plano de evolução em dupla](13-planos-e-velloo-plus/12-plano-de-evolucao-em-dupla.jpg)

- **Rota técnica:** `EvolutionPlan` (`{ planId }` do plano em dupla)
- **Como se chega:** Plano de evolução (lista) → "Fechar o que separa vocês da próxima categoria · Padel · com Marina".
- **O que distingue do 13.9:** manchete "Fechar o que separa vocês da próxima categoria", "Padel · com Marina". Categorias de padel "5ª" → "4ª" com barra ciano em cerca de 70%. Tabela: "Vrating da dupla 2,71 → 3,00"; "Subida à rede depois do lob — Você — 41% → 55%"; "Bandejas que entraram — Marina — 72% → 85%" (cada meta diz de quem é). "O FOCO DE AGORA" com chip "Você": "Subir atrás do lob — Quando o lob passar dos rivais, vale os dois subirem na mesma hora e tomarem a rede." — "1 de 4 vídeos com este foco" (barra em 1/4). Próximos: "Bandeja mais solta — Marina — Depois"; "Ir junto com o saque — A dupla — Feito" (chip verde). "VÍDEOS DESTE PLANO: 2 vídeos contam para este plano." Links "Encerrar o plano", "Apagar o plano" e botão ciano "Mandar vídeo para o plano".
- **Estados capturados:**
  - [Topo](13-planos-e-velloo-plus/12-plano-de-evolucao-em-dupla.jpg)
  - [Tela inteira rolada](13-planos-e-velloo-plus/12-plano-de-evolucao-em-dupla-inteira.jpg)

---

### 13.13 Gostou do resultado? (cartão no vídeo pronto)
![Gostou do resultado](13-planos-e-velloo-plus/14-gostou-do-resultado.jpg)
![A IA errou](13-planos-e-velloo-plus/14-a-ia-errou.jpg)
![Resultado devolvido](13-planos-e-velloo-plus/14-resultado-devolvido.jpg)

- **Rota técnica:** `Analysis` (o cartão fica em cima dos vídeos, com a análise "Pronta")
- **O que aparece:** card "Gostou do resultado?" com "Gostei" e "Não gostei"; ao tocar em "Não gostei", "O que deu errado?" com chips ("Trocou o jogador", "Errou o golpe", "Número errado", "Faltou lance bom", "Corte ruim", "Não gostei do visual", "Outra coisa"), um campo opcional e "Mandar resposta".
- **Se a IA errou:** o card vira "A IA errou. Quer usar mesmo assim?", com "Usar mesmo assim" (ciano), "Não quero, devolver" e "Restam 9 devoluções neste mês." São até 10 por mês; volta o uso do plano, não dinheiro.
- **Devolvido:** chip cinza "Devolvida", card "Resultado devolvido" e o link "Apagar análise"; os vídeos somem.

### 13.14 Selo Velloo+ (junto do nome)
![Selo no perfil](13-planos-e-velloo-plus/15-selo-no-perfil.jpg)
![Selo no post](13-planos-e-velloo-plus/15-selo-no-post.jpg)

- **Onde aparece:** embaixo do nome no perfil; ao lado do nome nos posts e nos comentários. Só para quem assina, visto por todo mundo, também no Club e no Social do painel. Não vai nos vídeos nem nos stories.
- **Toque:** no perfil, abre os planos.

## 14 · Compartilhar e stickers

As telas que geram a imagem para o story do Instagram (o "sticker", que sai sem fundo para colar por cima da foto da pessoa) e o Cartão do atleta com QR code. Quase todas usam a mesma tela "Seu story"; o que muda é o que vai escrito no sticker e os formatos oferecidos.

**Anatomia comum da tela "Seu story" (vale para 14.1 a 14.8, menos o Cartão do atleta):**
- **Fundo** azul-marinho quase preto (#0A1020 aprox.), tela cheia, sem barra de abas.
- **Topo:** círculo escuro à esquerda (miniatura do fundo escolhido; vazio quando não tem foto), "Seu story" em branco negrito e "o sticker sai sem fundo" em cinza; à direita, botão redondo de compartilhar (seta para cima) e botão redondo "X".
- **Prévia do story:** um retângulo arredondado em xadrez cinza-azulado (o xadrez = transparente). Faixas de cima e de baixo escurecidas com o texto "área do Instagram" (onde o Instagram põe o nome e o campo de resposta). Entre elas, um retângulo de linha tracejada ciano (a área segura) com a pílula escura "✥ Arraste, pince e gire" no alto.
- **O sticker** (branco, centralizado, perto da base da área segura), empilhado de cima para baixo: logo "velloo" (com a bolinha e o risco ciano embaixo), o selo do esporte (ícone de raquete + "BEACH / TENNIS" em duas linhas, letras pequenas grossas), e os dados — cada um é um **número grande** em fonte larga e pesada (Clash Display) com o **rótulo** em maiúsculas pequenas embaixo ("VITÓRIA", "DATA", "KCAL"...). Um dado de destaque pode vir em ciano (ex.: o Vrating).
- **Seletor de formato:** cartões escuros com contorno; o escolhido tem borda branca grossa. Cada um tem um ícone de barrinhas: "Três dados"/"Dois dados" (barras empilhadas, a de baixo ciano), "Linha" (uma barra ciano grande em cima e um traço cinza embaixo — os dados lado a lado numa linha) e, no ranking, "Tabela" (lista com marcadores ciano). Quando há mais de um conjunto de dados (jogo), aparece antes uma fileira de abas: "Resumo · Placar · Batimentos · Movimento".
- **Base:** botão redondo de imagem à esquerda ("Trocar fundo": tirar foto agora, escolher da galeria, fotos do post ou "Sem fundo"), botão largo branco "◎ Abrir no Instagram" (ícone do Instagram + texto escuro) e botão redondo de baixar à direita ("Salvar no celular").
- **Toques:** arrastar, pinçar e girar o sticker na prévia; escolher o conjunto e o formato; "Abrir no Instagram" abre o story do Instagram já com o sticker; compartilhar (topo) abre "Outras formas de compartilhar" (WhatsApp, Copiar, Salvar, Copiar link, Mais); "X" fecha.
- **Observações:** no celular, "Abrir no Instagram", a galeria e a folha de compartilhar do sistema são nativos e não têm imagem aqui.

### 14.1 Compartilhar jogo (sticker do jogo)
![Compartilhar jogo](14-compartilhar-e-stickers/01-compartilhar-jogo.jpg)

- **Rota técnica:** `ShareGame` (`mock: 'gameLog'` na captura; no uso real, `game`/`post`/`subject` do jogo)
- **Como se chega:** Publicado → "Também no story"; detalhe do jogo → "Compartilhar"; Jogos do relógio → "Criar sticker"; registrar jogo → "Publicar e criar sticker"; ícone de compartilhar no post.
- **O que aparece:** a tela "Seu story" (anatomia acima) com, acima dos formatos, **quatro abas de conjunto** em pílulas — "Resumo", "Placar", "Batimentos", "Movimento" (a escolhida branca com texto escuro, as outras cinza-escuro). Depois, os formatos "Três dados" e "Linha". Cada conjunto mostra até três dados, nessa ordem de preferência, só os que o jogo tem (sem batimento, a aba "Batimentos" não aparece; com rali medido aparecem "Golpes" e "Ralis"). No jogo de teste (beach tennis, 1h15 em quadra) o sticker fica perto da base da área segura:
  - **Resumo:** **"1h15"** "EM QUADRA" · **"240"** "KCAL" · **"132"** "BPM".
  - **Placar:** **"2–0"** "SETS" · **"13–9"** "GAMES" · **"1h15"** "EM QUADRA".
  - **Batimentos:** **"132"** "BPM" · **"168"** "BPM MÁX." · **"1h15"** "EM QUADRA".
  - **Movimento:** **"1,8 km"** "DISTÂNCIA" · **"3.240"** "PASSOS" · **"1h15"** "EM QUADRA".
  - **Formato Linha:** tudo numa faixa horizontal: o logo "velloo" com o selo "BEACH TENNIS" à esquerda e os três dados lado a lado, separados por fios verticais brancos ("1h15 EM QUADRA | 240 KCAL | 132 BPM").
  - Todo o texto do sticker é branco, sem caixa nem fundo (sai em PNG transparente).
- **Toques:** as abas trocam os dados; os formatos trocam o arranjo (empilhado ou em linha); o resto como na anatomia.
- **Estados capturados:**
  - [Resumo, Três dados](14-compartilhar-e-stickers/01-compartilhar-jogo.jpg) — o que abre primeiro.
  - [Placar](14-compartilhar-e-stickers/01-compartilhar-jogo-placar.jpg) — sets, games e tempo.
  - [Batimentos](14-compartilhar-e-stickers/01-compartilhar-jogo-batimentos.jpg) — média, máxima e tempo.
  - [Movimento](14-compartilhar-e-stickers/01-compartilhar-jogo-movimento.jpg) — distância, passos e tempo.
  - [Resumo, Linha](14-compartilhar-e-stickers/01-compartilhar-jogo-linha.jpg) — o mesmo Resumo em uma linha.
- **Observações:** sem foto de fundo na captura (fundo transparente); com foto escolhida em "Trocar fundo", ela aparece atrás do sticker na prévia e a miniatura do topo mostra a foto.

### 14.2 Compartilhar desafio (desafio rápido)
![Compartilhar desafio](14-compartilhar-e-stickers/02-compartilhar-desafio.jpg)

- **Rota técnica:** `ShareGame` (`mock: 'quickChallenge'` na captura; no uso real, `subject` do desafio)
- **Como se chega:** fim de um desafio rápido / placar salvo ("Fim de jogo") → compartilhar.
- **O que aparece:** sticker "velloo" + "BEACH TENNIS" + **"6–3"** "VITÓRIA" + **"20 dez"** "DATA". Formatos: "Dois dados" (escolhido) e "Linha". Sem abas de conjunto (só um conjunto).
- **Estados capturados:** [Dois dados](14-compartilhar-e-stickers/02-compartilhar-desafio.jpg).

### 14.3 Compartilhar torneio
![Compartilhar torneio](14-compartilhar-e-stickers/03-compartilhar-torneio.jpg)

- **Rota técnica:** `ShareGame` (`mock: 'tournament'` na captura)
- **Como se chega:** post de torneio (campanha) → compartilhar; torneio encerrado → compartilhar.
- **O que deveria aparecer:** o sticker de torneio leva a colocação (selo, ex. "CAMPEÃO" com o nome do torneio), o placar/jogos ou os números da campanha, e a data.
- **O que aparece:** a mesma tela "Seu story", mas o sticker aparece vazio no teste: só o logo "velloo" e "BEACH TENNIS", sem nenhum dado, e sem seletor de formato (a prévia fica mais alta e um pouco mais larga que nas outras).
- **Estados capturados:** [Sticker sem dados](14-compartilhar-e-stickers/03-compartilhar-torneio.jpg).
- **Observações:** aparece vazia no teste; vale conferir no aparelho, com um torneio real, se o sticker de torneio puxa colocação e números.

### 14.4 Compartilhar ranking
![Compartilhar ranking](14-compartilhar-e-stickers/04-compartilhar-ranking.jpg)

- **Rota técnica:** `ShareRanking` (`name: 'Ranking da galera'`, `myRank: 3`, `title: 'Liga da semana'`, `sport: 'Beach Tennis'`)
- **Como se chega:** "Compartilhar ranking" no Ranking, na Liga ou na Escada.
- **O que aparece:** sticker "velloo" + "BEACH TENNIS" + **"Liga da semana"** (título grande) com "RANKING DA GALERA" embaixo + **"2"** "VITÓRIAS" + **"-2"** "SALDO". Formatos: "Três dados" (escolhido), "Linha" e "Tabela" (a tabela do ranking).
- **Estados capturados:** [Três dados](14-compartilhar-e-stickers/04-compartilhar-ranking.jpg).
- **Observações:** a posição (3º) não aparece no formato Três dados.

### 14.5 Compartilhar sequência
![Compartilhar sequência](14-compartilhar-e-stickers/05-compartilhar-sequencia.jpg)

- **Rota técnica:** `ShareStreak`
- **Como se chega:** Sequência → "Compartilhar".
- **O que aparece:** sticker "velloo" + "BEACH TENNIS" + **"0"** "SEMANAS SEGUIDAS" + **"1"** "RECORDE" + **"4"** "PRÓXIMO MARCO". Formatos: "Três dados" (escolhido) e "Linha".
- **Estados capturados:** [Três dados](14-compartilhar-e-stickers/05-compartilhar-sequencia.jpg).
- **Observações:** no teste a sequência atual está zerada ("0 semanas seguidas"); com uso real mostra as semanas seguidas jogando.

### 14.6 Cartão do atleta (Compartilhar perfil)
![Cartão do atleta](14-compartilhar-e-stickers/06-cartao-do-atleta.jpg)

- **Rota técnica:** `ShareProfile`
- **Como se chega:** Perfil → "Cartão" ou "Compartilhar perfil"; Tudo → "Cartão do atleta".
- **O que aparece (de cima para baixo):** fundo Vidro (escuro no alto, cinza-bege embaixo), "<" e o título "COMPARTILHAR PERFIL". Um **cartão de vidro cinza** grande: no alto o logo "velloo" e "CARTÃO DO ATLETA" em letras espaçadas; avatar redondo (círculo claro vazio), "Bruno Lima" grande e "@bruno.lima · São Paulo, SP · destro"; três linhas separadas por fios, uma por esporte, com o ícone colorido do esporte (raquete amarela/laranja para beach tennis, azul para padel, verde para pickleball), o nome, o nível em cinza e a categoria em pílula: "Beach tennis — Iniciante — Spinner", "Padel — Iniciante — Waller", "Pickleball — 2.0 — Lobby". Embaixo, à esquerda, **QR code** preto em quadro branco arredondado; à direita "0" grande, "semanas seguidas", "@bruno.lima no Velloo" em negrito e "Aponte a câmera para seguir e desafiar". Abaixo do cartão: "O cartão mostra os esportes e o nível de cada um. Batimentos e estilo de jogo ficam de fora."
- **Base (painel escuro):** botão largo ciano "◎ Story do Instagram" e quatro botões redondos com rótulo: "WhatsApp", "Salvar", "Copiar link", "Mais".
- **Toques:** "Story do Instagram" leva o cartão para o story; WhatsApp manda; Salvar grava a imagem; Copiar link copia o link do perfil; Mais abre a folha do sistema. Quem lê o QR cai no perfil para seguir e desafiar.
- **Estados capturados:** [Cartão do atleta](14-compartilhar-e-stickers/06-cartao-do-atleta.jpg).

### 14.7 Compartilhar conquista
![Compartilhar conquista](14-compartilhar-e-stickers/07-compartilhar-conquista.jpg)

- **Rota técnica:** `AchievementShare` (`key`, `tier`, `name`)
- **Como se chega:** folha de uma conquista (Perfil → Conquistas, ou a comemoração) → compartilhar.
- **O que aparece (de cima para baixo):** a tela "Seu story" (avatar, "Seu story · o sticker sai sem fundo", botões redondos de compartilhar e "×"). Prévia do story em xadrez escuro (= transparente), com "área do Instagram" em cima e embaixo, a moldura tracejada ciano da área segura e a pílula "Arraste, pince e gire". No meio, o sticker branco empilhado e centralizado: logo "velloo", selo "BEACH TENNIS" com raquete, **"10 títulos"** com "CAMPEÃO" embaixo, **"Ouro"** com "GRAU" e **"26 nov 2026"** com "DATA". Formatos: "Três dados" (escolhido, borda branca) e "Linha". Rodapé: botão redondo de galeria (pôr uma foto de fundo), "Abrir no Instagram" (pílula branca com o ícone do Instagram) e botão redondo de baixar.
- **Toques:** "Linha" põe os dados numa linha só; galeria escolhe uma foto de fundo; "Abrir no Instagram" leva o sticker para o story; baixar salva a imagem; o ícone de compartilhar abre a folha do sistema.
- **Estados capturados:** [Três dados](14-compartilhar-e-stickers/07-compartilhar-conquista.jpg) — conquista Campeão, grau Ouro.

### 14.8 Compartilhar retrospectiva (Ano no Velloo)
![Compartilhar retrospectiva](14-compartilhar-e-stickers/08-compartilhar-retrospectiva.jpg)

- **Rota técnica:** `ShareRecap` (`recap: { year: 2026, games: 164, wins: 92 }`)
- **Como se chega:** Ano no Velloo (Retrospectiva) → "Compartilhar no story".
- **O que aparece:** sticker sem selo de esporte: logo "velloo" + **"164"** "JOGOS EM 2026" + **"92"** "VITÓRIAS". Formatos: "Dois dados" (escolhido) e "Linha".
- **Estados capturados:** [Dois dados](14-compartilhar-e-stickers/08-compartilhar-retrospectiva.jpg).

### 14.9 Compartilhar Vrating
![Compartilhar Vrating](14-compartilhar-e-stickers/09-compartilhar-vrating.jpg)

- **Rota técnica:** `RatingShare` (`sport: 'Beach Tennis'`, `rating: 3.38`, `categoryLabel: 'C+'`, `state: 'provisional'`)
- **Como se chega:** Vrating revelado → compartilhar.
- **O que aparece:** sticker "velloo" + "BEACH TENNIS" + **"3,38"** em **ciano** com "VRATING" embaixo + **"C+"** branco com "CATEGORIA". Formatos: "Dois dados" (escolhido) e "Linha".
- **Estados capturados:** [Dois dados](14-compartilhar-e-stickers/09-compartilhar-vrating.jpg).
- **Observações:** a foto passada para o fundo é fictícia e não carrega no teste, por isso o fundo fica transparente.
