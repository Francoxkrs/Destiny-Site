// Esboço do mapa de Diamond: relevo por ruído, regiões, rios, estradas e os lugares do bot.
// Uso: node gen.mjs <canon.js> <saida-dir> [semente]
import { createNoise2D } from 'simplex-noise';
import alea from 'alea';
import { contours } from 'd3-contour';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [, , canonPath, outDir, sementeArg] = process.argv;
const SEED = sementeArg || 'diamond-1';
const canon = await import(pathToFileURL(path.resolve(canonPath)).href);
fs.mkdirSync(outDir, { recursive: true });

const W = 1600, H = 1000, C = 4;            // pixels por célula
const GW = W / C, GH = H / C;
const rng = alea(SEED);
const n1 = createNoise2D(alea(SEED + 'a')), n2 = createNoise2D(alea(SEED + 'b')), n3 = createNoise2D(alea(SEED + 'c'));
const fbm = (nz, x, y, o = 5) => { let a = 0, f = 1, amp = 1, s = 0; for (let i = 0; i < o; i++) { a += amp * nz(x * f, y * f); s += amp; f *= 2; amp *= 0.5; } return a / s; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;

// ---------- forma do reino: Clover a oeste (divisa por terra), Spade ao norte (cordilheira), mar a leste e ao sul
// contorno-guia (em px), depois ruído decide a costa
const guia = [[0, 90], [480, 70], [860, 95], [1130, 150], [1290, 280], [1330, 470], [1250, 650], [1080, 800], [850, 870], [580, 880], [330, 860], [120, 840], [0, 830]];
function dentroPoly(x, y, p) { let d = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [xi, yi] = p[i], [xj, yj] = p[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) d = !d; } return d; }
function distSeg(px, py, ax, ay, bx, by) { const dx = bx - ax, dy = by - ay; const t = clamp(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)); return Math.hypot(px - ax - t * dx, py - ay - t * dy); }
function distPoly(x, y, p) { let m = 1e9; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; m = Math.min(m, distSeg(x, y, a[0], a[1], b[0], b[1])); } return m; }

// centros das regiões (mesma disposição do mini-mapa do bot: Fronteira a oeste, Coroa ao norte, Lapidário a leste, Veios ao sul)
const REG = {
  coroa:     { nome: 'A Coroa',            c: [700, 300], peso: 1.0,  cor: '#c9a24a' },
  lapidario: { nome: 'O Lapidário',        c: [1080, 470], peso: 1.0, cor: '#5fa8a0' },
  veios:     { nome: 'Os Veios',           c: [660, 680], peso: 0.95, cor: '#a0663a' },
  fronteira: { nome: 'Fronteira Cinzenta', c: [270, 470], peso: 1.05, cor: '#8a8a86' },
};
const ROT = { coroa: [700, 140], lapidario: [1110, 250], veios: [640, 835], fronteira: [250, 230] };
const FOSSO = { nome: 'O Fosso', c: [720, 700] }; // fica por baixo dos Veios

const h = new Float32Array(GW * GH), terra = new Uint8Array(GW * GH), reg = new Int8Array(GW * GH).fill(-1);
const chaves = Object.keys(REG);
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
  const x = i * C + C / 2, y = j * C + C / 2, k = j * GW + i;
  const dentro = dentroPoly(x, y, guia);
  const d = distPoly(x, y, guia) * (dentro ? 1 : -1);          // + dentro
  const costa = d + fbm(n1, x / 260, y / 260) * 90 + fbm(n2, x / 70, y / 70) * 22;
  const oeste = x < 70;                                          // borda com Clover: terra contínua
  let base = oeste ? Math.max(costa, 40) : costa;
  const m = clamp(base / 160);                                    // 0 na costa, 1 no interior
  // relevo: cordilheira ao norte (Spade), serra dos Veios ao sul-centro, planaltos a oeste
  const norte = Math.exp(-((y - 120) ** 2) / (2 * 70 ** 2));
  const serra = Math.exp(-((x - 660) ** 2 + (y - 740) ** 2) / (2 * 150 ** 2));
  const plan  = Math.exp(-((x - 200) ** 2 + (y - 720) ** 2) / (2 * 160 ** 2));
  const r = fbm(n3, x / 300, y / 300) * 0.5 + 0.5;
  let alt = m * (0.18 + 0.35 * r) + norte * 0.55 * m + serra * 0.45 * m + plan * 0.25 * m;
  h[k] = base > 0 ? clamp(alt + 0.02) : clamp(base / 400 + 0, -1, 0);
  terra[k] = base > 0 ? 1 : 0;
}
// regiões: distância ao centro com borda irregular
const ruidoBorda = createNoise2D(alea(SEED + 'r'));
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
  const k = j * GW + i; if (!terra[k]) continue;
  const x = i * C, y = j * C;
  let best = -1, bd = 1e9;
  chaves.forEach((c, idx) => {
    const R = REG[c]; const dd = Math.hypot(x - R.c[0], (y - R.c[1]) * 1.15) * R.peso + ruidoBorda(x / 160 + idx * 7, y / 160) * 70;
    if (dd < bd) { bd = dd; best = idx; }
  });
  reg[k] = best;
}

