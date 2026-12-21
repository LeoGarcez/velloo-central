# Como fazer um vídeo do Velloo no outro PC

Passo a passo para fazer (ou ajustar) um vídeo longe do Mac do Leo, com o Claude Code ou o chat do claude.ai.
Antes de tudo, leia [`REGRAS.md`](REGRAS.md) (o que todo vídeo cumpre) e [`LINGUAGEM.md`](LINGUAGEM.md) (como ele se move).
Tudo aqui é **grátis**. Ferramenta paga (HeyGen, ElevenLabs, Higgsfield) só entra se o Leo pedir para aquela peça.

> Os comandos abaixo vêm do Mac. No Windows eles **não foram testados**: onde há diferença conhecida, está escrito.

---

## 1. O que este repositório tem para vídeo

| Pasta | O que é |
|---|---|
| [`video/kit/`](kit/) | o **kit de motion** de dezembro (cópia de `~/velloo-pecas/dez07/kit` do Mac): CSS e JS do palco, título, câmera, aparelhos, relógio, fecho App/Club, efeitos sonoros (`som.mjs`), render de cinema, conferências. Manual completo em [`kit/LEIA.md`](kit/LEIA.md) (seções "Rodada 4" e "Rodada 6" são as atuais). O molde de peça nova é [`kit/molde5/`](kit/molde5/) |
| [`video/ferramentas/`](ferramentas/) | os scripts das skills de vídeo: `decupar.py` (decupagem medida de referência), `compara.py` (referência × nosso), `corte.py` (corte de fala), `batida.py`/`ritmo.py` (BPM), `sfx.mjs` (efeitos para qualquer vídeo), `narrar.py` (voz Kokoro), `conferir.sh` (conferência final). Sem o `eleven.sh` (pago) |
| [`video/piloto-e2-stickers/`](piloto-e2-stickers/) | o código do piloto da linguagem atual (`movimento.js`, `compositions/corpo.html`, `peca.css`, `cenas.js`, `som.json`). As imagens dele estão em `shots/` e `fotos/` |
| [`video/molde-g1-relogio/`](molde-g1-relogio/) | o código do **Reels do relógio de 30 s** (21/12): modelo de peça com **uma composição por cena**, os **aparelhos em 3D** (`assets/relogio3d`, `assets/celular3d`) e as telas do VellooWatch (`assets/w`). Leia o [`LEIA.md`](molde-g1-relogio/LEIA.md) dele |
| [`video/shots/`](shots/) | as **capturas em camadas** do kit (`r4/`, `r5/`, `r6/`, 290 MB; e `g1/`, o fluxo do relógio no celular em 21/12: jogo com o Reset, "Seu story", stickers exportados): telas do app com dados fictícios, fundos e recortes, com `meta.json` de medidas em pontos. São as que o `molde5` e o piloto usam (`shots/r4/...`, `shots/r5/fundo/...`) |
| [`video/fotos/`](fotos/) | as fotos **autorizadas** (Leo, 21/12/2026): o homem de costas (`r4-homem`, `avatar-lucas`, `atleta-costas-jose`), a Nay (`r4-nay*`, `atleta-marina*`, `jogadora-leo*`) e a jogadora ruiva (`a-avatar-bia`, `b-bia-rosto`, `jogadora-jose*`). Nenhuma outra pessoa real entra em peça |
| [`video/exemplos/`](exemplos/) | quadros dos vídeos de dezembro (lista em [`LINGUAGEM.md`](LINGUAGEM.md) §8) |
| [`../telas/`](../telas/) | **as telas** do App, do Club e do painel em imagem, com nome, como se chega e o que cada toque faz (`telas/app/CATALOGO.md`). É daqui que sai a tela que entra no vídeo |
| [`../componentes/`](../componentes/) | peças soltas: card de post, card do relógio, stickers, imagens de compartilhar, botões |
| [`../marca/`](../marca/) | logos, **fontes** (`marca/fontes/`: Archivo, Creato Display, DM Sans, Serotina, Clash Display), cores com o código exato, fundos de vidro, ícones |
| [`../produtos/`](../produtos/) | o que cada produto faz hoje (para conferir que o vídeo só mostra o que existe) |

## 2. O que só existe no Mac do Leo

