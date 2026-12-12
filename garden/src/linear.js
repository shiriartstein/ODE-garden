// ---------------- linear seeds: the student chooses A in ẋ = Ax ----------------
// The maths core (LIN) works with exact fractions whenever every entry is rational, so the borderline cases
// (a center, a repeated eigenvalue, a zero eigenvalue) are decided exactly, never by rounding. Entries with
// √, π or e are handled in floating point, and the seed says that its checks are numerical.
const LIN = (() => {
  // ---- exact rationals with BigInt ----
  const babs = x => x < 0n ? -x : x;
  const gcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
  const Q = (n, d = 1n) => { n = BigInt(n); d = BigInt(d); if (d === 0n) throw new Error('division by zero'); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
  const qa = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d), qs = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
  const qm = (x, y) => Q(x.n * y.n, x.d * y.d), qd = (x, y) => Q(x.n * y.d, x.d * y.n), qneg = x => Q(-x.n, x.d);
  const qsign = x => x.n > 0n ? 1 : x.n < 0n ? -1 : 0, qnum = x => Number(x.n) / Number(x.d);
  const qeq = (x, y) => x.n === y.n && x.d === y.d;
  const MINUS = '−';
  const qstr = x => (x.n < 0n ? MINUS : '') + babs(x.n) + (x.d === 1n ? '' : '/' + x.d);
  const isqrt = n => { if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; };
  // √(N/D) = k√m / D' with m square-free (as far as trial division up to 10⁴ finds); exact when m = 1
  function surd(r) { // r ≥ 0 rational
    let N = r.n * r.d, D = r.d, k = 1n, m = N;
    for (let p = 2n; p * p <= m && p < 10000n; p++) while (m % (p * p) === 0n) { m /= p * p; k *= p; }
    const s = isqrt(m); if (s * s === m) { k *= s; m = 1n; }
    return { coef: Q(k, D), m };
  }
  // ---- numbers in floating point, for entries with √, π or e ----
  const fmt = v => { if (!isFinite(v)) return '?'; let s = (Math.abs(v) < 1e-12 ? 0 : v).toPrecision(4); if (s.includes('e')) return s.replace('-', MINUS); s = s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s; return s.replace('-', MINUS); };

  // ---- reading an entry: numbers, fractions, decimals, + − × / ^, brackets, √ or sqrt, π or pi, e ----
  function parse(src) {
    const s = String(src).replace(/[−–]/g, '-').replace(/[×·]/g, '*').replace(/\s+/g, '').toLowerCase();
    if (!s) throw new Error('empty');
    if (s.length > 40) throw new Error('too long');
    let i = 0;
    const peek = () => s[i], eat = c => { if (s[i] === c) { i++; return true; } return false; };
    const val = (q, v) => ({ q, v: q ? qnum(q) : v });
    const op = (x, y, f, g) => { if (x.q && y.q) { const q = g(x.q, y.q); return val(q); } return val(null, f(x.v, y.v)); };
    function expr() { let x = term(); for (;;) { if (eat('+')) x = op(x, term(), (a, b) => a + b, qa); else if (eat('-')) x = op(x, term(), (a, b) => a - b, qs); else return x; } }
    function term() {
      let x = unary();
      for (;;) {
        if (eat('*')) x = op(x, unary(), (a, b) => a * b, qm);
        else if (eat('/')) { const y = unary(); if (y.q ? y.q.n === 0n : y.v === 0) throw new Error('division by zero'); x = op(x, y, (a, b) => a / b, qd); }
        else if (peek() && /[0-9.(√πe]|s|p/.test(peek())) x = op(x, power(), (a, b) => a * b, qm); // 2π, 3√2, 2(1+1)
        else return x;
      }
    }
    function unary() { if (eat('-')) { const x = unary(); return x.q ? val(qneg(x.q)) : val(null, -x.v); } if (eat('+')) return unary(); return power(); }
    function power() {
      const b = atom(); if (!eat('^')) return b; const e = unary();
      if (b.q && e.q && e.q.d === 1n && babs(e.q.n) <= 12n) { const k = Number(e.q.n); let r = Q(1); for (let j = 0; j < Math.abs(k); j++) r = qm(r, b.q); if (k < 0) { if (r.n === 0n) throw new Error('division by zero'); r = qd(Q(1), r); } return val(r); }
      return val(null, Math.pow(b.v, e.v));
    }
    function atom() {
      if (eat('(')) { const x = expr(); if (!eat(')')) throw new Error('bracket'); return x; }
      if (eat('√') || s.startsWith('sqrt', i) && (i += 4)) {
        const x = s[i] === '(' ? atom() : power(); if ((x.q ? qsign(x.q) : Math.sign(x.v)) < 0) throw new Error('square root of a negative number');
        if (x.q) { const r = surd(x.q); if (r.m === 1n) return val(r.coef); return val(null, qnum(r.coef) * Math.sqrt(Number(r.m))); }
        return val(null, Math.sqrt(x.v));
      }
      if (eat('π') || s.startsWith('pi', i) && (i += 2)) return val(null, Math.PI);
      if (s[i] === 'e') { if (/[0-9.]/.test(s[i - 1] || '') && /[0-9+-]/.test(s[i + 1] || '')) throw new Error('write the number out in full'); i++; return val(null, Math.E); }
      const m = /^(\d+\.?\d*|\.\d+)/.exec(s.slice(i)); if (!m) throw new Error('not a number');
      i += m[0].length; const [w, f = ''] = m[0].split('.');
      return val(Q(BigInt((w || '0') + f), 10n ** BigInt(f.length)));
    }
    const x = expr(); if (i < s.length) throw new Error('not a number');
    if (!isFinite(x.v) || Math.abs(x.v) > 1e6) throw new Error('too large');
    return x;
  }

  // ---- a field: the same algebra, exact (K = QF) or in floating point (K = NF) ----
  const QF = { exact: true, z: Q(0), one: Q(1), add: qa, sub: qs, mul: qm, div: qd, neg: qneg, sign: qsign, num: qnum, str: qstr, eq: qeq };
  const tol = 1e-9;
  const NF = { exact: false, z: 0, one: 1, add: (a, b) => a + b, sub: (a, b) => a - b, mul: (a, b) => a * b, div: (a, b) => a / b, neg: a => -a, sign: a => Math.abs(a) < tol ? 0 : Math.sign(a), num: a => a, str: fmt, eq: (a, b) => Math.abs(a - b) < tol };

  const det2 = (K, a, b, c, d) => K.sub(K.mul(a, d), K.mul(b, c));
  function rank(K, M) {
    const A = M.map(r => r.slice()), n = A.length; let rk = 0;
    for (let col = 0; col < n && rk < n; col++) {
      let piv = -1, best = 0; for (let r = rk; r < n; r++) { const s = K.sign(A[r][col]); if (s && (K.exact ? piv < 0 : Math.abs(A[r][col]) > best)) { piv = r; best = Math.abs(K.num(A[r][col])); } }
      if (piv < 0) continue; [A[rk], A[piv]] = [A[piv], A[rk]];
      for (let r = 0; r < n; r++) if (r !== rk && K.sign(A[r][col])) { const f = K.div(A[r][col], A[rk][col]); for (let c = col; c < n; c++) A[r][c] = K.sub(A[r][c], K.mul(f, A[rk][c])); }
      rk++;
    }
    return rk;
  }
  // a basis of the null space, exact (used for eigenvectors of rational eigenvalues)
  function nullSpace(M) {
    const A = M.map(r => r.slice()), n = A.length, pivots = []; let rk = 0;
    for (let col = 0; col < n && rk < n; col++) {
      let piv = -1; for (let r = rk; r < n; r++) if (qsign(A[r][col])) { piv = r; break; }
      if (piv < 0) continue; [A[rk], A[piv]] = [A[piv], A[rk]];
      const p = A[rk][col]; for (let c = 0; c < n; c++) A[rk][c] = qd(A[rk][c], p);
      for (let r = 0; r < n; r++) if (r !== rk && qsign(A[r][col])) { const f = A[r][col]; for (let c = 0; c < n; c++) A[r][c] = qs(A[r][c], qm(f, A[rk][c])); }
      pivots.push(col); rk++;
    }
    const free = [...Array(n).keys()].filter(c => !pivots.includes(c));
    return free.map(fc => { const v = Array(n).fill(Q(0)); v[fc] = Q(1); pivots.forEach((pc, r) => { v[pc] = qneg(A[r][fc]); }); return intVec(v); });
  }
  function intVec(v) { // scale to whole numbers with no common factor, first nonzero entry positive
    let L = 1n; for (const x of v) L = L / gcd(L, x.d) * x.d;
    let w = v.map(x => x.n * (L / x.d)); let g = 0n; for (const x of w) g = gcd(g, x); if (g) w = w.map(x => x / g);
    const f = w.find(x => x !== 0n); if (f < 0n) w = w.map(x => -x); return w.map(x => Q(x));
  }
  const vstr = v => '(' + v.map(x => typeof x === 'string' ? x : x.n !== undefined ? qstr(x) : fmt(x)).join(', ') + ')';

  // ---- roots of a monic polynomial λⁿ + c[0]λⁿ⁻¹ + … ; each root: rational, a quadratic surd, or numeric ----
  // root kinds: {k:'q', q} | {k:'s', c, coef, m, s:±1} (c + s·coef·√m, real) | {k:'i', c, coef, m, s:±1} (c + s·i·coef·√m) | {k:'n', re, im}
  function quadRoots(K, p, q) { // λ² + pλ + q
    const c = K.neg(K.div(p, K.exact ? Q(2) : 2)), disc = K.sub(K.mul(c, c), q); // roots c ± √disc
    if (!K.exact) { const dv = disc; if (Math.abs(dv) < tol * (1 + c * c)) return [{ k: 'n', re: c, im: 0 }, { k: 'n', re: c, im: 0 }]; if (dv > 0) return [{ k: 'n', re: c + Math.sqrt(dv), im: 0 }, { k: 'n', re: c - Math.sqrt(dv), im: 0 }]; return [{ k: 'n', re: c, im: Math.sqrt(-dv) }, { k: 'n', re: c, im: -Math.sqrt(-dv) }]; }
    const sg = qsign(disc); if (sg === 0) return [{ k: 'q', q: c }, { k: 'q', q: c }];
    const r = surd(sg > 0 ? disc : qneg(disc));
    if (sg > 0 && r.m === 1n) return [{ k: 'q', q: qa(c, r.coef) }, { k: 'q', q: qs(c, r.coef) }];
    const kind = sg > 0 ? 's' : 'i'; return [1, -1].map(s => ({ k: kind, c, coef: r.coef, m: r.m, s }));
  }
  function divisors(n) { n = babs(n); const out = []; if (n > 10n ** 12n) return null; for (let d = 1n; d * d <= n; d++) if (n % d === 0n) { out.push(d); if (d * d !== n) out.push(n / d); } return out; }
  function cubicRoots(K, a, b, c) { // λ³ + aλ² + bλ + c
    if (K.exact) {
      const ev = x => qa(qm(qa(qm(qa(x, a), x), b), x), c);
      let r = null;
      if (c.n === 0n) r = Q(0);
      else { let L = 1n; for (const x of [a, b, c]) L = L / gcd(L, x.d) * x.d; const C = c.n * (L / c.d), ps = divisors(C), qs_ = divisors(L);
        if (ps && qs_) outer: for (const p of ps) for (const q of qs_) for (const sgn of [1n, -1n]) { const t = Q(sgn * p, q); if (ev(t).n === 0n) { r = t; break outer; } } }
      if (r) { const p = qa(a, r), q = qa(b, qm(r, p)); return [{ k: 'q', q: r }, ...quadRoots(K, p, q)]; }
      a = qnum(a); b = qnum(b); c = qnum(c); // irreducible over ℚ: no root on the imaginary axis, so floating point is safe for signs
    }
    const ev = x => ((x + a) * x + b) * x + c, B = 1 + Math.max(Math.abs(a), Math.abs(b), Math.abs(c));
    let lo = -B, hi = B; for (let k = 0; k < 200; k++) { const mid = (lo + hi) / 2; (ev(mid) < 0) === (ev(lo) < 0) ? lo = mid : hi = mid; }
    const r = (lo + hi) / 2, p = a + r, q = b + r * p;
    return [{ k: 'n', re: r, im: 0 }, ...quadRoots(NF, p, q)];
  }
  const reNum = z => z.k === 'q' ? qnum(z.q) : z.k === 's' ? qnum(z.c) + z.s * qnum(z.coef) * Math.sqrt(Number(z.m)) : z.k === 'i' ? qnum(z.c) : z.re;
  const imNum = z => z.k === 'i' ? z.s * qnum(z.coef) * Math.sqrt(Number(z.m)) : z.k === 'n' ? z.im : 0;
  function reSign(z) {
    if (z.k === 'q') return qsign(z.q);
    if (z.k === 'i') return qsign(z.c);
    if (z.k === 's') { const c2 = qm(z.c, z.c), r2 = qm(qm(z.coef, z.coef), Q(z.m)); const cs = qsign(z.c);
      if (z.s > 0) return cs >= 0 ? 1 : -qsign(qs(c2, r2)); return cs <= 0 ? -1 : qsign(qs(c2, r2)); }
    return Math.abs(z.re) < 1e-9 ? 0 : Math.sign(z.re);
  }
  // printing: c ± coef√m, c ± i·coef√m
  const rad = (coef, m) => { const n = coef.n, d = coef.d, root = m === 1n ? '' : '√' + m; return (n === 1n && root ? '' : String(n)) + root + (d === 1n ? '' : '/' + d); };
  const radI = (coef, m) => { const n = coef.n, d = coef.d; return (n === 1n ? '' : String(n)) + 'i' + (m === 1n ? '' : '√' + m) + (d === 1n ? '' : '/' + d); };
  const zstr = z => z.k === 'q' ? qstr(z.q) : z.k === 's' ? (qsign(z.c) ? qstr(z.c) + (z.s > 0 ? ' + ' : ' − ') : z.s > 0 ? '' : MINUS) + rad(z.coef, z.m)
    : z.k === 'i' ? (qsign(z.c) ? qstr(z.c) + (z.s > 0 ? ' + ' : ' − ') : z.s > 0 ? '' : MINUS) + radI(z.coef, z.m)
    : Math.abs(z.im) < 1e-12 ? '≈ ' + fmt(z.re) : '≈ ' + fmt(z.re) + (z.im > 0 ? ' + ' : ' − ') + fmt(Math.abs(z.im)) + 'i';
  const same = (u, v) => u.k === v.k && (u.k === 'q' ? qeq(u.q, v.q) : u.k === 'n' ? Math.abs(u.re - v.re) < 1e-7 && Math.abs(u.im - v.im) < 1e-7 : qeq(u.c, v.c) && qeq(u.coef, v.coef) && u.m === v.m && u.s === v.s);
  // the list of eigenvalues, read aloud: "−1 and 3", "2 (double)", "−1 ± 2i", "0, 1 ± i√2"
  function listStr(roots) {
    const parts = [], used = roots.map(() => false);
    roots.forEach((z, i) => {
      if (used[i]) return; used[i] = true;
      const j = roots.findIndex((w, k) => !used[k] && (w.k === 's' || w.k === 'i') && w.k === z.k && qeq(w.c, z.c) && qeq(w.coef, z.coef) && w.m === z.m && w.s === -z.s);
      const jn = roots.findIndex((w, k) => !used[k] && z.k === 'n' && w.k === 'n' && Math.abs(z.im) > 1e-12 && Math.abs(w.re - z.re) < 1e-9 && Math.abs(w.im + z.im) < 1e-9);
      if (j >= 0) { used[j] = true; const c = qsign(z.c) ? qstr(z.c) + ' ± ' : '±'; parts.push(c + (z.k === 's' ? rad(z.coef, z.m) : radI(z.coef, z.m))); return; }
      if (jn >= 0) { used[jn] = true; parts.push('≈ ' + fmt(z.re) + ' ± ' + fmt(Math.abs(z.im)) + 'i'); return; }
      let mult = 1; roots.forEach((w, k) => { if (!used[k] && same(w, z)) { used[k] = true; mult++; } });
      parts.push(zstr(z) + (mult === 2 ? ' (double)' : mult === 3 ? ' (triple)' : ''));
    });
    return parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' and ' + parts[parts.length - 1];
  }
  // characteristic polynomial, printed
  const lam = ['', 'λ', 'λ²', 'λ³'];
  function polyStr(K, cs) { // cs: coefficients of λⁿ⁻¹ … λ⁰ (monic)
    const n = cs.length; let s = lam[n];
    cs.forEach((c, i) => { const pw = n - 1 - i, sg = K.sign(c); if (!sg) return; const a = sg < 0 ? K.neg(c) : c;
      const one = K.eq(a, K.one), as = K.str(a), body = pw === 0 ? as : (one ? '' : as.includes('/') ? '(' + as + ')' : as) + lam[pw];
      s += (sg < 0 ? ' − ' : ' + ') + body; });
    return s;
  }

  // ---- everything about one matrix ----
  function analyse(cells) { // cells: n×n of parsed entries {q, v}
    const n = cells.length, exact = cells.every(r => r.every(x => x.q)), K = exact ? QF : NF;
    const A = cells.map(r => r.map(x => exact ? x.q : x.v));
    const tr = A.reduce((s, r, i) => K.add(s, r[i]), K.z);
    let det, M, poly; // poly: coefficients of the monic characteristic polynomial det(λI − A), highest power left out
    if (n === 2) { det = det2(K, A[0][0], A[0][1], A[1][0], A[1][1]); poly = [K.neg(tr), det]; }
    else {
      M = K.add(K.add(det2(K, A[0][0], A[0][1], A[1][0], A[1][1]), det2(K, A[0][0], A[0][2], A[2][0], A[2][2])), det2(K, A[1][1], A[1][2], A[2][1], A[2][2]));
      det = K.add(K.sub(K.mul(A[0][0], det2(K, A[1][1], A[1][2], A[2][1], A[2][2])), K.mul(A[0][1], det2(K, A[1][0], A[1][2], A[2][0], A[2][2]))), K.mul(A[0][2], det2(K, A[1][0], A[1][1], A[2][0], A[2][1])));
      poly = [K.neg(tr), M, K.neg(det)];
    }
    const roots = n === 2 ? quadRoots(K, poly[0], poly[1]) : cubicRoots(K, ...poly);
    const signs = roots.map(reSign), neg = signs.filter(s => s < 0).length, pos = signs.filter(s => s > 0).length, zeroRe = n - neg - pos;
    const zeroCount = roots.filter(z => reSign(z) === 0 && Math.abs(imNum(z)) < 1e-12).length;
    const rk = rank(K, A), semisimpleZero = rk === n - zeroCount;
    const asym = pos === 0 && zeroRe === 0, stable = pos === 0 && semisimpleZero; // imaginary pairs here are always simple
    const complex = roots.some(z => Math.abs(imNum(z)) > 1e-12);
    const out = { n, exact, K, A, tr, det, M, poly, roots, neg, pos, zeroRe, zeroCount, rank: rk, asym, stable, complex,
      eig: listStr(roots), polyStr: polyStr(K, poly), trStr: K.str(tr), detStr: K.str(det), MStr: M !== undefined ? K.str(M) : null };
    if (n === 2) Object.assign(out, type2(out)); else Object.assign(out, type3(out));
    return out;
  }
  function type2(o) {
    const { K, A, tr, det, roots } = o, ds = K.sign(det), ts = K.sign(tr), disc = K.sub(K.mul(tr, tr), K.mul(K.exact ? Q(4) : 4, det)), qs_ = K.sign(disc);
    const scalar = !K.sign(A[0][1]) && !K.sign(A[1][0]) && K.eq(A[0][0], A[1][1]);
    let type, guess;
    if (ds < 0) { type = 'saddle'; guess = 'saddle'; }
    else if (ds > 0) {
      if (qs_ > 0) { type = ts < 0 ? 'stable node' : 'unstable node'; guess = ts < 0 ? 'in' : 'out'; }
      else if (qs_ === 0) { type = (ts < 0 ? 'stable ' : 'unstable ') + (scalar ? 'star' : 'degenerate node'); guess = ts < 0 ? 'in' : 'out'; }
      else if (ts === 0) { type = 'center'; guess = 'center'; } else { type = ts < 0 ? 'stable spiral' : 'unstable spiral'; guess = ts < 0 ? 'spiral in' : 'spiral out'; }
    } else {
      guess = 'line';
      if (o.rank === 0) type = 'all equilibria';
      else if (ts < 0) type = 'line, approach'; else if (ts > 0) type = 'line, leave'; else type = 'line, shear';
    }
    // eigen-directions
    let vecs = null;
    if (!o.complex) {
      if (K.exact && roots.every(z => z.k === 'q')) {
        const ls = qeq(roots[0].q, roots[1].q) ? [roots[0].q] : [roots[0].q, roots[1].q];
        vecs = ls.map(l => ({ l: qstr(l), vs: nullSpace(A.map((r, i) => r.map((x, j) => i === j ? qs(x, l) : x))) }));
      } else if (K.exact) { // c ± coef√m: (b, λ − a), or (λ − d, c) when b = 0
        const [a, b, c, d] = [A[0][0], A[0][1], A[1][0], A[1][1]];
        vecs = roots.map(z => {
          if (qsign(b)) { const off = qs(z.c, a); return { l: zstr(z), vs: [[qstr(b), zstr({ ...z, c: off })]] }; }
          const off = qs(z.c, d); return { l: zstr(z), vs: [[zstr({ ...z, c: off }), qstr(c)]] }; });
      } else {
        const [a, b, c, d] = A.flat();
        vecs = roots.map(z => { const l = z.re; let v = Math.abs(b) > tol ? [b, l - a] : Math.abs(c) > tol ? [l - d, c] : (Math.abs(a - l) < tol ? [1, 0] : [0, 1]); const s = Math.abs(v[0]) > tol ? v[0] : v[1]; return { l: zstr(z), vs: [v.map(x => fmt(x / s))] }; });
        if (Math.abs(roots[0].re - roots[1].re) < 1e-9) vecs = [vecs[0]];
      }
    }
    // turning direction for complex eigenvalues: at (1, 0) the velocity is (a, c)
    const turn = o.complex ? (K.sign(A[1][0]) > 0 ? 'anticlockwise' : 'clockwise') : null;
    return { type, guess, vecs, turn, discStr: K.str(disc), discSign: qs_ };
  }
  function type3(o) {
    const guess = o.asym ? 'all to 0' : o.stable ? 'bounded' : o.neg > 0 ? 'some to 0' : 'none to 0';
    return { type: null, guess };
  }
  return { parse, analyse, polyStr, quadRoots, cubicRoots, listStr, reNum, imNum, QF, NF, Q, qstr, fmt, vstr, MINUS };
})();

// ---- a seed made from the student's matrix: questions, ladders, the first guess and the flower ----
const LINEAR = (() => {
  const { MINUS } = LIN, T6 = 6;
  const uniq = (correct, cands, max = 4) => { const out = [correct]; for (const c of cands) if (c && !out.includes(c) && out.length < max) out.push(c); return out; };
  // choices with the right answer first, shuffled the same way every time for this seed (as the built seeds are)
  function shuffled(key, choices) {
    let h = 2166136261; for (const ch of key) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    const rnd = () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296;
    const idx = choices.map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return { choices: idx.map(i => choices[i]), correct: idx.indexOf(0) };
  }
  const Qn = (id, prompt, choices, explain, hint, ladder) => ({ id, kind: 'one', prompt, ...shuffled(id, choices), explain, hint, ladder });
  const show = (prompt, answer) => ({ prompt, answer });
  const clean = t => String(t).trim().replace(/-/g, MINUS).replace(/\s+/g, '');
  const matStr = cells => '(' + cells.map(r => r.map(clean).join(' ')).join(' ; ') + ')';
  const TYPE = {
    'saddle': 'A saddle', 'stable node': 'A stable node', 'unstable node': 'An unstable node',
    'stable spiral': 'A stable spiral (focus)', 'unstable spiral': 'An unstable spiral (focus)', 'center': 'A center: closed orbits round the origin',
    'stable degenerate node': 'A stable degenerate node (a single eigen-direction)', 'unstable degenerate node': 'An unstable degenerate node (a single eigen-direction)',
    'stable star': 'A stable star (every direction is an eigen-direction)', 'unstable star': 'An unstable star (every direction is an eigen-direction)',
    'line, approach': 'A line of equilibria; the other solutions approach it', 'line, leave': 'A line of equilibria; the other solutions move away from it',
    'line, shear': 'A line of equilibria; the other solutions move parallel to it', 'all equilibria': 'Every point is an equilibrium'
  };
  const NEAR = {
    'saddle': ['stable node', 'unstable node', 'center'], 'stable node': ['unstable node', 'stable spiral', 'saddle'], 'unstable node': ['stable node', 'unstable spiral', 'saddle'],
    'stable spiral': ['unstable spiral', 'center', 'stable node'], 'unstable spiral': ['stable spiral', 'center', 'unstable node'], 'center': ['stable spiral', 'unstable spiral', 'saddle'],
    'stable degenerate node': ['stable star', 'stable spiral', 'unstable degenerate node'], 'unstable degenerate node': ['unstable star', 'unstable spiral', 'stable degenerate node'],
    'stable star': ['stable degenerate node', 'stable node', 'unstable star'], 'unstable star': ['unstable degenerate node', 'unstable node', 'stable star'],
    'line, approach': ['line, leave', 'line, shear', 'saddle'], 'line, leave': ['line, approach', 'line, shear', 'saddle'], 'line, shear': ['line, approach', 'all equilibria', 'center'],
    'all equilibria': ['line, shear', 'center', 'stable star']
  };
  const GUESS2 = [['in', 'Tend to the origin without circling it'], ['spiral in', 'Spiral into the origin'], ['center', 'Go round closed curves'], ['spiral out', 'Spiral away from the origin'],
    ['out', 'Run away from the origin without circling it'], ['saddle', 'A few come in, most run away'], ['line', 'Something else: whole lines of rest points']];
  const GUESS3 = [['all to 0', 'Every solution tends to 0'], ['bounded', 'Every solution stays bounded, but not all tend to 0'], ['some to 0', 'Some solutions tend to 0, others run off'], ['none to 0', 'No solution tends to 0 except the one at rest there']];
  const SHORT = { 'saddle': 'a saddle', 'stable node': 'a stable node', 'unstable node': 'an unstable node', 'stable spiral': 'a stable spiral', 'unstable spiral': 'an unstable spiral',
    'center': 'a center', 'stable degenerate node': 'a stable degenerate node', 'unstable degenerate node': 'an unstable degenerate node', 'stable star': 'a stable star', 'unstable star': 'an unstable star',
    'line, approach': 'a line of equilibria that the other solutions approach', 'line, leave': 'a line of equilibria that the other solutions leave',
    'line, shear': 'a line of equilibria, with the other solutions sliding parallel to it', 'all equilibria': 'every point is at rest' };
  const STAB = ['Asymptotically stable', 'Stable, but not asymptotically stable', 'Unstable'];

  // wrong eigenvalues that look like the right ones: all negated, all shifted by ±1, real and imaginary swapped
  function eigChoices(o) {
    const QF = LIN.QF, one = LIN.Q(1), map = (f) => o.roots.map(f);
    const neg = z => z.k === 'q' ? { ...z, q: QF.neg(z.q) } : z.k === 'n' ? { ...z, re: -z.re, im: -z.im } : { ...z, c: QF.neg(z.c), s: z.k === 's' ? -z.s : z.s };
    const shift = d => z => z.k === 'q' ? { ...z, q: QF.add(z.q, LIN.Q(d)) } : z.k === 'n' ? { ...z, re: z.re + d } : { ...z, c: QF.add(z.c, LIN.Q(d)) };
    const flip = z => z.k === 's' ? { ...z, k: 'i' } : z.k === 'i' ? { ...z, k: 's' } : z.k === 'n' ? { ...z, re: z.re, im: 0, _im: z.im } : z;
    const flipN = rs => rs.some(z => z.k === 'n' && Math.abs(z.im) > 1e-12) ? rs.map(z => Math.abs(z.im) > 1e-12 ? { ...z, re: z.re + (z.im > 0 ? 1 : -1) * Math.abs(z.im), im: 0 } : z) : rs;
    const key = rs => rs.map(z => [LIN.reNum(z), LIN.imNum(z)]).map(([a, b]) => a.toFixed(6) + ',' + Math.abs(b).toFixed(6)).sort().join(';');
    const cands = [map(neg), map(shift(1)), map(shift(-1)), flipN(map(flip)), map(shift(2)), map(shift(-2))];
    const out = [o.eig], keys = [key(o.roots)];
    for (const rs of cands) { const k = key(rs); if (!keys.includes(k) && out.length < 4) { keys.push(k); out.push(LIN.listStr(rs)); } }
    return out;
  }
  // a fallback when trace and determinant leave too few different choices
  const pad = (list, more) => { for (const m of more) if (list.length < 4 && !list.includes(m)) list.push(m); return list; };
  // the characteristic polynomial: the general recipe, then the shortcut that fits this matrix
  const lamMinus = (K, x) => { const sg = K.sign(x); return sg === 0 ? 'λ' : sg > 0 ? `(λ − ${K.str(x)})` : `(λ + ${K.str(K.neg(x))})`; };
  function polyLadder(o) {
    const { K, A, n } = o, z = (i, j) => !K.sign(A[i][j]), idx = [...Array(n).keys()];
    const upper = idx.every(i => idx.every(j => j >= i || z(i, j))), lower = idx.every(i => idx.every(j => j <= i || z(i, j)));
    let cut;
    if (upper || lower) cut = `Here A is ${upper && lower ? 'diagonal' : upper ? 'upper triangular' : 'lower triangular'}, so det(λI − A) is the product of λ minus the diagonal entries: ${idx.map(i => lamMinus(K, A[i][i])).join('')}.`;
    else if (n === 3) {
      const i = idx.find(k => idx.every(j => j === k || z(k, j)) || idx.every(j => j === k || z(j, k)));
      if (i !== undefined) {
        const rest = idx.filter(k => k !== i), [p, q] = rest, a = A[p][p], b = A[p][q], c = A[q][p], d = A[q][q];
        const byRow = idx.every(j => j === i || z(i, j));
        cut = `Here ${byRow ? 'row' : 'column'} ${i + 1} is zero off the diagonal, so expanding along it splits off the factor ${lamMinus(K, A[i][i])}, times the characteristic polynomial of the 2 × 2 block that is left, ${LIN.polyStr(K, [K.neg(K.add(a, d)), K.sub(K.mul(a, d), K.mul(b, c))])}.`;
      }
    }
    if (!cut) cut = n === 2 ? `For any 2 × 2 matrix, det(λI − A) = λ² − (trace A)λ + det A. Here trace A = ${K.str(o.tr)} and det A = ${K.str(o.det)}.`
      : `No zeros to use here, but for any 3 × 3 matrix det(λI − A) = λ³ − (trace A)λ² + Mλ − det A, where M is the sum of the three principal 2 × 2 minors. Here trace A = ${K.str(o.tr)}, M = ${K.str(o.M)} and det A = ${K.str(o.det)}.`;
    return [show('How does one compute the characteristic polynomial of a matrix?', 'It is det(λI − A), the determinant of the matrix with λ − aᵢᵢ on the diagonal and −aᵢⱼ off it (det(A − λI) is the same up to sign). Compute it like any determinant, for instance by expanding along a row.'),
      show('Sometimes there are shortcuts: a triangular matrix, a row or column with zeros, or a formula in terms of trace and determinant. Which one helps here?', cut)];
  }
  const POLY_HINT = 'Recall from linear algebra how one computes the characteristic polynomial of a matrix.';
  function stabilityQ(id, o) {
    const k = o.asym ? 0 : o.stable ? 1 : 2;
    const why = o.asym ? `Every eigenvalue (${o.eig}) has negative real part, so every solution tends to 0.`
      : o.stable ? `No eigenvalue (${o.eig}) has positive real part, and those with real part 0 come with a full set of eigenvectors, so solutions stay bounded but do not all tend to 0.`
      : o.pos ? `An eigenvalue (${o.eig}) has positive real part, so some solutions grow without bound.`
      : `No eigenvalue has positive real part, but the eigenvalue 0 has fewer independent eigenvectors than its multiplicity (A has rank ${o.rank}), so some solutions grow like t.`;
    return Qn(id, 'Is the origin stable?', [STAB[k], ...STAB.filter((_, i) => i !== k)], why,
      'Look at the real parts of the eigenvalues.',
      [show('How many eigenvalues, counted with multiplicity, have negative, zero and positive real part?', `${o.neg} negative, ${o.zeroRe} zero, ${o.pos} positive.`),
       show('What is the rule?', 'All real parts negative: asymptotically stable. Any positive: unstable. Real parts zero (none positive): stable exactly when those eigenvalues have a full set of eigenvectors.')]);
  }

  function questions2(id, o, cells) {
    const { K } = o, [[a, b], [c, d]] = o.A, ct = cells.flat().map(clean), Qs = [];
    const s = x => K.str(x), T = o.tr, D = o.det, ad = K.mul(a, d), bc = K.mul(b, c);
    Qs.push(Qn(id + '-trdet', 'What are the trace and the determinant of A?',
      uniq(`trace ${s(T)}, determinant ${s(D)}`, [`trace ${s(T)}, determinant ${s(K.neg(D))}`, `trace ${s(K.neg(T))}, determinant ${s(D)}`, `trace ${s(T)}, determinant ${s(K.add(ad, bc))}`, `trace ${s(D)}, determinant ${s(T)}`, `trace ${s(K.sub(a, d))}, determinant ${s(D)}`, `trace ${s(K.add(T, K.one))}, determinant ${s(D)}`, `trace ${s(T)}, determinant ${s(K.add(D, K.one))}`, `trace ${s(T)}, determinant ${s(K.sub(D, K.one))}`]),
      `The trace is the sum of the diagonal entries: ${ct[0]} + ${ct[3]} = ${s(T)}. The determinant is ad − bc = ${s(ad)} − (${s(bc)}) = ${s(D)}.`,
      'Trace: add the diagonal. Determinant: ad − bc.',
      [show('Which entries lie on the diagonal?', `${ct[0]} and ${ct[3]}.`), show('Compute ad and bc.', `ad = ${s(ad)}, bc = ${s(bc)}.`)]));
    const P = p => LIN.polyStr(K, p);
    Qs.push(Qn(id + '-poly', 'Which polynomial has the eigenvalues of A as its roots?',
      uniq(o.polyStr, [P([T, D]), P([K.neg(T), K.neg(D)]), P([K.neg(D), T]), P([T, K.neg(D)]), P([K.neg(T), K.add(D, K.one)]), P([K.neg(K.add(T, K.one)), D]), P([K.neg(T), K.sub(D, K.one)])]),
      `det(λI − A) = λ² − (trace A)λ + det A = ${o.polyStr}.`, POLY_HINT, polyLadder(o)));
    const discWord = o.discSign > 0 ? 'positive: two different real eigenvalues' : o.discSign < 0 ? 'negative: a complex pair' : 'zero: one double eigenvalue';
    Qs.push(Qn(id + '-eig', 'What are the eigenvalues of A?', eigChoices(o),
      `With T = trace A = ${s(T)} and D = det A = ${s(D)}, the roots of ${o.polyStr} are λ = (T ± √(T² − 4D))/2, and T² − 4D = ${o.discStr}. So the eigenvalues are ${o.eig}.`,
      'Use the quadratic formula on the characteristic polynomial.',
      [show('Compute the discriminant T² − 4D.', o.discStr + '.'), show('Is it positive, zero or negative? What does that tell you?', discWord[0].toUpperCase() + discWord.slice(1) + '.')]));
    // eigen-directions, or the sense of turning
    if (o.complex) {
      const cs = K.sign(c), ccw = o.turn === 'anticlockwise';
      Qs.push(Qn(id + '-turn', 'Which way do the solutions turn round the origin?',
        [ccw ? 'Anticlockwise' : 'Clockwise', ccw ? 'Clockwise' : 'Anticlockwise', 'They do not turn'],
        `At the point (1, 0) the velocity is Ax = (${ct[0]}, ${ct[2]}). Its second component is ${cs > 0 ? 'positive, so solutions there move up' : 'negative, so solutions there move down'}: ${o.turn}.`,
        'Look at the velocity at one point, say (1, 0).',
        [show('What is Ax at the point (1, 0)?', `(${ct[0]}, ${ct[2]}), the first column of A.`)]));
    } else if (o.vecs && o.vecs.length === 2) {
      const [e1, e2] = o.vecs, v1 = LIN.vstr(e1.vs[0]), v2 = LIN.vstr(e2.vs[0]), raw = e1.vs[0];
      const sw = LIN.vstr([raw[1], raw[0]]), perp = typeof raw[0] === 'object' && raw[0].n !== undefined ? LIN.vstr([LIN.QF.neg(raw[1]), raw[0]]) : null;
      Qs.push(Qn(id + '-vec', `Which vector is an eigenvector for λ = ${e1.l}?`, uniq(v1, [v2, perp, sw, '(1, 0)', '(0, 1)', '(1, 1)']),
        `An eigenvector v solves (A − λI)v = 0. With λ = ${e1.l} the two rows of A − λI are multiples of each other, and ${v1} solves them: A${v1} = ${e1.l}·${v1}.`,
        'Solve (A − λI)v = 0, using one row.',
        [show('Write the first row of (A − λI)v = 0.', `(a − λ)v₁ + b v₂ = 0, with a = ${ct[0]}, b = ${ct[1]}.`), show('Which vector solves it?', `v = (b, λ − a) works when b ≠ 0, or else (λ − d, c): here ${v1}, up to a multiple.`)]));
    } else if (o.vecs && o.vecs.length === 1) {
      const e = o.vecs[0], all = e.vs.length === 2, v = all ? null : LIN.vstr(e.vs[0]);
      const right = all ? 'Every nonzero vector' : `Only the multiples of ${v}`;
      Qs.push(Qn(id + '-vec', `A has the single eigenvalue ${e.l}. Which vectors are its eigenvectors?`,
        uniq(right, ['Every nonzero vector', ...['(1, 0)', '(0, 1)', '(1, 1)', '(1, −1)'].map(w => `Only the multiples of ${w}`)]),
        all ? `A = ${e.l}·I, so Av = ${e.l}v for every v.` : `A − ${e.l}I is not zero but has rank 1, so its null space is a single line: the multiples of ${v}.`,
        'Find the null space of A − λI.', [show('Is A − λI the zero matrix?', all ? 'Yes.' : 'No: it has rank 1, so its null space is a line.')]));
    }
    const t = o.type, tb = [t, ...NEAR[t]].map(k => TYPE[k]);
    const ds = K.sign(D), ts = K.sign(T);
    const why = ds < 0 ? `det A = ${s(D)} < 0: the eigenvalues are real with opposite signs, so the origin is a saddle.`
      : ds === 0 ? (o.rank === 0 ? 'A is the zero matrix, so nothing moves.' : `det A = 0: the eigenvalue 0 gives a line of equilibria (the null space of A). The other eigenvalue, ${s(T)}, ${ts < 0 ? 'is negative, so the other solutions approach the line' : ts > 0 ? 'is positive, so the other solutions move away from it' : 'is 0 too, so the other solutions slide parallel to the line'}.`)
      : o.discSign < 0 ? (ts === 0 ? `det A > 0, T² − 4D < 0 and trace 0: purely imaginary eigenvalues, a center.` : `det A > 0 and T² − 4D < 0: complex eigenvalues with real part ${s(LIN.QF.exact && o.exact ? LIN.QF.div(T, LIN.Q(2)) : K.div(T, 2))}, a ${ts < 0 ? 'stable' : 'unstable'} spiral.`)
      : o.discSign === 0 ? `det A > 0 and T² − 4D = 0: a double eigenvalue, ${t.includes('star') ? 'and A is a multiple of I, so every direction is an eigen-direction: a star' : 'with only one eigen-direction: a degenerate node'}; trace ${ts < 0 ? 'negative: stable' : 'positive: unstable'}.`
      : `det A > 0 and T² − 4D > 0: two real eigenvalues of the same sign, a node; trace ${ts < 0 ? 'negative: stable' : 'positive: unstable'}.`;
    Qs.push(Qn(id + '-type', 'What does the phase portrait near the origin look like?', tb, why, 'Determinant first, then the discriminant, then the trace.',
      [show('What is the sign of det A? (Negative means a saddle; zero means a line of equilibria.)', s(D) + '.'), show('What is the sign of T² − 4 det A? (Negative means the solutions turn.)', o.discStr + '.'), show('What is the sign of the trace? (It decides in or out.)', s(T) + '.')]));
    Qs.push(stabilityQ(id + '-stab', o));
    return Qs;
  }

  function questions3(id, o, cells) {
    const { K } = o, Qs = [], s = x => K.str(x), T = o.tr, D = o.det, M = o.M, ct = cells.map(r => r.map(clean));
    Qs.push(Qn(id + '-trdet', 'What are the trace and the determinant of A?',
      uniq(`trace ${s(T)}, determinant ${s(D)}`, [`trace ${s(T)}, determinant ${s(K.neg(D))}`, `trace ${s(K.neg(T))}, determinant ${s(D)}`, `trace ${s(D)}, determinant ${s(T)}`, `trace ${s(K.add(T, K.one))}, determinant ${s(D)}`, `trace ${s(T)}, determinant ${s(K.add(D, K.one))}`, `trace ${s(T)}, determinant ${s(K.sub(D, K.one))}`]),
      `The trace is the sum of the diagonal entries, ${ct[0][0]} + ${ct[1][1]} + ${ct[2][2]} = ${s(T)}. Expanding along the first row gives the determinant ${s(D)}.`,
      'Trace: add the diagonal. Determinant: expand along a row.',
      [show('Which entries lie on the diagonal?', `${ct[0][0]}, ${ct[1][1]} and ${ct[2][2]}.`), show('Expanding along the first row, what are the three 2×2 minors?', 'The determinants left after crossing out row 1 and each column in turn; then add them with signs +, −, +, each times its entry.')]));
    const P = p => LIN.polyStr(K, p);
    Qs.push(Qn(id + '-poly', 'Which polynomial has the eigenvalues of A as its roots?',
      uniq(o.polyStr, [P([T, M, D]), P([K.neg(T), K.neg(M), K.neg(D)]), P([K.neg(T), M, D]), P([T, M, K.neg(D)]), P([K.neg(T), K.add(M, K.one), K.neg(D)]), P([K.neg(T), M, K.neg(K.add(D, K.one))])]),
      `det(λI − A) = λ³ − (trace A)λ² + Mλ − det A, where M = ${s(M)} is the sum of the three principal 2×2 minors. So it is ${o.polyStr}.`,
      POLY_HINT, polyLadder(o)));
    const anyRational = o.roots.some(z => z.k === 'q');
    Qs.push(Qn(id + '-eig', 'What are the eigenvalues of A?', eigChoices(o),
      anyRational && o.exact ? `${o.polyStr} has the root λ = ${LIN.qstr(o.roots.find(z => z.k === 'q').q)} (try small divisors of the constant term); dividing it out leaves a quadratic. The eigenvalues are ${o.eig}.` : `${o.polyStr} has no rational root, so its roots are found numerically: ${o.eig}.`,
      'Look for a root among small whole numbers or fractions, then divide it out.',
      [show('Try λ = 0, ±1, ±2, … in the characteristic polynomial. Which is a root?', anyRational && o.exact ? `λ = ${LIN.qstr(o.roots.find(z => z.k === 'q').q)}.` : 'None of them: this one has to be solved numerically.')]));
    Qs.push(stabilityQ(id + '-stab', o));
    const where = ['From every starting point', 'From the points of a plane through 0', 'From the points of a line through 0', 'Only from 0 itself'];
    const kk = 3 - o.neg;
    Qs.push(Qn(id + '-basin', 'From which starting points do the solutions tend to 0?', [where[kk], ...where.filter((_, i) => i !== kk)],
      `The solutions that tend to 0 are those starting in the stable subspace, spanned by the (generalised) eigenvectors of the eigenvalues with negative real part. Here ${o.neg} of the three eigenvalues, counted with multiplicity, have negative real part, so that subspace has dimension ${o.neg}.`,
      'Count the eigenvalues with negative real part.',
      [show('How many eigenvalues, counted with multiplicity, have negative real part?', String(o.neg) + '.')]));
    Qs.push(Qn(id + '-turn', 'Do some solutions turn round an axis as they move?',
      o.complex ? ['Yes: A has a complex pair of eigenvalues', 'No: all eigenvalues of A are real'] : ['No: all eigenvalues of A are real', 'Yes: A has a complex pair of eigenvalues'],
      o.complex ? `The eigenvalues ${o.eig} include a complex pair, so in the plane of its eigenvectors the solutions turn.` : `The eigenvalues ${o.eig} are all real, so nothing turns.`,
      'Are all the eigenvalues real?', [show('Are all the eigenvalues real?', o.complex ? 'No.' : 'Yes.')]));
    return Qs;
  }

  // the flower: one petal is a trajectory of ẋ = Ax
  function flowerSpec(o) {
    const A = o.A.map(r => r.map(x => o.exact ? LIN.QF.num(x) : x)), n = o.n;
    const F = p => A.map(r => r.reduce((s, x, j) => s + x * p[j], 0));
    const sz = Math.max(1e-3, ...o.roots.map(z => Math.hypot(LIN.reNum(z), LIN.imNum(z))));
    const spec = { F, p0: n === 2 ? [1, .37] : [1, .37, -.21], T: 2.5 / sz, h: Math.min(.01, .25 / sz), N: 5 };
    if (n === 3) spec.proj = p => [p[0] + .45 * p[2], p[1] - .3 * p[2]];
    if (o.type === 'center') { const w = Math.abs(LIN.imNum(o.roots[0])); spec.T = 2 * Math.PI / w * 1.02; spec.closed = .02; spec.N = 6; }
    if (o.neg && o.pos) { spec.both = true; spec.T = 1.4 / sz; }
    return spec;
  }

  function build(rec) {
    const cells = rec.cells.map(r => r.map(LIN.parse)), o = LIN.analyse(cells), id = rec.id, n = o.n;
    const eq = `ẋ = Ax,  A = ${matStr(rec.cells)}`;
    const qs = n === 2 ? questions2(id, o, rec.cells) : questions3(id, o, rec.cells);
    const G = n === 2 ? GUESS2 : GUESS3, gi = G.findIndex(g => g[0] === o.guess);
    const title = n === 2 ? TYPE[o.type] : o.asym ? 'A sink in space' : o.stable ? 'Bounded motion in space' : o.neg ? 'A saddle in space' : o.pos ? 'A source in space' : 'A slow drift in space';
    const sentence = o.asym ? 'every solution tends to 0' : o.stable ? 'solutions stay bounded but do not all tend to 0' : o.neg ? 'some solutions tend to 0 while others run off' : 'no solution except 0 tends to 0';
    const look = SEEDS.filter(x => x.C && !x.custom), C = look.length ? look[(rec.k * 7 + 3) % look.length].C : undefined;
    return {
      id, custom: true, n, cells: rec.cells, title, eq, shelf: 'mine', form: n === 2 ? 'shrub' : 'tree', price: n === 2 ? 2 : 3,
      latin: rec.name || (n === 2 ? 'Linearis plana' : 'Linearis spatialis') + ' No. ' + rec.k, flower: id, leaf: 'ovate', C,
      meaning: `Eigenvalues ${o.eig}: ${sentence}.${o.exact ? '' : ' (Your entries include √, π or e, so these checks were done numerically.)'}`,
      topics: { [T6]: { know: `Eigenvalues ${o.eig}; ${title.toLowerCase()}.`, questions: qs } },
      anticipation: { prompt: 'Look at the matrix you chose. What will the solutions do?', choices: G.map(g => g[1]), correct: gi, revealTopic: T6,
        caution: 'This is a guess from the numbers alone. The plant will check it once you have answered its questions.',
        reveal: `The eigenvalues are ${o.eig}${n === 2 ? (o.type.startsWith('line') ? ', so there is ' : o.type === 'all equilibria' ? ', so ' : ', so the origin is ') + SHORT[o.type] : ''}: ${sentence}.` },
      analysis: o, spec: flowerSpec(o)
    };
  }
  function register(rec) {
    try { const sd = build(rec); const old = SEEDS.findIndex(x => x.id === sd.id); if (old >= 0) SEEDS.splice(old, 1); SEEDS.push(sd); FLOWERS[sd.id] = (R, C, rand) => orbitFlower(R, C, rand, sd.spec); return sd; }
    catch (e) { console.warn('linear seed', rec, e); return null; }
  }
  return { build, register, matStr, clean };
})();

// ---- the designer: two blank packets on the last shelf, 2 × 2 and 3 × 3; the student fills in A ----
function designerPacketSVG(n = 2) {
  const [W, H] = PACKET[n === 2 ? 'shrub' : 'tree'], r = rng('designer' + n), j = () => f((r() - .5) * 1.6), paper = n === 2 ? '#efe6cf' : '#e9e2d0', deep = '#4f6a7a';
  const body = `M4 ${18 + +j()} L${W / 2} ${17 + +j()} L${W - 4} ${18 + +j()} L${W - 4 + +j()} ${H - 4} L${W / 2} ${H - 3 + +j()} L${4 + +j()} ${H - 4}Z`;
  const step = 21, cx = W / 2 + 12, y0 = n === 2 ? 98 : 90, x0 = cx - (n - 1) * step / 2, top = y0 - 16, bot = y0 + (n - 1) * step + 8;
  const br = (x, flip) => `<path d="M${x} ${top} Q${x + (flip ? 9 : -9)} ${(top + bot) / 2} ${x} ${bot}" fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" filter="url(#ink)"/>`;
  let qs = ''; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) qs += `<text x="${x0 + b * step}" y="${y0 + a * step}" font-family="Georgia,serif" font-size="16" font-style="italic" fill="${deep}" text-anchor="middle">?</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">${DEFS2}
  <path d="M8 6 L${W - 8} 6 L${W - 4} 19 L4 19Z" fill="${mix(paper, '#8a7a5a', .3)}" stroke="${INK}" stroke-width=".7" filter="url(#ink)"/>
  <path d="${body}" fill="${paper}" filter="url(#wash)"/><path d="${body}" fill="none" stroke="${INK}" stroke-width=".8" filter="url(#ink)"/>
  <rect x="11" y="27" width="${W - 22}" height="${H - 37}" fill="none" stroke="${deep}" stroke-width="1" stroke-dasharray="5 3" opacity=".7"/>
  <text x="${x0 - 22}" y="${(top + bot) / 2 + 5}" font-family="Georgia,serif" font-size="15" font-style="italic" fill="${INK}" text-anchor="end">A =</text>
  ${br(x0 - 12, false)}${br(x0 + (n - 1) * step + 12, true)}${qs}
  <text x="${W / 2}" y="${bot + 30}" font-family="Georgia,serif" font-size="13" fill="${deep}" text-anchor="middle">${n} × ${n}</text></svg>`;
}
const DESIGNER_ID = '__designer';
const isDesigner = x => typeof x === 'string' && x.startsWith(DESIGNER_ID);
function designerPacketHTML(n) {
  const [W, H] = PACKET[n === 2 ? 'shrub' : 'tree'];
  return `<div class="slot" style="--w:${W}px;--h:${H}px;--tilt:${n === 2 ? -1.2 : 1}deg"><button class="pk" type="button" data-design="${n}" aria-label="A blank ${n} by ${n} linear packet: you choose the matrix. ${n} coins">
    <span class="art" data-art="${DESIGNER_ID + n}"></span><span class="pk-latin">Your own, ${n} × ${n}</span><span class="pk-foot"><span class="pk-eq">ẋ = Ax</span></span></button>
    <span class="ptag" aria-hidden="true">${coinSVG}${n}</span></div>`;
}
function openDesigner(n = 2, keep) {
  const d = $('packet'), price = n === 2 ? 2 : 3, old = keep || {};
  d.style.setProperty('--deep', '#4f6a7a'); d.style.setProperty('--tint', '#f1ede0');
  d.innerHTML = `<button class="x" type="button" data-close aria-label="Close">×</button>
  <div class="designer"><p class="kicker">A seed of your own · ${n} × ${n} · ${coins(price)}</p><h2>Choose the ${n} × ${n} matrix A</h2><p class="eq big">ẋ = Ax</p>
    <p>Any numbers you like: whole numbers, fractions such as 3/4, decimals, √2, π. You will guess what the solutions do, then grow the plant to find out.</p>
    <div class="matwrap"><span class="Aeq">A =</span><div class="mat" style="--n:${n}">${[...Array(n * n)].map((_, i) => `<input type="text" inputmode="text" autocomplete="off" spellcheck="false" aria-label="Row ${Math.floor(i / n) + 1}, column ${i % n + 1}" data-i="${i}" value="${esc((old.cells || [])[i] || '')}" placeholder="0">`).join('')}</div></div>
    <p class="lerr" role="status"></p>
    <label class="lname">Name your plant (optional) <input type="text" maxlength="28" data-name value="${esc(old.name || '')}" placeholder="e.g. Linearis mea"></label>
    <div class="row"><button class="btn" type="button" data-close2>Back to the store</button><button class="btn main" type="button" data-make disabled>Make this seed · ${coins(price)}</button></div>
    <p class="note small">Its questions belong to <i>${TOPICS[6]}</i> and open after lecture 7.</p></div>`;
  if (!d.open) d.showModal();
  const ins = [...d.querySelectorAll('.mat input')], err = d.querySelector('.lerr'), make = d.querySelector('[data-make]'), nm = d.querySelector('[data-name]');
  const close = () => d.close(); d.querySelector('[data-close]').onclick = close; d.querySelector('[data-close2]').onclick = close;
  const read = () => {
    let bad = null; const cells = ins.map((el, i) => { const t = el.value.trim() || ''; let ok = !!t; if (t) try { LIN.parse(t); } catch (e) { ok = false; bad = bad || [i, e.message]; } el.classList.toggle('bad', !!t && !ok); return t; });
    const empty = cells.some(c => !c);
    err.textContent = bad ? `Row ${Math.floor(bad[0] / n) + 1}, column ${bad[0] % n + 1}: ${bad[1] === 'not a number' || bad[1] === 'bracket' ? 'this is not a number I can read. Try 3, −1/2, 0.25, √2 or 2π.' : bad[1] + '.'}` : '';
    const poor = ST.coins < price; if (!bad && !empty && poor) err.textContent = `You need ${coins(price - ST.coins)} more. Answer real questions in your garden to earn them.`;
    make.disabled = !!bad || empty || poor; return cells;
  };
  ins.forEach((el, i) => { el.oninput = read; el.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); (ins[i + 1] || make).focus(); } }; });
  read(); (ins.find(el => !el.value) || ins[0]).focus();
  make.onclick = () => {
    const flat = read(); if (make.disabled) return;
    const cells = [...Array(n)].map((_, r) => flat.slice(r * n, r * n + n).map(t => t.replace(/\s+/g, ' ')));
    const sameAs = (ST.custom || []).find(c => c.cells.length === n && c.cells.flat().map(LINEAR.clean).join('|') === cells.flat().map(LINEAR.clean).join('|'));
    if (sameAs) { err.textContent = `You already grow this matrix: ${SEED(sameAs.id) ? nameOf(SEED(sameAs.id)) : 'it is in your garden'}. Change an entry to make a new seed.`; return; }
    const k = (ST.custom || []).length + 1, rec = { id: 'lin-' + Date.now().toString(36), k, n, cells, name: nm.value.trim().slice(0, 28) || null };
    const sd = LINEAR.register(rec); if (!sd) { err.textContent = 'Something went wrong with this matrix. Please try other numbers.'; return; }
    ST.custom = [...(ST.custom || []), rec]; ST.coins -= sd.price; ST.bag.push(sd.id); save(); hud(); d.close(); closeStore(); startPlanting(sd.id);
  };
}