// ---------- rios: descida pelo relevo, acumulando fluxo
const flux = new Float32Array(GW * GH);
const ordem = [...h.keys()].filter(k => terra[k]).sort((a, b) => h[b] - h[a]);
const desce = new Int32Array(GW * GH).fill(-1);
for (const k of ordem) {
  const i = k % GW, j = (k / GW) | 0; let m = -1, mh = h[k];
  for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; const q = jj * GW + ii; const hq = terra[q] ? h[q] : -1; if (hq < mh) { mh = hq; m = q; } }
  desce[k] = m; flux[k] += 1; if (m >= 0) flux[m] += flux[k];
}
const rios = [];
const visto = new Uint8Array(GW * GH);
const fontes = ordem.filter(k => h[k] > 0.3).filter(() => rng() < 0.03);
for (const f of fontes) {
  const pts = []; let k = f, n = 0;
  while (k >= 0 && n < 900) { const i = k % GW, j = (k / GW) | 0; pts.push([i * C + C / 2, j * C + C / 2]); if (visto[k] && pts.length > 1) break; visto[k] = 1; if (!terra[k]) break; k = desce[k]; n++; }
  if (pts.length > 25) rios.push(pts);
}

// ---------- contornos suaves (costa e regiões)
const blur = (arr, r = 2) => { const o = new Float32Array(arr.length); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { let s = 0, c = 0; for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; s += arr[jj * GW + ii]; c++; } o[j * GW + i] = s / c; } return o; };
const caminho = (multi) => multi.coordinates.map(poly => poly.map(ring => 'M' + ring.map(([x, y]) => `${(x * C).toFixed(1)},${(y * C).toFixed(1)}`).join('L') + 'Z').join('')).join('');
const costaPath = caminho(contours().size([GW, GH]).thresholds([0.5])(blur(Float32Array.from(terra), 1))[0]);
const regPaths = chaves.map((c, idx) => caminho(contours().size([GW, GH]).thresholds([0.5])(blur(Float32Array.from(reg, v => (v === idx ? 1 : 0)), 2))[0]));
const curvas = contours().size([GW, GH]).thresholds([0.35, 0.5, 0.65])(blur(h, 2)).map(c => caminho(c));