- **`~/velloo-pecas/dez07/`**, o kit vivo e os projetos dos vídeos de dezembro:
  - `videos/<slug>/`: os projetos de cada vídeo.
  - `shots/`: as rodadas antigas (as de agora, r4 a r6, estão em `video/shots/`).
  - `export/`: os MP4.
  - `voz/`: a venv e os modelos do Kokoro.
  - `hw/` e `hwclub/`: os servidores de captura.
  - `src-loja/`: o código da versão da loja congelado.
- **Captura de tela nova.** Rodar o app de verdade no navegador com dados de exemplo exige os repositórios dos apps, que
  não estão aqui. No PC, use as imagens de `telas/` e `componentes/`. Tela que falta: peça ao Leo para capturar no Mac.
- **Vídeos antigos e moldes** em `~/Desktop/velloo-instagram/`: Remotion com painel real, `club-ecossistema-30s`
  (gente falando + motion, `devices.css`), `app-billboard-calculo` (relógio realista, fecho com a abertura do app).
  Entregas em `~/Desktop/velloo-instagram/export/` (os de dezembro em `dez11-destaques/`).
- O OCR do `decupar.py` usa o Vision do macOS (`ocr.swift`). No Windows, rode com `--sem-ocr` e leia o texto olhando os quadros.
- `kit/carga.sh` (mede a carga do Mac) e o `sed -i ''` dos `novo*.sh` são do macOS.
- O quadro de versões, a sessão do José no Telegram e as chaves pagas (`criativo/.env`) ficam no Mac.

## 3. Preparar o PC (uma vez)

Tudo grátis. Sugestão com `winget` (PowerShell):

```powershell
winget install OpenJS.NodeJS.LTS        # Node 22 (HyperFrames, sfx.mjs, som.mjs, montar.mjs)
winget install Git.Git                  # traz o Git Bash: os scripts .sh do kit rodam nele
winget install Gyan.FFmpeg              # ffmpeg + ffprobe
winget install Python.Python.3.12
winget install yt-dlp.yt-dlp            # baixar referência por link
```

- **HyperFrames na versão fixada: `0.10.20`.** Nunca `@latest`. A primeira vez precisa de internet (`npx --yes
  hyperframes@0.10.20 --help` baixa o pacote e o Chrome headless). Depois, `--offline` como no kit:
  `hf() { npx --yes --offline hyperframes@0.10.20 "$@"; }` (Git Bash).
- **Python das ferramentas** (venv própria):
  `python -m venv voz-venv` e depois `voz-venv\Scripts\pip install numpy soundfile kokoro-onnx`.
- **Kokoro (voz):** os arquivos `kokoro-v1.0.onnx` e `voices-v1.0.bin` ficam nas releases do projeto `kokoro-onnx` no
  GitHub. Ponha numa pasta e aponte com a variável `VELLOO_KOKORO_MODELOS=<pasta>`. Voz `pf_dora` (feminina, a
  principal); `pm_alex` e `pm_santa` são as masculinas.
- **Whisper (transcrição da voz e da fala):** os scripts chamam `whisper-cli` (whisper.cpp). No Windows, baixe a release
  do whisper.cpp (há build com CUDA, que usa a placa RTX) e ponha o `whisper-cli.exe` no PATH. Modelo
  `ggml-large-v3-turbo-q5_0.bin` (Hugging Face, `ggerganov/whisper.cpp`), apontado com `VELLOO_WHISPER_MODELO=<arquivo>`.
- Os `.sh` usam `bc` (`folha10.sh`, `medir.sh`). Se o Git Bash não tiver, faça a conta à mão ou rode no WSL.
- **O PC está treinando a IA.** Antes de render, veja se a placa e a CPU estão livres (`nvidia-smi`, Gerenciador de Tarefas).
  O render do HyperFrames é o Chrome headless e pesa na CPU. Faça um render por vez.

## 4. Começar uma peça

Monte uma pasta de trabalho FORA deste repositório (o repositório é só referência; vídeo não se commita aqui):

```
pecas/
  kit/            ← cópia de video/kit (ou link)
  shots/          ← cópia de video/shots (r4, r5, r6) + o que a peça usar de telas/ e componentes/
  fotos/          ← cópia de video/fotos (as autorizadas)
  videos/<slug>/  ← o projeto
  export/         ← os MP4
```

