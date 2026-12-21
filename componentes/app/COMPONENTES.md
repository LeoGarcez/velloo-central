# Componentes do App do jogador (visual "Vidro")

São as peças que se repetem no app e aparecem em vídeo e no replay: o post e cada tipo de post, os cards do relógio, os blocos de desempenho, a barra de abas, botões, chips, folhas e comemorações, e os stickers de compartilhar.

Cada imagem foi recortada de uma captura do app (main de 21/12/2026). A captura é de um iPhone de 393 × 852 pt a @2x, então **1 pt = 2 px nas imagens**. As medidas abaixo estão em **pt**, a unidade do app. Para um vídeo 1080 × 1920, multiplique por 2,75.

Os dados que aparecem são fictícios: Bruno Lima é quem está logado e Marina, Gustavo e os outros são inventados. Os avatares ficam como círculos vazios de propósito, porque não usamos rosto de ninguém.

A tela inteira de onde cada peça saiu está em `../../telas/app/` (ver `CATALOGO.md`).

---

## 0. Base do visual (vale para tudo)

### Cores (tema Vidro, `src/styles/skin.js`)
| Papel | Valor | Onde aparece |
|---|---|---|
| Texto principal (INK) | `#F9FAFB` | títulos e números |
| Texto secundário | `#BCC5D3` | linhas de apoio, legendas |
| **Ciano (primária)** | `#4FD4E3` | botão principal, links, aba ativa, destaques, gráficos |
| Texto sobre o ciano (NAVY) | `#101828` | escrita dentro do botão ciano |
| Card de vidro | `rgba(14,22,42,0.44)` + borda 1 px `rgba(255,255,255,0.20)`, **topo da borda mais claro** `rgba(255,255,255,0.42)` | todo card sobre a foto |
| Folha (sheet) | `rgba(12,18,33,0.98)`, cantos de cima 28 | Níveis, Tudo, folhas de baixo |
| Popover / menu | `rgba(16,24,42,0.98)` | menus "…" |
| Fundo sólido da página | `#060B16` (o palco é `#05070C`) | por trás da foto |
| Preenchimento leve | `rgba(255,255,255,0.09)` (forte 0.15) | chips não marcados, botão desativado, trilho do segmentado |
| Ciano translúcido | `rgba(79,212,227,0.18)` / `0.28` / selecionado `0.26` com borda ciano | chip marcado, item escolhido |
| Sucesso / aviso / erro (fundo) | `rgba(0,201,80,0.22)` / `rgba(254,154,0,0.24)` / `rgba(255,100,103,0.24)` | chips de status |
| Véu sobre foto | `rgba(3,7,18,0.62)` (forte 0.86) | atrás de folhas e popups |

### Cantos e espaços
- Raio: **14** (item dentro de card), **22** (card), **28** (folha), **999** (pílula, botão, chip).
- Espaçamento: 4 · 8 · 12 · 16 · 24 · 32. O padrão de dentro de card é 16; as margens laterais da tela ficam entre 16 e 20 (a barra de abas tem 361 pt e os cards do detalhe do jogo, 353, numa tela de 393).

### Fontes (`src/styles/Fonts.js`; os arquivos estão no app em `src/assets/fonts/`)
| Papel | Família | Peso | Tamanho / linha | Detalhe |
|---|---|---|---|---|
| Título de tela (cabeçalho) | **Creato Display** | 800 | 20 / 25 | MAIÚSCULAS, espaçamento 0,6 |
| Título pequeno | Creato Display | 800 | 15 / 19 | MAIÚSCULAS |
| Rótulo (label) | Creato Display | 800 | 10 / 14 | MAIÚSCULAS, espaçamento 0,8 ("AGORA", "TORNEIOS", chips de tipo "JOGO") |
| Rótulo largo | Creato Display | 800 | 11 / 15 | MAIÚSCULAS, espaçamento 2,4 ("META BATIDA", "SEQUÊNCIA SEMANAL") |
| Nome em título | Creato Display | 800 | 18 / 24 | — |
| Título do post | **Serotiva** (arquivo `Serotina.ttf`) | 700 | 22 / 28 | — |
| Saudação do Início | Serotiva | 700 | 30 | "Boa noite, Bruno" |
| Corpo | Serotiva | 400 | 16 / 24 | — |
| Linha secundária de card | Serotiva | 400 | 14 / 20 | — |
| Texto pequeno / hora | Serotiva | 400 | 12 / 16 | — |
| Placar | **Clash Display** | 700 | 30 / 33 | números tabulares |
| Placar grande | Clash Display | 700 | 44 / 50 | — |
| Número de XP | Clash Display | 700 | 56 / 64 | — |
| Número do sticker | Clash Display | 700 | 104 / 100 (pequeno 72 / 84) | — |
| Fonte extra | DM Sans | — | — | pouco usada |

