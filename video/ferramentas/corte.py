#!/usr/bin/env python3
"""Corte automático de gravação de fala (grátis, tudo no Mac): pausa longa, frase recomeçada e hesitação saem.

  python3 corte.py <video> -o <pasta>                 corta e grava tudo na pasta
  python3 corte.py <video> -o <pasta> --plano         só mostra o que cortaria (não renderiza)
  python3 corte.py <video> -o <pasta> --natural       não corta pausa (peça com muitas trocas de tela; GUIA 15/10)
  python3 corte.py <video> -o <pasta> --limpar        voz limpa: tira grave, ruído leve, −14 LUFS / −1,5 dBTP (sem room tone)
  python3 corte.py <video> -o <pasta> --manter 41,42  devolve palavras que o corte tirou (índices do RELATORIO.md)
  python3 corte.py <video> -o <pasta> --janela 12.5-48 --janela 61-80   usa só esses trechos do bruto

Regras do GUIA (seção 15) que viram padrão aqui:
  - pausa maior que --pausa (0,3 s) sai e fica --respiro (0,12 s) no lugar; nunca corta dentro de palavra:
    o ponto de corte cai dentro do silêncio medido (silencedetect), não só no tempo do whisper;
  - frase recomeçada ("hoje o Velloo... hoje o Velloo Club monta") fica só com a ÚLTIMA tentativa;
  - palavra gaguejada ("o o", "que que") fica uma vez; hesitação pura (ã, ahn, hum) sai;
  - emenda com fade de 8 ms na voz; segmentos presos à grade de quadros (voz e imagem não se desencontram).

Saídas na pasta: corte.mp4 · fala.wav (48 kHz) · palavras.json ([{text,start,end}] no tempo do corte, serve para
legenda no HyperFrames) · legenda.srt (blocos de 2 a 4 palavras) · edl.json (trechos do bruto) · RELATORIO.md (o que
saiu, com o texto, para conferir antes de montar). Cache da transcrição em <pasta>/.trabalho (apague para refazer).
"""
import argparse, json, math, re, shutil, subprocess, sys, unicodedata
import os
from pathlib import Path

MODELO = Path(os.environ.get('VELLOO_WHISPER_MODELO', Path.home() / '.cache/whisper-models/ggml-large-v3-turbo-q5_0.bin'))
HESITA = {'ã', 'ãh', 'ah', 'ahn', 'hã', 'hum', 'hmm', 'humm', 'éé', 'ééé', 'ehh', 'uhm', 'hm', 'ahm', 'ãã'}


def sh(cmd):
    return subprocess.run(cmd, check=True, capture_output=True, text=True)


def norm(w):
    w = unicodedata.normalize('NFD', w.lower())
    w = ''.join(c for c in w if unicodedata.category(c)[0] != 'M')
    return re.sub(r'[^a-z0-9]', '', w)


def cru(w):
    return re.sub(r'[\W_]', '', w.lower())


def sonda(arq):
    j = json.loads(sh(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,r_frame_rate,width,height',
                       '-of', 'json', arq]).stdout)
    v = next((s for s in j['streams'] if s['codec_type'] == 'video'), None)
    a = any(s['codec_type'] == 'audio' for s in j['streams'])
    fps = 30.0
    if v:
        n, d = v['r_frame_rate'].split('/')
        fps = float(n) / float(d) if float(d) else 30.0
    return float(j['format']['duration']), fps, v is not None, a


def pedacos_de_fala(sil, dur, corte=0.2):
    """Trechos de fala entre silêncios de pelo menos `corte` s."""
    fala, t = [], 0.0
    for s0, s1 in sil:
        if s1 - s0 >= corte:
            if s0 - t > 0.12:
                fala.append([t, s0])
            t = s1
    if dur - t > 0.12:
        fala.append([t, dur])
    return fala


