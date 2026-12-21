#!/usr/bin/env python3
"""Decupagem medida de um vídeo de referência (grátis, tudo no Mac): o que dá para copiar da LINGUAGEM, em número.

  PY=~/velloo-pecas/dez07/voz/.venv/bin/python        (precisa de numpy; o python3 do sistema não tem)
  $PY decupar.py <arquivo-ou-link> -o <pasta>          link do Instagram/TikTok/YouTube/X baixa com yt-dlp
  $PY decupar.py ref.mp4 -o refs/ref --de 3 --ate 21   só um trecho
  $PY decupar.py ref.mp4 -o refs/ref --sem-ocr         pula a leitura de texto (mais rápido)

Mede, por plano: começo, duração, para onde a câmera anda (pan, aproximação, giro, em % do quadro por segundo),
a curva do movimento (entra rápido e assenta, acelera, constante), como o plano SAI (corte seco, chicote com borrão,
flash, pelo preto, troca gradual/morph) e se o corte cai na batida. Texto na tela por OCR do macOS (posição, altura
da letra, quanto tempo fica, se entra palavra a palavra). Trilha: BPM, batidas, pancadas, volume. Cor dominante.

Grava na pasta: REF.md (relatório + o que preencher olhando), info.json (tudo medido, entrada do compara.py),
molde-tempos.json (planos, textos e batidas para montar no mesmo tempo), folha-NN.jpg (2 quadros/s),
quadros/ (meio de cada plano), transicoes/ (cada passagem em 7 quadros). OLHE as imagens: número não substitui olho.
"""
import argparse, difflib, json, math, re, shutil, subprocess, sys, unicodedata
from pathlib import Path

import numpy as np

AQUI = Path(__file__).resolve().parent
sys.path.insert(0, str(AQUI))
import ritmo  # noqa: E402

CACHE = Path.home() / '.cache/velloo-video'
PRE = ''          # recorte (--recorte) aplicado antes de qualquer filtro de vídeo


def sh(cmd, texto=True):
    return subprocess.run(cmd, check=True, capture_output=True, text=texto)


def baixa(url, pasta):
    pasta.mkdir(parents=True, exist_ok=True)
    r = sh(['yt-dlp', '--no-playlist', '-f', 'bv*+ba/b', '--merge-output-format', 'mp4', '-o', str(pasta / '%(id)s.%(ext)s'),
            '--print', 'after_move:filepath', '--no-simulate', url])
    return r.stdout.strip().splitlines()[-1]


def sonda(arq):
    j = json.loads(sh(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,r_frame_rate,width,height',
                       '-of', 'json', arq]).stdout)
    v = next(s for s in j['streams'] if s['codec_type'] == 'video')
    n, d = v['r_frame_rate'].split('/')
    return {'dur': float(j['format']['duration']), 'W': int(v['width']), 'H': int(v['height']),
            'fps': float(n) / float(d), 'audio': any(s['codec_type'] == 'audio' for s in j['streams'])}


def corte_args(de, ate):
    a = []
    if de is not None:
        a += ['-ss', str(de)]
    if ate is not None:
        a += ['-to', str(ate)]
    return a