```bash
# Git Bash, dentro de pecas/
cp -r kit/molde5 videos/minha-peca
cd videos/minha-peca
cp -r ../../kit kit        # no Mac é um atalho (ln -s); no Windows copie, ou use "mklink /D kit ..\..\kit" no cmd como admin
cp -r ../../shots shots; cp -r ../../fotos fotos 2>/dev/null
sed -i "s/slug: 'molde5'/slug: 'minha-peca'/" cenas.js
python junta.py && node kit/montar.mjs
```

Estrutura do projeto (linguagem atual):
- `cenas.js`: a duração (`batidas` a 120 BPM; 1 batida = 0,5 s). Mudou, rode `node kit/montar.mjs`.
- `compositions/corpo.html`: o HTML da cena única (palco `.palco.r5`, `#amb`, `#escuro`, `#mundo > #orb > #ent`, títulos `.tt`).
- `movimento.js`: a coreografia, com tempos em segundos (`var C = K.cena('corpo'), tl = gsap.timeline({paused:true}),
  R = K.r5(tl, C)`). Depois de mexer, rode `python junta.py`, que embute o script no `corpo.html`.
- `peca.css`: o que só esta peça usa. **Não mude o `kit/`**: o que faltar no kit, faça na peça.
- `som.json`: os efeitos (`[{ "t": 3.2, "tipo": "toque" }, …]`).

Use o [`piloto-e2-stickers/movimento.js`](piloto-e2-stickers/movimento.js) como modelo. Helpers em [`kit/LEIA.md`](kit/LEIA.md):
`R.titulo`, `R.cam`, `R.poe`, `R.orbita`, `R.entra`, `R.reflexo`, `R.toque`, `R.fechoApp`, `R.fechoClub`, `K.morph`,
`K.passa`, `K.empurra`, `K.folha`, `K.estado`, `K.count`, `K.pop`, `K.pt`/`K.rpt` (ponto e retângulo da tela de 402×874 pt
convertidos para px do quadro).

**Armadilhas do HyperFrames que já custaram tempo:**
- O estado inicial vai no CSS (`class="oc"`) ou no `fromTo`, nunca num `tl.set` no tempo 0.
- Proibido: `repeat:-1`, `Math.random`, `Date.now`.
- Imagem sempre em `<img>`; `url()` inline não carrega.
- O que cresce na tela nasce grande e começa reduzido (ampliar borra).
- Não use `transform: scale` no relógio (use `--zoom`).
- 3D só com a perspectiva do próprio elemento.
- O render à mão precisa de `--include-outside-files` (por causa do `kit` fora da pasta).

## 5. Passo a passo de um vídeo

1. **Entender** (uma mensagem): conta, formato, duração, ideia, cenas, e qual tipo é (tutorial, destaque, vitrine, Club,
   gente falando). Veja [`REGRAS.md`](REGRAS.md) §3.
2. **Conferir o produto** em [`../produtos/`](../produtos/) e [`../telas/`](../telas/): cada coisa do roteiro existe? O
   rótulo está letra por letra? O que não existe vira adaptação, dita ao Leo.
3. **Referência?** Decupe (§6) e escreva a receita no mesmo tempo dela.
4. **Telas:** escolha as imagens em `telas/` e `componentes/`. Recorte e aproxime; nunca redesenhe. Se precisar de
   camada (fundo + conteúdo que rola) ou de captura em 6× para macro e ela não existir, peça ao Leo.
