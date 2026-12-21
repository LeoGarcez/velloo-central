# App × Replay: o que o app mostra, o que o replay desenha e o que mudar para bater

Para quem vai mexer no programa de replay/highlights (`velloo-highlights`) no PC de treino, **sem os repositórios do app**.
Tudo aqui foi conferido no código em 21/12/2026. Caminhos tipo `velloo/src/...` são só a origem da informação, para quem
tiver o Mac; o que você precisa usar está escrito aqui.

Imagens do replay de hoje em `exemplos/` (placares da transmissão borrados: têm nome de atleta):

| arquivo | o que mostra |
|---|---|
| `exemplos/1-beach-golpe-com-video-correndo.jpg` | etiqueta de cada golpe com o vídeo correndo (velocidade · altura) e a cota da altura |
| `exemplos/2-beach-cartao-destaque.jpg` | destaque: cartão aberto com ALTURA DO CONTATO / VELOCIDADE DA BOLA / SALTO e a bola na areia (DENTRO) |
| `exemplos/3-padel-cartao-com-tipo-do-golpe.jpg` | cartão com a faixa do tipo do golpe (FOREHAND) e o rastro da bola |
| `exemplos/4-padel-quadro-final-golpes-do-ponto.jpg` | quadro do fim: GOLPES DO PONTO, um por linha |

Os vídeos de jogo são de terceiros: só teste interno. Não identificar atleta pelo rosto (cor da camisa pode).

---

## 0. Antes de tudo: são TRÊS fontes de número diferentes

| De onde vem | Mede | Onde aparece no app | Unidade |
|---|---|---|---|
| **Relógio** (Apple Watch, Wear OS, Garmin) | o pulso: golpes, altura do braço, força do pulso, batimento | tela do jogo (GameDetail), cards do post, stickers | golpes, %, segundos, bpm, potência 0–100. **Nunca km/h** |
| **Câmera / vídeo** (o motor de vídeo = o replay, ligado ao app pelos planos pagos "Velloo+") | a bola e o corpo | clipe no feed, rankings de golpe, análise de jogo | km/h, precisão 0–100 |
| **Registro à mão** | placar, duração, intensidade | card do jogo | — |

Regra de ouro: **número do relógio e número da câmera nunca se misturam nem se convertem.** A "potência" do relógio
(0 a 100) é o pico de aceleração do pulso numa escala; o app diz em comentário: "sem fingir km/h nem newtons, que o pulso
não mede". O replay mede a bola; o relógio, o braço. Nunca escreva "potência 82 = 112 km/h", nem ponha os dois lado a lado
como se fossem a mesma coisa.

O replay "bate com o app" em dois sentidos:
1. **Visual e nomes**: cores, fontes, formato do número, nomes de golpe iguais aos do app.
2. **Contrato**: quando o replay virar o motor dos planos pagos, o que ele manda para o servidor tem de caber no que o
   app espera (seção 1.B e 4).

---

## 1. Como o app mostra cada número do jogo

### Fontes e cores do app (para qualquer número)

| Papel | Fonte | Peso | Tamanho no app | Cor |
|---|---|---|---|---|
| Número grande (placar, número do lance) | **Clash Display** (`ClashDisplay-Bold.otf`), algarismos de largura fixa (tabular) | 700 | 30 (linha), 44–46 (destaque), 56 (card de compartilhar), 104 (tela inteira) | branco sobre fundo escuro; `#1E2939`/`#101828` sobre claro |
| Número nos cards do relógio e nos stickers | Clash Display | 600 (cards) / 700 (sticker) | 46 destaque, 19–22 pequeno, 30 no sticker | `#FFFFFF`; destaque `#4FD4E3` só no que só o Velloo mede |
| Rótulo curto em CAIXA ALTA ("TEMPO EM QUADRA") | **Creato Display** (`CreatoDisplay.otf`) | 800 | 10–11, espaçamento 0,8–2,4 (≈ 0,08 a 0,22 em) | branco ou ciano |
| Rótulo embaixo do dado do sticker | Clash Display | 600 | 10,5 (na prancha), caixa alta, espaçamento 0,08 em | branco |
| Título de tela | Creato Display | 800 | 20, caixa alta | — |
| Texto corrido, unidade ao lado do número | **Serotiva** (arquivo `Serotina.ttf`) | 400 (`light` 12) / 600 (`lightBold` 12) / 700 (`mediumBold` 14) | 12–15 | cinza apagado: `#6B6259` (claro) / `#AA9E92` (escuro) |

Arquivos de fonte neste repositório: `marca/fontes/` (ClashDisplay-Bold/Semibold/Medium/Regular, CreatoDisplay, Serotina).

Cores que importam para o replay:

