# Regras de todo vídeo do Velloo

Tudo o que um vídeo do Velloo (App do jogador ou Velloo Club) precisa cumprir. Juntado do `criativo/GUIA.md` da central,
das skills de vídeo, do brief dos vídeos de dezembro e das memórias de cada rodada recusada (set–dez/2026).
Como fazer na prática: [`COMO-FAZER.md`](COMO-FAZER.md). Linguagem de movimento: [`LINGUAGEM.md`](LINGUAGEM.md).
Quadros de exemplo: [`exemplos/`](exemplos/).

**Quem vence quando duas fontes brigam:** o que o Leo ou o José disseram NESTA peça > a regra mais nova deste arquivo >
o que vem antes. As skills e o padrão do HyperFrames (1920×1080, `@latest`, música em todo filme, HeyGen) **não valem**
aqui: são só referência técnica.

Quem é quem: **Leo** (fundador, decide e aprova), **José** (o "Sr. Velloo", pede peças, aprova as do Club; as regras de
08/12 são dele). "O Velloo" é sempre **masculino**; a assistente do app é **"a Vel"**.

---

## 1. Antes de começar

1. Entender o pedido numa frase: conta (App ou Club), formato, duração, ideia, cenas previstas. No máximo UMA pergunta.
2. **Que tipo de vídeo é** (decide tudo, §3).
3. **Só o que está no ar.** Cada coisa que o roteiro mostra tem que existir na versão da LOJA. O que não existe vira o
   mais próximo que existe, e isso é dito ao Leo. Nunca desenhar tela, botão ou dado que o produto não tem
   (fatos já conferidos em §11).
