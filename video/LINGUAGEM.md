# Linguagem de movimento dos vídeos do Velloo (dezembro/2026)

A linguagem vigente é a da **rodada 6 (11/12/2026)**, que saiu do piloto `e2-stickers` (rodada 5, 08/12). Foram dez
vídeos em pé: oito destaques do App e dois do Club. Todos estão entregues. No quadro de versões o item ainda está em
"testar", então não há aprovação formal registrada, mas é a linguagem que o Leo pediu depois de recusar a rodada 4
("parece que não usou motion, muita cara de claude", 08/12). Regras do que pode e do que não pode: [`REGRAS.md`](REGRAS.md).
O código dela está em [`kit/`](kit/): `r5.css`, `r5.js`, `kit.js`, `r4.js`. O piloto está em [`piloto-e2-stickers/`](piloto-e2-stickers/).

Quadros reais desses vídeos ficam em [`exemplos/`](exemplos/). A lista está no fim deste arquivo.

---

## 1. A ideia em uma frase

**O título fica parado e a câmera anda.** Cada cena nasce de um objeto da cena anterior, e o vídeo parece uma tomada
só. A foto de fundo é P&B com profundidade, o aparelho é moderno e gira devagar, e pelo menos duas vezes o conteúdo sai
da tela do celular e toma o quadro.

## 2. Os 10 pontos (BRIEF da rodada 6)

1. **A câmera nunca para.** Toda vista tem uma deriva lenta por baixo (`sine.inOut`), e as passagens usam
   **`power3.inOut` de 0,8 a 1,4 s**. O toque acontece com a câmera quase parada (a deriva pode continuar). A medida é
   **≤ 15% do tempo quase parado** e nenhum trecho parado de 1 s ou mais, fora o respiro do logo. Para comparar: o piloto
   ficou em 12%, os finais da rodada 6 em ≤ 8%, o `app-tudo` (o Leo gostou) em 16%, o Stickers da rodada 4 em 48% e a
   rodada 4 inteira em 56%.
2. **Título** (`.tt`): 2 a 4 palavras em uma linha de até 900 px, sempre no mesmo lugar (a tinta fica em y 300–390),
   nunca dois ao mesmo tempo, e ele não se mexe depois de pousar. O texto é a frase do roteiro encurtada, no imperativo
   ou numa afirmação simples. O azul `#4FD4E3` aparece só em número ou em UMA palavra-detalhe por vídeo.
3. **Cada cena nasce de um objeto da anterior.** O marcador vira o card, o número vira o cartão, o avatar vira a bola do
   logo. Isso se faz com `K.morph` ou com a câmera mergulhando no objeto. Corte seco, fusão de uma interface na outra,
   whip pan, glitch, giro 3D de enfeite e leque são proibidos.
4. **Profundidade.**
   - A foto em tela cheia é P&B e tem duas camadas: a **placa** (a foto) e o **recorte** (a pessoa recortada), com
     paralaxe (o recorte anda mais que a placa).
   - O aparelho tem órbita lenta, aro de metal e um reflexo que passa no vidro quando ele chega.
   - O que está longe fica levemente desfocado.
   - O pedaço importante da tela **se solta do vidro** (`.lev`: sombra, escala 1,03–1,08) na hora em que o título fala dele.
   - Atrás do aparelho fica a foto desfocada (`#amb`) com um véu preto de 34% (`#escuro`). Nunca preto chapado por mais
     de 2 s, fora o fecho.
5. **A tela não é um retângulo fixo.** O aparelho entra, sai e aproxima. A tela pode virar o mundo (encher o quadro sem
   moldura) e depois voltar para dentro do aparelho. Pelo menos **duas vezes por vídeo** o conteúdo sai da moldura: mapa
   em tela cheia, número herói, pedaço solto ou foto cheia.
6. **Uma ação por vez**, no ritmo de leitura. A câmera e o objeto que ela segue contam como uma ação. O que vem em série
   entra um por vez, com 0,5–0,9 s de intervalo (avatares, mensagens, linhas), nunca em rajada.
7. **Texto de tela citado pelo título com ≥ 28 px** de altura de letra no quadro (aproxime). Texto nosso fica entre y 250
   e 1570, sem pílula, selo ou contador. Em cena de celular ou notebook, a faixa firme `#topoF` fica ligada para o texto da
   tela não passar atrás do título.