def quadros_cinza(arq, info, de, ate):
    W, H = info['W'], info['H']
    if H >= W:
        w, h = 180, int(round(180 * H / W / 2)) * 2
    else:
        h, w = 180, int(round(180 * W / H / 2)) * 2
    raw = subprocess.run(['ffmpeg', '-v', 'error', *corte_args(de, ate), '-i', arq, '-vf', f'{PRE}scale={w}:{h},format=gray',
                          '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.uint8).reshape(-1, h, w)


def fase(a, b, jan):
    """Deslocamento do conteúdo de a para b (px), por correlação de fase."""
    A = np.fft.fft2((a - a.mean()) * jan)
    B = np.fft.fft2((b - b.mean()) * jan)
    R = B * np.conj(A)
    R /= np.abs(R) + 1e-9
    r = np.fft.ifft2(R).real
    h, w = r.shape
    py, px = np.unravel_index(int(np.argmax(r)), r.shape)

    def sub(c, m, n):
        return 0.5 * (m - n) / (m - 2 * c + n) if (m - 2 * c + n) != 0 else 0.0
    dy = py + sub(r[py, px], r[(py - 1) % h, px], r[(py + 1) % h, px])
    dx = px + sub(r[py, px], r[py, (px - 1) % w], r[py, (px + 1) % w])
    if dy > h / 2:
        dy -= h
    if dx > w / 2:
        dx -= w
    return dx, dy, float(r.max())


BASE = 4          # câmera robusta: compara o quadro i com o i−4 (deriva e empurrão lentos somem no erro de subpixel de 1 quadro)


def ladrilhos(h, w):
    lin, col = (4, 3) if h >= w else (3, 4)
    th, tw = h // lin, w // col
    jan = np.outer(np.hanning(th), np.hanning(tw))
    return [(slice(r * th, (r + 1) * th), slice(c * tw, (c + 1) * tw), (c + 0.5) * tw - w / 2, (r + 0.5) * th - h / 2)
            for r in range(lin) for c in range(col)], jan


def camera_robusta(a, b, L, jan, lim=0.3):
    """Câmera entre dois quadros (translação + zoom + giro), lida só nos ladrilhos que ANDAM JUNTOS: vence o movimento que a
    maioria dos ladrilhos com textura segue. Título parado em cima da imagem, faixa preta e canto liso ficam de fora; na média
    dos quatro quadrantes eles entravam como "parado" e a câmera de um vídeo com título fixo saía com um quinto da força real.
    Devolve (dx, dy, zoom, giro, v_dentro, parte_dentro) ou None quando não dá para ler. Os dois últimos são o que se mexe
    DENTRO do quadro sem ser a câmera (gente correndo, objeto vindo para a lente, tela que anima): deslocamento mediano em px
    dos ladrilhos que andam de outro jeito, e que parte dos ladrilhos com textura eles são."""
    ds = []
    for sy, sx, cx, cy in L:
        ta, tb = a[sy, sx], b[sy, sx]
        if ta.std() < 4 and tb.std() < 4:                          # liso (preto, céu): correlação de fase ali é ruído
            continue
        dx, dy, c = fase(ta, tb, jan)
        if c > 0.04:
            ds.append((dx, dy, cx, cy))
    if len(ds) < 4:
        return None
    D = np.array(ds, dtype=np.float64)

    def residuo(p):
        return np.hypot(D[:, 0] - (p[0] + p[2] * D[:, 2] - p[3] * D[:, 3]), D[:, 1] - (p[1] + p[2] * D[:, 3] + p[3] * D[:, 2]))

    def ajusta(idx):
        A = np.array([r for i in idx for r in ((1, 0, D[i, 2], -D[i, 3]), (0, 1, D[i, 3], D[i, 2]))])
        y = np.array([v for i in idx for v in (D[i, 0], D[i, 1])])
        return np.linalg.lstsq(A, y, rcond=None)[0]

    melhor = None
    for i in range(len(ds)):                                       # consenso: cada par de ladrilhos propõe uma câmera
        for j in range(i + 1, len(ds)):
            p = ajusta((i, j))
            r = residuo(p)
            dentro = r <= lim
            nota = (int(dentro.sum()), -float(r[dentro].sum()))
            if melhor is None or nota > melhor[0]:
                melhor = (nota, dentro)
    dentro = melhor[1]
    if dentro.sum() < max(3, 0.4 * len(ds)):
        return None
    p = ajusta([i for i in range(len(ds)) if dentro[i]])
    anda = np.hypot(D[:, 0], D[:, 1])
    outro = (residuo(p) > 2 * lim) & (anda > 0.6)                  # anda, e não é com a câmera (título parado não entra: não anda)
    v = float(np.median(anda[outro])) if outro.any() else 0.0
    return float(p[0]), float(p[1]), float(p[2]), float(p[3]), v, float(outro.sum()) / len(ds)


def metricas(F):
    n, h, w = F.shape
    LAD, janl = ladrilhos(h, w)
    jan = np.outer(np.hanning(h // 2), np.hanning(w // 2))
    janc = np.outer(np.hanning(h), np.hanning(w))
    quad = [(slice(0, h // 2), slice(0, w // 2), -w / 4, -h / 4), (slice(0, h // 2), slice(w // 2, w // 2 * 2), w / 4, -h / 4),
            (slice(h // 2, h // 2 * 2), slice(0, w // 2), -w / 4, h / 4), (slice(h // 2, h // 2 * 2), slice(w // 2, w // 2 * 2), w / 4, h / 4)]
    M = {k: np.zeros(n) for k in ('luma', 'dif', 'hist', 'nitidez', 'dx', 'dy', 'zoom', 'giro', 'conf', 'dxr', 'dyr', 'zoomr', 'giror', 'okr',
                                  'dentro', 'dentrop')}
    hists = np.zeros((n, 32))
    prev = None
    for i in range(n):
        f = F[i].astype(np.float32)
        M['luma'][i] = f.mean()
        hh = np.histogram(f, 32, (0, 256))[0].astype(np.float64)
        hists[i] = hh / hh.sum()
        lap = 4 * f[1:-1, 1:-1] - f[:-2, 1:-1] - f[2:, 1:-1] - f[1:-1, :-2] - f[1:-1, 2:]
        M['nitidez'][i] = lap.var()
        if prev is not None:
            M['dif'][i] = np.abs(f - prev).mean()
            M['hist'][i] = 0.5 * np.abs(hists[i] - hists[i - 1]).sum()
            if M['hist'][i] < 0.3:                                 # dentro do plano: movimento de câmera
                ds = []
                for sy, sx, cx, cy in quad:
                    dx, dy, c = fase(prev[sy, sx], f[sy, sx], jan)
                    ds.append((dx, dy, cx, cy, c))
                gx, gy, gc = fase(prev, f, janc)
                M['dx'][i], M['dy'][i], M['conf'][i] = gx, gy, gc
                M['zoom'][i] = np.mean([(dx * cx + dy * cy) / (cx * cx + cy * cy) for dx, dy, cx, cy, _ in ds])
                M['giro'][i] = np.mean([(cx * dy - cy * dx) / (cx * cx + cy * cy) for dx, dy, cx, cy, _ in ds])
                k = BASE if i >= BASE and float(M['hist'][i - BASE + 1:i].max(initial=0.0)) < 0.3 else 1   # sem corte no intervalo
                cr = camera_robusta(F[i - k].astype(np.float32), f, LAD, janl)
                if cr is None and k > 1:
                    k, cr = 1, camera_robusta(prev, f, LAD, janl)
                if cr is not None:
                    M['dxr'][i], M['dyr'][i], M['zoomr'][i], M['giror'][i], M['okr'][i] = cr[0] / k, cr[1] / k, cr[2] / k, cr[3] / k, 1
                    M['dentro'][i], M['dentrop'][i] = cr[4] / k, cr[5]
        prev = f
    return M, hists


def acha_cortes(M, fps):
    n, dif, hd = len(M['dif']), M['dif'], M['hist']
    cand = []
    for i in range(1, n):
        viz = np.concatenate([dif[max(1, i - 15):i], dif[i + 1:i + 16]])
        med = float(np.median(viz)) if len(viz) else 0.0
        if (hd[i] > 0.28 and dif[i] > max(8.0, 3 * med)) or hd[i] > 0.55 or (dif[i] > max(25.0, 5 * med)):
            cand.append(i)
    cortes = []
    for i in cand:                                                   # um corte por vizinhança (o maior)
        if cortes and i - cortes[-1] < 4:
            if dif[i] > dif[cortes[-1]]:
                cortes[-1] = i
            continue
        cortes.append(i)
    return cortes


def acha_graduais(F, M, cortes, fps):
    """Trocas sem corte: fusão, morph, zoom que atravessa, cortina, empurra. Mede quanto o CONTEÚDO mudou em relação
    a ~0,33 s antes, na imagem reduzida (tremor de câmera na mão quase não conta); os picos viram passagens."""
    n = F.shape[0]
    k = max(4, int(round(fps / 3)))
    h, w = F.shape[1] // 6 * 6, F.shape[2] // 6 * 6
    P = F[:, :h, :w].reshape(n, h // 6, 6, w // 6, 6).mean(axis=(2, 4)).astype(np.float32)
    d = np.zeros(n)
    for i in range(k, n):
        d[i] = np.abs(P[i] - P[i - k]).mean()
    for c in cortes:                                                  # o próprio corte não é passagem gradual
        d[max(0, c - 2):min(n, c + k + 2)] = 0
    lim = max(7.0, 2.2 * float(np.median(d[k:])) if n > k else 7.0)
    dist = int(fps * 0.6)
    picos, ult = [], -10 ** 9
    ordem = [i for i in range(1, n - 1) if d[i] > lim and d[i] >= d[i - 1] and d[i] >= d[i + 1]]
    for i in sorted(ordem, key=lambda x: -d[x]):
        if all(abs(i - p) >= dist for p in picos):
            picos.append(i)
    regioes = []
    for i in sorted(picos):
        a, b = i, i
        while a > 0 and d[a - 1] > lim * 0.5:
            a -= 1
        while b + 1 < n and d[b + 1] > lim * 0.5:
            b += 1
        regioes.append((max(0, a - k), b))
    return regioes


def tipo_corte(i, M, fps):
    n = len(M['luma'])
    L, S = M['luma'], M['nitidez']
    viz = [x for x in list(range(i - 7, i - 2)) + list(range(i + 3, i + 8)) if 0 <= x < n]
    perto = [x for x in range(i - 2, i + 3) if 0 <= x < n]
    base_l = float(np.median(L[viz])) if viz else float(L[i])
    if perto and L[perto].max() - base_l > 45:
        return 'flash'
    if perto and L[perto].min() < 18 and base_l > 40:
        return 'pelo preto'
    base_s = float(np.median(S[viz])) if viz else float(S[i])
    mov = [math.hypot(M['dx'][x], M['dy'][x]) for x in range(max(1, i - 4), min(n, i + 4)) if x != i]
    if perto and base_s > 0 and S[perto].min() < 0.4 * base_s and mov and max(mov) > 3:
        return 'chicote (borrão)'
    antes = [x for x in range(max(1, i - 5), i)]
    depois = [x for x in range(i + 1, min(n, i + 6))]
    if antes and depois:
        va = np.array([np.mean(M['dx'][antes]), np.mean(M['dy'][antes])])
        vd = np.array([np.mean(M['dx'][depois]), np.mean(M['dy'][depois])])
        if np.linalg.norm(va) > 1.5 and np.linalg.norm(vd) > 1.5 and np.dot(va, vd) / (np.linalg.norm(va) * np.linalg.norm(vd)) > 0.7:
            return 'seco em movimento (mesma direção)'
    return 'seco'


def tipo_gradual(a, b, M):
    L, S = M['luma'], M['nitidez']
    fx = slice(a, b + 1)
    lmin, lmax = float(L[fx].min()), float(L[fx].max())
    ext = [float(L[max(0, a - 3)]), float(L[min(len(L) - 1, b + 3)])]
    ok = M['conf'][fx] > 0.05
    z = float(np.median(M['zoom'][fx][ok])) if ok.sum() >= 2 else 0.0
    mov = float(np.median(np.hypot(M['dx'][fx], M['dy'][fx])[ok])) if ok.sum() >= 2 else 0.0
    viz = np.concatenate([S[max(0, a - 8):a], S[b + 1:b + 9]])
    sbase = float(np.median(viz)) if len(viz) else float(S[a])
    borrou = sbase > 0 and float(S[fx].min()) < 0.45 * sbase
    if lmin < 18 and min(ext) > 35:
        return 'fade pelo preto'
    if lmax > 230 and max(ext) < 200:
        return 'fade pelo branco'
    if borrou and mov > 3:
        return 'chicote (borrão)'
    if abs(z) > 0.006:
        return 'zoom que atravessa' + (' (entra)' if z > 0 else ' (sai)')
    if mov > 2.5:
        return 'empurra/desliza'
    if borrou:
        return 'desfoca e troca'
    return 'passagem contínua (morph/fusão/zoom: ver a tira)'


def descreve_camera(M, a, b, fps, w):
    fx = slice(a + 1, b)
    if b - a < 3:
        return {'texto': 'curto demais', 'pan_x': 0, 'pan_y': 0, 'zoom': 0, 'giro': 0, 'dentro': 0, 'dentro_area': 0}
    ok = M['conf'][fx] > 0.05
    rob = M['okr'][fx] > 0
    dv = dp = 0.0
    if rob.sum() >= 2:                                                # o que se mexe DENTRO do quadro sem ser a câmera
        dp = float(np.mean(M['dentrop'][fx][rob])) * 100              # % dos ladrilhos com textura, na média do plano
        com = M['dentro'][fx][rob]
        dv = float(np.median(com[com > 0])) / w * fps * 100 if (com > 0).sum() >= max(2, 0.3 * rob.sum()) else 0.0   # % da largura por s
    if rob.sum() >= max(2, 0.5 * (b - a - 1)):                        # leitura robusta (ladrilhos em consenso) na maior parte do plano
        ok, kx, ky, kz, kg = rob, 'dxr', 'dyr', 'zoomr', 'giror'
    else:
        kx, ky, kz, kg = 'dx', 'dy', 'zoom', 'giro'
    if ok.sum() < 2:
        return {'texto': 'sem leitura (muda o quadro todo)', 'pan_x': 0, 'pan_y': 0, 'zoom': 0, 'giro': 0, 'dentro': 0, 'dentro_area': 0}
    px = -float(np.median(M[kx][fx][ok])) / w * fps * 100             # câmera = contrário do conteúdo; % da largura por s
    py = -float(np.median(M[ky][fx][ok])) / w * fps * 100
    z = float(np.median(M[kz][fx][ok])) * fps * 100                   # % de escala por s (+ aproxima)
    g = float(np.degrees(np.median(M[kg][fx][ok]))) * fps
    partes = []
    if abs(z) >= 0.8:
        partes.append(f'{"aproxima" if z > 0 else "afasta"} {abs(z):.1f}%/s')
    if abs(px) >= 1.5:
        partes.append(f'anda p/ {"direita" if px > 0 else "esquerda"} {abs(px):.0f}%/s')
    if abs(py) >= 1.5:
        partes.append(f'{"desce" if py > 0 else "sobe"} {abs(py):.0f}%/s')
    if abs(g) >= 1:
        partes.append(f'gira {g:+.0f}°/s')
    if not partes:
        energia = float(np.median(M['dif'][fx]))
        partes.append('parada' if energia < 0.4 else 'deriva leve / algo anima dentro')
    if dv >= 3 and dp >= 12:
        partes.append(f'dentro do quadro algo se move a {dv:.0f}%/s ({dp:.0f}% da imagem)')
    return {'texto': ', '.join(partes), 'pan_x': round(px, 1), 'pan_y': round(py, 1), 'zoom': round(z, 2), 'giro': round(g, 1),
            'dentro': round(dv, 1), 'dentro_area': round(dp)}


def curva(M, a, b):
    e = M['dif'][a + 1:b]
    if len(e) < 6 or e.max() < 0.6:
        return 'quase parada'
    t = len(e) // 3
    i1, i2, i3 = e[:t].mean(), e[t:2 * t].mean(), e[2 * t:].mean()
    if i1 > 1.8 * i3 and i1 >= i2:
        return 'entra rápido e assenta (ease-out)'
    if i3 > 1.8 * i1 and i3 >= i2:
        return 'acelera para sair (ease-in)'
    if i2 > 1.4 * max(i1, i3):
        return 'pico no meio (ease-in-out)'
    return 'constante'


def parado(M, fps, lim=0.25):
    d = M['dif'][1:]
    p = d < lim
    trechos, i = [], 0
    while i < len(p):
        if p[i]:
            j = i
            while j + 1 < len(p) and p[j + 1]:
                j += 1
            if (j - i + 1) / fps >= 0.5:
                trechos.append((round((i + 1) / fps, 2), round((j + 2) / fps, 2)))
            i = j + 1
        else:
            i += 1
    return round(100 * float(p.mean()), 1) if len(p) else 0.0, trechos


def norm(s):
    s = unicodedata.normalize('NFD', s.lower())
    return re.sub(r'\s+', ' ', re.sub(r'[^a-z0-9 ]', '', ''.join(c for c in s if unicodedata.category(c)[0] != 'M'))).strip()


def ocr(arq, info, de, ate, pasta, taxa):
    binario = CACHE / 'ocr'
    fonte = AQUI / 'ocr.swift'
    if not binario.exists() or binario.stat().st_mtime < fonte.stat().st_mtime:
        CACHE.mkdir(parents=True, exist_ok=True)
        sh(['swiftc', '-O', str(fonte), '-o', str(binario)])
    tmp = pasta / '.ocr'
    shutil.rmtree(tmp, ignore_errors=True)
    tmp.mkdir()
    lado = 'scale=720:-2' if info['H'] >= info['W'] else 'scale=-2:720'
    sh(['ffmpeg', '-v', 'error', *corte_args(de, ate), '-i', arq, '-vf', f'{PRE}fps={taxa},{lado}', '-q:v', '3', str(tmp / '%05d.jpg')])
    fotos = sorted(tmp.glob('*.jpg'))
    res = []
    for k in range(0, len(fotos), 60):
        res += json.loads(sh([str(binario), *map(str, fotos[k:k + 60])]).stdout or '[]')
    shutil.rmtree(tmp, ignore_errors=True)
    amostras = []
    for r in res:
        k = int(Path(r['f']).stem) - 1
        amostras.append((k / taxa, r['itens']))
    return amostras


def eventos_texto(amostras, info, taxa):
    esc = 1080 / info['W']                                          # medidas no quadro de 1080 de largura (o nosso)
    ativos, fechados = [], []
    for t, itens in amostras:
        vistos = set()
        for it in itens:
            if it['c'] < 0.5 or not norm(it['t']):
                continue
            yc, xc = it['y'] + it['h'] / 2, it['x'] + it['w'] / 2
            alt = it['h'] * info['H'] * esc
            nt = norm(it['t'])
            melhor = None
            for e in ativos:
                if id(e) in vistos or abs(e['yc'] - yc) > 0.045 or t - e['ult'] > 1.6 / taxa:
                    continue
                if nt == e['ultimo'] or nt.startswith(e['ultimo']) or e['ultimo'].startswith(nt) or \
                        difflib.SequenceMatcher(None, nt, e['ultimo']).ratio() > 0.75:
                    melhor = e
                    break
            if melhor is None:
                melhor = {'ini': t, 'yc': yc, 'xc': xc, 'ultimo': nt, 'textos': [], 'alt': [], 'cresceu': False, 'larg': []}
                ativos.append(melhor)
            elif len(nt) > len(melhor['ultimo']) and nt.startswith(melhor['ultimo']):
                melhor['cresceu'] = True
            melhor['ult'] = t
            melhor['ultimo'] = nt
            melhor['textos'].append(it['t'])
            melhor['alt'].append(alt)
            melhor['larg'].append(it['w'] * 1080)
            vistos.add(id(melhor))
        for e in list(ativos):
            if t - e.get('ult', t) > 1.6 / taxa:
                fechados.append(e)
                ativos.remove(e)
    fechados += ativos
    out = []
    for e in fechados:
        txt = max(e['textos'], key=len)
        fim = e['ult'] + 1 / taxa
        pal = len(txt.split())
        out.append({'ini': round(e['ini'], 2), 'fim': round(fim, 2), 'dur': round(fim - e['ini'], 2), 'texto': txt,
                    'y_px': round(e['yc'] * 1080 * info['H'] / info['W']), 'x_px': round(e['xc'] * 1080),
                    'altura_px': round(float(np.median(e['alt']))), 'largura_px': round(float(max(e['larg']))),
                    'palavras': pal, 'pal_por_s': round(pal / max(0.1, fim - e['ini']), 1),
                    'entra': 'cresce (palavra a palavra ou digitado)' if e['cresceu'] else 'de uma vez'})
    out.sort(key=lambda x: x['ini'])
    return junta_pedacos(out)


def junta_pedacos(ev):
    """Texto animado (palavra a palavra, letra a letra, desfocando) vira vários pedaços no OCR. Junta os pedaços da
    mesma frase: mesma altura no quadro, colados no tempo e com palavras em comum (ou um contido no outro)."""
    mudou = True
    while mudou:
        mudou = False
        ev.sort(key=lambda x: x['ini'])
        for i in range(len(ev)):
            for j in range(i + 1, len(ev)):
                a, b = ev[i], ev[j]
                if b['ini'] - a['fim'] > 0.3:
                    break
                pa, pb = set(norm(a['texto']).split()), set(norm(b['texto']).split())
                na, nb = norm(a['texto']).replace(' ', ''), norm(b['texto']).replace(' ', '')
                if abs(a['y_px'] - b['y_px']) <= 60 and (pa & pb or na in nb or nb in na):
                    longo = a if len(a['texto']) >= len(b['texto']) else b
                    fim = max(a['fim'], b['fim'])
                    pal = len(longo['texto'].split())
                    a.update({'fim': fim, 'dur': round(fim - a['ini'], 2), 'texto': longo['texto'], 'altura_px': max(a['altura_px'], b['altura_px']),
                              'largura_px': max(a['largura_px'], b['largura_px']), 'palavras': pal, 'pal_por_s': round(pal / max(0.1, fim - a['ini']), 1),
                              'entra': 'cresce (palavra a palavra ou digitado)' if (len(b['texto']) > len(a['texto']) and b['ini'] > a['ini'])
                              or a['entra'] != 'de uma vez' or b['entra'] != 'de uma vez' else 'de uma vez'})
                    del ev[j]
                    mudou = True
                    break
            if mudou:
                break
    return ev


def paleta(arq, info, de, ate):
    raw = subprocess.run(['ffmpeg', '-v', 'error', *corte_args(de, ate), '-i', arq, '-vf', f'{PRE}fps=2,scale=48:-2', '-f', 'rawvideo',
                          '-pix_fmt', 'rgb24', '-'], capture_output=True, check=True).stdout
    px = np.frombuffer(raw, dtype=np.uint8).reshape(-1, 3).astype(np.int32)
    q = px // 43
    chave = q[:, 0] * 36 + q[:, 1] * 6 + q[:, 2]
    cont = np.bincount(chave, minlength=216)
    top = np.argsort(cont)[::-1][:6]
    cores = []
    for c in top:
        if cont[c] == 0:
            continue
        m = px[chave == c].mean(axis=0)
        cores.append({'hex': '#%02X%02X%02X' % tuple(int(v) for v in m), 'parte': round(100 * cont[c] / len(px), 1)})
    mx, mn = px.max(axis=1), px.min(axis=1)
    sat = float(np.mean(np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)))
    luma = float(np.mean(0.2126 * px[:, 0] + 0.7152 * px[:, 1] + 0.0722 * px[:, 2]))
    return {'cores': cores, 'luma_media': round(luma), 'saturacao_media': round(sat, 2),
            'leitura': ('escuro' if luma < 80 else 'claro' if luma > 170 else 'médio') + ', ' +
                       ('quase P&B' if sat < 0.12 else 'pouca cor' if sat < 0.3 else 'colorido')}


def volume(arq, de, ate):
    err = subprocess.run(['ffmpeg', '-nostats', *corte_args(de, ate), '-i', arq, '-vn', '-af', 'ebur128=peak=true', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    i = re.findall(r'I:\s+(-?[\d.]+) LUFS', err)
    p = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', err)
    lra = re.findall(r'LRA:\s+([\d.]+) LU', err)
    return {'lufs': float(i[-1]) if i else None, 'pico_dbtp': float(p[-1]) if p else None, 'lra': float(lra[-1]) if lra else None}


def imagens(arq, info, de, ate, pasta, planos, trocas):
    for p in pasta.glob('folha-*.jpg'):
        p.unlink()
    lado = 'scale=216:-2' if info['H'] >= info['W'] else 'scale=-2:216'
    sh(['ffmpeg', '-v', 'error', *corte_args(de, ate), '-i', arq, '-vf', f'{PRE}fps=2,{lado},tile=6x6', str(pasta / 'folha-%02d.jpg')])
    off = de or 0
    for sub in ('quadros', 'transicoes'):
        shutil.rmtree(pasta / sub, ignore_errors=True)
        (pasta / sub).mkdir()
    lado2 = 'scale=540:-2' if info['H'] >= info['W'] else 'scale=-2:540'
    for p in planos[:60]:
        t = off + (p['ini'] + p['fim']) / 2
        sh(['ffmpeg', '-v', 'error', '-ss', f'{t:.3f}', '-i', arq, '-frames:v', '1', '-vf', PRE + lado2, '-q:v', '3',
            str(pasta / 'quadros' / f'plano-{p["i"]:02d}-{p["ini"]:06.2f}s.jpg')])
    lado3 = 'scale=200:-2' if info['H'] >= info['W'] else 'scale=-2:200'
    for k, tr in enumerate(trocas[:50]):
        if tr['gradual']:                                            # a passagem inteira, em 7 quadros
            t0 = max(0.0, off + tr['ini'] - 0.1)
            taxa = 6 / max(0.4, tr['fim'] - tr['ini'] + 0.2)
        else:
            t0, taxa = max(0.0, off + tr['t'] - 0.2), 15
        sh(['ffmpeg', '-v', 'error', '-ss', f'{t0:.3f}', '-i', arq, '-vf', f'{PRE}fps={taxa:.3f},{lado3},tile=7x1', '-frames:v', '1', '-q:v', '3',
            str(pasta / 'transicoes' / f'{k + 1:02d}-{tr["t"]:06.2f}s-{re.sub(r"[^a-z]+", "-", norm(tr["tipo"]))}.jpg')])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('fonte')
    ap.add_argument('-o', '--saida', required=True)
    ap.add_argument('--de', type=float)
    ap.add_argument('--ate', type=float)
    ap.add_argument('--sem-ocr', action='store_true')
    ap.add_argument('--ocr-qps', type=float, default=4, help='quadros por segundo lidos pelo OCR (padrão 4)')
    ap.add_argument('--recorte', help='mede só esta área, em frações do quadro: x,y,larg,alt (ex.: 0.03,0.43,0.94,0.33). '
                    'Para referência filmada de uma tela (celular filmando monitor)')
    a = ap.parse_args()
    global PRE
    pasta = Path(a.saida).expanduser().resolve()
    pasta.mkdir(parents=True, exist_ok=True)
    arq = a.fonte
    if re.match(r'https?://', arq):
        print('baixando com yt-dlp…', flush=True)
        arq = baixa(arq, pasta / 'video')
    info = sonda(arq)
    if a.recorte:
        x, y, cw, ch = (float(v) for v in a.recorte.split(','))
        PRE = f'crop=iw*{cw}:ih*{ch}:iw*{x}:ih*{y},'
        info['W'], info['H'] = int(info['W'] * cw) // 2 * 2, int(info['H'] * ch) // 2 * 2
    fps = info['fps']
    if (a.ate or info['dur']) - (a.de or 0) > 240:
        print('aviso: mais de 4 min; use --de/--ate num trecho', file=sys.stderr)
    print('lendo quadros…', flush=True)
    F = quadros_cinza(arq, info, a.de, a.ate)
    M, hists = metricas(F)
    n, w = F.shape[0], F.shape[2]
    dur = n / fps
    cortes = acha_cortes(M, fps)
    graduais = acha_graduais(F, M, cortes, fps)

    print('ouvindo a trilha…', flush=True)
    som = ritmo.analisa(arq, a.de, a.ate) if info['audio'] else {'tem_som': False}
    bt = som.get('batidas', []) if som.get('tem_som') else []
    vol = volume(arq, a.de, a.ate) if som.get('tem_som') else {}

    trocas = [{'q': c, 't': round(c / fps, 3), 'tipo': tipo_corte(c, M, fps), 'gradual': False} for c in cortes]
    for g0, g1 in graduais:
        trocas.append({'q': (g0 + g1) // 2, 't': round((g0 + g1) / 2 / fps, 3), 'tipo': tipo_gradual(g0, g1, M), 'gradual': True,
                       'dur': round((g1 - g0) / fps, 2), 'ini': round(g0 / fps, 3), 'fim': round(g1 / fps, 3)})
    trocas.sort(key=lambda x: x['q'])
    unicas = []                                                      # uma troca por vizinhança de 0,3 s (corte seco vence)
    for tr in trocas:
        if unicas and tr['q'] - unicas[-1]['q'] < fps * 0.3:
            if unicas[-1]['gradual'] and not tr['gradual']:
                unicas[-1] = tr
            continue
        unicas.append(tr)
    trocas = unicas
    for tr in trocas:
        tr['batida'] = ritmo.perto_da_batida(tr['t'], bt) if bt else None

    limites = [0] + [tr['q'] for tr in trocas] + [n]
    planos = []
    for k in range(len(limites) - 1):
        q0, q1 = limites[k], limites[k + 1]
        if q1 - q0 < 1:
            continue
        cam = descreve_camera(M, q0, q1, fps, w)
        planos.append({'i': len(planos) + 1, 'ini': round(q0 / fps, 3), 'fim': round(q1 / fps, 3), 'dur': round((q1 - q0) / fps, 3),
                       'camera': cam['texto'], 'mov': cam, 'curva': curva(M, q0, q1),
                       'sai_por': trocas[k]['tipo'] if k < len(trocas) else 'fim',
                       'na_batida': trocas[k - 1]['batida'] if k > 0 else None})
    p_parado, trechos_parados = parado(M, fps)

    textos, interface = [], 0
    if not a.sem_ocr:
        print('lendo o texto da tela (OCR do macOS)…', flush=True)
        todos = eventos_texto(ocr(arq, info, a.de, a.ate, pasta, a.ocr_qps), info, a.ocr_qps)
        H1080 = 1080 * info['H'] / info['W']
        for e in todos:
            if e['altura_px'] >= 28 and e['dur'] >= 0.25:              # 28 px no quadro de 1080: letra de vídeo, não de interface
                textos.append(e)
            else:
                interface += 1
        for p in planos:
            p['texto'] = ' / '.join(e['texto'] for e in textos if e['ini'] < p['fim'] and e['fim'] > p['ini'])[:120]
    cor = paleta(arq, info, a.de, a.ate)
    print('tirando quadros…', flush=True)
    imagens(arq, info, a.de, a.ate, pasta, planos, trocas)

    durs = np.array([p['dur'] for p in planos])
    por5 = [sum(1 for tr in trocas if k * 5 <= tr['t'] < (k + 1) * 5) for k in range(int(math.ceil(dur / 5)))]
    tipos = {}
    for tr in trocas:
        tipos[tr['tipo']] = tipos.get(tr['tipo'], 0) + 1
    secos = [tr for tr in trocas if not tr['gradual']]
    na_b = sum(1 for tr in secos if tr['batida'] == 'batida')
    na_m = sum(1 for tr in secos if tr['batida'] == 'meia')

    resumo = {'fonte': a.fonte, 'arquivo': str(Path(arq).resolve()), 'trecho': [a.de, a.ate], 'dur': round(dur, 2), 'W': info['W'],
              'H': info['H'], 'fps': round(fps, 3), 'planos': planos, 'trocas': trocas, 'por5s': por5,
              'plano_medio': round(float(durs.mean()), 2), 'plano_mediana': round(float(np.median(durs)), 2),
              'plano_min': round(float(durs.min()), 2), 'plano_max': round(float(durs.max()), 2), 'tipos_troca': tipos,
              'parado_pct': p_parado, 'trechos_parados': trechos_parados, 'textos': textos, 'textos_interface': interface,
              'cor': cor, 'som': {**som, **vol}, 'cortes_na_batida_pct': round(100 * na_b / len(secos)) if secos and bt else None,
              'cortes_na_meia_pct': round(100 * na_m / len(secos)) if secos and bt else None}
    (pasta / 'info.json').write_text(json.dumps(resumo, ensure_ascii=False, indent=1))
    (pasta / 'molde-tempos.json').write_text(json.dumps({
        'dur': resumo['dur'], 'bpm': som.get('bpm'), 'batidas': bt,
        'planos': [{k: p[k] for k in ('i', 'ini', 'fim', 'dur', 'camera', 'curva', 'sai_por')} for p in planos],
        'textos': [{k: e[k] for k in ('ini', 'fim', 'texto', 'y_px', 'altura_px', 'entra')} for e in textos],
        'pancadas': som.get('pancadas', [])}, ensure_ascii=False, indent=1))
    escreve_ref(pasta, resumo)
    print(f'{len(planos)} planos · plano médio {resumo["plano_medio"]} s · {len(textos)} textos · '
          f'BPM {som.get("bpm")} · relatório {pasta / "REF.md"}')


def escreve_ref(pasta, r):
    L = [f'# Decupagem: {Path(r["arquivo"]).name}', '',
         f'Fonte: {r["fonte"]} · {r["dur"]} s analisados · {r["W"]}×{r["H"]} · {r["fps"]:g} qps'
         + (f' · trecho {r["trecho"][0]}–{r["trecho"][1]} s' if any(x is not None for x in r['trecho']) else ''), '',
         '> Números medidos por `decupar.py`. A seção "Leitura" e a "Receita" se preenchem OLHANDO as imagens', '> (folhas, quadros, transições).', '',
         '## Ritmo', '',
         f'- {len(r["planos"])} planos · plano médio {r["plano_medio"]} s (mediana {r["plano_mediana"]}; menor {r["plano_min"]}; maior {r["plano_max"]})',
         f'- Trocas por 5 s: {" · ".join(str(x) for x in r["por5s"])} (onde o número sobe, o ritmo acelera)',
         f'- Tipos de troca: ' + (', '.join(f'{k} {v}' for k, v in sorted(r['tipos_troca'].items(), key=lambda x: -x[1])) or 'nenhuma (plano único)'),
         f'- Tempo quase parado: {r["parado_pct"]}%' + (' · trechos ≥ 0,5 s: ' + ', '.join(f'{a}–{b}' for a, b in r['trechos_parados'][:12]) if r['trechos_parados'] else ''),
         ]
    s = r['som']
    if s.get('tem_som'):
        L.append(f'- Trilha: ~{s.get("bpm")} BPM (regularidade {s.get("confianca")}: ≥ 0,01 tem pulso, ≥ 0,1 forte) · '
                 f'{r["cortes_na_batida_pct"]}% dos cortes secos na batida, {r["cortes_na_meia_pct"]}% na meia batida'
                 if r['cortes_na_batida_pct'] is not None else f'- Trilha: sem pulso claro (confiança {s.get("confianca")})')
        L.append(f'- Volume: {s.get("lufs")} LUFS integrado · pico {s.get("pico_dbtp")} dBTP · LRA {s.get("lra")} · '
                 f'{len(s.get("pancadas", []))} pancadas fortes (efeitos/batidas): ' + ', '.join(f'{t:.2f}' for t in s.get('pancadas', [])[:30]))
    else:
        L.append('- Sem áudio.')
    L += ['', '## Planos', '', '| # | início | dur | câmera | curva | sai por | corte na batida | texto na tela |', '|---|---|---|---|---|---|---|---|']
    for p in r['planos']:
        L.append(f'| {p["i"]} | {p["ini"]:.2f} | {p["dur"]:.2f} | {p["camera"]} | {p["curva"]} | {p["sai_por"]} | '
                 f'{p["na_batida"] or "—"} | {p.get("texto", "")} |')
    if r['textos']:
        alts = [e['altura_px'] for e in r['textos']]
        ys = [e['y_px'] for e in r['textos']]
        durs = [e['dur'] for e in r['textos']]
        L += ['', '## Texto na tela (letra grande; medidas no quadro de 1080 de largura)', '',
              f'- {len(r["textos"])} blocos · altura da linha mediana {int(np.median(alts))} px · y mediano {int(np.median(ys))} px · '
              f'tempo na tela mediano {np.median(durs):.2f} s · {sum(1 for e in r["textos"] if e["entra"] != "de uma vez")} entram crescendo · '
              f'{r["textos_interface"]} textos pequenos (interface) fora da tabela', '',
              '| início | fim | dur | texto | y | altura | largura | entra | pal/s |', '|---|---|---|---|---|---|---|---|---|']
        for e in r['textos']:
            L.append(f'| {e["ini"]:.2f} | {e["fim"]:.2f} | {e["dur"]:.2f} | {e["texto"]} | {e["y_px"]} | {e["altura_px"]} | {e["largura_px"]} | {e["entra"]} | {e["pal_por_s"]} |')
    c = r['cor']
    L += ['', '## Cor', '', f'- {c["leitura"]} (luz média {c["luma_media"]}/255, saturação {c["saturacao_media"]})',
          '- Dominantes: ' + ' · '.join(f'{x["hex"]} {x["parte"]}%' for x in c['cores']),
          '', '## Imagens (olhar TODAS antes de desenhar)', '',
          '- `folha-*.jpg`: 2 quadros por segundo, 36 por folha (6×6), da esquerda para a direita',
          '- `quadros/plano-NN-<início>.jpg`: o meio de cada plano',
          '- `transicoes/NN-<tempo>-<tipo>.jpg`: cada troca em 7 quadros (corte seco: −0,2 a +0,2 s; gradual: a passagem inteira)',
          '', '## Leitura (preencher olhando)', '',
          '- Estrutura: gancho (o que acontece nos 2 primeiros segundos), desenvolvimento, fecho:',
          '- Tipografia: família parecida, peso, caixa, tracking, como entra e sai:',
          '- Profundidade e camadas (quantas, o que fica na frente, desfoque de fundo):',
          '- Acabamento (grão, brilho, vinheta, borrão de movimento, sombra):',
          '- O que o José/Leo disse que gostou → o MECANISMO que vamos copiar:',
          '- O que NÃO vamos copiar: marca, logo, fonte própria deles, imagens, música, texto, rostos.',
          '', '## Receita Velloo (preencher; uma linha por plano da referência, mesmo tempo)', '',
          '| plano | início | dur | na referência | no Velloo (tela real / objeto) | como (helper do kit, curva, som) |',
          '|---|---|---|---|---|---|']
    for p in r['planos']:
        L.append(f'| {p["i"]} | {p["ini"]:.2f} | {p["dur"]:.2f} | {p["camera"]}; {p["curva"]}; sai por {p["sai_por"]} |  |  |')
    (pasta / 'REF.md').write_text('\n'.join(L) + '\n')


if __name__ == '__main__':
    main()