def transcreve(entrada, trab, ruido):
    """Transcreve CADA trecho de fala separado. Inteiro, o whisper funde a frase recomeçada com a repetição
    ("hoje o Velloo... hoje o Velloo Club") e a primeira tentativa some da transcrição, então ninguém a corta."""
    wav = trab / 'fala16.wav'
    if not wav.exists():
        sh(['ffmpeg', '-v', 'error', '-y', '-i', entrada, '-vn', '-ac', '1', '-ar', '16000', '-af', 'highpass=f=80', str(wav)])
    dur = float(sh(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(wav)]).stdout)
    sil = silencios(wav, ruido)
    cache = trab / f'palavras-{ruido:g}.json'
    if cache.exists():
        return wav, sil, json.loads(cache.read_text())
    if not MODELO.exists():
        sys.exit(f'falta o modelo do whisper em {MODELO}')
    fala = pedacos_de_fala(sil, dur)
    pd = trab / 'pedacos'
    shutil.rmtree(pd, ignore_errors=True)
    pd.mkdir()
    janelas = []
    for k, (a, b) in enumerate(fala):
        lo = max(0.0, a - 0.15, (fala[k - 1][1] + a) / 2 if k else 0.0)
        hi = min(dur, b + 0.15, (b + fala[k + 1][0]) / 2 if k + 1 < len(fala) else dur)
        arq = pd / f'{k:04d}.wav'
        sh(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ss', f'{lo:.3f}', '-to', f'{hi:.3f}', str(arq)])
        janelas.append((arq, lo, a, b))
    palavras = []
    for lote in range(0, len(janelas), 40):                                  # o modelo carrega uma vez por lote
        grupo = janelas[lote:lote + 40]
        cmd = ['whisper-cli', '-m', str(MODELO), '-l', 'pt', '-ml', '1', '-sow', '-ojf', '-np', '-t', '6', '-dtw', 'large.v3.turbo']
        for arq, *_ in grupo:
            cmd += ['-f', str(arq)]
        try:
            sh(cmd)
        except subprocess.CalledProcessError:
            sh([c for c in cmd if c not in ('-dtw', 'large.v3.turbo')])   # sem DTW: tempos um pouco piores
        for arq, lo, a, b in grupo:
            js = Path(str(arq) + '.json')
            if not js.exists():
                continue
            for s in json.loads(js.read_text())['transcription']:
                t = s['text'].strip()
                if not t or not re.search(r'\w', t):
                    if palavras and t:
                        palavras[-1]['w'] += t                               # pontuação solta gruda na anterior
                    continue
                t0 = min(max(lo + s['offsets']['from'] / 1000, a - 0.05), b)
                t1 = min(max(lo + s['offsets']['to'] / 1000, t0 + 0.04), b + 0.05)
                palavras.append({'w': t, 't0': round(t0, 3), 't1': round(t1, 3)})
    cache.write_text(json.dumps(palavras, ensure_ascii=False))
    return wav, sil, palavras


def silencios(wav, ruido):
    err = subprocess.run(['ffmpeg', '-i', str(wav), '-af', f'silencedetect=noise={ruido}dB:d=0.08', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    out, s0 = [], None
    for ln in err.splitlines():
        if 'silence_start' in ln:
            s0 = float(ln.split('silence_start: ')[1])
        elif 'silence_end' in ln and s0 is not None:
            out.append((s0, float(ln.split('silence_end: ')[1].split(' ')[0])))
            s0 = None
    return out


def marca_cortes(W, manter):
    n, nw, rm = len(W), [norm(w['w']) for w in W], {}
    for i, w in enumerate(W):
        if cru(w['w']) in HESITA:
            rm[i] = 'hesitação'
    for i in range(n - 1):                                                    # gaguejo: mesma palavra colada
        if nw[i] and nw[i] == nw[i + 1] and W[i + 1]['t0'] - W[i]['t1'] < 0.35 and len(nw[i]) <= 5:
            rm.setdefault(i, 'gaguejo')
    i = 0
    while i < n:                                                              # frase recomeçada: fica a última tentativa
        achou = None
        for j in range(i + 1, min(n, i + 16)):
            if W[j]['t0'] - W[i]['t0'] > 25:
                break
            k = 0
            while j + k < n and i + k < j and nw[i + k] and nw[i + k] == nw[j + k]:
                k += 1
            if k >= 3 or (k >= 2 and len(nw[i]) + len(nw[i + 1]) >= 8):
                achou = j
                break
        if achou is not None:
            for x in range(i, achou):
                rm.setdefault(x, 'retomada')
            i = achou
        else:
            i += 1
    for x in manter:
        rm.pop(x, None)
    return rm


def corta_pontos(W, sil, a, b, pad, dur):
    """Onde sair depois da palavra a e onde voltar antes da palavra b, dentro do silêncio medido."""
    fim_a, ini_b = W[a]['t1'], W[b]['t0']
    sai = next((s0 for s0, s1 in sil if fim_a - 0.25 <= s0 <= fim_a + 0.35 and s0 < ini_b), None)
    volta = next((s1 for s0, s1 in reversed(sil) if ini_b - 0.35 <= s1 <= ini_b + 0.25 and s1 > fim_a), None)
    sai = (sai if sai is not None else fim_a) + pad
    volta = (volta if volta is not None else ini_b) - pad
    return max(0.0, sai), min(dur, volta)


def segmentos(W, rm, sil, pausa, respiro, dur, janelas):
    pad = respiro / 2
    kept = [i for i in range(len(W)) if i not in rm and (not janelas or any(a <= W[i]['t0'] and W[i]['t1'] <= b for a, b in janelas))]
    if not kept:
        sys.exit('nenhuma palavra sobrou: confira --janela e o áudio')
    grupos, g = [], [kept[0]]
    for p, q in zip(kept, kept[1:]):
        fora_janela = janelas and not any(a <= W[p]['t0'] and W[q]['t1'] <= b for a, b in janelas)
        if q != p + 1 or W[q]['t0'] - W[p]['t1'] > pausa or fora_janela:
            grupos.append(g)
            g = [q]
        else:
            g.append(q)
    grupos.append(g)
    segs = []
    primeiro = grupos[0][0]
    ini = next((s1 for s0, s1 in sil if W[primeiro]['t0'] - 0.4 <= s1 <= W[primeiro]['t0'] + 0.15), W[primeiro]['t0']) - 0.12
    for gi, g in enumerate(grupos):
        if gi + 1 < len(grupos):
            sai, volta = corta_pontos(W, sil, g[-1], grupos[gi + 1][0], pad, dur)
            if volta - sai < 0.02:                                            # não há silêncio de verdade: emenda junto
                grupos[gi + 1] = g + grupos[gi + 1]
                continue
            segs.append([max(0.0, ini), sai])
            ini = volta
        else:
            ult = g[-1]
            fim = next((s0 for s0, s1 in sil if W[ult]['t1'] - 0.25 <= s0 <= W[ult]['t1'] + 0.35), W[ult]['t1']) + 0.25
            segs.append([max(0.0, ini), min(dur, fim)])
    return segs


def na_grade(segs, fps):
    out = []
    for a, b in segs:
        a, b = round(a * fps) / fps, round(b * fps) / fps
        if b - a >= 1 / fps:
            out.append([round(a, 4), round(b, 4)])
    return out


def mapa(segs):
    inicios, acc = [], 0.0
    for a, b in segs:
        inicios.append(acc)
        acc += b - a

    def M(t):
        for (a, b), o in zip(segs, inicios):
            if a - 1e-6 <= t <= b + 1e-6:
                return o + t - a
        return None
    return M, acc


def blocos_srt(pal):
    blocos, cur = [], []
    for k, p in enumerate(pal):
        cur.append(p)
        txt = ' '.join(x['text'] for x in cur)
        prox = pal[k + 1] if k + 1 < len(pal) else None
        quebra = (len(cur) >= 4 or len(txt) >= 22 or re.search(r'[.!?,;:]$', p['text'])
                  or (prox and prox['start'] - p['end'] > 0.35) or prox is None)
        if quebra and (len(cur) >= 2 or prox is None or re.search(r'[.!?]$', p['text']) or (prox and prox['start'] - p['end'] > 0.35)):
            blocos.append(cur)
            cur = []
    if cur:
        blocos.append(cur)

    def ts(t):
        ms = int(round(t * 1000))
        return f'{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}'
    linhas = []
    for i, b in enumerate(blocos):
        t0 = b[0]['start']
        prox = blocos[i + 1][0]['start'] if i + 1 < len(blocos) else math.inf
        t1 = min(max(b[-1]['end'] + 0.15, t0 + 0.3), prox)                  # nunca invade o bloco seguinte
        linhas.append(f'{i + 1}\n{ts(t0)} --> {ts(t1)}\n' + ' '.join(x['text'] for x in b) + '\n')
    return '\n'.join(linhas)


def renderiza(entrada, segs, tem_video, saida, limpar, fps):
    partes, fc = [], []
    for k, (a, b) in enumerate(segs):
        d = b - a
        if tem_video:
            fc.append(f'[0:v]trim=start={a}:end={b},setpts=PTS-STARTPTS[v{k}]')
        fc.append(f'[0:a]atrim=start={a}:end={b},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={max(0, d - 0.008):.4f}:d=0.008[a{k}]')
        partes.append((f'[v{k}]' if tem_video else '') + f'[a{k}]')
    fc.append(''.join(partes) + f'concat=n={len(segs)}:v={1 if tem_video else 0}:a=1' + ('[vc]' if tem_video else '') + '[ac]')
    trat = 'highpass=f=80,afftdn=nr=10:nf=-40,loudnorm=I=-14:TP=-1.5:LRA=11,' if limpar else ''
    fc.append(f'[ac]{trat}aresample=48000[ao]')
    script = saida.parent / '.trabalho' / 'filtro.txt'
    script.write_text(';\n'.join(fc))
    cmd = ['ffmpeg', '-v', 'error', '-y', '-i', entrada, '-/filter_complex', str(script)]
    if tem_video:
        cmd += ['-map', '[vc]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', f'{fps:g}']
    cmd += ['-map', '[ao]', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart', str(saida)]
    sh(cmd)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('video')
    ap.add_argument('-o', '--saida', required=True)
    ap.add_argument('--pausa', type=float, default=0.3, help='pausa maior que isto sai (s)')
    ap.add_argument('--respiro', type=float, default=0.12, help='silêncio que fica em cada emenda (s)')
    ap.add_argument('--natural', action='store_true', help='não corta pausa; só retomada, gaguejo e hesitação')
    ap.add_argument('--sem-retomada', action='store_true', help='não procura frase recomeçada')
    ap.add_argument('--manter', default='', help='índices de palavras para NÃO cortar (ex.: 41,42)')
    ap.add_argument('--janela', action='append', default=[], help='trecho do bruto a usar, ex.: 12.5-48 (pode repetir)')
    ap.add_argument('--ruido', type=float, default=-35, help='limiar de silêncio em dB (sala barulhenta: -30)')
    ap.add_argument('--limpar', action='store_true', help='tratar a voz (grave, ruído leve, −14 LUFS)')
    ap.add_argument('--plano', action='store_true', help='só mostra o plano, não renderiza')
    a = ap.parse_args()

    out = Path(a.saida).expanduser().resolve()
    trab = out / '.trabalho'
    trab.mkdir(parents=True, exist_ok=True)
    dur, fps, tem_video, tem_audio = sonda(a.video)
    if not tem_audio:
        sys.exit('o arquivo não tem áudio: não há fala para cortar')
    wav, sil, W = transcreve(a.video, trab, a.ruido)
    if not W:
        sys.exit('o whisper não achou fala nenhuma')
    manter = [int(x) for x in a.manter.split(',') if x.strip()]
    rm = marca_cortes(W, manter)
    if a.sem_retomada:
        rm = {k: v for k, v in rm.items() if v != 'retomada'}
    janelas = [tuple(float(x) for x in j.split('-')) for j in a.janela]
    pausa = math.inf if a.natural else a.pausa
    segs = na_grade(segmentos(W, rm, sil, pausa, a.respiro, dur, janelas), fps)
    M, total = mapa(segs)

    pal = []
    for i, w in enumerate(W):
        if i in rm:
            continue
        s, e = M(w['t0']), M(w['t1'])
        if s is None and e is None:
            continue
        s = s if s is not None else e - (w['t1'] - w['t0'])
        e = e if e is not None else s + (w['t1'] - w['t0'])
        pal.append({'i': i, 'text': w['w'], 'start': round(max(0, s), 3), 'end': round(min(total, e), 3)})

    # relatório
    linhas = [f'# Corte de {Path(a.video).name}', '',
              f'- Bruto: {dur:.2f} s · corte: {total:.2f} s ({100 * (1 - total / dur):.0f}% a menos) · {len(segs)} trechos · '
              f'{"pausas mantidas (--natural)" if a.natural else f"pausa > {a.pausa} s vira {a.respiro} s"}', '']
    if rm:
        linhas += ['## O que saiu (índice · motivo · tempo no bruto · palavra)', '',
                   'Confira as retomadas: se alguma era repetição de propósito, rode de novo com `--manter <índices>`.', '']
        grupo = []
        for i in sorted(rm):
            if grupo and (i != grupo[-1] + 1 or rm[i] != rm[grupo[-1]]):
                g0, g1 = grupo[0], grupo[-1]
                linhas.append(f'- {g0}–{g1} · {rm[g0]} · {W[g0]["t0"]:.2f} s · "{" ".join(W[x]["w"] for x in grupo)}"')
                grupo = []
            grupo.append(i)
        if grupo:
            g0, g1 = grupo[0], grupo[-1]
            linhas.append(f'- {g0}–{g1} · {rm[g0]} · {W[g0]["t0"]:.2f} s · "{" ".join(W[x]["w"] for x in grupo)}"')
    else:
        linhas.append('Nenhuma retomada, gaguejo ou hesitação encontrada.')
    linhas += ['', '## Texto que ficou', '', ' '.join(p['text'] for p in pal), '',
               '## Transcrição inteira do bruto (índice:palavra)', '',
               ' '.join(f'{i}:{w["w"]}' for i, w in enumerate(W))]
    (out / 'RELATORIO.md').write_text('\n'.join(linhas) + '\n')
    (out / 'edl.json').write_text(json.dumps({'bruto': str(Path(a.video).resolve()), 'fps': fps, 'segs': segs,
                                              'dur': round(total, 3), 'cortadas': {str(k): v for k, v in sorted(rm.items())}},
                                             ensure_ascii=False, indent=1))
    (out / 'palavras.json').write_text(json.dumps(pal, ensure_ascii=False, indent=0))
    (out / 'legenda.srt').write_text(blocos_srt(pal))

    print(f'{dur:.1f} s → {total:.1f} s · {len(segs)} trechos · {len(rm)} palavras cortadas '
          f'({sum(1 for v in rm.values() if v == "retomada")} de retomada) · relatório: {out / "RELATORIO.md"}')
    if a.plano:
        return
    ext = '.mp4' if tem_video else '.m4a'
    renderiza(a.video, segs, tem_video, out / ('corte' + ext), a.limpar, fps)
    sh(['ffmpeg', '-v', 'error', '-y', '-i', str(out / ('corte' + ext)), '-vn', '-ac', '2', '-ar', '48000', str(out / 'fala.wav')])
    d2 = float(sh(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(out / ('corte' + ext))]).stdout)
    print(f'pronto: {out / ("corte" + ext)} ({d2:.2f} s; esperado {total:.2f})')


if __name__ == '__main__':
    if not shutil.which('whisper-cli'):
        sys.exit('falta o whisper-cli (brew install whisper-cpp)')
    main()