8. **Abertura:** o quadro 0 já está em movimento, e nos 3 primeiros segundos o app (ou o relógio) já está funcionando.
   Sem logo e sem cartela. **Fecho:** 3 s, recebendo um objeto da última cena, com `@vellooapp` e o logo ≥ 1 s parado.
   No Club: "link na bio".
9. **Cor:** o App fica em P&B (fotos e fundos), e a cor vem das telas reais. O Club usa `#0D5C6D` / `#062830`, sem P&B
   obrigatório.
10. **Som** só no que acontece na tela, até ~1 efeito por segundo, sem música. Detalhe em [`REGRAS.md`](REGRAS.md) §10.

## 3. Os números do movimento (tirados do kit e do piloto)

| Peça | Como se move | Onde está |
|---|---|---|
| **Grade de tempo** | 120 BPM: 1 batida = 0,5 s = 15 quadros a 30 fps. O tempo é escrito em segundos e os cortes caem perto das batidas (a faixa licenciada que o José põe é de 120 BPM). Nos vídeos de 07/12 a grade era de 136 BPM (1 batida = 0,441 s) | `cenas.js` (`bpm: 120`) |
| **Câmera** | um único "mundo" (`#mundo`, origem 0 0). Uma vista `{x, y, z, cy}` leva o ponto (x, y) para (540, cy) com zoom z. As passagens levam 0,8–1,4 s em `power3.inOut`, e as vistas longas e lentas usam `sine.inOut`. Uma câmera é encadeada no fim da outra, nunca duas ao mesmo tempo. Na rodada 4 o zoom ia até 1,85; o piloto mergulha até z 5,2 (`power3.in`, 0,72 s) para atravessar uma faixa | `R.cam`, `R.alvo` |
| **Título** | cada palavra sobe 132 px de trás de uma linha, com rotação 4° → 0°, em **0,75 s `expo.out`**, defasagem de 0,07 s por palavra. A saída é por cima, **0,32 s `power3.in`**, defasagem de 0,03 s, começando 0,38 s antes do fim. O tempo mínimo na tela é de palavras/3 + 0,5 s | `R.titulo`, `.tt` |
| **Aparelho entrando** | sobe de y +1250 com rotationX 34° → 0° em **1,3 s `power3.out`** e sai do desfoque (blur 16 → 0 em 0,6 s) | `R.entra` |
| **Órbita** | giro contínuo em Y de ±5,2° e em X de ±2,1° (senoides lentas), perspectiva 2400 px, com peso de 0 a 1. Desligue (peso 0) antes de macro e de morph que precisa casar posição | `R.orbita` |
| **Reflexo** | faixa clara inclinada 18° passando no vidro em 1,6 s `sine.inOut` | `R.reflexo` |
| **Morph** | caixa que vai de um retângulo a outro em 0,8–1,0 s. O conteúdo de destino nasce DENTRO da caixa desde o 1º quadro (caixa vazia crescendo por mais de 2 quadros é defeito) | `K.morph`, `K.passa` |
| **Toque** | círculo suave no lugar do dedo, que pousa e aperta. A tela seguinte começa a entrar ~4 quadros depois do aperto | `R.toque` / `K.toque4` |
| **Número herói** | Archivo 800, ~420 px, branco (azul `#4FD4E3` só nele), algarismos tabulares. Número que sai da tela do app ou pousa nela usa a fonte do app nesse número (Clash), para casar no encaixe | `.nh` |
| **Fecho App** | fundo preto em 0,6 s. As letras do logo saem do desfoque (blur 22 → 0, uma por vez, 13 quadros `expo.out`) ou o objeto da última cena vira a bola do logo (1,0 s `power3.inOut`, girando −200° → 0°). O arco azul se desenha em 0,6 s, a bola dá um pulinho e `@vellooapp` sobe em 0,7 s | `R.fechoApp(tL, {bolaDe \| logoDe})` |
| **Fecho Club** | cortina `#0D5C6D` subindo em 0,8 s `power3.inOut`, logo "velloo" com o arco, "CLUB" entrando do desfoque e "link na bio" | `R.fechoClub` |
| **Render "de cinema"** | renderiza a 240 qps e funde 5 de cada 8 quadros (obturador de ~225°) para sair a 30 qps com desfoque de movimento de verdade, mais um grão bem leve | `kit/cinema.sh` |

