// ---------------- the painted garden: ink and watercolour on paper ----------------
const SW = 1600, SH = 1000, WALL = [300, 404];
const wrapSVG = (body, w = SW, h = SH) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${DEFS2}${body}</svg>`;
const smoothPath = pts => { const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], n = pts.length; let d = 'M' + m(pts[n - 1], pts[0]).map(f).join(' '); for (let i = 0; i < n; i++) { const q = m(pts[i], pts[(i + 1) % n]); d += `Q${f(pts[i][0])} ${f(pts[i][1])} ${f(q[0])} ${f(q[1])}`; } return d + 'Z'; };
const blob = (cx, cy, rx, ry, r, n = 12, j = .2) => { const p = []; for (let k = 0; k < n; k++) { const a = k / n * 6.283, q = 1 + (r() - .5) * j * 2; p.push([cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]); } return smoothPath(p); };
const inkLine = (d, w = .9, o = 1) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" opacity="${o}" stroke-linecap="round" filter="url(#ink)"/>`;

function skySVG() {
  return wrapSVG(`<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#bcd5dc"/><stop offset=".7" stop-color="#e9e6d2"/><stop offset="1" stop-color="#f1e7cf"/></linearGradient><radialGradient id="sun" cx=".78" cy=".12" r=".4"><stop stop-color="#fff4cf" stop-opacity=".95"/><stop offset="1" stop-color="#fff4cf" stop-opacity="0"/></radialGradient></defs><rect width="${SW}" height="420" fill="url(#sky)" filter="url(#wash)"/><rect width="${SW}" height="420" fill="url(#sun)"/>`, SW, 420);
}
function cloudSVG(seed) {
  const r = rng('cloud' + seed); let s = '';
  for (let k = 0; k < 6; k++) s += `<path d="${blob(60 + k * 34 + r() * 10, 50 + (r() - .5) * 14 - Math.sin(k / 5 * Math.PI) * 18, 34 + r() * 18, 24 + r() * 10, r)}" fill="#fbf7ec" opacity=".9"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 110">${DEFS2}<g filter="url(#wash)">${s}</g><path d="M40 84Q150 92 270 82" stroke="#a9b8bd" stroke-width="1" fill="none" opacity=".6"/></svg>`;
}