### Vidro (`src/vidro/Glass.js`)
Há três desfoques: **clear** (22), **smoke** (28) e **frost** (26). A foto de quadra fica atrás de tudo, desfocada e escurecida (o "palco"); os cards são vidro escuro translúcido por cima dela. No Início a foto aparece nítida. No iOS 26 o vidro é o nativo da Apple.

### Cores do relógio (`src/commons/WatchCards/palette.js`)
| Uso | Cor |
|---|---|
| Esforço leve / moderado / moderado-alto / intenso | `#4ADE80` / `#FACC15` / `#FB923C` / `#F87171` |
| Selo **Beta** (métrica em teste) | `#B7A3FF`; no card claro, `#5B3FCC` |
| Mapa de calor, do frio ao quente | `#0F5C6E` → `#138A9D` → `#4FD4E3` → `#C4F4F8` |
| Família de golpe: Por cima / Voleio / Bola baixa | `#F59E0B` / `#22C3D6` / `#A78BFA` |
| Coração e linha de batimento | `#FF5A5F` |
| Gráfico (linha e barras) | `#4FD4E3`, área `rgba(79,212,227,0.22)` |
| Card escuro do relógio | `#16202E`, vidro `rgba(24,32,48,0.62)` com borda `rgba(255,255,255,0.16)` |
| Card claro sobre a foto (vidro claro) | branco 50–86%, texto `#101828`, ciano escuro `#0B7C8A` |

Escala de texto dos cards do relógio (tudo em Clash Display): número grande 46 / 52 (600); título 15 / 19 (600); rótulo 11 / 14 (500); número pequeno 19 / 24.

---

## 1. Post (`01-posts/`)

Um post é a peça mais usada em vídeo. Aparece no **Social** (feed em tela cheia, um post por página), na **Publicação** (detalhe), no Perfil e em Em alta. Cada recorte abaixo é o post inteiro dentro da tela Publicação, com 393 pt de largura (o post ocupa a largura da tela, com margem de 16).

A estrutura, de cima para baixo:
- **Cabeçalho**: avatar redondo, nome (Serotiva 500, 16), linha de data, hora e arena (Serotiva 400, 12, `#BCC5D3`) e "…" à direita. No post de outra pessoa entra o botão "Seguir" ciano em pílula.
- **Chips de tipo**: "● JOGO" (verde), "TREINO", "AULA", "CAMPEÕES" etc., em Creato 800 11, mais o chip do esporte ("BEACH TENNIS", Creato 800 10) em pílula de vidro.
- **Título** (Serotiva 700, 22 / 28) e **legenda** (Serotiva 400, 16).
- **Card do jogo**: vidro claro sobre a foto ou sobre a quadra desenhada. É a parte que o replay deve imitar (ver 1.1).
- **Linha de marcados**: "Marina no jogo · Gustavo e Camila marcados".
- **Barra de ações**: reações empilhadas e o número, comentários, avião (mandar) e, à direita, compartilhar.
- **Comentários**: "Ver todos os 6 comentários", dois comentários com coração e o campo "Adicione um comentário…" com 3 emojis rápidos.
- **Tempo**: "HÁ 2 DIAS" (label).