**Pilha de camadas do palco** (de trás para a frente): foto desfocada `#amb` 1 · véu `#escuro` 2 · cena de foto cheia
`.grupo` 5 · `#mundo` (aparelho e telas) 20 · camada solta própria 30–44 (número herói, peça que voa) · vinheta `#vin` 45 ·
faixas do título `#topo`/`#topoF` 50 · fecho 57–58 · título `.tt` 60.

## 4. Exemplo de ponta a ponta: o piloto "Stickers" (41 s, 120 BPM)

O código está em [`piloto-e2-stickers/movimento.js`](piloto-e2-stickers/movimento.js). As imagens que ele usa não vêm
junto, porque são capturas do app que estão no Mac do Leo. Ele serve para ver como se faz.

| Tempo | Título | O que acontece | Mecanismo |
|---|---|---|---|
| 0,0–4,0 | Encerre o jogo | relógio de muito perto, com o tempo correndo; o toque troca de página e aperta "Finalizar", que vai enchendo | câmera `power3.out` 2,0 s, foto de fundo assentando (escala 1,5 → 1,16 em 4,4 s) |
| 4,0–7,0 | Já está no app | a tela do relógio VIRA o card do jogo e o celular se monta em volta dele | morph + câmera 1,25 s |
| 7,0–9,2 | Crie o sticker | a faixa "Sticker pro story" se solta da tela | `.lev` + câmera 1,05 s |
| 9,0–13,0 | Escolha o seu | a câmera entra na faixa e sai numa parede de stories | mergulho z 5,2 em 0,72 s `power3.in` |
| 13,0–16,0 | Braço da raquete | cada barra do sticker é um golpe e elas tocam da esquerda para a direita | a foto P&B do homem de costas fica atrás |
| 16,0–19,0 | Outro braço | a câmera cruza as costas e os golpes caem | paralaxe placa/recorte |
| 19,0–23,0 | Foco do treino | o código de barras toma o quadro e se desenha linha por linha | conteúdo fora da moldura |
| 23,0–26,0 | Torneio também | só o logo do sticker fica e desce para o lugar dele | morph |
| 26,0–30,3 | Ponha a sua foto | de volta ao celular, a foto entra e traz a cor | folha sobe 0,75 s; câmera 1,0 s |
| 30,3–34,4 | Mande pro story | o ladrilho vira a prévia, é arrastado e enviado | três câmeras encadeadas (1,1 / 1,15 / 0,95 s) |
| 34,4–38,0 | — | o story em tela cheia, em cor, com profundidade | conteúdo fora da moldura |
| 38,0–41,0 | — | o logo do sticker vira o logo do fecho | `R.fechoApp({ logoDe })` |

## 5. Direção dos dez vídeos da rodada 6 (para copiar a ideia)

