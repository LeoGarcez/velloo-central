# Celular 3D (render offline) — g1-relogio

Celular de frente, da mesma família do relógio de `assets/relogio3d`: mesmo titânio (cor e polimento), mesmo
estúdio (as mesmas caixas de luz: mais claro em cima e à esquerda), mesma lente de 12°. Genérico, sem logo nem
marca. A captura do app entra POR CIMA do corpo, em HTML, no retângulo `tela` do `meta.json`; a ilha e o reflexo
do vidro vão por cima dela (`frente.png`).

## Arquivos (todos 1800 × 3300 px, mesmo registro, RGBA)

| arquivo | o que é |
|---|---|
| `corpo.png` | aparelho inteiro: aro de titânio, fresta escura, canto curvo do vidro (com o filete de luz), vidro plano PRETO PURO e quatro botões (esquerda: um curto e dois de volume; direita: um comprido) |
| `frente.png` | o que vai POR CIMA da captura: a ilha (pílula preta opaca, com um brilho mínimo de lente à direita) e o reflexo do vidro por cima de tudo (pico de alfa 9%). Alfa zero fora do vidro plano |
| `sombra.png` | sombra suave do aparelho (preto com alfa). Vai POR BAIXO do corpo, offset 0,0. Opcional |
| `meta.json` | medidas em px da imagem |
| `previa.jpg` | 1080 × 1920, corpo com 620 px de largura, `shots/g1/jogo-topo.png` na tela |
| `previa-macro.jpg` | canto de cima com a ilha, escala 1:1 |
| `previa-par.jpg` | relógio (caixa de 330 px) e celular (corpo de 560 px) no mesmo fundo |
| `registro.jpg` | tela cheia de magenta, escala 1:1: canto de cima à esquerda e canto de baixo à direita |

## Medidas (`meta.json`)

- `tela`: x 297, y 339, w 1206, h 2622, raio 186 → captura de 402 × 874 pt @3x, 1:1. Dentro desse retângulo
  arredondado o `corpo.png` é preto puro e opaco (medido: máximo 0, alfa 255).
- `corpo` (aro, sem os botões): x 253, y 295, w 1294, h 2710, raio 230 → a tela mais 44 px de cada lado
  (aro 22 + preto 22). `corpoComBotoes`: x 246, w 1308 (cada botão sai 7 px).
- `vidroPlano`: x 285, y 327, w 1230, h 2646 → 12 px de preto plano em volta da tela; é a área que o
  `frente.png` cobre. `vidro` (com o canto curvo): x 277, y 319, w 1246, h 2662.
- `ilha`: x 711, y 372, w 378, h 111 → 126 × 37 pt, centrada, topo a 11 pt do topo da tela.
- `centro`: 900, 1650 (centro da tela, do corpo e da imagem). `pxPorPt`: 3.
- Escala para o corpo ficar com L px de largura: `L / 1294` (620 px → 0,4791; 560 px → 0,4328).
- Junto do relógio, na proporção real o corpo do celular tem 1,83 × a largura da caixa do relógio
  (na `previa-par.jpg` está 1,70 ×, para o relógio não sumir).

## Como montar (ordem das camadas)

```html
<!-- centro do aparelho em (540, 960) do quadro: left = 540 - 900, top = 960 - 1650 -->
<div class="cel3d" style="position:absolute;left:-360px;top:-690px;width:1800px;height:3300px;transform-origin:900px 1650px;transform:scale(.4791)">
  <img src="assets/celular3d/sombra.png" style="position:absolute;left:0;top:0">
  <img src="assets/celular3d/corpo.png" style="position:absolute;left:0;top:0">
  <div style="position:absolute;left:297px;top:339px;width:1206px;height:2622px;border-radius:186px;overflow:hidden;background:#000">
    <!-- capturas do app: <img> de 1206 × 2622 em 1:1 (width:1206px;height:2622px;display:block) -->
  </div>
  <img src="assets/celular3d/frente.png" style="position:absolute;left:0;top:0">
</div>
```

- O `frente.png` não precisa de `mix-blend-mode`: é branco-azulado com alfa baixo (composição normal) e a ilha é
  preto opaco. Ele fica parado enquanto a captura rola ou troca por baixo.
- A ilha está por BAIXO do reflexo (como no aparelho de verdade), então onde a faixa de luz passa a pílula fica
  um cinza muito escuro (até ~9%), não preto absoluto.
- A captura pode ter cantos retos: quem arredonda é o `border-radius:186px` da div.

## Conferido nesta versão (`node fonte/conferir.mjs .`)

- `corpo.png`: maior valor de cor dentro da tela arredondada = 0; menor alfa = 255; vidro plano inteiro = 0.
- `frente.png`: maior alfa fora do vidro plano = 0; pico do reflexo = 23/255 (9,0%); ilha opaca (255).
- `sombra.png`: só preto; alfa na borda da imagem ≤ 1/255.
- Borda do alfa do corpo sobre cinza `#8a8f98` e sobre `#d8dade`: sem halo (olhado em 1:1 e ampliado).

## Regenerar

```bash
bash ~/velloo-pecas/dez07/videos/g1-relogio/assets/celular3d/fonte/gerar.sh   # ~15 s; pega a trava do Chromium sozinho
```

`fonte/cena.js` = geometria, luzes, reflexo, ilha e sombra; `fonte/render.mjs` = Chromium + prévias;
`fonte/conferir.mjs` = as medições acima. Parâmetros por `PARAMS='{...}'` (JSON): `aro`, `borda`, `vidroCurvo`
(pt), `botoes`, `luzes`, `rugMetal`, `quedaMetal`, `brilhoPico`, `brilhoPos`, `ilhaW`, `ilhaH`, `ilhaTopo`...
Rascunho rápido (depois do primeiro `gerar.sh`, que instala o three): `PARAMS='{"w":900,"h":1650}' SAIDA=fonte/rascunho node fonte/render.mjs`.
Outra tela nas prévias: `TELA=/caminho.png`.

## Limites

- Só de frente (a tela é um retângulo reto). Inclinação por CSS só em ângulo pequeno.
- Os reflexos do aro, do filete do vidro e da faixa do `frente.png` são fixos na imagem: não andam com a câmera.
- Nos lados retos e compridos o aro reflete quase igual de ponta a ponta (ambiente no infinito); a queda de luz
  de cima para baixo (16%) é aplicada em 2D sobre o metal, não vem do render.
- Aparelho genérico: sem linhas de antena, sem fenda do alto-falante, sem sensores além do brilho da lente.
- O aro tem 22 px em 1:1: no tamanho herói (corpo de ~620 px) fica com ~10 px; a leitura de "titânio com luz"
  vem do claro em cima e à esquerda, não do detalhe do perfil.