4. Referência mandada (link, vídeo)? Decupar e medir ANTES de montar ([`COMO-FAZER.md`](COMO-FAZER.md) §4).
5. **Pedido de vídeo = vídeo completo na primeira entrega** (Leo, 21/12/2026: "quando eu peço um vídeo eu não quero piloto,
   quero tudo completo o melhor possível. é legal fazer modular pra editar depois? sim, mas fazer o vídeo completo"). A
   duração pedida inteira, com som; modular por dentro (uma composição por cena). Antes de montar, liste o que o pedido
   nomeia (cada tela do fluxo, a métrica principal da função, o desfecho) e confira no fim. Piloto só se o Leo pedir, ou
   em lote de várias peças.
6. Prévia sempre: todo render (rascunho, trecho, final) vai para o Leo/José assim que existe, com uma linha do que falta.
   **Peça do Club: o José aprova a prévia antes do final.**

## 2. Formato e zona segura

| Formato | Tamanho | Zona segura (nada essencial fora) |
|---|---|---|
| **Reels / destaque** (padrão) | 1080×1920, **30 fps**, H.264 | **y 230–1520**; à direita (x > 960) livre entre y 1100–1700 (botões do Instagram); texto-chave em y 240–1500 (o perfil corta 3:4) |
| Story | 1080×1920, 30 fps | y 230–1650 (tutorial: nada acima de y 250 nem abaixo de y 1650) |
| Feed 4:5 | 1080×1350, 30 fps | x 60–1020; 60 px livres em cima, 90 embaixo; título longe da borda |
| Billboard / telão | o que a operadora mandar | 1ª frase em até 3 s; título ≥ 13% da altura; @vellooapp embaixo do logo ≥ 3 s |

- Texto NOSSO (título, número herói, nome de relógio) entre **y 250 e 1570**; o título mora em y 300–390.
- Banner de notificação, logo ou selo começam em **y ≥ 220** (a faixa 0–180 some na grade e no recorte, 15/10).
- Alvo do toque e o que a frase cita: entre y 400 e 1560 (use a câmera para trazer).
- Erros que mais voltaram (dez/2026): nome dos relógios, nomes no pódio, o "Você" no mapa, botões e toques **abaixo de
  y 1520**. Conferir com régua desenhada na folha de quadros (linhas em y 230 e 1520).
- Entrega ≤ 50 MB (Telegram). Passou: `ffmpeg -crf 23`.
- Duração: a do pedido ±2 s. Sem pedido: Reels 20–35 s, story 10–15 s, feed ≤ 20 s. Destaques de dezembro: 36–46 s.

## 3. Que tipo de vídeo é

| Tipo | Quando | Como é |
|---|---|---|
| **Tutorial "Como …"** | destaques do @vellooapp; "as pessoas não acham o botão" | quem assiste JÁ tem o app. Começa numa tela conhecida (Início com a barra de abas, ou fim do jogo). **Um passo = um toque**, com o toque em cima do botão de verdade e a tela seguinte entrando como no app. Legenda de instrução com o nome do botão **letra por letra igual ao da tela**. 2,6–4,4 s por passo, 25–50 s no total. Sem gancho, slogan nem definição. Caminho escolhido para servir a quem NÃO tem relógio. Diferença iPhone × Android: mostrar o caminho que vale nos dois |
| **Destaque / anúncio de função** | Reels de uma função, anúncio | app em ação no quadro 0; título de 2–4 palavras parado enquanto a câmera anda; cada cena nasce de um objeto da anterior; o ganho dito pelo produto, nunca contra outros apps |
| **Vitrine** ("tudo o que o Velloo faz") | Reels geral | pedir ao José a LISTA e a ORDEM das funções antes (29/10: o relógio iniciando o jogo é uma delas). Cada função PRONTA (~4–7 s; sem simular espera, contagem ou número subindo), só a tela de início e a principal |
| **Club** | qualquer peça do Club | **painel web no computador ≥ metade do tempo**; celular só onde a coisa é do celular (push para o atleta, inscrição pelo link, Club no bolso); um momento com computador e celular mostrando o MESMO dado, dito em palavras. Prévia para o José |
| **Gente falando** (José, gestor, depoimento) | bruto gravado | corte de pausas e frases recomeçadas, legenda com o tempo de cada palavra, telas em cima (§9) |
| Carrossel / imagem parada | — | não é vídeo: segue o `criativo/GUIA.md` §8.2 da central (apresentação, sem "passo 1/2/3") |

Propaganda (gancho, benefício) só quando o pedido for de anúncio ou do Reels geral. Short de função "explicativo"
(gancho → definição → passos) foi recusado duas vezes em 07/12: virou tutorial.

## 4. Texto na tela

**Regras do Sr. Velloo (08/12), palavra por palavra no essencial:**
- **Uma linha, até ~6 palavras, sempre no mesmo lugar.** Fora dos 250 px de cima e dos 350 px de baixo.
- **Tempo de leitura: 1 s a cada 3 palavras + 0,5 s.** Na dúvida, segura mais. (Nenhum texto < 1,2 s, regra de 08/10.)
  O kit quebra de propósito se faltar tempo (`R.titulo`, `K.frase`).
- **Nada de pílula, cápsula ou selo** em texto nosso (a pílula de vidro de out/2026 caiu). Destaque = cor `#4FD4E3` ou peso.
  Chips que já são da tela do app ficam.
- Sem contador de canto ("1/6", "2 de 6" só no tutorial da rodada 3; caiu na rodada 5).

**Título da linguagem atual (rodada 6):** 2 a 4 palavras, uma linha ≤ 900 px medida, Archivo 800 largura 112, 98 px
(Club: DM Sans 700, 96 px), branco, palavras subindo de uma máscara; depois de pousar **não se mexe**; nunca dois juntos;
entre um e outro pode haver 0,3–0,8 s sem título. 98 px cabem ~16–17 letras: título mais comprido = todos os títulos da
peça no corpo em que o mais comprido cabe (não misturar corpos) ou encurtar. Azul `#4FD4E3` só em número ou em UMA
palavra-detalhe por vídeo.

**Escrita:**
- Português do Brasil, **"você", nunca "tu"** (nem "teu/tua/contigo"; no Club: "Reivindique", "Convoque", nunca
  "Reivindica"). "pra" e "tá" podem.
- Imperativo ou afirmação simples, concreta: o que está na tela (número, ação). Nada de slogan genérico ("Tudo
  atualizado.", "Seu torneio. Organizado." levaram "muito genérico", 08/10), frase motivacional, superlativo.
- Funciona SEM SOM: cada passo com texto.
- Na copy, "o atleta" / "do atleta", nunca "ela" (16/10).
- **Sem preço do Velloo** (plano, "por mês", R$ do Velloo), **sem "grátis"/"15 dias grátis"** (condição comercial: fora do
  quadro). Valor DA ARENA dentro do produto pode.
- Peça do Club diz **"Velloo Club"**, nunca "no Velloo" (07/10).
- Termos: Beach Tennis gera **"Misto C"** (nunca "Mista"); golpes **Por cima / Voleio / Bola baixa** (nunca
  "Rede"/"na rede"); faixas de altura **Acima do ombro / Na altura / Abaixo**; níveis **Lobby, Dropper, Smasher,
  Spinner, Kicker, Finisher**; Reset é **em segundos, menor = melhor** (não existe "nota do Reset" na tela).
- Número de exemplo que subestima a função = erro ("não é só 8, dá pra cadastrar 50, 100", 19/10). Escrever "50 ou 100",
  nunca "50, 100" (vírgula lê como decimal).
- Legenda de fala (gente falando): **DM Sans 500, ~56 px, minúscula**, 2–4 palavras seguindo a fala, numa faixa própria
  (nunca sobre rosto, aparelho ou logo). Caixa alta pesada só no texto de impacto dos picos.

## 5. Cor: a conta decide

| | **App do jogador (@vellooapp)** | **Velloo Club (@vellooclub)** |
|---|---|---|
| Vídeo (dez/2026, Sr. Velloo) | **P&B** (fotos e fundos em preto e branco, fundo preto `#000`), azul **`#4FD4E3` só em número ou detalhe**; a cor vem das telas reais do app | fundo escuro do Club **`#062830` / `#0D5C6D`** (antes `#0B2A33`, story `#071C23`); `.tt club` |
| Fechamento | fundo preto, logo "velloo" branco com o arco azul, `@vellooapp` | cortina **`#0D5C6D`** + logo "velloo CLUB" + "link na bio" |
| Acento | `#4FD4E3` | `#4FD4E3`; **`#16B0C4` só acento, NUNCA fundo de cena no Club** |
| Problema / dor | — | cinza frio + `#FF5A5F` só no problema |
| Vitória / ok | `#16C461` / `#00A63E` (texto) | idem |

- Dentro do celular valem as **cores reais do app** (App e Club usam os mesmos tokens; app de hoje = visual Vidro, escuro).
  Tabela de tokens: [`../marca/`](../marca/).
- Nunca branco sobre `#16B0C4` (2,6:1) nem texto `#16B0C4` sobre claro. Azul no fundo branco: `#14A3B5` (o `#4FD4E3`
  não passa de 1,8:1 no branco; billboard 30/11).
- Nada de `#0D5C6D` (é do Club) nem amarelo em peça do App (exceção: o amarelo do 1º lugar do pódio, 07/12).
- **Peças paradas do App (carrossel, out/2026)** e billboard tinham outra paleta: campo ciano `#16B0C4` descendo para o
  teal `#0F5C6E`, tinta `#1E2939` (14/10, 09/11). Em VÍDEO vale a regra de dezembro (P&B + `#4FD4E3`).
- Tela do App no tema escuro dentro de mockup com fundo escuro levou "fugiu das cores do Velloo" em 08/10; em dezembro o
  app de hoje É escuro (Vidro) e as capturas saem em `dark: true`.

## 6. Telas, aparelhos e gente

- **Tela de app = captura do app REAL** (código da versão da loja rodando no navegador com dados de exemplo). Réplica
  desenhada levou "o mock tá bem ruim" (06/10) e "nada a ver com os originais, fonte errada" (06/10). Neste repositório:
  [`../telas/`](../telas/) e [`../componentes/`](../componentes/). Texto da tela = texto do código, letra por letra.
- Fontes do app dentro da tela: Serotina (corpo) e Creato Display (títulos em caixa alta); números de placar como no app.
  **Nunca DM Sans, Inter ou system-ui no corpo de uma tela de app.**
- Ícones: só os do app. Nada de emoji, Material ou ícone inventado. Ícone do App = ícone real; Club = mesmo desenho no azul
  escuro ("use os ícones certos", 13/10).
- **Aparelho moderno, proporção real, de frente, tela inteira à mostra**: moldura de titânio fina, ilha, botões, sombra
  suave (`kit/aparelhos.css`, `.fone` do kit). Nada de moldura antiga, celular achatado, perspectiva que distorce
  (rotateX/keystone), mão segurando celular falso. No máximo leve rotação no plano (~ −3°) em peça parada.
- **Relógio** com proporção de Apple Watch (caixa de canto bem redondo, aro fino, vidro até a borda, coroa com ranhuras,
  botão lateral, pulseira saindo do quadro): "o relógio ficou feião, ele não é assim na vida real" (29/11). Pronto no
  `kit/relogio.css`.
- Painel web do Club: em notebook moderno (`.mlap`), um tema só (não misturar claro e escuro), câmera fechando na área até
  a letra ficar legível (≥ 26–28 px no quadro). Nunca a página inteira miniaturizada.
- **Letra citada pelo título com ≥ 28 px de altura no quadro** (aproxime). Letra efetiva mínima de qualquer coisa que se
  lê: 22 px. Botão tocado no tutorial: ≥ 30 px.
- **Gente:** nas telas, foto de pessoa só as autorizadas, todas em `video/fotos/`: o **homem de costas** com camiseta
  Velloo, a **sócia (Nay)** e a **jogadora ruiva** (liberada pelo Leo em 21/12/2026), sem marca na roupa; todo o resto é **avatar de iniciais** com os nomes fictícios do kit: Lucas Almeida
  (protagonista, conta logada, = homem de costas), Bia Ferreira (parceira, = foto da Nay), Bruno Lima, Camila Reis (adversários),
  Diego Rocha, Rafael Nunes, Marina Alves, Ana Souza, Carla Mendes, Júlia Castro, Pedro Santos, Thiago Costa, Gabriel Dias,
  Letícia Prado. Arenas: **"Arena Pé na Areia"**, **"Clube Beira-Mar"** (Santos). Jogo-padrão coerente em todas as telas:
  Bia+Lucas × Bruno+Camila, 2–0, 6-4 · 7-5, 1h18, Arena Pé na Areia. Domínio fictício: `arenapenaareiasantos.com.br`.
- **Nenhum nome de arena ou atleta real**, nenhuma foto de internet, nenhuma quadra/atleta gerado por IA ("simule sempre",
  07/10). Rosto do gestor nunca (POV: mãos, tela, mesa). Foto de IA de fundo nunca ampliada acima de ~1,15×.
- **Nenhuma marca de terceiros** (raquete, patrocinador, cerveja, outro app). Nome de outro app só se for rótulo de botão do
  próprio Velloo, e sem close. O que acontece FORA do app (Instagram, WhatsApp) diz-se em palavras.
- Nunca em destaque: botão destrutivo ("Excluir", "Cancelar reserva", "Dar W.O.", "Remover"), CPF/CNPJ/telefone/e-mail de
  exemplo, lixo de teste ("Smoke", "Teste", "Atleta 01"), "15 dias grátis".
- Não usar o card de compartilhar no story (ShareGame) como peça: "os cards compartilháveis do story estão feios, nem use"
  (14/10). Mostre o post do feed ou a tela de fim de jogo. (Os STICKERS do jogo, sim: são outra coisa e foram herói em dezembro.)

## 7. Movimento, cortes e transições

Detalhe em [`LINGUAGEM.md`](LINGUAGEM.md). O mínimo:

- **A câmera nunca para.** Quem fica parado é o título. Meta: ≤ 15% do tempo quase parado e nenhum trecho ≥ 1 s parado
  (fora o respiro do logo). Rodada 4 (56% parado) levou "parece que não usou motion, muita cara de claude" (08/12).
- **Uma ação por vez** (câmera + o objeto que ela segue contam como uma). Coisas em série entram UMA A UMA, com intervalo de
  conversa (0,5–0,9 s). Toque acontece com a câmera quase parada.
- **Abertura:** quadro 0 já em movimento, app (ou relógio) funcionando nos 3 primeiros segundos. **Sem logo e sem cartela na
  abertura** (Sr. Velloo). Exceção: vídeo fixado/institucional que vira capa pede marca no quadro 0 (13/10).
- **Transição que conecta:** morph (o card vira o post, o número vira o cartão), câmera mergulhando no objeto, zoom
  ease-in-out com blur leve.

| Permitido | Proibido (e quando caiu) |
|---|---|
| morph de um elemento no próximo | **corte seco aleatório** entre interfaces (08/10, dez) |
| câmera contínua `power3.inOut` 0,8–1,4 s + deriva `sine.inOut` | **whip pan seguido**, **glitch**, **giro 3D de enfeite**, **leque** (Sr. Velloo 08/12) |
| zoom suave com blur leve de movimento | **fusão/dupla exposição** de uma interface na outra (dez) |
| folha que sobe, tela empurrando como no iPhone | flash, zoom tosco, shake, punch, tracking de rosto (19/10) |
| pedaço da tela que se solta do vidro | fade lento; "entra e sai" a cada batida sem coreografia (29/10) |
| um único chicote na passagem mais forte, se a referência pedir | efeito genérico de transição por cima de PNG parado achando que é motion (29/10) |
| cortina com borda macia para a capa da frase-clímax | silêncio digital/quadro vazio entre gancho e corpo (08/10) |

- Cortes em múltiplos da batida (120 BPM = 0,5 s; dez/07: 136 BPM). Com faixa licenciada, todo corte e título numa batida.
- Pagamento do vídeo (a última tela antes do logo) com ≥ 2,5 s. Nada de trecho > 3 s em que só um giro lento se mexe.
- Metade de baixo do quadro nunca vazia/preta; tela nunca dissolvida em cima de outra; título nunca coberto.

## 8. Fechamento (logo no fim)

- **Logo só no fim, com ≥ 1 s de respiro parado.** ~3 s de fecho.
- **App:** fundo preto, logo "velloo" branco (o arco azul corre até a bola), `@vellooapp` embaixo. O fecho RECEBE um objeto da
  última cena (o avatar vira a bola do logo, o logo do sticker vira o logo final). Billboard (29/11) usou a abertura do app
  (os dois "o" engolem as letras, rostinho, piscada) em palco escuro: também aceita.
- **Club:** cortina no azul `#0D5C6D`, marca "velloo CLUB", "link na bio" (ver [`exemplos/club-04-fecho-link-na-bio-43s.jpg`](exemplos/)).
- **Logo no centro EXATO do quadro, nos dois eixos, medido** (não no olho): "centraliza o logo né pô, o básico" e "não tá no
  meio da tela verticalmente" (29/11). Sem aparelho ao lado do logo. Medida em [`COMO-FAZER.md`](COMO-FAZER.md) §7.
- Sem selo de loja; CTA é texto. Assinatura antiga "o Strava dos esportes de raquete" ficou só no `app-tudo` (07/12).

## 9. Gente falando (gravação)

- Cortar pausas > 0,3 s deixando 0,12 s de respiro (0,3 s ficou "muito grande"); frase recomeçada fica a ÚLTIMA tentativa;
  gaguejo e "ã/hum" saem. Corte dentro do silêncio, nunca no meio da palavra. **Peça com muitas trocas de tela: NÃO cortar
  pausa** (ritmo natural; "acelerou demais", 15/10), no máximo ~6 trocas em 27 s.
- Voz limpa, **sem room tone / cama de ruído** ("tem um efeito sonoro de ruído no fundo! Remova já!", 19/10). Nunca clonar
  ou "completar" a voz de ninguém.
- Enquadramento da pessoa PARADO por plano (no máximo aproximação lenta ≤ 5%). Nunca reescalar, emoldurar ou encolher o
  vídeo do José: só deslocar.
- Tela dividida: pessoa ~60%, aparelho ~40%; emenda sem borda (máscara em degradê de ~320 px). Ícones de vidro: no máximo 2,
  DENTRO de um elemento que já está na tela, acendendo na palavra; nunca soltos.
- Frase-clímax: capa de TELA CHEIA nas cores da conta, entrando por cortina de borda macia, palavra-chave "fazendo o que
  diz"; sai dissolvendo num quadro da mesma cor.

## 10. Som

- **Funciona sem som**; som é bônus. Efeitos **baixinhos**, só no que acontece na tela (toque, troca grande, algo que entra,
  número correndo, push, pronto). Nada em ícone, brilho ou palavra comum. Até ~1 efeito por segundo.
- Paleta única de esporte sério (Nike/Adidas): pulso, riser, impacto, clique seco, obturador. **Nunca** sino, boing, plink,
  digitação metralhadora (digitação a ~0,04–0,075 s por letra, ritmo humano), marimba/assobio.
- **Música:** sintetizada levou "pesada" e "piorou" (08/10); da internet nunca. **Padrão = entregar só com efeitos** e o José
  põe a faixa licenciada no Instagram (por isso a grade de 120 BPM). Se ele mandar a faixa, cortar na batida dela.
- Soco de zoom leva um whoosh curto, lados alternados (13/10).
- Níveis: só efeitos ≈ pico −8 dBFS (ou −16 LUFS, ≤ −1 dBTP); com voz ou música **−14 LUFS, ≤ −1,5 dBTP**. Sem silêncio
  digital no começo/fim de peça com fala.
- Voz de narração: Kokoro `pf_dora` (grátis, local), natural e calma, ~2,5 palavras/s. "Velloo" se fala "vélo".
- **Pago (HeyGen, ElevenLabs, Higgsfield) só com pedido do Leo naquela peça.**

## 11. Verdade do produto (fatos conferidos; envelhecem, confira em [`../produtos/`](../produtos/))

Dezembro/2026 (loja: App 1.13, Club 1.07):
- **Não existem:** "patinho"; post de "subiu de nível" (existe a comemoração "NOVO NÍVEL"); push "entrar no jogo" (existe
  "Chamaram você pra um jogo"); "4/4" no lobby (é "Falta 1 pra fechar" → "Lotado"); álbum/foto de grupo; nota do Reset;
  evolução do Reset entre jogos; TV "Painel do torneio" (desligada: o que atualiza sozinho é a página pública ao vivo e a mesa);
  "split" (é "Pagamento dividido · R$ 30,00 por pessoa"); app da Garmin na loja (Reset: só Apple Watch e Wear OS).
- Reações: **Curti, Jogão, Risada, Gelado** (e Pneu, só com set 6-0). "MVP", "Sortudo do dia", "Freguês de hoje" são
  "Frase na foto", uma por post.
- Reset: segundos, menor = melhor ("9 s reset médio · melhor 5 s · 71 pontos"; "Quanto menor, mais rápido você se
  recupera"). Sai só do batimento, vale em qualquer braço; o braço da raquete conta os golpes. Não escrever "no braço certo".
  "Rali" NÃO é métrica do app (só narrativa).
- Braços: "Braço da raquete" / "Outro braço" (no outro braço "Ofensividade" vira "Calorias" e somem os golpes).
- Análise de golpes sempre com selo BETA, mostrando estilo de jogo (Ofensividade, Contato no ar), **nunca contagem de smash**.
  Tênis sem Reset e sem análise de golpes. Stickers que escrevem "Saque/Smash" não ganham destaque.
- Vrating: a tela de revelação não tem selo beta; o "BETA" está no card do perfil. 5 jogos validados.
- Histórico federado: a tela diz "torneios federados", não "jogos oficiais".
- Club: criar torneio = 5 passos ("Sobre · Categorias · Inscrições e valores · Premiação e equipe · Revisar"); reivindicar
  arena = **3 etapas** no App ("É sua? Reivindicar esta arena"), não 4 passos; acesso não chega pelo WhatsApp (confirma
  pelo telefone da arena e cria a senha no app); fase "Semi".
- Push (texto do servidor, letra por letra): "Sua partida foi chamada" / "Bia Ferreira / Lucas Almeida x Bruno Lima /
  Camila Reis na Quadra 1. Dirija-se a quadra. (Open de Verão — Misto C)". Reserva paga no app → gestor recebe "Reserva paga
  pelo app".
- Mais fatos de out/2026 (podem ter mudado): registrar jogo não dá ponto, post dá +3; "Pagar no local" fica pendente;
  horário livre não é automático (o gestor toca "Divulgar no feed"); vincular torneio a liga e imprimir chave só no painel web.

## 12. O que já levou "não" (por data)

| Data | Recusado | Regra que ficou |
|---|---|---|
| 02/10 | carrossel do Club com fundo `#16B0C4` | Club é escuro; `#16B0C4` só acento |
| 06/10 | telas redesenhadas pequenas em DM Sans, ícones genéricos (landing v2) | tela = app real, fonte do app, lado a lado |
| 06/10 | telas replicadas em HTML nos Reels do Club ("o mock tá bem ruim") | captura do app real |
| 07/10 | nome de arena real no anúncio ("não quero usar nome de arena nem atleta real! Simule sempre") | tudo fictício |
| 07/10 | "No Velloo" em peça do Club | "Velloo Club" |
| 08/10 | silêncio entre gancho e corpo, bumper 3D com bolas, cortes secos aleatórios | match cut no escuro; uma família de transição |
| 08/10 | texto < 1,2 s; copy genérica de slogan | ≥ 1,2 s (hoje: 1 s/3 palavras + 0,5); copy concreta |
| 08/10 | celular achatado, mockup em perspectiva, aparelho chapado pequeno | proporção real, de frente, ≥ 60% da altura, luz de estúdio |
| 08/10 | CG de arena e pessoas ("sem cara de jogo infantil") | atmosfera só com luz, macro de areia, bokeh |
| 08/10 | marca de terceiros (cerveja), botão "Excluir" em destaque | nenhuma marca; ação positiva em destaque |
| 08/10 | Reels a 24 fps com cortes fora da batida; trilha sintetizada ("pesada", "piorou") | 30 fps; corte na batida; só efeitos |
| 08/10 | efeitos infantis (sinos, boings, plinks) | esporte sério |
| 13/10 | espaço vazio embaixo dos aparelhos; pausas de fala; ícone do Club errado | emenda adaptativa; respiro 0,12 s; ícones reais |
| 13/10 | degradê escuro por cima do vídeo no fim | cortina para a tela no azul do Club |
| 14/10 | carrossel do App em petróleo escuro ("onde estão as cores do Velloo app?") | App ≠ Club na cor |
| 14/10 | card de compartilhar no story (ShareGame) | não usar em peça |
| 15/10 | anúncio "muito rápido… acelerou demais" (pausas a 40 ms + 9 trocas em 27 s) | fala natural, ≤ ~6 trocas |
| 15/10 | muitos efeitos soltos e ícones de vidro "perdidos" | uma paleta de som; ícone só dentro de elemento |
| 15/10 | notificação no topo (cortada no Reels) | y ≥ 220 |
| 19/10 | room tone, tremida, flash, celular grande demais na tela dividida | voz limpa, plano parado, 60/40 |
| 19/10 | carrossel de função com cara de tutorial | carrossel = apresentação (vídeo de destaque é que é tutorial) |
| 21/10 | digitação "metralhadora" | ritmo humano |
| 29/10 | vídeo "tudo o que o Velloo faz" v1 ("eu odiei!… não ficou fluido"): features erradas, todas as telas de cada função, simulação de espera, cards cortados | pedir lista e ordem; só início + principal; vitrine pronta |
| 29/10 | foto de pessoa real e nome real dentro das telas | telas nativas, nomes fictícios |
| 29/10 | Teaser "fôlego preso" ("ficou uma bosta") | seguir o mecanismo da referência do José |
| 09/11 | billboard que seguiu o brief ao pé da letra (branco, UI preta, traço) | a identidade do App vence o brief |
| 10/11 | tela sem moldura porque o brief pediu | sempre em mockup moderno |
| 10/11 | abrir comparando com outros apps | abrir no que o Velloo faz (os 4 esportes) |
| 29/11 | explicar o cálculo com gráfico ("parece um eletrocardiograma") | copy da ideia, sem eixo nem número fora da tela real |
| 29/11 | relógio "feião"; logo montando letra a letra com celular ao lado; logo fora do centro | relógio realista; fecho só com a marca, medido |
| 04/12 | onda de batimento embaixo da frase do produto | sticker DO APP sendo montado peça por peça (só stickers que existem) |
| 07/12 | shorts de função sem texto; depois "explicativos" ("propaganda, não tutorial") | tutorial "Como …", um passo = um toque |
| 07/12 | vídeos do Club só com celular | painel no computador ≥ metade |
| 08/12 | rodada 4 inteira ("parece que não usou motion, muita cara de claude"): parada, legenda pequena, contador, metade de baixo vazia | linguagem de cinema (rodada 5/6, [`LINGUAGEM.md`](LINGUAGEM.md)) |
| 11/12 | (revisão) toque abaixo de y 1520, > 0,5 s sem título, trecho que "lê como slide", dupla exposição, metade vazia, letra pequena no desfecho, título dizendo uma ordem e a tela outra | checar na folha de 10 qps |

## 13. Checklist antes de entregar

1. Formato: 1080×1920 (ou o pedido), 30 fps, ≤ 50 MB, duração ±2 s.
2. Snapshot no MEIO de cada cena e de cada passagem, OLHADO: nada cortado, ilegível, vazio, sobreposto, fora da zona segura;
   fonte certa (letra com serifa ou Helvetica = fonte não carregou); título nunca coberto.
3. Folha de 1 quadro/s com a régua em y 230 e 1520; folha de 10 quadros/s em TODA passagem.
4. Tempo quase parado ≤ 15%, nenhum trecho ≥ 1 s parado fora o logo.
5. Busca no texto: "tu/teu/tua/contigo", preço, "grátis", nome de arena/atleta/empresa real.
6. Fotos de gente = só as duas permitidas; nenhuma marca de terceiro; nenhum botão destrutivo em destaque.
7. Logo do fecho no centro exato, medido; ≥ 1 s parado.
8. Som medido (níveis da §10). Dizer na entrega que foi medido, não ouvido.
9. Com referência: medida de fidelidade (≥ 70% dos cortes casados a ±0,15 s; plano médio ±20%).
10. Entrega: MP4, folha de revisão, texto de cada cena, o que foi adaptado do pedido e por quê, legenda sugerida do post
    ("você", termina com "Link na bio."; story não tem legenda).