| Vídeo | Duração | Ideia-mãe | Títulos |
|---|---|---|---|
| Stickers (piloto) | 41 s | o logo do sticker atravessa o vídeo e vira o logo do fecho | acima |
| Reset (relógio herói) | 39 s | um número de batimento vivo sai do vidro do relógio, toma o quadro e volta como o Reset (em segundos) para dentro do cartão do app. Sobe de 148 para 176 bpm com o pulso acelerando e desce para 128; um anel se desenha e um número azul conta de 0 a 9 s; o "9 s" pousa no lugar exato do número do cartão e o celular se materializa em volta. Depois vêm os relógios em fila (Apple Watch, Wear OS) e o visor troca de "BT" para "Padel". A coroa do relógio vira a bola do logo | No ponto, acelera · Depois, ele volta · E o Velloo mede · Seu Reset médio · Menor é melhor · Só o Velloo mede · No seu relógio · No beach tennis · E no padel |
| Matchmaking | 44,5 s | o mapa sai do celular e vira o mundo. O avatar do protagonista é um ponto que acha gente, entra num jogo e atravessa o vídeo até virar a bola do logo. Os avatares nascem um por vez com anel de pulso | Toque na bússola · Ache um jogo · Quem joga perto · Entre no jogo · Rota e contato · Combine no chat · Conte como foi |
| Como funciona | 46 s | um voo só, sem corte, por seis funções. O avatar faz a ponte e um ALGARISMO HERÓI azul (1…6, contorno fino atrás do aparelho) toma o lugar do contador | A rede da raquete · Registre partidas · Ache parceiros · Encontre arenas · Crie torneios · Meça no relógio · Sticker pro story · Tudo num app só |
| Vrating | 37,5 s | o número com duas casas é o personagem: nasce gigante com os dígitos rolando como placar, recebe três fontes que voam até ele (cada uma faz o número girar um pouco) e no fim vira o marcador no mapa | Seu nível, em número · Torneios federados · A sua categoria · Suas respostas · Ajusta a cada jogo · Jogos do seu nível |
| Feed | 36 s | uma coluna de posts no espaço. A câmera desce em velocidade constante e desacelera em três posts; o card do jogo ENCAIXA na foto com um estalo; a frase troca letra por letra; as reações saltam uma por vez | O jogo da galera · Resultado na foto · Escolha a frase · Reaja do seu jeito |
| Torneios casuais | 45,5 s | tipografia grande: cada formato é um NOME GIGANTE que entra e sai pelo mesmo eixo (≥ 2,5 s, com a linha real do app embaixo), e as abas de esporte deslizam no topo | Crie um torneio · (formatos) · Individual ou em duplas |
| Grupos | 39 s | a conversa ao vivo e o ranking que se mexe: a medalha vira o ranking (morph), as chaves ligam uma por vez e as linhas trocam de lugar (a que sobe passa por cima, com sombra) | Crie o grupo · Chat ao vivo · Ranking do grupo · Tudo conta · Cada resultado mexe · E fica com foto |
| Club · Torneio do link ao pódio | 44 s | o notebook é o herói, com órbita lenta. A câmera voa para a área de cada etapa (o resto escurece 40%) e volta; o celular entra de lado como segundo objeto. O painel aparece em 61% do tempo | Sábado tem torneio · 1. Cria · 2. Inscreve · 3. Sorteia · 4. Chama e lança · 5. Painel ao vivo · Pelo celular também · Até o pódio |
| Club · Como entrar | 45,5 s | tutorial narrado (voz Kokoro `pf_dora`, ~2,5 palavras/s) com o celular herói. A legenda segue a fala em blocos de 2–4 palavras no lugar do título, e cada toque cai na palavra que o diz | (legenda falada) |

## 6. Linguagens anteriores (ainda servem em casos específicos)

- **Tutorial "Como …" (rodada 3, 07/12):** uma janela só, no mesmo lugar o vídeo todo (card de 760 px de largura a partir de
  y 470). As telas navegam dentro dela, o dedo pousa ≥ 0,6 s antes do aperto e a tela de chegada fica ≥ 1 s parada.
  Legenda de instrução no alto com o nome do botão igual ao da tela. Movimento calmo e previsível. Use quando o pedido for
  "como usar".
- **Estilo "Yankee" (`app-tudo`, 07/12, o Leo gostou):** fundo preto puro e telas SEM moldura, como card recortado (raio
  ~46 px, 760 px de largura). Entradas com blur-in (blur 40 → 0, opacidade, escala 1,1 → 1), slide-up com leve overshoot,
  curva `cubic-bezier(0.16, 1, 0.3, 1)` de 12–15 quadros, push 3D em no máximo 2 momentos, texto de capítulo em Archivo 800
  largura 125 entrando palavra por palavra. Depois disso o Sr. Velloo pediu mockup sempre em aparelho: use sem moldura só
  se pedirem esse estilo.
- **Gente falando + motion (13–19/10):** veja [`REGRAS.md`](REGRAS.md) §9.

## 7. Defeitos que voltaram na revisão (olhe na folha de 10 quadros/s)

- Título entrando por cima de conteúdo antes de a faixa do topo existir.
- Folha que sobe demais e volta.
- Duas interfaces em dupla exposição numa troca de tela.
- Metade de baixo do quadro preta ou vazia.
- Texto citado pelo título com menos de 28 px.
- Pagamento do vídeo (a última tela antes do logo) com menos de 2,5 s.
- Mais de 3 s em que só o giro lento se mexe; mais de 0,5 s sem título.
- Trecho que "lê como slide" mesmo com pouco tempo parado.
- Título dizendo uma ordem e a tela mostrando outra.
- Toque ou conteúdo abaixo de y 1520.
- Macro em captura 3× fica mole acima de zoom ~1,9 (capture o pedaço em 6×). `will-change: transform` com zoom grande
  borra o texto no MP4 (o snapshot não mostra).

## 8. Quadros de exemplo (`exemplos/`)

Os quadros foram tirados dos finais da rodada 6 (11/12), reduzidos para 720×1280. O tempo de cada um está no nome do arquivo.

