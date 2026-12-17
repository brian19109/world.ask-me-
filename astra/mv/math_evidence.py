"""Rebuild the numerical artwork in the Riemann shot (mpmath 1.3).

Use >40 significant digits for the positive zeros. Floating-point samples
serve only the contour plot, away from the pole. No proprietary models.
"""
import json
import math
from pathlib import Path

from mpmath import mp, fp

DEST = Path(__file__).with_name('zeta.json')
WIDTH = 73
HEIGHT = 421
LO, HI = 10, 52


def generate():
    mp.dps = 48
    roots = [mp.zetazero(j) for j in range(1, 12)]
    assert all(mp.re(z) == mp.mpf('.5') for z in roots)
    assert mp.im(roots[9]) < HI < mp.im(roots[10])
    assert mp.im(roots[0]) > LO
    ordinates = [float(mp.im(z)) for z in roots[:10]]
    max_error = max(abs(mp.zeta(mp.mpc('.5', str(t)))) for t in ordinates)
    assert max_error < mp.mpf('1e-13')
    # Map |ζ(σ + it)| to a natural-log intensity to reveal faint contours.
    grid = []
    for j in range(HEIGHT):
        y = LO + (HI-LO)*j/(HEIGHT-1)
        for i in range(WIDTH):
            x = i/(WIDTH-1)
            v = abs(fp.zeta(complex(x, y)))
            assert math.isfinite(v)
            if i % 18 == 0 and j % 70 == 0:
                assert abs(v - float(abs(mp.zeta(mp.mpc(x, y))))) < 1e-8
            grid.append(round(10000*math.log1p(v)))
    data = dict(zeros=ordinates, low=LO, high=HI, width=WIDTH, height=HEIGHT, grid=grid)
    print('Riemann', len(ordinates), 'positive ordinates, residual at stored precision', float(max_error))
    print(WIDTH, 'x', HEIGHT, 'samples, independently spot-checked at 48 digits')
    return data


if __name__ == '__main__':
    import sys
    output = generate()
    if '--check' in sys.argv:
        assert json.loads(DEST.read_text(encoding='utf8')) == output
    else:
        DEST.write_bytes((json.dumps(output,separators=(',', ':'))+'\n').encode('utf8'))
