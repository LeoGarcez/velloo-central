#!/usr/bin/env python3
"""Fidelidade à referência: põe a decupagem da referência e a do nosso vídeo lado a lado, em número e em imagem.

  $PY decupar.py refs/ref.mp4 -o refs/ref                 (uma vez)
  $PY decupar.py export/nosso-previa.mp4 -o _revisao/nosso
  $PY compara.py refs/ref _revisao/nosso -o _revisao/compara

Grava COMPARA.md (a TRAVA no alto, tabela ref × nosso, cortes casados, plano a plano, o que ajustar) e pares/ (meio de
cada plano: referência à esquerda, nosso à direita) + pares.jpg (folha com todos). Quando a referência e uma regra do
Velloo brigam (tempo de leitura, chicote seguido, zona segura), a regra vence e o relatório diz isso.

Compare só a PARTE ÚTIL: decupe os dois com --ate (cartão final da referência e o nosso logo de fora), senão o fator de
tempo sai errado e os cortes não casam. Rode na PRÉVIA, antes do render final: abaixo da meta, ajuste e meça de novo.
A trava mede três coisas que a contagem de cortes sozinha esconde: os cortes no tempo (meta ≥ 70%), o desenho do ritmo
(trocas por quarto do vídeo: onde a referência é calma e onde acelera) e a força da câmera (movimento por plano).
"""
import argparse, json, subprocess
from pathlib import Path

LEITURA_MIN = 1.2          # GUIA 15: todo bloco de texto ≥ 1,2 s


def carrega(p):
    return json.loads((Path(p) / 'info.json').read_text())


def med(xs):
    xs = sorted(xs)
    if not xs:
        return None
    m = len(xs) // 2
    return xs[m] if len(xs) % 2 else (xs[m - 1] + xs[m]) / 2


def fmt(v, suf=''):
    if v is None:
        return '—'
    if isinstance(v, float):
        return f'{v:.2f}'.rstrip('0').rstrip('.') + suf
    return f'{v}{suf}'


def quartos(info):
    """Trocas em cada quarto do vídeo (tempo normalizado): o desenho do ritmo, comparável entre durações diferentes."""
    q = [0, 0, 0, 0]
    for t in info['trocas']:
        q[min(3, int(4 * t['t'] / info['dur']))] += 1
    return q


def forca(info):
    """Movimento da câmera em cada plano, em % do quadro por segundo (zoom + deslocamento). Planos sem leitura ficam de fora."""
    vs = []
    for p in info['planos']:
        m = p.get('mov') or {}
        if str(m.get('texto', '')).startswith(('curto', 'sem leitura')):
            continue
        vs.append(abs(m.get('zoom', 0)) + (m.get('pan_x', 0) ** 2 + m.get('pan_y', 0) ** 2) ** 0.5)
    return vs


def dentro(info):
    """% dos planos em que algo anda DENTRO do quadro sem ser a câmera (gente, objeto vindo para a lente, tela animando).
    Ficha medida antes de 21/12/2026 não tem essa leitura: devolve None."""
    pl = [p.get('mov') or {} for p in info['planos']]
    pl = [m for m in pl if not str(m.get('texto', '')).startswith(('curto', 'sem leitura'))]
    if not pl or not any('dentro' in m for m in pl):
        return None
    return round(100 * sum(1 for m in pl if m.get('dentro', 0) >= 3 and m.get('dentro_area', 0) >= 12) / len(pl))