| Arquivo | O que mostra |
|---|---|
| `reset-01-numero-heroi-6s.jpg` | número herói do batimento sobre a foto P&B do homem de costas, título "No ponto, acelera" |
| `reset-02-anel-conta-segundos-14s.jpg` | anel desenhado e o número azul (o único azul do vídeo) contando os segundos, "E o Velloo mede" |
| `reset-03-menor-e-melhor-21s.jpg` | o cartão real do Reset aproximado ("melhor 5 s · 71 pontos") |
| `reset-04-relogio-apple-watch-26s.jpg` | relógio realista com o nome embaixo em texto simples |
| `reset-05-fecho-logo-38s.jpg` | fecho do App: logo no centro, `@vellooapp` |
| `match-01-mapa-quem-joga-perto-10s.jpg` | o mapa fora do celular, virando o mundo, com avatares de iniciais |
| `match-02-jogo-fechado-20s.jpg` | "Jogo fechado!" no celular, com o fundo escuro desfocado |
| `match-03-conte-como-foi-34s.jpg` | tela real aproximada e toque no botão |
| `stickers-01-abre-no-relogio-0s.jpg` | quadro 0 já com o relógio funcionando (sem logo na abertura) |
| `stickers-02-escolha-o-seu-10s.jpg` | parede de stories (a câmera saiu da faixa) |
| `stickers-03-outro-braco-18s.jpg` | sticker real sobre a foto P&B (a cor vem só do app) |
| `stickers-04-foco-do-treino-22s.jpg` | código de barras do sticker tomando o quadro |
| `club-01-notebook-sabado-tem-torneio-2s.jpg` | painel no notebook, título do Club em DM Sans, fundo `#062830` |
| `club-02-inscreve-pix-8s.jpg` | celular entrando na frente do notebook (inscrição pelo link) |
| `club-03-push-chamada-24s.jpg` | push real "Sua partida foi chamada" na tela bloqueada |
| `club-04-fecho-link-na-bio-43s.jpg` | fecho do Club: `#0D5C6D`, "velloo CLUB", "link na bio" |

Do Reels do relógio de 30 s (21/12, código em [`molde-g1-relogio/`](molde-g1-relogio/)):

| Arquivo | O que mostra |
|---|---|
| `relogio30-01-relogio-iniciar-1s.jpg` | relógio em 3D com a tela real, toque em Iniciar, legenda empilhada "seu jogo / no pulso" |
| `relogio30-02-tres-faixas-3s.jpg` | a tela dividida em três faixas (beach tennis, padel, tênis), em P&B, uma acendendo por vez |
| `relogio30-03-em-jogo-acelera-7s.jpg` | "Em jogo" com cronômetro e batimento correndo, "no ponto, / acelera" |
| `relogio30-04-jogo-salvo-11s.jpg` | "Jogo salvo" no relógio, "acabou, / salvou" |
| `relogio30-05-relogio-acende-celular-13s.jpg` | corte seco para o celular já aceso com o jogo (o ponto azul saiu do relógio no plano anterior), "já está / no celular" |
| `relogio30-06-macro-do-reset-15s.jpg` | macro da tela real (captura em 8×): só "Reset · 9 s reset médio" aceso, o resto escuro; "o velloo mede / seu reset" (azul só na palavra) |
| `relogio30-07-jogadora-pb-16s.jpg` | plano de gente entre dois planos de tela: foto autorizada em P&B com a câmera empurrando, a mesma legenda atravessa o corte |
| `relogio30-08-card-do-reset-17s.jpg` | o card real do Reset inteiro (a câmera chega pelas barras e abre) |
| `relogio30-09-sticker-salta-19s.jpg` | o sticker exportado pelo app ampliado sobre a prévia do story, com o toque no chip |
| `relogio30-10-com-a-sua-foto-22s.jpg` | a foto da pessoa atrás do sticker (a cor entra aqui), pinça com dois dedos |
| `relogio30-11-sticker-de-perto-24s.jpg` | corte para o sticker de perto em cima da foto: os números grandes, "direto pro / story" |
| `relogio30-12-story-tela-cheia-26s.jpg` | o story inteiro, a câmera abrindo devagar |
| `relogio30-13-fecho-logo-29s.jpg` | fecho do App: o logo do sticker virou o logo no centro, `@vellooapp` |
