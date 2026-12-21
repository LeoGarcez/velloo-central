# Molde de peça com várias cenas: Reels do relógio (30 s, 21/12/2026)

O código do Reels "do Iniciar ao sticker no story" (App, 9:16, 30 s, 120 BPM), feito no Mac em 21/12/2026. Serve de
modelo para **peça de 20 s ou mais** (uma composição por cena) e traz os **aparelhos em 3D** e as **telas do relógio**.
O piloto curto de uma composição só continua em [`../piloto-e2-stickers/`](../piloto-e2-stickers/).

Quadros do resultado: [`../exemplos/`](../exemplos/) `relogio30-*.jpg`.

## O que tem aqui

| Arquivo | O que é |
|---|---|
| `cenas.js` | as três cenas e a duração em batidas: `relogio` 25 (0–12,5 s), `celular` 29 (12,5–27 s), `fecho` 6 (27–30 s) |
| `compositions/<cena>.html` | o HTML de cada cena (o movimento já vem embutido no fim; a origem dele é `mov/<cena>.js`) |
| `mov/<cena>.js` | o movimento: tabela `T` de tempos no topo (segundos locais da cena), vistas da câmera `V`, depois a linha do tempo |
| `junta.py` | embute cada `mov/<cena>.js` no HTML da cena (rode depois de mexer no movimento) |
| `peca.css` | só o que é desta peça (palco, legenda empilhada, relógio, celular, faixas) |
| `som.json` | um efeito por coisa que acontece na tela, em segundos |
| `assets/relogio3d/`, `assets/celular3d/` | **os aparelhos**: sombra, corpo e brilho/frente em PNG, com `meta.json` (retângulo e raio da tela) e `LEIA.md` |
| `assets/w/` | **telas do VellooWatch** (capturas do simulador ampliadas 2,5×, 1040×1240) |
| `assets/c/`, `assets/faixa-*.jpg`, `assets/fundo-bt.jpg` | o sticker sem a linha do logo (para o fecho), as três quadras em P&B e o fundo |
| telas do celular | em [`../shots/g1/`](../shots/g1/) (1206×2622 = 402×874 pt): jogo com o Reset, pé do jogo, "Seu story", folha "Fundo do story", stickers exportados pelo app (`stk-*.png`, 12 px/pt, fundo transparente); medidas em `app-meta.json` e `story-meta.json` |
| foto | `../fotos/r4-nay-story.jpg` (autorizada) |

Para rodar: monte a pasta da peça como no [`../COMO-FAZER.md`](../COMO-FAZER.md) (o `kit/`, `shots/` e `fotos/` entram por
cópia ou atalho), copie estes arquivos para dentro e rode `python3 junta.py`, `node kit/montar.mjs --criar` e o lint.

## Como a peça é montada (o que copiar)

- **Uma cena = um arquivo.** Cada cena começa na MESMA pose em que a anterior termina (a cena `celular` abre com o relógio
  parado onde a cena `relogio` deixou; o `fecho` abre com o story em tela cheia). É isso que deixa trocar uma cena sem
  refazer o vídeo.
- **Ids com prefixo da cena** (`r-`, `c-`, `f-`): todas as cenas moram no mesmo documento. Não reutilize nome de classe do
  kit (`.ct`, `.num`, `.t`, `.a`, `.b`, `.az`, `.mundo`, `.tq`, `.full`, `.oc`).
- **Câmera própria da cena:** `tl.to('#c-mundo', R.alvo(vista))`, numa lista em sequência (um movimento termina antes de o
  outro começar). Os ids do fecho (`fimbg`, `fim`, `fim-l`) existem só na última cena.
- **Tela real, número vivo.** A captura do relógio vem com cronômetro, batimento, calorias, contagem e hora apagados; a
  peça escreve esses por cima (`.wl.*` no `peca.css`, medidos contra a captura). Número que corre só muda na grade de
  30 quadros por segundo (`Math.floor(t * 30 + 1e-4) / 30`), senão o render de cinema borra os dígitos.
- **Legenda:** minúscula, grossa, empilhada (linha pequena + linha grande), sempre no mesmo canto; a função `legenda()`
  dá erro se o texto ficar menos que 1 s a cada 3 palavras + 0,5 s.
- **Nada some sem título por mais de 0,5 s**, fora o trecho das três faixas (os rótulos delas são o texto).

## A cena `celular` em cortes secos (versão 2, 21/12/2026)

O Leo perguntou se as referências tinham sido usadas de verdade. Medido, não: 5 de 11 cortes no tempo da referência de
ritmo e a câmera com um quinto da força da referência de câmera. A cena `celular` foi refeita e é ela que está aqui
(10 de 11 cortes no tempo; câmera 13,9%/s contra 5,8 da referência). O que copiar dela:

- **Tabela `X` = os cortes**, em número de quadro: `Q(98)` = quadro 98 da cena, 1 ms antes da borda. Corte no meio de um
  quadro (3,25 s = quadro 97,5) vira, no render final, um quadro com as duas imagens misturadas. A prévia não mostra.
- **`plano(t0, t1, t2, entrada, chegada, fim)`** = um plano: a câmera PULA para a vista de entrada, chega rápido
  (`expo.out`, 15 a 25% de zoom em ~0,4 s) e segue andando devagar na MESMA direção até o corte seguinte.
- **Sem `soco()` no corte.** O soco assenta para fora e anula a chegada de um plano que aproxima (1,08 × 0,90 = 0,97:
  a chegada de 11% vira 3%). Ele fica só nos toques.
- **Macro da tela real:** `../shots/g1/hi-reset.png` e `hi-cards.png` são recortes de uma captura em 8×
  (`jogo-topo-8x.png`, 3216×6992), postos por cima da captura normal no mesmo lugar (`.csc img.hi` no `peca.css`).
  Acima de ~1,5× a captura de 3× fica mole. A vista de ENTRADA do macro cabe inteira dentro da tela.
- **Plano de gente entre planos de tela:** `assets/gente-ruiva-pb.jpg` (foto autorizada, em P&B) com a câmera
  empurrando (`#c-gente`). A legenda não troca nesse corte: uma frase atravessa vários planos curtos.
- **`#c-topo3`:** faixa preta cheia atrás da legenda nos macros (senão o texto da tela aparece por trás dela).
- **`mov/fecho.js`** começa na pose em que a cena 2 termina (`ZF = 1.03`) e segue abrindo.

Como medir contra a referência antes do render final: skill `video-estilo`, seção 6.

## O que NÃO dá para fazer neste PC

Captura nova do relógio (precisa do simulador) ou do app (precisa do código): peça ao Claude do Mac. Lá, o passo a passo
está em `~/velloo-pecas/dez07/videos/g1-relogio/cap/LEIA.md`.

## O que esta peça mostra que ainda não está na loja (em 21/12/2026)

A tela "Jogo ou treino?" do relógio e os stickers novos (15/12). Confira em [`../../produtos/quadro.md`](../../produtos/quadro.md)
antes de publicar qualquer peça que os mostre.