// ---------- lugares do bot
const cell = (x, y) => { const i = clamp(Math.floor(x / C), 0, GW - 1), j = clamp(Math.floor(y / C), 0, GH - 1); return j * GW + i; };
const naRegiao = (x, y, idx) => { const k = cell(x, y); return terra[k] && reg[k] === idx; };
const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const chaveDe = { 'A Coroa': 'coroa', 'O Lapidário': 'lapidario', 'Os Veios': 'veios', 'O Fosso': 'fosso', 'Fronteira Cinzenta': 'fronteira' };
// dica de onde cada lugar fica (ângulo em graus a partir do centro da região e distância 0-1); o resto se espalha sozinho
const DICA = {
  'Valcristal': [0, 0], 'Praça das facetas': [200, .18], 'Palácio de cristal': [-90, .3], 'Portões de Valcristal': [160, .42],
  'Torre dos grimórios': [-30, .36], 'Grande arquivo': [30, .34], 'Forja dos generais': [-150, .4], 'Sala de guerra': [-160, .55],
  'Avenida lapidada': [90, .3], 'Paço das corporações': [130, .28], 'Taverna do último brilho': [60, .5], 'Moradas da coroa': [0, .6],
  'Estação do trilho': [190, .45], 'Cidades laboratório': [0, 0], 'Praça dos jalecos': [-60, .25], 'Academias': [-100, .45],
  'Câmaras de mana': [20, .55], 'Estufas de mana': [110, .5], 'Enfermaria arcana': [60, .3], 'Oficina de engaste': [150, .3],
  'Salão de chá refratário': [-20, .32], 'Forjas abandonadas': [80, .75], 'Moradas do lapidário': [-150, .55],
  'Boca da estrada': [-70, .55], 'Vilarejos mineiros': [0, 0], 'Praça do poço': [180, .18], 'Taverna da picareta torta': [130, .3],
  'As minas': [60, .55], 'Fornalhas': [20, .35], 'Feira dos veios': [-120, .3], 'Biblioteca dos veios': [-160, .45],
  'Barracões da doença': [100, .5], 'Moradas dos veios': [-20, .6],
  'Pedágio cinzento': [10, .55], 'Estalagem da encruzilhada': [-20, .3], 'Fogueira dos desertores': [120, .35],
  'Postos militares': [185, .5], 'Zona neutra': [172, .82], 'Ruínas': [-120, .55], 'Mata de cinzas': [-60, .55],
  'Rotas de fuga': [150, .75], 'Planaltos mortos': [90, .6],
};
const SO_FACCAO = new Set(['Sala de guerra', 'Covil do veio negro']);
const raioReg = { coroa: 300, lapidario: 250, veios: 240, fronteira: 280 };
const lugares = [];
for (const r of canon.lugares) {
  const ch = chaveDe[r.nome];
  if (ch === 'fosso') continue;
  const idx = chaves.indexOf(ch), [cx, cy] = REG[ch].c;
  for (const l of r.lugares) {
    const [ang, dist] = DICA[l.nome] ?? [rng() * 360, 0.3 + rng() * 0.4];
    let x = cx + Math.cos(ang * Math.PI / 180) * dist * raioReg[ch], y = cy + Math.sin(ang * Math.PI / 180) * dist * raioReg[ch] * 0.85;
    // empurra para dentro da região e longe dos vizinhos
    for (let t = 0; t < 400 && (!naRegiao(x, y, idx) || lugares.some(o => (Math.abs(o.y - y) < 20 && x < o.x + 14 + o.nome.length * 7 && o.x < x + 14 + l.nome.length * 7) || Math.hypot(o.x - x, o.y - y) < 24)); t++) { if (!naRegiao(x, y, idx)) { x = lerp(x, cx, 0.1); y = lerp(y, cy, 0.1); } x += (rng() - .5) * 26; y += (rng() - .5) * 26; }
    lugares.push({ regiao: ch, nome: l.nome, slug: slug(l.nome), x: Math.round(x), y: Math.round(y), so_faccao: SO_FACCAO.has(l.nome) || undefined, mana: l.mana || undefined });
  }
}
// O Fosso: carta própria (corte por baixo dos Veios), em coordenadas de 0 a 1 dentro do círculo
const fosso = canon.lugares.find(r => r.nome === 'O Fosso').lugares.map((l, i) => ({ regiao: 'fosso', nome: l.nome, slug: slug(l.nome), u: 0.3, v: +(0.17 + i * 0.083).toFixed(3), so_faccao: SO_FACCAO.has(l.nome) || undefined }));