| Arquivo | Tipo | O que distingue |
|---|---|---|
| ![](01-posts/post-jogo-com-foto-e-relogio.jpg) `post-jogo-com-foto-e-relogio` | Jogo com relógio e foto | O card claro "Vitória em dupla" tem placar por set, "Em quadra 1h18", "Intensidade Moderado-alto" e 3 mini-cards escolhidos (Ofensividade 72%, Batimentos 143, Calorias 512). A foto da quadra aparece por trás. 393 × 896 |
| `post-jogo-sem-foto-com-relogio` | Jogo sem foto | O card vem sobre a ilustração da quadra, sem foto. 393 × 765 |
| `post-jogo-varias-fotos` | Jogo com 3 fotos | Carrossel de fotos com contador "1/3" e pontinhos. 393 × 868 |
| `post-jogo-beach-tennis-golpes` | Beach tennis | Card com sets e o card de golpes. 393 × 775 |
| `post-jogo-padel` | Padel | Card em **vidro escuro** sobre quadra azul de padel, com rótulo "PADEL · Relógio" e "ponto de ouro · tie-break no 3º". 393 × 775 |
| `post-jogo-tenis` | Tênis | Card sobre saibro com "TÊNIS · Jogo" e "com vantagem". 393 × 765 |
| `post-jogo-pickleball` | Pickleball | 393 × 795 |
| `post-treino` | Treino sem relógio | Faixa "Treino · 1h · Intenso", sem placar. 393 × 674 |
| `post-treino-com-relogio` | Treino com relógio | 393 × 726 |
| `post-aula` | Aula | Faixa "Aula · 1h · Moderado-alto". 393 × 564 |
| `post-aula-com-foto-e-golpes` | Aula com foto e golpes | 393 × 786 |
| `post-podio-de-torneio` | Pódio | Cartão claro com "🏆 CAMPEÕES" e o nome do torneio em Clash 600 20, a foto da quadra, "dupla Bruno e Marina" e o botão "Circuito Litoral · Ver torneio". 393 × 843 |
| `post-foto-da-galera` | Foto da galera | Cartão claro com título em Clash 600 20 e "e mais 5". 393 × 753 |
| `post-reacao-colocacao-em-torneio` | Reação com colocação | Selo grande "3º" com "4 · +3" (vitórias e saldo) sobre a foto do torneio. 393 × 843 |
| `post-marcado-por-amigo` | Marcado por um amigo | Linha "marcado por Marina" acima do card. 393 × 709 |

### 1.1 Card do jogo (o "placar" do post)
- ![](01-posts/card-do-jogo-em-vidro-claro.jpg) **Vidro claro** (beach tennis, tênis, pickleball), 319 × 340 pt, raio 22. O fundo é branco translúcido sobre a foto e o texto é `#101828`.
  - **Topo**: "Vitória em dupla" (Clash 600 13), com o selo "Relógio" à direita.
  - **Duplas**: avatares duplos, nome da dupla (Clash 600 13; a dupla que perdeu vem em 400 e mais clara) e games por set em Clash 600 16, com as colunas "1º" e "2º".
  - **Linha de números**: "Em quadra 1h18" e "Intensidade Moderado-alto".
  - **Mini-cards**: "Cards escolhidos · toque para abrir" e três mini-cards lado a lado.
  - **Rodapé**: raquete ("Heroe's Diamond 2026") e o link "ver jogo completo" em ciano escuro. Embaixo ficam a seta "⌃" para recolher e os pontinhos do carrossel.
- ![](01-posts/card-do-jogo-padel-vidro-escuro.jpg) **Vidro escuro** (padel), 319 × 247 pt. A estrutura é a mesma, com texto branco sobre azul.

---

## 2. Relógio e desempenho (`02-relogio-e-desempenho/`)

### 2.1 Cards do relógio dentro do post (`cards-do-post/`)
Ao tocar num mini-card, o card do jogo vira aquele card em tamanho grande. As setas "‹ ›" e os pontinhos passam de um card para outro, e o "⌃" volta ao card recolhido. A pasta `so-o-card/` tem só o card (cerca de 320 × 348 pt).
O topo de todo card é "📍 Arena Pé na Areia" com o selo "Relógio". O fundo é a foto da quadra em vidro claro. No rodapé vêm a raquete e a linha "Bruno e Marina vs Gustavo …" com os avatares.