| Nome no app | Hex | Uso |
|---|---|---|
| ciano da marca (tema claro) | `#16B0C4` | primário do app claro. Nunca texto branco em cima (2,6:1) |
| ciano claro (tema escuro / destaque) | `#4FD4E3` | primário do app escuro, número "só Velloo" do sticker, palavra destacada |
| teal "campo" | `#0F5C6E` | fundo de peça do App (criativo/GUIA), superfície da marca no escuro |
| teal profundo | `#187186` | texto ciano sobre claro |
| tinta navy | `#1E2939` | texto sobre ciano/claro |
| quase preto do app | `#101828` / `#030712` | cards e fundo do tema escuro |
| vidro escuro dos cards do relógio e stickers | `rgba(24,32,48,0.62)` + borda `rgba(255,255,255,0.16)` | película sobre a foto |
| coração | `#FF5A5F` | batimento |
| família "Por cima" | `#F59E0B` (âmbar) | golpes por cima nos cards do relógio |
| família "Voleio" | `#22C3D6` (ciano) | voleio |
| família "Bola baixa" | `#A78BFA` (roxo) | bola baixa |
| selo beta | `#B7A3FF` | "Beta" |
| intensidade | Leve `#4ADE80`, Moderado `#FACC15`, Moderado-alto `#FB923C`, Intenso `#F87171` | barra de intensidade |

Formato dos números no app (sempre):
- Decimal com **vírgula**, milhar com **ponto**: `2,47` · `4.860`. Em outros idiomas o app troca (inglês `1,284`).
- Unidade **separada por espaço**: `112 km/h`, `850 m`, `2,4 km`, `11 s`, `141 bpm`, `58%` (porcentagem colada).
- Arredondamento **para cima no meio** (JavaScript `Math.round`: 88,5 → 89).
- Velocidade e precisão: **inteiro**. Nada de casa decimal em km/h.
- Número que não foi medido **não aparece** (nem zero, nem traço, nem "—"). "Card sem o dado que ele precisa não existe."

### 1.A Números do relógio (tela do jogo, cards do post, stickers)