// ---------- estradas (iguais às do /viagem) entre os portões de cada região
const porta = (nome) => lugares.find(l => l.nome === nome);
const P = { coroa: porta('Portões de Valcristal'), lapidario: porta('Estação do trilho'), veios: porta('Boca da estrada'), fronteira: porta('Estalagem da encruzilhada') };
function estrada(a, b, curva = 0.18) {
  // curva de Bézier com leve desvio e ruído
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y;
  const cxp = mx - dy * curva, cyp = my + dx * curva;
  const pts = []; for (let t = 0; t <= 1.0001; t += 0.04) { const x = (1 - t) ** 2 * a.x + 2 * (1 - t) * t * cxp + t * t * b.x, y = (1 - t) ** 2 * a.y + 2 * (1 - t) * t * cyp + t * t * b.y; pts.push([x + n1(x / 50, y / 50) * 6, y + n2(x / 50, y / 50) * 6]); }
  return pts;
}
const estradas = [
  { nome: 'Avenida de Cristal', de: 'coroa', para: 'lapidario', trilho: true, pts: estrada(P.coroa, P.lapidario, -0.15) },
  { nome: 'Estrada das Chaminés', de: 'lapidario', para: 'veios', trilho: true, pts: estrada(P.lapidario, P.veios, -0.12) },
  { nome: 'Estrada Cinzenta', de: 'veios', para: 'fronteira', pts: estrada(P.veios, P.fronteira, -0.1) },
  { nome: 'Estrada Real da Fronteira', de: 'coroa', para: 'fronteira', pts: estrada(P.coroa, P.fronteira, 0.12) },
];

// ---------- desenho (esboço a nanquim)
const f = (n) => n.toFixed(1);
const rnd = alea(SEED + 'd');
let montes = '', arvores = '';
for (let t = 0; t < 2600; t++) {
  const x = rnd() * W, y = rnd() * H, k = cell(x, y); if (!terra[k]) continue;
  if (h[k] > 0.5 && rnd() < (h[k] - 0.45) * 2.2) { const s = 7 + h[k] * 14; montes += `<path d="M${f(x - s)},${f(y)}L${f(x)},${f(y - s * 1.1)}L${f(x + s)},${f(y)}M${f(x)},${f(y - s * 1.1)}L${f(x + s * .35)},${f(y)}" />`; }
  else if (reg[k] === chaves.indexOf('fronteira') && h[k] < 0.45 && rnd() < 0.25) { arvores += `<path d="M${f(x)},${f(y)}v-9M${f(x - 4)},${f(y - 5)}L${f(x)},${f(y - 9)}L${f(x + 4)},${f(y - 6)}" />`; }
}
const linha = (pts) => 'M' + pts.map(([x, y]) => `${f(x)},${f(y)}`).join('L');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <pattern id="mar" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M0 11h22" stroke="#7d7466" stroke-width=".6" opacity=".35"/></pattern>
  <filter id="papel"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .5  0 0 0 0 .42  0 0 0 .18 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="#e7dfcc"/>
<rect width="${W}" height="${H}" fill="url(#mar)"/>
<text x="${W / 2 - 100}" y="40" text-anchor="middle" font-family="Cinzel, serif" font-size="18" letter-spacing="10" fill="#6d665a">SPADE, ALÉM DA CORDILHEIRA ↑</text>
<path d="${costaPath}" fill="#efe8d6" stroke="#2a2621" stroke-width="2.4"/>
<g id="clover"><rect x="0" y="0" width="62" height="${H}" fill="#cfc7b3" opacity=".85"/><text x="32" y="${H / 2}" transform="rotate(-90 32 ${H / 2})" text-anchor="middle" font-family="Cinzel, serif" font-size="22" letter-spacing="8" fill="#5d574c">CLOVER</text></g>
<g id="regioes">${chaves.map((c, i) => `<path data-regiao="${c}" d="${regPaths[i]}" fill="${REG[c].cor}" fill-opacity=".16" stroke="#2a2621" stroke-width="1.2" stroke-dasharray="7 5"/>`).join('')}</g>
<g id="curvas" fill="none" stroke="#2a2621" stroke-opacity=".18" stroke-width=".8">${curvas.map(d => `<path d="${d}"/>`).join('')}</g>
<g id="rios" fill="none" stroke="#3d6f86" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${rios.map(r => `<path d="${linha(r)}"/>`).join('')}</g>
<g id="montes" fill="none" stroke="#2a2621" stroke-width="1.1">${montes}</g>
<g id="arvores" fill="none" stroke="#4a4740" stroke-width="1">${arvores}</g>
<g id="estradas" fill="none">${estradas.map(e => `<path d="${linha(e.pts)}" stroke="#2a2621" stroke-width="2.2" stroke-dasharray="${e.trilho ? '10 3 2 3' : '6 5'}"/>`).join('')}</g>
<path d="M60,${H * 0.08} L60,${H * 0.95}" stroke="#ff3b2e" stroke-width="2" stroke-dasharray="3 6" opacity=".8"/>
<g id="nomes-regioes" font-family="Cinzel, serif" font-weight="900" fill="#1d1a16" text-anchor="middle">${chaves.map(c => { const [x, y] = ROT[c]; return `<text x="${x}" y="${y}" font-size="30" letter-spacing="3" opacity=".75">${esc(REG[c].nome.toUpperCase())}</text>`; }).join('')}</g>
<g id="lugares" font-family="'Hanken Grotesk', sans-serif" font-size="12.5" fill="#1d1a16">${lugares.map(l => `<g data-lugar="${l.slug}"><circle cx="${l.x}" cy="${l.y}" r="${l.nome === 'Valcristal' ? 9 : 5}" fill="${l.so_faccao ? '#efe8d6' : '#1d1a16'}" stroke="#1d1a16" stroke-width="1.6"${l.so_faccao ? ' stroke-dasharray="2 2"' : ''}/><text x="${l.x + 9}" y="${l.y + 4}">${esc(l.nome)}</text></g>`).join('')}</g>
<g id="fosso" transform="translate(${W - 320},${H - 380})">
  <circle cx="150" cy="150" r="140" fill="#2a2621" stroke="#ff3b2e" stroke-width="2" stroke-dasharray="6 5"/>
  <text x="150" y="-8" text-anchor="middle" font-family="Cinzel, serif" font-weight="900" font-size="20" fill="#1d1a16">O FOSSO · por baixo dos Veios</text>
  ${fosso.map(l => `<g data-lugar="${l.slug}"><circle cx="${f(l.u * 300)}" cy="${f(l.v * 300)}" r="4.5" fill="${l.so_faccao ? '#2a2621' : '#e7dfcc'}" stroke="#e7dfcc" stroke-width="1.4"/><text x="${f(l.u * 300 + 9)}" y="${f(l.v * 300 + 4)}" font-family="'Hanken Grotesk', sans-serif" font-size="11" fill="#e7dfcc">${esc(l.nome)}</text></g>`).join('')}