function gardenSVG() {
  const r = rng('garden'); let s = '';
  // distant hills and the trees beyond the wall
  s += `<path d="M0 262Q220 214 470 246T960 232Q1240 196 1600 248V330H0Z" fill="#b5c3a4" filter="url(#wash)"/>` + inkLine('M0 262Q220 214 470 246T960 232Q1240 196 1600 248', .7, .5);
  for (let k = 0; k < 30; k++) { const x = k * 56 + r() * 30, rr = 30 + r() * 34, y = 300 - rr * .5; s += `<path d="${blob(x, y, rr, rr * .9, r, 11, .18)}" fill="${['#8fa585', '#7d977a', '#9db293'][k % 3]}" filter="url(#wash)"/>`; if (k % 2) s += inkLine(`M${f(x - rr)} ${f(y)}Q${f(x)} ${f(y - rr * 1.15)} ${f(x + rr)} ${f(y)}`, .6, .45); }
  // the old stone wall
  s += `<rect x="0" y="${WALL[0]}" width="${SW}" height="${WALL[1] - WALL[0]}" fill="#a49680" filter="url(#wash)"/>`;
  for (let row = 0, y = WALL[0] + 6; y < WALL[1] - 6; row++) {
    const h = 14 + r() * 8; let x = -r() * 40;
    while (x < SW) { const w = 30 + r() * 40; if (!(x + w > 580 && x < 700)) s += `<path d="${blob(x + w / 2, y + h / 2, w / 2 - 2, h / 2 - 1.5, r, 10, .08)}" fill="${['#d5c8aa', '#c7b997', '#cdbd9c', '#bdb092', '#d8cbb0'][Math.floor(r() * 5)]}" stroke="${INK}" stroke-width=".7" stroke-opacity=".7" filter="url(#wash)"/>`; x += w + 2; }
    y += h + 2;
  }
  s += `<rect x="0" y="${WALL[0] - 10}" width="${SW}" height="14" fill="#c9bd9f" stroke="${INK}" stroke-width=".8" stroke-opacity=".7" filter="url(#wash)"/>`;
  s += `<rect x="0" y="${WALL[1] - 26}" width="${SW}" height="26" fill="#3b4a22" opacity=".18" filter="url(#wash)"/>`;
  // the gate
  s += `<path d="M584 ${WALL[1]}V352Q640 286 696 352V${WALL[1]}Z" fill="#7d6040" filter="url(#wash)"/>`;
  for (let k = 0; k < 7; k++) s += inkLine(`M${598 + k * 14} ${WALL[1]}V${k > 1 && k < 5 ? 318 : 336}`, .7, .7);
  s += inkLine(`M584 ${WALL[1]}V352Q640 286 696 352V${WALL[1]}`, 1.2) + `<circle cx="684" cy="370" r="2.6" fill="${INK}"/>`;
  // climbing rose on the wall
  let vine = ''; for (let k = 0; k < 5; k++) { const x0 = 1040 + k * 50, pts = []; for (let i = 0; i <= 10; i++) pts.push([x0 + Math.sin(i * .9 + k) * 22, WALL[1] - i * 12]); vine += inkLine(P(pts), .8, .8); for (let i = 1; i < 10; i++) { const p = pts[i]; vine += leaf(p[0], p[1], r() * 360, 'ovate', 14, 5, 'colour', r, { leafLight: '#9aa86b', leafDark: '#5f7041' }); if (r() < .45) vine += `<circle cx="${f(p[0] + r() * 8 - 4)}" cy="${f(p[1] - 4)}" r="${f(3.5 + r() * 2.5)}" fill="${r() < .5 ? '#d98799' : '#e8aab5'}" stroke="${INK}" stroke-width=".5" filter="url(#wash)"/>`; } }
  s += vine;
  // lawn
  s += `<defs><linearGradient id="lawn" x2="0" y2="1"><stop stop-color="#a7b77a"/><stop offset="1" stop-color="#7f9757"/></linearGradient><filter id="mottle" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .009" numOctaves="3" seed="4"/><feColorMatrix type="matrix" values="0 0 0 0 .38  0 0 0 0 .48  0 0 0 0 .22  0 0 0 1.1 -.45"/></filter></defs>`;
  s += `<rect x="0" y="${WALL[1]}" width="${SW}" height="${SH - WALL[1]}" fill="url(#lawn)" filter="url(#wash)"/><rect x="0" y="${WALL[1]}" width="${SW}" height="${SH - WALL[1]}" filter="url(#mottle)" opacity=".9"/>`;
  // border along the wall foot
  s += `<path d="M0 ${WALL[1] - 4}H${SW}V${WALL[1] + 22}Q1200 ${WALL[1] + 34} 800 ${WALL[1] + 26}T0 ${WALL[1] + 28}Z" fill="#6f563a" filter="url(#wash)"/>`;
  for (let k = 0; k < 120; k++) {
    const x = r() * SW; if (x > 570 && x < 710) continue; const y = WALL[1] + 18 + r() * 8;
    if (k % 3 === 0) { for (let m = 0; m < 5; m++) { const a = (-90 + (m - 2) * 10) * Math.PI / 180, L = 16 + r() * 10; s += `<path d="M${f(x)} ${f(y)}L${f(x + Math.cos(a) * L)} ${f(y + Math.sin(a) * L)}" stroke="#5b6b3d" stroke-width=".8"/><ellipse cx="${f(x + Math.cos(a) * L)}" cy="${f(y + Math.sin(a) * L)}" rx="1.6" ry="5" transform="rotate(${f(a * 57.3 + 90)} ${f(x + Math.cos(a) * L)} ${f(y + Math.sin(a) * L)})" fill="#9586c4"/>`; } }
    else if (k % 3 === 1) s += `<path d="${blob(x, y - 6, 12 + r() * 6, 8 + r() * 3, r, 8, .2)}" fill="${['#7c9452', '#93a865', '#6c8448'][k % 3]}" filter="url(#wash)"/>`;
    else { s += `<path d="M${f(x)} ${f(y)}L${f(x + 1)} ${f(y - 14)}" stroke="#5b6b3d" stroke-width=".8"/>`; for (let m = 0; m < 6; m++) { const a = m * 60; s += `<ellipse cx="${f(x + 1 + Math.cos(a * Math.PI / 180) * 3.5)}" cy="${f(y - 14 + Math.sin(a * Math.PI / 180) * 3.5)}" rx="3" ry="1.4" transform="rotate(${a} ${f(x + 1 + Math.cos(a * Math.PI / 180) * 3.5)} ${f(y - 14 + Math.sin(a * Math.PI / 180) * 3.5)})" fill="#fbf6e6" stroke="${INK}" stroke-width=".3"/>`; } s += `<circle cx="${f(x + 1)}" cy="${f(y - 14)}" r="1.8" fill="#e5b43c"/>`; }
  }
  // the pond
  const pond = [1330, 760, 175, 62];
  s += `<defs><radialGradient id="water" cx=".45" cy=".4" r=".7"><stop stop-color="#cfe1dc"/><stop offset=".6" stop-color="#8fb3b0"/><stop offset="1" stop-color="#5f8b8b"/></radialGradient></defs>`;
  s += `<path d="${blob(pond[0], pond[1], pond[2] + 10, pond[3] + 8, rng('pondrim'), 14, .06)}" fill="#8f826b" filter="url(#wash)"/>`;
  s += `<path d="${blob(pond[0], pond[1], pond[2], pond[3], rng('pond'), 14, .06)}" fill="url(#water)" filter="url(#wash)"/>` + `<path d="${blob(pond[0], pond[1], pond[2], pond[3], rng('pond'), 14, .06)}" fill="none" stroke="${INK}" stroke-width="1" filter="url(#ink)"/>`;
  for (let k = 0; k < 5; k++) s += inkLine(`M${pond[0] - 120 + k * 50} ${pond[1] - 20 + k * 6}h${30 + k * 4}`, .5, .35);
  [[1250, 770, 22], [1300, 790, 16], [1395, 748, 19], [1430, 780, 14]].forEach(([x, y, rr], i) => { s += `<path d="M${x} ${y}m${rr} 0a${rr} ${rr * .45} 0 1 1 ${-rr * .2} ${-rr * .4}L${x} ${y}Z" fill="${i % 2 ? '#7f9a55' : '#93ab63'}" stroke="${INK}" stroke-width=".7" filter="url(#wash)"/>`; });
  s += `<g transform="translate(1302 784)">${[0, 1, 2, 3, 4, 5, 6, 7].map(k => `<ellipse rx="3.2" ry="9" transform="rotate(${k * 45}) translate(0 -7)" fill="${k % 2 ? '#f8eef0' : '#f3d6de'}" stroke="${INK}" stroke-width=".4"/>`).join('')}<circle r="3" fill="#e9b93e"/></g>`;
  for (let k = 0; k < 22; k++) { const x = pond[0] + 60 + r() * 120, y = pond[1] - 40 + r() * 20, h = 40 + r() * 50, b = (r() - .5) * 14; s += inkLine(`M${f(x)} ${f(y)}q${f(b * .4)} ${f(-h * .6)} ${f(b)} ${f(-h)}`, .8, .8); if (k % 4 === 0) s += `<ellipse cx="${f(x + b)}" cy="${f(y - h + 6)}" rx="2.6" ry="8" fill="#7a5a36" stroke="${INK}" stroke-width=".5"/>`; }
  // stepping stones from the front of the garden to the gate
  const path = [[720, 1010], [736, 940], [728, 875], [700, 815], [668, 756], [646, 700], [634, 646], [632, 596], [636, 550], [640, 508], [641, 470], [640, 438], [640, 414]];
  path.forEach(([x, y], i) => { const sc = .35 + .65 * (y - WALL[1]) / (SH - WALL[1]), rr = rng('stone' + i); s += `<path d="${blob(x + 2, y + 4 * sc, 46 * sc, 18 * sc, rr, 10, .14)}" fill="#3d4a24" opacity=".3" filter="url(#wash)"/><path d="${blob(x, y, 46 * sc, 18 * sc, rng('stone' + i), 10, .14)}" fill="${['#cfc6b2', '#c2b8a1', '#d6ceba'][i % 3]}" stroke="${INK}" stroke-width=".8" filter="url(#wash)"/>`; });
  // grass strokes, finer towards the back
  for (let k = 0; k < 1100; k++) {
    const y = WALL[1] + 30 + Math.pow(r(), .75) * (SH - WALL[1] - 30), x = r() * SW, sc = .3 + .9 * (y - WALL[1]) / (SH - WALL[1]);
    if (((x - pond[0]) / (pond[2] + 14)) ** 2 + ((y - pond[1]) / (pond[3] + 12)) ** 2 < 1) continue;
    if (path.some(([px, py]) => Math.abs(px - x) < 46 && Math.abs(py - y) < 20)) continue;
    const h = (6 + r() * 7) * sc; s += `<path d="M${f(x)} ${f(y)}q${f(-1.5 * sc)} ${f(-h * .6)} ${f(-3.5 * sc)} ${f(-h)}M${f(x)} ${f(y)}q${f(1.5 * sc)} ${f(-h * .6)} ${f(3 * sc)} ${f(-h * .9)}" stroke="${r() < .6 ? '#566d33' : '#3f5124'}" stroke-width="${f(.5 + .6 * sc)}" stroke-opacity=".7" fill="none" stroke-linecap="round"/>`;
  }
  for (let k = 0; k < 60; k++) { const x = r() * SW, y = WALL[1] + 60 + r() * (SH - WALL[1] - 60); s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(1.3 + r() * 1.6)}" fill="${r() < .6 ? '#fbf6e6' : '#efce5a'}" stroke="${INK}" stroke-width=".3"/>`; }
  return wrapSVG(s);
}
function paperSVG() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SW} ${SH}" preserveAspectRatio="none"><filter id="fib" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="11"/><feColorMatrix type="matrix" values="0 0 0 0 .5  0 0 0 0 .42  0 0 0 0 .28  0 0 0 -.9 .62"/></filter><rect width="${SW}" height="${SH}" filter="url(#fib)" opacity=".55"/><radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#5a4220" stop-opacity=".28"/></radialGradient><rect width="${SW}" height="${SH}" fill="url(#vig)"/></svg>`;
}
function butterflySVG(c1, c2) {
  const fw = 'M0 0C-6 -14 -24 -22 -28 -10C-26 -2 -12 2 0 0Z', hw = 'M0 1C-10 4 -19 15 -12 19C-6 19 -2 10 0 2Z';
  const wing = side => `<g class="w${side}"><path d="${fw}" fill="${c1}" stroke="${INK}" stroke-width=".7"/><path d="${hw}" fill="${c2}" stroke="${INK}" stroke-width=".7"/><circle cx="-18" cy="-10" r="2.4" fill="${INK}" opacity=".7"/><circle cx="-9" cy="11" r="1.6" fill="#fbf6e6"/></g>`;
  return `<g class="bf"><g transform="scale(-1 1)">${wing('r')}</g>${wing('l')}<ellipse rx="1.7" ry="9" fill="${INK}"/><path d="M0 -8q-3 -7 -6 -9M0 -8q3 -7 6 -9" stroke="${INK}" stroke-width=".6" fill="none"/></g>`;
}
const beeSVG = () => `<g class="bee"><ellipse class="bw" cx="-3" cy="-5" rx="5" ry="3" fill="#eef4f6" fill-opacity=".8" stroke="${INK}" stroke-width=".4"/><ellipse class="bw" cx="3" cy="-5" rx="5" ry="3" fill="#eef4f6" fill-opacity=".8" stroke="${INK}" stroke-width=".4"/><ellipse rx="6" ry="4" fill="#e3b23c" stroke="${INK}" stroke-width=".6"/><path d="M-1 -4v8M2.5 -3.6v7.2" stroke="${INK}" stroke-width="1.3"/></g>`;
const seedSVG = () => `<g class="seed"><path d="M0 0L0 -10" stroke="#7d6a4c" stroke-width=".7"/>${[-60, -40, -20, 0, 20, 40, 60].map(a => `<path d="M0 -10L${f(Math.sin(a * Math.PI / 180) * 9)} ${f(-10 - Math.cos(a * Math.PI / 180) * 9)}" stroke="#9b9585" stroke-width=".45"/>`).join('')}<ellipse rx="1.1" ry="2" fill="#6b5236"/></g>`;
const petalSVG = c => `<ellipse rx="4" ry="2.3" fill="${c}" stroke="${INK}" stroke-width=".3" opacity=".9"/>`;