Ordem na tela do jogo (GameDetail, dono do jogo, com relógio): chips (Competitivo / "Com relógio" / "Relógio no braço da
raquete") → título → **Reset** (caixa) → linha de blocos (Duração, Golpes, FC média, Calorias, Intensidade, Carga) →
**Ofensividade** → **Contato no ar** → **1º saque dentro** (só padel) → **Ralis** → **Golpes a cada 10 minutos** → jogo
coletivo → batimentos e zonas de FC → quem jogou / placar.

Cada caixa: título pequeno e apagado (Serotiva 12, cinza), selo "Beta" quando é beta, número grande (Clash 700, 30) com a
palavra ao lado (Serotiva 12, cinza) e, à direita, a dica em negrito. Embaixo, a legenda miúda.

| Número | Nome exato na tela | Formato | Exemplo | Observações |
|---|---|---|---|---|
| Reset médio | caixa "Reset", número + "reset médio" | segundos inteiros, `N s` | `11 s` reset médio | dica: `melhor 4 s · 26 pontos`. Linha: `na 1ª metade 12 s`, `na 2ª metade 14 s`, `depois dos ralis longos 15 s`. Barras "a cada 10 minutos" com rótulo `0'`, `10'`… Legenda: "Quanto tempo seu coração leva para voltar depois de cada ponto. Quanto menor, mais rápido você se recupera." É a **métrica principal** do jogo desde 29/11 |
| Faixa do Reset (beach tennis) | "Fôlego ótimo / bom / médio / curto" | até 9 s / 13 s / 18 s / acima | `melhor 4 s · fôlego bom` | |
| Duração | "Duração" | `1h18`, `45min` (card) ou `58 min` (sticker) | | |
| Golpes | "Golpes" | inteiro com ponto de milhar | `1.284` | só braço da raquete |
| FC média | "FC média" + `bpm` | inteiro | `141 bpm` | dado de saúde: só com o "sim" da pessoa no post |
| Calorias | "Calorias" + `kcal` | inteiro | `612 kcal` | saúde |
| Intensidade | "Intensidade" | palavra | Leve / Moderado / Moderado-alto / Intenso (cortes 0/25/50/75) | |
| Ofensividade | caixa "Ofensividade", `58%` + a faixa em minúscula | % inteiro | `58%` ofensiva | faixas: **Defensiva** (0) / **Equilibrada** (25) / **Ofensiva** (50) / **Ataque** (75). Legenda: "N de M contatos acima do ombro." + no padel "No padel, bandeja e víbora contam como por cima." / no beach "É altura, não intenção: um lob alto também conta." |
| Contato no ar | caixa "Contato no ar" (mapa de calor 5×5, visto de trás) | % "acima do ombro" | `42%` acima do ombro | rampa do calor `#0F5C6E → #138A9D → #4FD4E3 → #C4F4F8`; linhas-guia `1 m`, `2 m` |
| 1º saque dentro (padel, beta) | "1º saque dentro" | % | `64%` | "N de M pontos que você sacou." Só com 5+ pontos sacados. Dupla falta não aparece |
| Ralis (beta) | caixa "Ralis": `N ralis` | inteiro | `48` ralis | dica: `22 min de bola rolando · 31%`. Linha: `maior rali · 9 toques seus ~38 s`, `rali médio ~11 s`, `ralis longos, de 10 s ou mais 14`, `pico de batimento no maior rali 172 bpm`. **Segundos de rali sempre com "~"** (é estimativa). Legenda diz que só conta o ponto em que você tocou na bola |
| Golpes a cada 10 min | "Golpes a cada 10 minutos" | barras | | |
| Golpe mais forte | card "Golpe mais pesado": `82` "de potência · máx. 100" | 0–100 inteiro | | sticker: "o golpe mais forte" (ou "o saque mais forte" só quando foi saque). **Não é km/h** |
| Golpes por tipo (C9) | "Golpes" + "N golpes" + "X% ofensivos" | % | Ofensivos / Neutros / Defesa | cores âmbar / ciano / roxo |

Stickers (o que vai por cima de foto e vídeo no story): sempre **logo → esporte → 2 ou 3 dados**, cada dado com o valor
(Clash 700, branco) e a descrição embaixo, pequena, em CAIXA ALTA (Clash 600, espaçamento 0,08 em). Sombra do texto
`rgba(0,0,0,0.38)`, 1 px para baixo, 8 px de borrão. **Ciano `#4FD4E3` só no número que só o Velloo mede** (reset,
ofensividade, Vrating); tempo, caloria, batimento, placar: branco. Sem nome nem avatar de ninguém. Nomes dos dados nos
stickers: `reset`, `melhor reset`, `bpm`, `bpm máx.`, `kcal`, `passos`, `distância`, `golpes`, `ofensividade`, `ralis`,
`maior rali`, `bola rolando`, `rali médio`, `intensidade`, `em quadra`, `de treino`, `vitória`, `sets`, `games`, `Placar`.

### 1.B Números da câmera (o que o replay vai alimentar no app)

O app já tem as telas do vídeo (planos pagos; contrato em `velloo-backend/docs/ANALYSIS.md` §12–§16):

**O dado do lance** (anda sempre junto do clipe: "pra continuar com cara de registro esportivo e o feed não virar TikTok"):

| Linha | O que é | Exemplo | Como aparece |
|---|---|---|---|
| título | o golpe e, com permissão, em quem | `Smash em @caio` | Serotiva 700, 15–16 |
| subtítulo | quem bateu / com quem | `por @ana · com @bia` | |
| número | velocidade inteira **ou** precisão 0–100 | `112` | Clash 700, 30 (linha) ou 44 (ao lado do vídeo em pé) |
| unidade | `km/h` ou `precisão` | `km/h` | Serotiva 600, 12, apagada |
| posição | a mais bonita que for verdade | `2º da Arena Sol na semana`, `Recorde pessoal` | troféu + texto em `#187186` (claro) / `#D3F8FA` (escuro) |

O vídeo **queima exatamente esse texto** (o servidor devolve o texto pronto, no idioma da pessoa, em
`POST /internal/analyses/{id}/clip-captions`). Linha que veio `null` não é desenhada. Lance sem nome (`unknown`) vira
"Lance" e o vídeo leva a logo; golpe reconhecido sem número continua com o nome, sem número, com a logo no lugar.
**A tela não pede desculpa** por não ter número.

No feed: vídeo em pé → o dado fica AO LADO (como o painel de um placar); deitado ou quadrado → embaixo. Em tela cheia o
dado fica por cima do vídeo em branco `#F9FAFB`, sem fundo próprio.

**Prévia de highlight no Início** (convite do Velloo+, `PlusDemo`): é o único desenho que o app tem hoje de "um highlight
com número" e está marcado para ser trocado por um highlight de verdade aprovado. Ela mostra:
- quadra do esporte com avanço leve de câmera (escala 1 → 1,07 em 4,2 s), degradê escuro `rgba(7,17,31,…)` em cima e embaixo;
- rastro da bola em branco, bola `#F1F5C4`;
- no canto de baixo à direita: **"SMASH"** em caixa alta (peso 800, 13, espaçamento 1,4, cor ciano da marca
  `#16B0C4` claro / `#4FD4E3` escuro) e embaixo **`92` km/h** (Clash 700, 46, branco; "km/h" 700, 15, branco);
- o número **conta subindo** junto com a bola (curva que desacelera no fim), entrando 0,3 s depois do golpe;
- selo "Exemplo" no canto de cima.

**Onde cada golpe ganha qual número** (regra do servidor, `utils/analysis/shots.js`):

| Golpe (`kind`) | Nome na tela | Número |
|---|---|---|
| `smash` | Smash | km/h |
| `serve` | Saque | km/h |
| `bandeja` | Bandeja | km/h |
| `vibora` | Víbora | km/h |
| `overhead` | Golpe por cima | km/h |
| `body_hit` | Bolada | km/h |
| `drop` (+ `parallel`/`cross`) | Curta / Curta paralela / Curta cruzada | precisão 0–100 |
| `lob` (+ `parallel`/`cross`) | Lob / Lob paralelo / Lob cruzado | precisão 0–100 |
| `unknown` | Lance | nenhum |

Velocidade só sai se a margem for **até 20%** e o valor entre **20 e 260 km/h**; senão o clipe sai sem número (o golpe
continua). Precisão só com erro até 0,3 m. Rankings: Smash, Saque, Bandeja, Víbora (só padel), Curta paralela/cruzada,
Lob paralelo/cruzado; textos `112 km/h` e `94 de 100`. O ranking da arena só compara **a mesma câmera** e separa
masculino e feminino; celular no tripé fica só no pessoal.

Análise do jogo (`class_analysis`): `fastestServe`, `fastestSmash` (`98 km/h`), `bestPrecision` (`94 precisão`,
`Curta cruzada`), `longestRally` (`23 toques`), nota 0–10 por golpe (5 = o normal da própria pessoa). **Nada diz que a
pessoa foi mal**: `trend: down` não vira seta vermelha nem texto; não existe "abaixo do padrão".

Atenção a um nome que engana: em `facts.strokes[].height` (o que o motor manda ao servidor) **"height" é a folga sobre
a fita da rede** quando a bola cruza (negativo = bateu na rede), **não** a altura do contato. A "ALTURA DO CONTATO" do
replay (do chão até a bola na raquete) não tem campo no contrato hoje e não pode ir nesse campo.

---

## 2. Nomes oficiais e o que nunca escrever

### Tipos de golpe

| Contexto | Nomes oficiais |
|---|---|
| Relógio, beach tennis (família) | **Saque/Smash** (por cima, quando não dá para separar), **Saque**, **Smash**, **Voleio**, **Bola baixa** |
| Relógio, padel (família, detector 5) | **Por cima** e **Outros golpes** (o relógio não mede voleio no padel) |
| Relógio, padel (por cima, legenda) | "No padel, bandeja e víbora contam como por cima." |
| Câmera / clipe (app) | Smash, Saque, Bandeja, Víbora, Golpe por cima, Curta (paralela/cruzada), Lob (paralelo/cruzado), Bolada, Lance |
| Câmera / análise (só nos fatos, sem tela própria) | forehand, backhand, volley, return |
| Replay hoje, beach tennis | Saque, Smash, Voleio de forehand, Voleio de backhand, Voleio, Bola baixa (o operador ainda pode pôr Lob) |
| Replay hoje, padel | Saque, Smash, Bandeja ou víbora (o operador separa em Bandeja / Víbora), Lob, Voleio de forehand / de backhand, Voleio, Forehand, Backhand |

### Faixas de altura do contato (relógio)

| Esporte | Alto | Meio | Baixo |
|---|---|---|---|
| Beach tennis (a altura decide) | **Acima do ombro** | **Na altura** | **Abaixo** |
| Padel (a família decide o alto) | **Por cima** | **Na altura** | **Bola baixa** |

Altura não leva nome de golpe (Leo, 16/12): "Saque/Smash" é TIPO de golpe, "Acima do ombro" é ALTURA. Com o mesmo nome
nas duas contas a tela dizia "Saque/Smash 51%" numa caixa e "Bola baixa 37%" no card do mesmo jogo.

### Outras escalas com nome

- Ofensividade: Defensiva / Equilibrada / Ofensiva / Ataque (0 / 25 / 50 / 75), sempre em %.
- Fôlego (Reset): ótimo ≤ 9 s / bom ≤ 13 s / médio ≤ 18 s / curto.
- Intensidade: Leve / Moderado / Moderado-alto / Intenso.
- Potência do relógio: 0 a 100, "de potência · máx. 100".

### Nunca escrever

- **"Rede" ou "na rede" para voleio.** Parece que o jogador errou e mandou a bola na rede (Leo, 06/10). Use "Voleio",
  "no voleio", "Jogou no voleio". ("Parou na rede" só quando a bola de fato parou na rede.)
- Nome de golpe numa faixa de altura (e o contrário).
- **km/h, newtons ou "velocidade" vindos do relógio.** Relógio dá potência 0–100.
- **Margem ("± 12") na tela.** Nem o app nem o replay mostram; a margem decide se o número aparece, não aparece junto.
- Número com casa decimal em km/h; ponto decimal ("2.47 m"); unidade colada ("112km/h").
- **Zero, traço ou "sem medida" no lugar de um número que não fechou.** O app esconde. (O replay hoje põe "–" no quadro
  do fim: ver seção 4.)
- "Abaixo do padrão", "pior", seta vermelha, qualquer coisa que diga que a pessoa foi mal.
- Nome ou @ de alguém que não aceita ser marcado. No replay de transmissão: ninguém pelo rosto; cor da camisa pode.
- "Bandeja ou víbora" num texto do app: lá são golpes separados (ou "Golpe por cima" quando não se sabe).
- Segundos de rali sem "~" (é estimativa).
- "Velocidade certa" / "precisa": o que dá para dizer é que **se repete**. Nenhuma velocidade do replay foi comparada
  com radar.

---

## 3. Como o replay desenha hoje

Código: `velloo-highlights/vhl/render.py` (Pillow + OpenCV + ffmpeg, sem navegador). Tudo escala por
`s = min(largura, altura) / 1080`; medidas abaixo em px de um vídeo 1080p. Saem dois vídeos por take: o do template
(`<take>_velloo.mp4`, o bonito) e o de processamento (o que o programa enxergou, para conferir; não vai ao ar).

### Paleta (topo do `render.py`, "Paleta do App (criativo/GUIA.md)")

| Constante | RGB | Hex | Uso |
|---|---|---|---|
| `FIELD` | 15, 92, 110 | `#0F5C6E` | fundo do cartão (em cima), fundo das etiquetas, NA LINHA |
| `FIELD_DARK` | 8, 58, 72 | `#083A48` | fundo do cartão (embaixo do degradê), sombra da logo |
| `HI` | 79, 212, 227 | `#4FD4E3` | rótulos, borda, divisórias, valor secundário da etiqueta, DENTRO, cota, rastro |
| `INK` | 30, 41, 57 | `#1E2939` | texto sobre o ciano (DENTRO), contorno do texto solto, FORA |
| `WHITE` | 255, 255, 255 | `#FFFFFF` | números, tipo do golpe, logo |
| divisória da etiqueta | 60, 150, 165 | `#3C96A5` | traço entre velocidade e altura |

Fontes: `assets/fonts/CreatoDisplay-ExtraBold.otf` em quase tudo e `CreatoDisplay-Bold.otf` no valor secundário e nas
unidades do quadro final. Os algarismos são desenhados um a um com largura fixa (para o número não tremer na contagem).

### Peças

**Logo** (sempre): `assets/logo-velloo.png` (palavra branca), 62 px de altura, centralizada embaixo a 34 px da borda,
com sombra macia `#083A48` (a logo é branca e sumia na areia). Sem fundo.

**Golpe com o vídeo correndo** (todo golpe do take, 1,6 s na tela; `exemplos/1`):
- anel em volta do ponto do contato (com um pulso que abre), elipse no chão embaixo do atleta, cota vertical do chão até o
  contato (tracinhos nas pontas, linha tracejada até a bola);
- etiqueta em pílula acima da cota: fundo `#0F5C6E` 94%, borda `#4FD4E3` 59%, altura 50 px;
  - com velocidade confiável: **`88 km/h`** (Creato ExtraBold 30, branco) | **`2,23 m`** (Creato Bold 26, `#4FD4E3`);
  - sem velocidade: só **`2,23 m`**.

**Destaque** (golpe por cima com contato a 2,10 m ou mais; até 4 por take; `exemplos/2` e `3`):
1. a imagem congela no contato (1,5 s; 1,15 s se não houver voo para mostrar), escurece em volta, foco de luz no golpe;
2. a cota sobe com a altura contando (`chip` com `2,47 m`);
3. o voo da bola passa em câmera lenta (0,4×) com o rastro ciano;
4. o cartão sobe de trás da logo e fica aberto 2,6 s; fecha antes do golpe seguinte.

Cartão: retângulo arredondado (raio 28), degradê `#0F5C6E` → `#083A48` a 96%, borda `#4FD4E3` a 47%, sombra. Largura
392 px por coluna + 40. Até 3 colunas separadas por fio `#4FD4E3` 27%:

| Coluna | Rótulo (Creato ExtraBold 20, caixa alta, espaçamento 3, `#4FD4E3`) | Número (Creato ExtraBold 84, branco) | Unidade (Creato ExtraBold 34, branco 78%) | Quando aparece |
|---|---|---|---|---|
| 1 | `ALTURA DO CONTATO` | `2,47` (2 casas, vírgula) | `m` | sempre que houver altura |
| 2 | `VELOCIDADE DA BOLA` | `145` (inteiro) | `km/h` | só velocidade confiável |
| 3 | `SALTO` | `0,14` | `m` | salto ≥ 0,12 m (e `--sem-salto` desliga) |

Antes de revelar, três pontos no lugar do número; o número conta subindo com um leve "pop". Com tipo de golpe, uma faixa
em cima do cartão com o nome em **CAIXA ALTA** (Creato ExtraBold 31, espaçamento 5, **branco**) e um fio ciano embaixo:
`FOREHAND`, `SMASH`, `BANDEJA OU VÍBORA`.

**Onde a bola caiu** (bandeira em pílula, Creato ExtraBold 24, espaçamento 3):
`DENTRO` (fundo `#4FD4E3`, texto `#1E2939`), `FORA` (fundo `#1E2939`, texto branco), `NA LINHA` (fundo `#0F5C6E`, texto
branco; a menos de 35 cm da linha não dá para afirmar).

**Referência da rede**: texto solto `REDE 1,80` (Creato 19, branco com contorno `#1E2939`) ao lado da cota quando ela passa
da rede (beach masculino 1,80; feminino/misto 1,70 com `--rede`; padel 0,88).

**Quadro do fim** (`exemplos/4`, 3,4 s no último quadro parado): painel do mesmo degradê com:
- título `GOLPES DO PONTO` (ou `OS N GOLPES MAIS RÁPIDOS DE M`), Creato ExtraBold 26, espaçamento 3,5; à direita
  `REDE 0,88 m` (16, branco 67%);
- colunas `GOLPE` · `VELOCIDADE DA BOLA` · `ALTURA DO CONTATO` · `BOLA` (16, `#4FD4E3`); em vídeo em pé a coluna BOLA sai;
- cada linha: número do golpe num círculo ciano, nome em caixa alta (19), velocidade `95` + `km/h` (40 + Creato Bold 22,
  branco 75%), altura `1,13` + `m`, destino `DEVOLVIDA` (padel) / `DEFENDIDA` (beach) em branco 69% ou
  `DENTRO` / `FORA` / `NA LINHA` em ciano; sem velocidade: **`–`** apagado; atleta fora da imagem: `FORA DA IMAGEM`;
- destaques com a linha pintada de ciano 15%.

**Tempos** (constantes no `render.py`): congela 1,5 s · câmera lenta 0,4× · cartão aberto 2,6 s · marca com vídeo
correndo 1,6 s · quadro final 3,4 s · entrada 0,42 s / saída 0,36 s. Ao vivo: o replay sai sem som (o som da transmissão
segue por cima) e congela menos.

**Nomes** saem de `vhl/kinds.py` (regras) e a lista que o operador pode escolher na conferência, de `vhl/review.py`
(`NAMES`). Golpe que o vídeo não deixa claro fica **sem nome** (a coluna GOLPE fica vazia).

---

## 4. Replay × app: diferenças e o que mudar

Legenda: **Mudar** = para bater com o app; **Manter** = já bate ou é decisão do replay; **Decidir** = depende do Leo/José.

| # | Item | App | Replay hoje | O que fazer |
|---|---|---|---|---|
| 1 | Fonte do número | Clash Display 700, algarismos de largura fixa | Creato Display ExtraBold (largura fixa feita à mão) | **Mudar**: números (`number`, `chip`, `tag`, quadro final) para `ClashDisplay-Bold.otf` (em `marca/fontes/`). Pôr o arquivo em `assets/fonts/` e acrescentar um peso na classe `Type` (`font(px, "Clash")`). Clash já tem algarismos de mesma largura (0,73 em) |
| 2 | Fonte do rótulo em caixa alta | Creato Display 800, espaçamento 0,08–0,22 em | Creato ExtraBold, espaçamento 3 px em 20 px (0,15 em) | **Manter** (bate) |
| 3 | Unidade | menor e mais leve que o número (46 → 15, ~1/3), branca no vídeo do app, cinza na tela | 34 px para número de 84 (0,4), Creato ExtraBold, branco 78% | **Mudar** (leve): unidade em Creato **Bold** (não ExtraBold) a ~0,33 do número (84 → 28 px), branco 78%. No quadro final já é Bold 22 para 40 |
| 4 | Cor do tipo do golpe | ciano da marca em CAIXA ALTA acima do número (`#4FD4E3` no escuro) | branco na faixa de cima | **Mudar**: nome do golpe em `#4FD4E3` (o `HI` que já existe). Números continuam brancos |
| 5 | Nomes de golpe | Smash, Saque, Bandeja, Víbora, Golpe por cima, Curta, Lob, Bolada, Lance | inclui Bandeja ou víbora, Voleio de forehand/backhand, Forehand, Backhand, Bola baixa | **Manter** na transmissão (o operador lê). **Mudar** ao mandar para o app: usar a tabela de tradução abaixo |
| 6 | Em que golpe aparece km/h | só Smash, Saque, Bandeja, Víbora, Golpe por cima, Bolada. Lob e curta: precisão 0–100 | em todo golpe com velocidade confiável (lob 52 km/h, voleio 44, forehand 95) | **Manter** na transmissão. **Mudar** no clipe para o app: km/h só nos golpes por cima/saque/bolada; lob/curta mandam a precisão (`zoneM`, `sideM`, `angleDeg`, `errorM`) e o servidor faz a conta |
| 7 | Faixa válida de velocidade | 20 a 260 km/h | a sequência aceita 14 a 235 km/h | **Mudar**: não desenhar velocidade abaixo de 20 km/h (o app recusaria) |
| 8 | Margem máxima | 20% | 20% (acima: só altura) | **Manter** (bate) |
| 9 | Arredondamento | `Math.round` (0,5 sobe) | `int(round(kmh))` do Python (0,5 vai para o par: 88,5 → 88) | **Mudar**: `int(math.floor(kmh + 0.5))`. Raro, mas o mesmo golpe não pode sair 88 no vídeo e 89 no app |
| 10 | Decimal e unidade | vírgula, espaço antes da unidade | vírgula (`fmt_m`), espaço | **Manter** (bate) |
| 11 | Número que não fechou | não aparece (nem traço) | quadro final escreve `–` apagado | **Decidir**: deixar a célula vazia (como o app) ou manter o traço (ajuda o operador a ver que o golpe existiu). Sugestão: vazio no vídeo que vai ao ar |
| 12 | "Altura do contato" | não existe no app; `facts.height` é folga sobre a rede | `ALTURA DO CONTATO 2,47 m` | **Manter** o rótulo explícito. Ao integrar: **não** mandar a altura do contato no `height` dos fatos |
| 13 | Salto | não existe no app | `SALTO 0,14 m` (≥ 0,12 m) | **Manter** na transmissão; não existe campo no contrato do app |
| 14 | Fundo do cartão | vídeo do app: degradê navy `rgba(7,17,31,…)`; cards/stickers: vidro `rgba(24,32,48,0.62)` borda branca 16% | degradê teal `#0F5C6E → #083A48` 96%, borda ciano 47% | **Manter** (é o "campo" do App no GUIA de criativos). Se o José quiser "igual ao sticker", trocar por vidro navy `rgba(24,32,48,0.62)` + borda `rgba(255,255,255,0.16)` |
| 15 | Cor do número | branco; ciano só no que só o Velloo mede (sticker) | branco | **Manter** |
| 16 | Pessoas | nome/@ só com permissão; sticker sem nome nem avatar | ninguém pelo nome; quem é quem pela cor da camisa | **Manter** |
| 17 | Destino da bola | fatos: `in`, `winner`, `out`, `net` | DEFENDIDA / DEVOLVIDA / DENTRO / FORA / NA LINHA | **Manter** (texto do replay). Sugestão ao integrar: DENTRO+fim do ponto → `winner`, FORA → `out`, DEFENDIDA/DEVOLVIDA → `in`, NA LINHA → `null` |
| 18 | Contagem do número | sobe junto com a bola, desacelerando no fim, entra ~0,3 s depois do golpe | três pontos e depois contagem com "pop" | **Manter** (bate no espírito) |
| 19 | Logo | clipe sem nome ou sem número leva a logo; peça do App fecha com teal + logo + @vellooapp | logo branca embaixo, sempre | **Manter**. Vídeo para Instagram: fechamento do App (ver `video/`) |
| 20 | Formato | clipe do feed em pé (1080×1920) ou deitado; o app ajusta | sai no formato do take; em vídeo estreito o quadro final perde a coluna BOLA | **Manter** |
| 21 | Cores por tipo de golpe | âmbar por cima `#F59E0B`, ciano voleio `#22C3D6`, roxo bola baixa `#A78BFA` (cards do relógio) | tudo ciano | **Decidir**: opcional pintar o círculo do número no quadro final pela família (só se o José quiser; hoje os nomes bastam) |

### Tradução de nome: replay → app

| Replay | `kind` no clipe do app | Título no app | Número no app |
|---|---|---|---|
| Saque | `serve` | Saque | km/h |
| Smash | `smash` | Smash | km/h |
| Bandeja (operador escolheu) | `bandeja` | Bandeja | km/h |
| Víbora (operador escolheu) | `vibora` | Víbora | km/h |
| Bandeja ou víbora (sem escolha) | `overhead` | Golpe por cima | km/h |
| Lob | `lob` (+ `parallel`/`cross` se medir a direção) | Lob / Lob paralelo / Lob cruzado | precisão |
| (curta, que o replay ainda não nomeia) | `drop` | Curta… | precisão |
| Voleio, Voleio de forehand/backhand | clipe: `unknown`; fatos: `volley` | Lance | nenhum |
| Forehand / Backhand | clipe: `unknown`; fatos: `forehand` / `backhand` | Lance | nenhum |
| Bola baixa (beach) | clipe: `unknown`; fatos: sem tipo próprio | Lance | nenhum |
| sem nome | `unknown` | Lance | nenhum |

### Receita das mudanças no `render.py` (para o Claude do PC)

```python
# assets/fonts/ClashDisplay-Bold.otf  (copiar de marca/fontes/)
# em Type.font: aceitar weight "Clash" -> ASSETS / "fonts" / "ClashDisplay-Bold.otf"
NUM = "Clash"            # números: cartão (84), chip (30), tag principal (30), quadro final (40)
UNIT_W = "Bold"          # unidades em Creato Bold
UNIT_RATIO = 0.33        # unidade = 1/3 do número (84 -> 28)
KIND_COLOR = HI          # nome do golpe em #4FD4E3, no cartão e no quadro final
MIN_KMH = 20             # abaixo disso, a velocidade não é desenhada (o app recusa)

def kmh_text(v):         # arredonda como o app (0,5 sobe)
    return str(int(math.floor(float(v) + 0.5)))
```

Depois de mexer: rodar de novo os takes da tabela do `PC.md` e comparar quadro a quadro com `exemplos/`. Mudança de
desenho não pode mudar número.

---

## 5. Regras de confiabilidade (o que só mostrar quando…)

Regra que vale em tudo (Leo): **número duvidoso não vai para a tela.** Some o número, não o golpe.

**Velocidade (câmera)**
- Só com margem até **20%** e entre **20 e 260 km/h**. A margem decide; nunca aparece junto.
- Só com o **fim do voo ancorado** (raquete de quem recebeu, ou a bola na areia/quique). Sem âncora no fim, sem
  velocidade (uma leitura de 224 km/h passou por isso antes da regra).
- Beach tennis: velocidade impossível para a altura do contato não sai (acima de 119 km/h com contato até 1,30 m, subindo
  até 230 a 2 m): ali dois toques foram ligados errado.
- Padel: com a bola vista em poucos quadros, ou as jogadas possíveis discordando mais de 20%, sai só a altura.
- **Repete, não "está certa".** Nenhuma velocidade foi comparada com radar. Ao vivo, repetindo o mesmo trecho, 31 de 33
  velocidades bateram em até 3 km/h. Dizer "se repete", nunca "é exata".
- **O mesmo vídeo recomprimido muda a velocidade** (o mesmo smash deu 141, 61 e 171 km/h em três compressões) e a margem
  não avisa. Os números valem para aquele arquivo. Preferir o arquivo original da ilha de edição.
- A margem pode ser otimista quando o programa reconhece ou não o golpe SEGUINTE (o mesmo golpe deu 115 e 88; o certo
  perto de 100). Por isso: rodar o mesmo trecho duas vezes com inícios diferentes e comparar.
- Ranking só compara a mesma câmera (`cameraKey`); celular no tripé fica só no pessoal.

**Altura do contato, salto, bola**
- Altura: uns ±10 cm quando a bola foi vista chegando na raquete; ±25 cm quando o ponto vem do esqueleto; ao vivo pode
  variar ~20 cm entre rodadas. Bloqueio com a raquete na frente do corpo sai baixo (até 0,5 m).
- Alturas seguem as **linhas da quadra**; a rede oficial é só a referência na tela.
- Contato abaixo do chão não é golpe.
- Salto só a partir de 0,12 m; acima de 0,6 m era pé escondido atrás da rede (cai para a raquete).
- Dentro/fora: a menos de 35 cm da linha, `NA LINHA` (não dá para afirmar). Só vale se a bola daquele golpe consegue
  chegar ali naquele tempo.

**Golpe**
- Estalo no áudio **não é golpe** sozinho. No meio da troca o toque precisa de apoio dos dois lados; o primeiro e o último
  toque do ponto só entram com mais do que o estalo (bola vista ou braço por cima). Padel: só com o braço andando (punho a
  7 m/s ou mais) e a bola vista saindo/chegando.
- Golpe que o vídeo não deixa claro fica **sem nome**. Forehand/backhand é o ponto mais fraco dos nomes.
- Som atrasado da imagem (2 quadros na transmissão da Itália): sem descontar, o contato sai tarde, a altura baixa e o
  nome errado. Evento novo: conferir uns 5 golpes quadro a quadro.
- Conferência do operador: tira golpe falso, troca nome, marca golpe que faltou, esconde velocidade estranha.
  **Ninguém digita número**: ou é medido, ou some.

**Relógio (para não misturar)**
- Ralis e segundos de rali são **beta** e sempre com "~"; rali = ponto em que a pessoa tocou na bola (o ponto que o
  parceiro jogou sozinho não entra). Braço que não bate: sem rali.
- Maior rali não conta o aquecimento (primeiros 5 min, ou 1/4 da sessão se ela tiver menos de 20 min).
- Tipo de golpe que contradiz a altura (por cima acima do "acima do ombro" por mais de 3 golpes e 10%) cai: o resumo sai
  sem tipo e a tela mostra a faixa de altura, com nome de altura.
- Reset só com 4 voltas ou mais e jogo de 5 min ou mais; 1º saque dentro (padel) só com 5 pontos sacados; dupla falta
  nunca aparece.
- Nada sai zerado: sem dado, o card ou a linha não existe.
- Batimento, calorias, passos e distância só no post com o "sim" da pessoa.

---

## O que este documento não cobre (e onde estaria)

- Telas inteiras do app e do Club em imagem: `telas/` deste repositório.
- Regras de vídeo promocional (formato, cortes, fechamento): `video/`.
- O contrato completo do motor com o servidor (rotas, fila, upload de clipes): `velloo-backend/docs/ANALYSIS.md` (só no
  Mac). Resumo do essencial nas seções 1.B e 4 acima.
