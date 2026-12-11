// ---------------- flowers of the newer seeds, computed from their equations ----------------
Object.assign(FLOWERS, {
  // ẋ = x². Each petal widens like the solution x(s) = x₀/(1 − x₀s), which explodes just beyond the rim.
  blowup(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C); const N = 6, x0 = .9;
    const half = sc => { const up = [], lo = []; for (let i = 0; i <= 40; i++) { const t = i / 40, u = R * sc * (.12 + .8 * t), w = R * sc * .045 * x0 / (1 - x0 * t * .96); up.push([u, -w]); lo.push([u, w]); } return { up, lo }; };
    for (const [sc, off] of [[1, 0], [.66, Math.PI / N]]) for (let k = 0; k < N; k++) {
      const { up, lo } = half(sc), outline = [...up, ...cap(up[40], lo[40], .22, 12), ...[...lo].reverse()], a = ring(N, k, off), r = p => rot(p, a);
      // cross-veins where the solution doubles: 1/(1 − x₀t) = 2, 4
      const veins = [.5, .75].map(q => { const t = q / x0 / .96, u = R * sc * (.12 + .8 * t), w = R * sc * .045 * x0 / (1 - x0 * t * .96); return P([[u, -w], [u, w]].map(r)); });
      veins.push(P(up.map(([u, w]) => r([u, w * .45]))), P(lo.map(([u, w]) => r([u, w * .45]))));
      s += petalGroup(closed(outline.map(r)), veins, `url(#${g})`);
    }
    return s + stamens(R * .75, C, rand, 10);
  },
  // ẋ = x^{1/3}. A petal edge waits at zero, then leaves like (2(s − s₀)/3)^{3/2}; the veins leave later: the same start, many futures.
  cuberoot(R, C, rand) {
    const g = id(rand); let s = grad(g, R, C); const N = 7;
    const edge = (sc, s0, amp) => { const up = [], lo = []; for (let i = 0; i <= 48; i++) { const t = i / 48, u = R * sc * (.1 + .86 * t), q = Math.max(0, (t - s0) / (1 - s0)), w = R * sc * (.018 + amp * Math.pow(q, 1.5)); up.push([u, -w]); lo.push([u, w]); } return { up, lo }; };
    for (const [sc, off] of [[1, 0], [.7, Math.PI / N]]) for (let k = 0; k < N; k++) {
      const { up, lo } = edge(sc, .2, .2), outline = [...up, ...cap(up[48], lo[48], .45, 14), ...[...lo].reverse()], a = ring(N, k, off), r = p => rot(p, a);
      const veins = [[.45, .12], [.7, .06]].flatMap(([s0, amp]) => { const e = edge(sc, s0, amp); return [P(e.up.map(r)), P(e.lo.map(r))]; });
      s += petalGroup(closed(outline.map(r)), veins, `url(#${g})`, .8);
    }
    return s + stamens(R * .6, C, rand, 14);
  }
});
