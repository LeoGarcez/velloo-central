# Relógio 3D (render offline) — g1-relogio

Relógio de frente, renderizado em three.js (titânio polido, vidro, coroa serrilhada, botão lateral, pulseira
grafite com volume). Sem logo nem marca. A tela do app entra POR CIMA, em HTML, no retângulo `tela` do `meta.json`.

## Arquivos (todos 2000 × 4000 px, mesmo registro, RGBA)

| arquivo | o que é |
|---|---|
| `corpo.png` | relógio inteiro; as pontas da pulseira escurecem e somem (alfa). É o padrão, bom em fundo escuro |
| `corpo-pulseira-longa.png` | igual, com a pulseira mais reta e SEM sumir: sangra para fora da imagem em cima e embaixo. Para fundo claro/foto, ou quando a pulseira sai do quadro |
| `brilho.png` | só o reflexo do vidro plano (display + moldura preta). Vai POR CIMA da tela. Pico de alfa ~10% |
| `sombra.png` | sombra suave do relógio (preto com alfa). Vai POR BAIXO do corpo. Opcional |
| `meta.json` | medidas em px da imagem |
| `previa.jpg`, `previa-macro.jpg`, `previa-sobre-foto.jpg`, `registro.jpg` | conferência (caixa com 620 px e 1240 px; sobre foto P&B: corpo · pulseira longa · corpo em fundo mais escuro; display cheio de magenta para ver o encaixe) |

## Medidas (`meta.json`)

- `tela`: x 480, y 1380, w 1040, h 1240, raio 185 → é 416 × 496 (tela do simulador) × 2,5. Dentro desse retângulo
  arredondado o `corpo.png` é preto puro (medido: máximo 0), então tela preta emenda com a moldura sem aparecer borda.
- `caixa` (metal + vidro, sem coroa): x 379, y 1267, w 1242, h 1466. `corpoComCoroa`: w 1323 (coroa e botão à direita).
- `vidroPlano`: x 470, y 1358, w 1060, h 1284 (a área que o `brilho.png` cobre).
- Centro da tela e da caixa = centro da imagem (1000, 2000). 32,1 px por mm.
- Escala para a caixa ficar com L px de largura: `L / 1242` (620 px → 0,4992; 1240 px → 0,9984).

## Como montar (ordem das camadas)

```html
<div class="rel3d" style="position:absolute;width:2000px;height:4000px;transform-origin:1000px 2000px;transform:scale(.4992)">
  <img src="assets/relogio3d/sombra.png" style="position:absolute;left:0;top:0">
  <img src="assets/relogio3d/corpo.png" style="position:absolute;left:0;top:0">
  <div style="position:absolute;left:480px;top:1380px;width:1040px;height:1240px;border-radius:185px;overflow:hidden;background:#000">
    <!-- telas: <img> de 416×496 com width:1040px;height:1240px -->
  </div>
  <img src="assets/relogio3d/brilho.png" style="position:absolute;left:0;top:0">
</div>
```

O `brilho.png` não precisa de `mix-blend-mode`: é branco-azulado com alfa baixo (composição normal).

## Regenerar

```bash
bash ~/velloo-pecas/dez07/videos/g1-relogio/assets/relogio3d/fonte/gerar.sh   # ~10 s, pega a trava do Chromium sozinho
```

`fonte/cena.js` = geometria, luzes e pós; `fonte/p-cheio.json` e `p-longa.json` = parâmetros (luzes do estúdio, cor e
rugosidade do metal, cor e curva da pulseira, faixa do brilho). Rascunho rápido: `PARAMS='{"w":1000,"h":2000,"ss":1}'`.
Maior: `"w":4000,"h":8000,"ss":1` (tudo escala junto; o `meta.json` novo sai em `fonte/saida/`).

## Limites

- Só de frente (o display é um retângulo reto). Inclinação por CSS só em ângulo pequeno.
- A captura do simulador tem 416 × 496: no macro (caixa ≥ 1240 px) a TELA fica ampliada 2,5× ou mais; o corpo aguenta 1:1.
- O brilho das bordas (metal e canto do vidro) é fixo na imagem: não anda com a câmera.
- Pulseira lisa (tipo "solo loop"), sem furos nem fecho.