def familia(tipo):
    if tipo.startswith('seco'):
        return 'corte seco'
    if 'chicote' in tipo:
        return 'chicote'
    if 'flash' in tipo:
        return 'flash'
    if 'preto' in tipo or 'branco' in tipo:
        return 'fade'
    return 'passagem contínua'


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('ref')
    ap.add_argument('nosso')
    ap.add_argument('-o', '--saida', required=True)
    ap.add_argument('--tol', type=float, default=0.15, help='tolerância para casar cortes (s)')
    ap.add_argument('--meta', type=float, default=70, help='trava: %% mínimo dos cortes da referência casados (padrão 70)')
    a = ap.parse_args()
    R, N = carrega(a.ref), carrega(a.nosso)
    out = Path(a.saida)
    out.mkdir(parents=True, exist_ok=True)

    escala = R['dur'] / N['dur'] if N['dur'] else 1.0
    mesmo_tempo = abs(1 - escala) <= 0.1
    tr_r = [t['t'] for t in R['trocas']]
    tr_n = [t['t'] * (1 if mesmo_tempo else escala) for t in N['trocas']]
    casados, usados = [], set()
    for t in tr_r:
        cand = [(abs(u - t), j) for j, u in enumerate(tr_n) if j not in usados]
        if cand:
            d, j = min(cand)
            if d <= a.tol:
                casados.append((t, tr_n[j], d))
                usados.add(j)

    pct = round(100 * len(casados) / len(tr_r)) if tr_r else None
    passou = pct is None or pct >= a.meta
    qr_, qn_ = quartos(R), quartos(N)
    fr_, fn_ = forca(R), forca(N)
    forte = lambda vs: round(100 * sum(1 for v in vs if v >= 10) / len(vs)) if vs else None  # noqa: E731

    def fam(info):
        f = {}
        for t in info['trocas']:
            k = familia(t['tipo'])
            f[k] = f.get(k, 0) + 1
        return f
    fr, fn = fam(R), fam(N)
    tx = lambda info, k: med([e[k] for e in info['textos']])  # noqa: E731

    linhas = [('Duração (s)', R['dur'], N['dur']), ('Planos', len(R['planos']), len(N['planos'])),
              ('Plano médio (s)', R['plano_medio'], N['plano_medio']), ('Plano mediano (s)', R['plano_mediana'], N['plano_mediana']),
              ('Menor / maior plano (s)', f'{R["plano_min"]} / {R["plano_max"]}', f'{N["plano_min"]} / {N["plano_max"]}'),
              ('Trocas por 5 s', ' · '.join(map(str, R['por5s'])), ' · '.join(map(str, N['por5s']))),
              ('Trocas por quarto do vídeo (desenho do ritmo)', ' · '.join(map(str, qr_)), ' · '.join(map(str, qn_))),
              ('Câmera: movimento mediano por plano (%/s)', med(fr_), med(fn_)),
              ('Câmera: planos com movimento forte, ≥ 10%/s (%)', forte(fr_), forte(fn_)),
              ('Câmera: plano mais forte (%/s)', round(max(fr_), 1) if fr_ else None, round(max(fn_), 1) if fn_ else None),
              ('Planos com algo andando DENTRO do quadro: gente, objeto, tela (%)', dentro(R), dentro(N)),
              ('Cortes secos na batida (%)', R.get('cortes_na_batida_pct'), N.get('cortes_na_batida_pct')),
              ('Tempo quase parado (%)', R['parado_pct'], N['parado_pct']),
              ('Blocos de texto', len(R['textos']), len(N['textos'])),
              ('Texto: tempo na tela mediano (s)', tx(R, 'dur'), tx(N, 'dur')),
              ('Texto: altura da linha mediana (px)', tx(R, 'altura_px'), tx(N, 'altura_px')),
              ('Texto: y mediano (px)', tx(R, 'y_px'), tx(N, 'y_px')),
              ('Texto que entra crescendo', sum(1 for e in R['textos'] if e['entra'] != 'de uma vez'),
               sum(1 for e in N['textos'] if e['entra'] != 'de uma vez')),
              ('Luz média (0–255)', R['cor']['luma_media'], N['cor']['luma_media']),
              ('Saturação média', R['cor']['saturacao_media'], N['cor']['saturacao_media']),
              ('BPM', R['som'].get('bpm'), N['som'].get('bpm')), ('Volume (LUFS)', R['som'].get('lufs'), N['som'].get('lufs'))]
    for k in sorted(set(fr) | set(fn)):
        linhas.append((f'Trocas: {k}', fr.get(k, 0), fn.get(k, 0)))

    trava = ('sem cortes na referência: a trava é o desenho do ritmo e a câmera' if pct is None else
             f'{len(casados)} de {len(tr_r)} cortes da referência no tempo ({pct}%) · meta {a.meta:g}% → ' +
             ('OK' if passou else 'ABAIXO DA META: ajuste antes do render final, ou diga isso na PRIMEIRA linha da entrega'))
    L = [f'# Fidelidade: {Path(R["arquivo"]).name} × {Path(N["arquivo"]).name}', '', f'**Trava: {trava}**', '',
         f'Referência {R["dur"]} s · nosso {N["dur"]} s' + ('' if mesmo_tempo else
         f' · durações diferentes: os cortes do nosso foram esticados ×{escala:.2f} para casar com a referência'), '',
         '| medida | referência | nosso |', '|---|---|---|']
    L += [f'| {n} | {fmt(r)} | {fmt(v)} |' for n, r, v in linhas]
    L += ['', f'## Cortes casados (±{a.tol} s): {len(casados)} de {len(tr_r)} da referência', '']
    if tr_r:
        nao = [t for t in tr_r if all(abs(t - c[0]) > 1e-6 for c in casados)]
        L.append('- Casados: ' + (', '.join(f'{r:.2f}→{n:.2f}' for r, n, _ in casados) or 'nenhum'))
        L.append('- Faltam no nosso (tempo da referência): ' + (', '.join(f'{t:.2f}' for t in nao) or 'nenhum'))
        sobra = [tr_n[j] for j in range(len(tr_n)) if j not in usados]
        L.append('- Sobram no nosso: ' + (', '.join(f'{t:.2f}' for t in sobra) or 'nenhum'))

    L += ['', '## Plano a plano (pela ordem)', '', '| # | ref: dur · câmera · sai por | nosso: dur · câmera · sai por |', '|---|---|---|']
    for i in range(max(len(R['planos']), len(N['planos']))):
        r = R['planos'][i] if i < len(R['planos']) else None
        n = N['planos'][i] if i < len(N['planos']) else None
        cel = lambda p: f'{p["dur"]:.2f} s · {p["camera"]} · {p["sai_por"]}' if p else '—'  # noqa: E731
        L.append(f'| {i + 1} | {cel(r)} | {cel(n)} |')

    aj = []
    if not passou:
        aj.append(f'TRAVA: só {pct}% dos cortes da referência caem no mesmo tempo (meta {a.meta:g}%). Ponha os cortes nos tempos de '
                  '"Faltam no nosso" (escala dita no alto) antes de qualquer outro ajuste.')
    if tr_r and len(tr_n) > 1.6 * len(tr_r) + 2:
        aj.append(f'O nosso tem {len(tr_n)} trocas e a referência {len(tr_r)}: {len(tr_n) - len(casados)} das nossas não existem lá '
                  '(lista em "Sobram no nosso"). Corte casado não basta: veja se as que sobram são ação dentro do plano '
                  '(toque, tela que responde) ou corte a mais.')
    nomes = ['1º', '2º', '3º', '4º']
    for i in range(4):
        if qr_[i] <= 1 and qn_[i] >= 4 and max(qr_) >= 4:
            aj.append(f'Desenho do ritmo: a referência é calma no {nomes[i]} quarto ({qr_[i]} troca(s)) e o nosso troca {qn_[i]} vezes ali. '
                      'A virada dela (calmo → rápido) se perde: segure esse trecho num plano só, com a troca acontecendo dentro dele.')
        elif qr_[i] >= 4 and qn_[i] <= qr_[i] / 2:
            aj.append(f'Desenho do ritmo: a referência acelera no {nomes[i]} quarto ({qr_[i]} trocas) e o nosso só tem {qn_[i]} ali.')
    mr, mn = med(fr_), med(fn_)
    if mr and mn is not None and mr >= 6 and mn < mr / 2:
        aj.append(f'Câmera fraca: movimento mediano por plano {mn:.1f}%/s contra {mr:.1f}%/s da referência. A deriva lenta do kit '
                  '(2–5%/s) não entrega isso: chegue rápido no começo do plano e siga andando na mesma direção até o corte.')
    if R['plano_medio'] and N['plano_medio']:
        q = N['plano_medio'] / R['plano_medio']
        if q > 1.25:
            aj.append(f'O nosso corta devagar: plano médio {N["plano_medio"]} s contra {R["plano_medio"]} s. '
                      f'Para o mesmo ritmo, ~{round(N["dur"] / R["plano_medio"]) - len(N["planos"])} trocas a mais, ou planos mais curtos onde a referência acelera.')
        elif q < 0.8:
            aj.append(f'O nosso corta rápido demais: plano médio {N["plano_medio"]} s contra {R["plano_medio"]} s.')
    for k in fr:
        if fr[k] >= 2 and fn.get(k, 0) < fr[k] / 2:
            nota = ' (regra do Sr. Velloo: nada de chicote seguido; use no máximo um por passagem forte)' if k == 'chicote' else ''
            aj.append(f'A referência usa {fr[k]}× "{k}", o nosso {fn.get(k, 0)}×{nota}.')
    if R.get('cortes_na_batida_pct') and (N.get('cortes_na_batida_pct') or 0) < R['cortes_na_batida_pct'] - 20:
        aj.append(f'{R["cortes_na_batida_pct"]}% dos cortes da referência caem na batida, os nossos {N.get("cortes_na_batida_pct") or 0}%: '
                  'alinhe as trocas à grade (batida.py na trilha usada).')
    if abs(R['parado_pct'] - N['parado_pct']) > 10:
        aj.append(f'Tempo quase parado: referência {R["parado_pct"]}%, nosso {N["parado_pct"]}% '
                  f'({"mexa mais a câmera" if N["parado_pct"] > R["parado_pct"] else "segure mais"}; meta do Velloo ≤ 15%).')
    tr_, tn_ = tx(R, 'dur'), tx(N, 'dur')
    if tr_ is not None and tn_ is not None:
        if tr_ < LEITURA_MIN:
            aj.append(f'Na referência o texto fica {tr_:.2f} s (mediana). A regra do Velloo vence: todo bloco ≥ {LEITURA_MIN} s '
                      '(1 s a cada 3 palavras + 0,5 s). Copie o JEITO de entrar, não o tempo curto.')
        elif tn_ > tr_ * 1.4:
            aj.append(f'O nosso texto fica {tn_:.2f} s, o da referência {tr_:.2f} s: dá para encurtar sem passar do mínimo de leitura.')
    ar, an = tx(R, 'altura_px'), tx(N, 'altura_px')
    if ar and an and abs(an - ar) / ar > 0.25:
        aj.append(f'Letra: referência {ar} px de altura de linha, nosso {an} px (no quadro de 1080).')
    yr, yn = tx(R, 'y_px'), tx(N, 'y_px')
    if yr and yn and abs(yr - yn) > 120:
        aj.append(f'Texto da referência em y ≈ {yr}, o nosso em y ≈ {yn}. Mantenha dentro de y 230–1520 no 9:16.')
    if abs(R['cor']['luma_media'] - N['cor']['luma_media']) > 40:
        aj.append(f'Luz: referência {R["cor"]["luma_media"]}, nosso {N["cor"]["luma_media"]} (a paleta da conta manda: App × Club).')
    L += ['', '## O que ajustar', ''] + ([f'- {x}' for x in aj] or ['- Nada fora da tolerância nos números. Confira as imagens lado a lado.'])
    L += ['', '## Imagens', '', '- `pares/par-NN.jpg`: meio do plano NN (referência à esquerda, nosso à direita) · `pares.jpg`: todos']
    (out / 'COMPARA.md').write_text('\n'.join(L) + '\n')

    pares = out / 'pares'
    pares.mkdir(exist_ok=True)
    for f in pares.glob('*.jpg'):
        f.unlink()
    qr = sorted((Path(a.ref) / 'quadros').glob('plano-*.jpg'))
    qn = sorted((Path(a.nosso) / 'quadros').glob('plano-*.jpg'))
    for i in range(min(len(qr), len(qn))):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(qr[i]), '-i', str(qn[i]), '-filter_complex',
                        '[0]scale=-2:480[a];[1]scale=-2:480[b];[a][b]hstack', str(pares / f'par-{i + 1:02d}.jpg')], check=True)
    if min(len(qr), len(qn)):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(pares / 'par-%02d.jpg'), '-vf', 'scale=-2:320,tile=4x4',
                        '-frames:v', '1', str(out / 'pares.jpg')], check=True)
    print(f'TRAVA: {trava}')
    print(f'ritmo por quarto: ref {qr_} × nosso {qn_} · câmera mediana: ref {fmt(med(fr_))} × nosso {fmt(med(fn_))} %/s · '
          f'{len(aj)} ajustes · {out / "COMPARA.md"}')


if __name__ == '__main__':
    main()