</g>
<path d="M${P.veios.x},${P.veios.y} C ${P.veios.x + 260},${P.veios.y + 260} ${W - 460},${H - 120} ${W - 320 + 10},${H - 380 + 150}" fill="none" stroke="#ff3b2e" stroke-width="1.6" stroke-dasharray="2 5"/>
<g font-family="'JetBrains Mono', monospace" font-size="11" fill="#4a4740"><text x="90" y="${H - 22}">ESBOÇO · semente ${esc(SEED)} · ${lugares.length + fosso.length} lugares · linha vermelha = divisa com Clover · traço-ponto = Trilho de Cristal</text></g>
<rect width="${W}" height="${H}" filter="url(#papel)" opacity=".5" pointer-events="none"/>
</svg>`;
fs.writeFileSync(path.join(outDir, `esboco-${SEED}.svg`), svg);
const pct = (v, m) => +((v / m) * 100).toFixed(2);
const dados = {
  versao: 1, semente: SEED, largura: W, altura: H,
  regioes: chaves.map((c, i) => ({ chave: c, nome: REG[c].nome, centro: { x: pct(REG[c].c[0], W), y: pct(REG[c].c[1], H) }, contorno: regPaths[i] })),
  lugares: lugares.map(l => ({ ...l, x: pct(l.x, W), y: pct(l.y, H) })),
  fosso,
  estradas: estradas.map(e => ({ nome: e.nome, de: e.de, para: e.para, trilho: !!e.trilho, pontos: e.pts.map(([x, y]) => [pct(x, W), pct(y, H)]) })),
};
fs.writeFileSync(path.join(outDir, `diamond-${SEED}.json`), JSON.stringify(dados, null, 1));
console.log('ok', SEED, 'lugares', lugares.length, 'fosso', fosso.length, 'rios', rios.length);
// grade para a pintura (pintar.mjs)
fs.writeFileSync(path.join(outDir, `grade-${SEED}.json`), JSON.stringify({ W, H, C, GW, GH, REG, chaves, h: Array.from(h, v => +v.toFixed(4)), terra: Array.from(terra), reg: Array.from(reg), rios, lugares, fosso, estradas: estradas.map(e => ({ ...e, pts: e.pts })), P, costaPath, regPaths }));
