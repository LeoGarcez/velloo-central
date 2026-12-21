---
name: video-corte
description: Corte automático e montagem de gravação de alguém falando (José, gestor de arena, atleta, depoimento, "eu falando sobre o Club", vídeo de selfie, áudio gravado): tira pausas longas, frases recomeçadas, gaguejos e hesitações sem cortar palavra, limpa a voz sem room tone, gera legenda com o tempo de cada palavra e monta com telas e motion em cima no padrão aprovado pelo José. Use quando o pedido de vídeo partir de um bruto gravado, depois da skill video.
---

# Gravação de fala → corte limpo → vídeo com motion

> **Neste PC (repositório velloo-central).** Esta skill veio do Mac do Leo e foi adaptada: os caminhos abaixo já
> apontam para este repositório. Ferramentas em `video/ferramentas/`, kit de motion em `video/kit/`, regras em
> `video/REGRAS.md` (resumo das memórias), GUIA de peças em `video/GUIA.md` (as seções "GUIA §" citadas), linguagem da rodada 6 em `video/LINGUAGEM.md` (no lugar do
> BRIEF), instalação no Windows em `video/COMO-FAZER.md`, telas reais em `telas/` e `componentes/`, marca em `marca/`.
> O que só existe no Mac (código dos apps, captura de tela nova, fotos autorizadas, o quadro ao vivo, a voz paga):
> diga ao Leo o que falta e peça ao Claude do Mac. Peças ficam em `pecas/<data>-<assunto>/` (fora do git).

Ferramentas: `S=video/ferramentas`. Molde aprovado (13/10): `video/LINGUAGEM.md (molde de gente falando: só no Mac)`
(`RECEITA.md`, `build.py`, `devices.css`). Depoimento: `club-depoimento-gestor/`.

## 1. Pegar o bruto

- Drive aberto ("qualquer pessoa com o link"): `curl -L "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t" -o raw/bruto.mp4`.
- Telegram: até 20 MB entra pelo bot; maior, peça o link do Drive. Guarde em `raw/` do projeto; nunca edite o bruto.
- Olhe antes: `ffprobe` (resolução, qps, rotação) e uma folha a 1 qps. Vertical gravado de lado: corrija a rotação primeiro.

## 2. Cortar

```bash
python3 $S/corte.py raw/bruto.mp4 -o corte --plano     # só o plano: leia corte/RELATORIO.md
python3 $S/corte.py raw/bruto.mp4 -o corte --limpar    # corta e trata a voz
```

- Transcreve CADA trecho de fala separado (whisper large-v3-turbo, local). Inteiro, o whisper funde a frase
  recomeçada com a repetição e a primeira tentativa some da transcrição.
- Sai: pausa > 0,3 s (vira 0,12 s de respiro, GUIA 15/10), frase recomeçada (fica a ÚLTIMA tentativa), palavra
  gaguejada, hesitação pura (ã, ahn, hum). O corte cai dentro do silêncio medido, nunca no meio da palavra; fade de 8 ms
  em cada emenda; trechos presos à grade de quadros (imagem e voz não desencontram).
- **Confira o RELATORIO.md**: cada corte com o texto e o tempo no bruto. Repetição de propósito ("de novo e de novo")
  volta com `--manter <índices>`. Sala barulhenta: `--ruido -30`. Só um trecho: `--janela 12.5-48`.
- `--natural`: não corta pausa (só retomada, gaguejo, hesitação). Use quando a peça já tem muitas trocas de tela:
  "não é preguiça" v1 com pausas cortadas a 40 ms + 9 trocas em 27 s levou "acelerou demais" (15/10).
- `--limpar`: corta grave, ruído leve, −14 LUFS / −1,5 dBTP. **Sem room tone, sem cama de ruído** ("tem um efeito sonoro de
  ruído no fundo! Remova já!", 19/10). Nunca clonar ou "completar" a voz de ninguém.
- Saídas: `corte/corte.mp4`, `fala.wav`, `palavras.json` ([{text,start,end}] no tempo do corte), `legenda.srt` (blocos
  de 2–4 palavras), `edl.json` (trechos do bruto, para refazer em resolução cheia ou mapear tempos), `RELATORIO.md`.

## 3. Montar em cima (o que o José aprovou e o que levou "não")

- **Pessoa:** enquadramento PARADO por plano (no máximo aproximação lenta ≤ 5%); nada de shake, punch, tracking de
  rosto. Nunca reescalar, emoldurar ou encolher o vídeo do José: só deslocar. Gestor de arena que não é o José: POV
  (mãos, tela, mesa), não o rosto.
- **Legenda:** DM Sans 500 ~56 px, minúscula, 2–4 palavras, seguindo `palavras.json`; numa faixa própria, conferida contra
  rosto, aparelho e logo. Palavra-chave em destaque por cor (`#4FD4E3`), **sem pílula** (Sr. Velloo 08/12 derrubou a
  pílula de vidro de 13/10). Caixa alta Creato só no texto de impacto dos picos.
- **Tela dividida:** pessoa ~60%, aparelho ~40%; emenda sem borda (máscara em degradê de ~320 px, não `clip-path`);
  emenda adaptativa (cresce com celular grande, encolhe com card), sem espaço vazio.
- **Aparelhos:** `devices.css` (titânio, ilha, botões), inteiros, de frente, tela real (captura: `/video-funcao` §3).
- **Ícones de vidro:** no máximo 2, dentro do elemento que já está na tela, acendendo na palavra. Nada solto.
- **Picos:** a frase-clímax vira capa de tela cheia nas cores da conta, entrando por cortina de borda macia, com a
  palavra-chave fazendo o que diz; sai dissolvendo num quadro da mesma cor.
- **Emendas de take:** 0,12 s de respiro escondido pela troca de tela (0,3 s ficou "muito grande").
- **Início:** marca no quadro 0 só no fixado/institucional que pede capa (13/10); nas outras peças vale "app em ação,
  logo só no fim" (Sr. Velloo).
- Uma família de transição (corte seco ou deslize/fade de 8–10 quadros). Nada de flash ou zoom tosco.

## 4. Som, conferência e entrega

- Efeitos: `/video-som` (`sfx.mjs … --voz-do-video`): poucos, só no que acontece na tela; a voz manda e eles abaixam sozinhos.
- `bash $S/conferir.sh final.mp4 -o _revisao --fala`: 0 buracos sem som > 0,1 s (salvo `--natural`), −14 LUFS.
- Entrega: MP4 (≤ 50 MB para o Telegram), `legenda.srt` para o Instagram, capa (quadro 0 em PNG se for fixado), folha de
  revisão, texto de cada cena, o que foi cortado de conteúdo (do RELATORIO), legenda sugerida do post.
