"""Batida de uma trilha, só com numpy (sem librosa): BPM, onde cai cada batida e as pancadas fortes.

Usado por decupar.py (ritmo da referência) e batida.py (cortar na batida de uma faixa licenciada).
Método: envelope de ataque (fluxo espectral em escala log), tempo pela autocorrelação com preferência
perto de 120 BPM, batidas pelo programa dinâmico de Ellis (2007). Funciona bem em música com pulso;
em fala ou trilha sem bateria a confiança (regularidade) sai abaixo de 0,01 e as batidas não são marcadas.
"""
import subprocess
import numpy as np

SR, HOP, NFFT = 22050, 256, 1024
ATRASO = 768                  # amostras entre o começo da janela e o ataque que ela acusa (medido numa batida sintética)
FPS_ENV = SR / HOP


def carrega(arq, de=None, ate=None):
    cmd = ['ffmpeg', '-v', 'error']
    if de is not None:
        cmd += ['-ss', str(de)]
    if ate is not None:
        cmd += ['-to', str(ate)]
    cmd += ['-i', arq, '-vn', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-']
    raw = subprocess.run(cmd, capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def envelope(x):
    if len(x) < NFFT * 4:
        return np.zeros(1)
    n = 1 + (len(x) - NFFT) // HOP
    idx = np.arange(NFFT)[None, :] + HOP * np.arange(n)[:, None]
    quadros = x[idx] * np.hanning(NFFT)[None, :]
    mag = np.log1p(100 * np.abs(np.fft.rfft(quadros, axis=1)))
    fluxo = np.maximum(0, np.diff(mag, axis=0)).sum(axis=1)
    fluxo = np.concatenate([[0], fluxo])
    k = int(FPS_ENV * 0.5) | 1                                  # tira a tendência lenta (meio segundo)
    base = np.convolve(fluxo, np.ones(k) / k, mode='same')
    env = np.maximum(0, fluxo - base)
    s = env.std()
    return env / s if s > 0 else env


def tempo(env, lo=60, hi=190, centro=120):
    if len(env) < FPS_ENV * 4:
        return None, 0.0
    e = env - env.mean()
    ac = np.fft.irfft(np.abs(np.fft.rfft(e, 2 * len(e))) ** 2)[:len(e)]
    if ac[0] <= 0:
        return None, 0.0
    ac /= ac[0]
    lags = np.arange(int(FPS_ENV * 60 / hi), int(FPS_ENV * 60 / lo) + 1)
    bpm = 60 * FPS_ENV / lags
    peso = np.exp(-0.5 * (np.log2(bpm / centro) / 0.5) ** 2)       # prefere o tempo perto de 120 (não a metade/o dobro)
    sc = np.maximum(ac[lags], 0) * peso
    i = int(np.argmax(sc))
    if 0 < i < len(lags) - 1:                                   # refino parabólico do pico
        a, b, c = sc[i - 1], sc[i], sc[i + 1]
        d = 0.5 * (a - c) / (a - 2 * b + c) if (a - 2 * b + c) != 0 else 0
    else:
        d = 0
    lag = lags[i] + d
    # regularidade: correlação média em 1, 2, 3 e 4 períodos. Medido em 20/12: fala 0,004; trilhas de anúncio 0,013–0,08;
    # batida marcada 0,4–0,5. Abaixo de 0,01 não há pulso (não marca batidas); acima de 0,1 é pulso forte.
    reg = [ac[int(round(k * lag))] for k in (1, 2, 3, 4) if int(round(k * lag)) < len(ac)]
    conf = float(np.mean(reg)) if reg else 0.0
    return float(60 * FPS_ENV / lag), conf


def batidas(env, bpm, alfa=100.0):
    p = FPS_ENV * 60 / bpm
    n = len(env)
    score, prev = env.astype(np.float64).copy(), -np.ones(n, dtype=int)
    lo, hi = int(round(p / 2)), int(round(2 * p))
    for t in range(lo, n):
        a, b = max(0, t - hi), t - lo
        if b <= a:
            continue
        cand = np.arange(a, b)
        pen = -alfa * np.log((t - cand) / p) ** 2
        v = score[cand] + pen
        j = int(np.argmax(v))
        score[t] = env[t] + v[j]
        prev[t] = cand[j]
    fim = int(np.argmax(score[max(0, n - int(p)):])) + max(0, n - int(p))
    bt = [fim]
    while prev[bt[-1]] >= 0:
        bt.append(prev[bt[-1]])
    return (np.array(bt[::-1]) * HOP + ATRASO) / SR


def pancadas(env, min_dist=0.12, z=2.5):
    lim = env.mean() + z * env.std()
    dist = int(FPS_ENV * min_dist)
    out, ult = [], -10 ** 9
    for i in range(1, len(env) - 1):
        if env[i] > lim and env[i] >= env[i - 1] and env[i] >= env[i + 1] and i - ult >= dist:
            out.append((i * HOP + ATRASO) / SR)
            ult = i
    return out


def analisa(arq, de=None, ate=None):
    x = carrega(arq, de, ate)
    if len(x) == 0 or float(np.abs(x).max()) < 1e-4:
        return {'tem_som': False}
    env = envelope(x)
    bpm, conf = tempo(env)
    res = {'tem_som': True, 'bpm': round(bpm, 1) if bpm else None, 'confianca': round(conf, 3),
           'pancadas': [round(t, 3) for t in pancadas(env)]}
    if bpm and conf >= 0.01:
        bt = batidas(env, bpm)
        res['batidas'] = [round(float(t), 3) for t in bt]
        if len(bt) > 2:                                          # BPM medido pelas batidas achadas (mais fiel)
            res['bpm'] = round(60 / float(np.median(np.diff(bt))), 1)
    else:
        res['batidas'] = []
    return res


def perto_da_batida(t, bt, tol=0.067):
    if not len(bt):
        return None
    bt = np.asarray(bt)
    d = np.abs(bt - t)
    i = int(np.argmin(d))
    meio = None
    if i + 1 < len(bt):
        meio = (bt[i] + bt[i + 1]) / 2
    if d[i] <= tol:
        return 'batida'
    if meio is not None and abs(meio - t) <= tol:
        return 'meia'
    return None