| Código | Arquivo | O que mostra |
|---|---|---|
| C2 Resumo do jogo | `C2-resumo` | Ícone de relógio e "Resumo do jogo". Lista com linha pontilhada: Tempo em quadra 1h18 · Calorias 512 kcal · FC média **143 bpm (em vermelho `#FF5A5F`)** · FC máxima 181 bpm · Passos 4.860 |
| C3 Batimentos | `C3-batimentos` | Coração, "143 bpm médio", "pico 181 · 38 min em zona alta" e a curva de batimento em vermelho com área clara |
| C4 Esforço | `C4-esforco` | "81%" e "do jogo entre a zona 3 e a 5", com 3 barras: Z1–Z2 leve 19% (verde), Z3 moderada 32% (amarelo), Z4–Z5 forte 49% (vermelho) |
| C5 Calorias | `C5-calorias` | "512 kcal no jogo · 6,6 kcal por minuto" e barras por dia da semana (S T Q Q S S D) com o dia do jogo em laranja |
| C6 Movimento | `C6-movimento` | "4.860 passos · 2,4 km em quadra" |
| C7 Ofensividade | `C7-ofensividade` | "72% ofensiva · 441 de 612 golpes acima do ombro" e régua Defensiva · Equilibrada · **Ofensiva** · Ataque com o marcador roxo |
| C9 Golpes | `C9-golpes` | "612 golpes · 58% ofensivos" e barra empilhada: Ofensivos 58% (laranja `#F59E0B`), Neutros 27% (ciano), Defesa 15% (roxo) |

`post-com-3-cards-escolhidos-recolhido` mostra o post com o card recolhido e os 3 mini-cards (Resumo 1h18, Batimentos 143, Esforço 81%).
Os cards C8 (Zona de contato), C10 (Contato no ar), C11 (Meta de quadra), C12 (Anel de calorias) e C13 (Reset) não abriram nesse post de teste, porque faltavam dados do relógio. Contato no ar e Reset aparecem abaixo, como blocos do detalhe do jogo. O card de meta aparece como comemoração (5.2).

### 2.2 Blocos do detalhe do jogo (tela `GameDetail`)
São cards de vidro escuro, 353 × (98–349) pt, raio 22, padding 16. Têm título em Serotiva 400 12 `#BCC5D3`, selo à direita ("● RELÓGIO", ou "BETA" roxo com "● BRAÇO DA RAQUETE") e número grande em Clash 700 30.

| Arquivo | Medida | Conteúdo |
|---|---|---|
| ![](02-relogio-e-desempenho/reset.jpg) `reset` | 353 × 349 | **Reset**: "9 s reset médio · melhor 5 s · 71 pontos". Três números (10 s na 1ª metade, 9 s na 2ª, 8 s depois dos ralis longos) e barras ciano a cada 10 min (0'…70'), com o texto "Quanto tempo seu coração leva pra voltar depois de cada ponto. Quanto menor, mais rápido você se recupera." |
| `ofensividade` | 353 × 182 | "72% ofensiva · sua média: 68%". Régua de 4 trechos com o trecho "Ofensiva" em roxo e "439 de 612 contatos acima do ombro…" |
| `contato-no-ar` | 353 × 222 | **Mapa de calor** de 5 × 5 (alto a baixo, Esquerda a Direita) nas cores HEAT. Explica que "A mancha mais quente fica à sua frente, no alto. Visto de trás de você." |
| `golpes-a-cada-10-minutos` | 353 × 218 | 8 barras com o número em cima (58, 66, 70, 76, 88, 104, 120, 30). A barra mais alta é ciano cheio e as outras ciano escuro. "Ritmo mais alto entre 60 e 70 min: 120 golpes." |
| `batimentos-no-jogo` | 353 × 215 | "142 bpm de média · pico de 178 aos 64 min" e linha vermelha de 0 a 1h18 |
| `duracao-e-golpes` | 353 × 98 | Duas caixas: "Duração 1h18 medida pelo relógio" e "Golpes **612** (roxo, BETA) 7,8 por minuto" |
| `quem-jogou` | 353 × 231 | "Quem jogou · ● REGISTRO". Duplas com games por set e o chip verde "Vitória". "O placar vem do registro, nunca do relógio." |

---