5. **Montar o vídeo INTEIRO**, na duração pedida (Leo, 21/12: "quando eu peço um vídeo eu não quero piloto, quero tudo
   completo"). Peça de 20 s ou mais: uma composição por cena, como o [`molde-g1-relogio/`](molde-g1-relogio/). Piloto só se
   o Leo pedir, ou em lote de várias peças (a primeira inteira serve de piloto).
6. **Conferir** (§7) e mandar a **prévia** com a folha de quadros. Peça do Club: o José aprova antes do final.
7. **Som** (§8).
8. **Final:** render de cinema (§9) e conferência de novo.
9. **Entregar:** o MP4 (`<conta>-<assunto>-<formato>.mp4`, até 50 MB), a folha, o texto de cada cena, o que foi
   adaptado e por quê, e a legenda sugerida ("você", termina com "Link na bio.").
10. **Voltar para o Mac:** regra nova, recusa ou fato do produto que mudou → conte ao Leo, para o Claude do Mac atualizar
    o GUIA e este repositório.

## 6. Decupar uma referência e comparar (a parte que o Leo mais valoriza)

```bash
PY=voz-venv/Scripts/python    # a venv com numpy
$PY ferramentas/decupar.py "<link ou arquivo>" -o refs/<nome> --sem-ocr
$PY ferramentas/decupar.py ref.mp4 -o refs/<nome> --sem-ocr --de 3 --ate 21     # só o trecho apontado
```

O resultado fica em `refs/<nome>/`:
- `REF.md`: os números, e o espaço para escrever a leitura e a receita.
- `molde-tempos.json`: planos, batidas e pancadas em segundos.
- `folha-NN.jpg`: 2 quadros por segundo.
- `quadros/`: o meio de cada plano.
- `transicoes/`: cada passagem em 7 quadros.

**Olhe TODAS as imagens**: os rótulos de transição são palpite, e a tira de 7 quadros é a verdade.

Sem os scripts, a mesma decupagem com ffmpeg:
```bash
ffprobe -v error -show_entries format=duration:stream=width,height,r_frame_rate ref.mp4
ffmpeg -i ref.mp4 -vf "select='gt(scene,0.30)',showinfo" -f null - 2>&1 | grep -o "pts_time:[0-9.]*"   # cortes
ffmpeg -i ref.mp4 -vf "fps=2,scale=270:-1,tile=6x6" -frames:v 1 folha.jpg                            # folha
ffmpeg -ss A -to B -i ref.mp4 -vf "fps=10,scale=216:-2,tile=10x4" -frames:v 1 trecho.jpg              # passagem rápida
```

Escreva a ficha com:
- duração, número de cortes, tempo médio de plano, onde o ritmo acelera;
- estrutura: o que acontece nos 2 primeiros segundos, no meio e no fecho;
- tipografia (a fonte do kit mais parecida, nunca a deles), camadas, câmera (% do quadro por segundo), curvas e tipo de
  cada transição;
- o que o José gostou, e daí **o que copiar** (o mecanismo) e **o que não copiar** (a marca, o logo, a fonte, as imagens,
  a música, o texto e os rostos deles).

Quando a referência briga com uma regra do Velloo, a regra vence, mas **no mesmo tempo da referência**, e o conflito é
dito antes. Uma sequência de chicotes vira um chicote só e zoom ease-in-out. Pílula vira cor. Logo no começo vira app em
ação. Música vira só efeitos no ritmo dela.

Montar no tempo: os cortes nos mesmos segundos do `molde-tempos.json`. Se a duração mudar, escale todos os tempos pelo
mesmo fator. Com pulso, use `bpm: <BPM da referência>` no `cenas.js`.

**Medir a fidelidade (obrigatório):**
```bash
$PY ferramentas/decupar.py export/<slug>-previa.mp4 -o _revisao/<slug>-medida --sem-ocr
$PY ferramentas/compara.py refs/<nome> _revisao/<slug>-medida -o _revisao/<slug>-compara
```
Leia o `COMPARA.md` e olhe o `pares.jpg`. Alvo: plano médio a ±20% do da referência, as mesmas famílias de passagem, ≥ 70%
dos cortes casados a ±0,15 s e o texto na mesma faixa de altura. Na entrega, diga em uma linha o mecanismo usado, o que
foi trocado por regra e a medida ("12 de 14 cortes no tempo").

## 7. Conferir

```bash
hf lint && hf check                                   # Runtime com 0 erros (avisos text_occluded do título mascarado são esperados)
hf snapshot --at 1.2,3.4,6.0 --no-end -o snap         # meio de CADA cena e passagem: abra e OLHE
bash kit/render.sh <slug> draft                       # prévia + folha de 1 qps (rode de pecas/)
bash kit/parado.sh export/<slug>-previa.mp4           # ≤ 15% quase parado
bash kit/folha10.sh export/<slug>-previa.mp4 6.5 9.5 _revisao/passagem.jpg   # TODA passagem, 10 qps
bash ferramentas/conferir.sh export/<slug>.mp4 -o _revisao --fecho 700-1100  # tamanho, 50 MB, parado, volume, folha com régua, logo no centro
```

**Régua da zona segura** numa folha (quadro reduzido a 216×384, linhas em y 230 e 1520 do original):
`ffmpeg -i v.mp4 -vf "fps=1,scale=216:384,drawbox=y=46:h=1:color=red,drawbox=y=304:h=1:color=red,tile=10x5" -frames:v 1 regua.jpg`

**Logo no centro exato** (último quadro, faixa do logo):
`ffmpeg -i v.mp4 -vf "select=eq(n\,N),crop=1080:400:0:700,bbox=min_val=48" -frames:v 1 -f null -`. Daí,
(x1+x2)/2 tem que dar 540 e (y1+y2)/2 + 700 tem que dar 960 (±1–2 px). Ou use `bash kit/medir.sh v.mp4 700 1100 <N>`.

**Busca no texto** de tudo que aparece: "tu/teu/tua/contigo", preço, "grátis", nome real de arena, atleta ou empresa.

## 8. Som (grátis)

```bash
# peça do kit: som.json na pasta da peça, depois (de dentro de videos/<slug>/):
node kit/som.mjs --junta                       # efeitos → som.wav → junta no export/<slug>[-previa].mp4
node kit/som.mjs --junta --voz narracao.wav    # com narração (a voz abaixa os efeitos)

# qualquer outro vídeo:
node ferramentas/sfx.mjs --auto video.mp4 -o eventos.json     # propõe "troca" nos cortes: REVISE
node ferramentas/sfx.mjs eventos.json --junta video.mp4 -o final.mp4 [--voz narracao.wav | --voz-do-video | --musica faixa.mp3]

# voz
$PY ferramentas/narrar.py roteiro.txt -o narracao.wav --voz pf_dora     # uma frase por linha; grava narracao.palavras.json

# faixa licenciada que o José mandar
$PY ferramentas/batida.py faixa.mp3 --de 12 --ate 42                     # BPM e batidas
$PY ferramentas/batida.py faixa.mp3 --encaixa 1.9,4.1,7.3                # leva cada corte para a batida mais perto

# gravação de alguém falando
python ferramentas/corte.py bruto.mp4 -o corte --plano      # só o plano (leia corte/RELATORIO.md)
python ferramentas/corte.py bruto.mp4 -o corte --limpar     # corta e trata a voz; --natural não corta pausa
```

Tipos de efeito (uma paleta só): `toque`, `troca`, `sobe`, `pop`, `conta`, `aviso`, `msg`, `ok`, `bate`, `marca`
(logo no fecho), `impacto`, `riser`, `clique`, `obturador`. No máximo ~1 por segundo, só no que acontece na tela.
Ninguém ouve por você: diga na entrega que o som foi **medido**, não ouvido.

## 9. Render

- **Prévia:** `bash kit/render.sh <slug> draft` gera `export/<slug>-previa.mp4` e a folha.
- **Final de cinema:** `bash kit/cinema.sh <slug>` renderiza a 240 qps e funde para 30 qps com desfoque de movimento e grão
  leve. No Mac leva 4–7 min. Depois rode o `node kit/som.mjs --junta`. Sem esse script, o mesmo à mão:
  ```bash
  npx --yes hyperframes@0.10.20 render -f 240 --crf 12 -w 3 --include-outside-files -o bruto-240.mp4
  ffmpeg -i bruto-240.mp4 -vf "tmix=frames=5:weights='1 1 1 1 1',select='eq(mod(n,8),4)',setpts=N/30/TB,noise=c0s=3:c0f=t+u,format=yuv420p" \
    -r 30 -c:v libx264 -preset slow -crf 18 -maxrate 14M -bufsize 20M -pix_fmt yuv420p -movflags +faststart final.mp4
  ```
- Saída: 1080×1920, 30 qps, H.264, `+faststart`. Confira com `ffprobe` se os quadros batem com o `cenas.js`.

## 10. Usando no chat do claude.ai (sem Claude Code)

O chat não roda ffmpeg nem HyperFrames no seu PC. Ele serve para:
- escrever o roteiro cena a cena com os títulos dentro das regras (≤ 4 palavras e tempo de leitura);
- conferir se algo existe no produto, por `produtos/` e `telas/`;
- montar a ficha de uma referência a partir de quadros que você subir;
- escrever ou corrigir o `movimento.js`.

Para render e conferência use o Claude Code no PC (ou rode os comandos acima à mão). Antes de perguntar, aperte "Sync now"
no repositório dentro do Projeto.