## 3. Navegação (`03-navegacao/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](03-navegacao/barra-de-abas-no-inicio.jpg) `barra-de-abas-no-inicio` | 361 × 68, raio 34 | Pílula flutuante a 16 pt das bordas, fundo `rgba(26,36,56,0.96)`, borda 1 px `rgba(255,255,255,0.10)`. Abas Início · Quadras · (bússola central num círculo com anel) · Torneios · Perfil (avatar). Rótulo Serotiva 600 11, `rgba(255,255,255,0.6)`; a aba ativa fica branca e em 800. A bússola ativa vira um círculo branco com o ícone escuro |
| `barra-de-abas` | igual | Versão na aba Explorar |
| `topo-do-inicio` | 393 × 234 | Lupa e avatar com anel à esquerda, logo "velloo" no centro, chat e sino (com ponto laranja) à direita. Saudação "Boa noite, Bruno" (Serotiva 700 30) e pílula "Social" com 3 avatares |
| `pilula-registrar` | 200 × 60, raio 30 | Botão de vidro sobre a foto, com ícone de relógio, "Registrar" (Serotiva 700 18) e um ponto laranja de aviso |
| `pilula-social` | 118 × 42 | 3 avatares sobrepostos e "Social" |
| `portas-achar-jogo-e-velloo-plus` | 393 × 48 | Duas pílulas de vidro: "Achar jogo · Perto de você" e "Velloo+ · Top" |
| `cabecalho-de-tela` | 393 × ~70 | Botão voltar redondo de vidro e título em Creato 800 20 MAIÚSCULAS |
| `abas-seguindo-descobrir` | 393 × 44 | Topo do Social: "‹" à esquerda e "Seguindo · Descobrir" (Serotiva 700 16). A ativa fica branca, com um tracinho embaixo |

## 4. Botões e chips (`04-botoes-e-chips/`)

| Arquivo | Medida | Detalhes |
|---|---|---|
| ![](04-botoes-e-chips/botao-principal.jpg) `botao-principal` | 353 × 52, raio 999 | Fundo ciano `#4FD4E3`, texto `#101828` Serotiva 700 18 |
| `botao-principal-desativado` | 353 × 52 | Fundo `rgba(255,255,255,0.15)`, texto `#BCC5D3` |
| `botao-secundario-e-principal-pequeno` | 2 × ~170 × 44 | Secundário de vidro escuro com borda e texto branco ("Ver extrato") ao lado do principal pequeno em ciano ("Registrar jogo") |
| `controle-segmentado` | 353 × 44, raio 22 | Trilho `rgba(255,255,255,0.09)`, item escolhido em pílula branca `#F9FAFB` com texto `#101828` e os outros em branco. Pode ter ponto laranja de aviso ("Cobranças ●") |
| `linha-de-chips-de-esporte` | altura 38 | Chips em pílula. Marcado: fundo ciano translúcido, borda ciano, ✓ e texto `#D3F8FA`. Não marcado: vidro com texto branco. A linha rola para o lado |
| `linha-de-pessoa-seguindo` | ~361 × 60 por linha | Card de pessoa: avatar, nome, "C · 21 jogos aqui" e pílula "Seguindo" de vidro. A versão "Seguir" é ciano |

## 5. Folhas, popups e comemorações (`05-folhas-e-popups/`)

| Arquivo | Detalhes |
|---|---|
| ![](05-folhas-e-popups/comemoracao-meta-batida.jpg) `comemoracao-meta-batida` | **Comemoração de meta** (C11/C12, aparece por cima de qualquer tela depois de publicar). Card escuro de cantos bem arredondados: confetes coloridos, "META BATIDA" (rótulo largo), anel verde-limão grosso com "4h em quadra", "4 horas em quadra esta semana!", "Falta 353 kcal para fechar todas." e 3 mini-anéis (tempo · ok, jogos · ok, kcal · 86%). Embaixo, "Compartilhar no story" (ciano) e "Fechar" (vidro) |
| `popup-sequencia-comecou` | "SEQUÊNCIA SEMANAL": raio ciano num círculo, "Você começou uma sequência!", 6 bolinhas S1…S6 (a S1 acesa), "Ver minhas metas" e "Fechar" |
| `pedido-do-vrating` | Folha que aparece no Início: régua 0–7 com o balão "Você?", "Configure seu Vrating", "Configurar agora" e "Agora não" |
| `popup-publicado-xp` | Selo verde-menta `rgb(123,241,168)`, 122 × 44, raio 22: "✓ Publicado!" (Serotiva 700 14, texto `#101828`). Fica no topo da tela "Publicado" |
| `folha-niveis` | Folha de 393 × 699, cantos de cima 28, fundo `rgba(12,18,33,0.98)`. "NÍVEIS DO VELLOO", "Faltam 258 XP para virar Kicker…", seletor de esporte e a lista de níveis (Lobby, Dropper, Smasher, **Spinner** "você está aqui" com borda roxa e barra 742/1.000 XP, Kicker), cada um com cor, ícone, golpe e XP. Embaixo, "Ver extrato" e "Registrar jogo" |
| `folha-tudo` | Folha "TUDO" com busca e X. Abas Jogar · Competir · Evoluir · Galera · Conta e grade de atalhos redondos (Registrar em ciano, Postar foto, Jogos do relógio, Desafio rápido, Quadras, Reservas, Aulas, Cobranças) |
| `gaveta-do-inicio-aberta` | Gaveta do Início aberta: "AGORA", card "PRIMEIROS PASSOS 3 de 4" com barra em 4 partes, carrossel "Fim de jogo! 1h22 · 687 kcal · 146 bpm · Publicar +20 XP", "TORNEIOS" e "SUA SEMANA" |
| `card-do-perfil-com-nivel` | Card do Perfil: avatar com anel ciano, nome, @, cidade, 47 posts · 238 seguidores · 161 seguindo, chips de esporte com nível, "4º na Arena Pé na Areia" com medalhas, "Spinner 742 / 1.000 XP" com barra, 3 números (semanas seguidas, conquistas, metas da semana), raquete e "Seu plano Top · Ver plano" |

## 6. Stickers e compartilhar (`06-stickers-e-compartilhar/`)

Na tela "Seu story" o sticker aparece **sem fundo** (por trás, um xadrez que representa a transparência) dentro de um quadro 9:16 tracejado. Ele é exportado como PNG transparente para pôr por cima de uma foto no Instagram. Os recortes são o sticker ampliado da prévia (2× a captura). No telefone, o sticker exportado sai maior e mais nítido.

Padrão de todo sticker: logo "velloo" branco, ícone de raquete com "BEACH TENNIS" (o esporte do jogo) e uma pilha de números grandes em Clash Display 700 branco, cada um com rótulo em Creato 800 MAIÚSCULAS. A cor de destaque (ciano) só aparece no Vrating.

| Arquivo | Conteúdo |
|---|---|
| ![](06-stickers-e-compartilhar/sticker-jogo.jpg) `sticker-jogo` (aba Resumo, "Três dados") | 1h15 EM QUADRA · 240 KCAL · 132 BPM |
| `sticker-jogo-placar` | 2–0 SETS · 13–9 GAMES · 1h15 EM QUADRA |
| `sticker-jogo-batimentos` | 132 BPM · 168 BPM MÁX. · 1h15 EM QUADRA |
| `sticker-jogo-movimento` | 1,8 km DISTÂNCIA · 3.240 PASSOS · 1h15 EM QUADRA |
| `sticker-jogo-linha` | Versão "Linha": tudo numa faixa horizontal (logo · 1h15 · 240 · 132) separada por fios |
| `sticker-desafio` | 6–3 VITÓRIA · 20 dez DATA |
| `sticker-ranking` | "Liga da semana · RANKING DA GALERA" · 2 VITÓRIAS · −2 SALDO |
| `sticker-sequencia` | 0 SEMANAS SEGUIDAS · 1 RECORDE · 4 PRÓXIMO MARCO |
| `sticker-conquista` | 10 títulos CAMPEÃO · Ouro GRAU · 26 nov 2026 DATA |
| `sticker-retrospectiva` | 164 JOGOS EM 2026 · 92 VITÓRIAS |
| `sticker-vrating` | **3,38 em ciano** VRATING · C+ CATEGORIA |
| `sticker-torneio` | Aparece vazio no teste: só o logo e o esporte |
| `cartao-do-atleta` | Cartão do atleta (Compartilhar perfil): "velloo · CARTÃO DO ATLETA", avatar, nome, @ e cidade, e uma linha por esporte com nível e o nome do nível em pílula (Spinner, Waller, Lobby). Na tela inteira vêm ainda o QR code, as semanas seguidas e "Story do Instagram" |

Abaixo da prévia, na tela de compartilhar, ficam as abas Resumo · Placar · Batimentos · Movimento, o seletor "Três dados" / "Linha" (ou "Tabela" no ranking) e a barra com galeria, "Abrir no Instagram" (pílula branca) e baixar. As telas inteiras estão em `../../telas/app/14-compartilhar-e-stickers/`.
