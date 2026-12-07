// Mapa de Diamond, versão unida: relevo pintado (1ª versão) + geografia real (rios do Azgaar)
// + traço de mapa antigo (pergaminho, aguadas por região, nanquim) + identidade Black Clover/Destiny
// (nuvens de moldura, naipe de ouros, selo vermelho 金剛, cidades ilustradas).
// Uso: node mapa-final.mjs out/grade-diamond-1.json out/final
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { createNoise2D } from 'simplex-noise';
import alea from 'alea';
import { contours } from 'd3-contour';

const [, , gradePath, outDir] = process.argv;
const MODO = process.env.MODO || 'dia'; const SITE = !!process.env.SITE;
const G = JSON.parse(fs.readFileSync(gradePath, 'utf8'));
const { W, H, C, GW, GH, chaves } = G;
const S = 2; // pintura em 2x
const PW = W * S, PH = H * S;
const nz = createNoise2D(alea('pintura')), nz2 = createNoise2D(alea('pintura2')), nz3 = createNoise2D(alea('pintura3')), nz4 = createNoise2D(alea('papel')), nd2 = createNoise2D(alea('mata'));
const fbm = (f, x, y, o = 4) => { let a = 0, s = 0, fr = 1, am = 1; for (let i = 0; i < o; i++) { a += am * f(x * fr, y * fr); s += am; fr *= 2; am *= .5; } return a / s; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const blur = (arr, r) => { const o = new Float32Array(arr.length); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { let s = 0, c = 0; for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; s += arr[jj * GW + ii]; c++; } o[j * GW + i] = s / c; } return o; };
const bil = (arr, gx, gy) => { gx = clamp(gx, 0, GW - 1.001); gy = clamp(gy, 0, GH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return (arr[j * GW + i] * (1 - fx) + arr[j * GW + i + 1] * fx) * (1 - fy) + (arr[(j + 1) * GW + i] * (1 - fx) + arr[(j + 1) * GW + i + 1] * fx) * fy; };
const L = blur(Float32Array.from(G.terra), 1);
const Hh = blur(Float32Array.from(G.h, v => Math.max(0, v)), 1);
const pesosVelhos = chaves.map((_, idx) => blur(Float32Array.from(G.reg, v => (v === idx ? 1 : 0)), 2));
// divisas presas à cordilheira: a oeste da crista é Fronteira; a leste, a terra de maior peso entre Coroa, Lapidário e Veios
const CORD0 = JSON.parse(fs.readFileSync('out/terreno/meta.json', 'utf8')).CORD;
const cristaX = (y) => { for (let i = 0; i < CORD0.length - 1; i++) { const [ax, ay] = CORD0[i], [bx, by] = CORD0[i + 1]; if (y >= ay && y <= by) return ax + (bx - ax) * (y - ay) / (by - ay); } return y < CORD0[0][1] ? CORD0[0][0] : CORD0[CORD0.length - 1][0]; };
const iF = chaves.indexOf('fronteira');
const regNovo = new Int8Array(GW * GH);
for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { const x = (i + .5) * C, y = (j + .5) * C; const k = j * GW + i;
  if (x < cristaX(y) - 22 + Math.sin(y / 37) * 6) { regNovo[k] = iF; continue; }
  let best = -1, bi = 0; chaves.forEach((c, ci) => { if (ci === iF) return; const w = pesosVelhos[ci][k]; if (w > best) { best = w; bi = ci; } }); regNovo[k] = bi; }
const pesos = chaves.map((_, idx) => blur(Float32Array.from(regNovo, v => (v === idx ? 1 : 0)), 2));
const CLOVER_X = 62;

// ---------- campos em 1x (para vetores e posicionamento)
const ILHAS = [[1372, 268, 30], [1392, 300, 16], [1300, 668, 22], [1196, 846, 26], [1232, 872, 14], [968, 912, 18], [300, 905, 20], [1180, 140, 22]];
const ilhaB = (x, y) => { let b = 0; for (const [ix, iy, r] of ILHAS) b = Math.max(b, 1 - Math.hypot(x - ix, y - iy) / r); return b > 0 ? b * 1.05 + fbm(nz2, x / 14, y / 14, 3) * .35 * b : 0; };
const terra1 = (x, y) => Math.max(bil(L, x / C - .5, y / C - .5) + fbm(nz2, x / 60, y / 60, 3) * .07, ilhaB(x, y));
const altura1 = (x, y) => { const gx = x / C - .5, gy = y / C - .5; const hb = bil(Hh, gx, gy); return hb + fbm(nz, x / 120, y / 120, 4) * .035 + (1 - Math.abs(fbm(nz3, x / 170, y / 170, 4))) * .16 * Math.max(0, hb - .25); };
const regiao1 = (x, y) => { if (x < CLOVER_X) return 'clover'; let best = 0, bi = 0; pesos.forEach((p, i) => { const w = bil(p, x / C - .5, y / C - .5); if (w > best) { best = w; bi = i; } }); return chaves[bi]; };

// rios do Azgaar (mesmo relevo importado), suavizados
const rios = JSON.parse(fs.readFileSync('out/terreno/rios.json', 'utf8')).map(r => ({ q: r[r.length - 1][2], pts: r.filter((_, i) => i % 3 === 0 || i === r.length - 1).map(([x, y]) => [x, y]) }));
const distRio = (x, y) => { let m = 1e9; for (const r of rios) for (const [a, b] of r.pts) { const d = (a - x) ** 2 + (b - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); };

// floresta: úmido (perto de rio/costa), baixo, ruído
const florestaF = (x, y, h, reg) => {
  if (h > .44 || reg === 'clover') return 0;
  const n = fbm(nz4, x / 140, y / 140, 3);
  const umido = clamp(1 - distRio(x, y) / 70) * .5 + clamp((.66 - terra1(x, y)) * 4) * .4;
  const base = { lapidario: .25, coroa: -.15, veios: -.3, fronteira: -.05 }[reg] ?? 0;
  return clamp((n + base + umido - .12) * 2.2);
};

// ---------- pintura base 2x a partir do terreno erodido (out/terreno)
console.time('pintura');
const TM = JSON.parse(fs.readFileSync('out/terreno/meta.json', 'utf8'));
const TW = TM.TW, TH = TM.TH;
const TA = new Float32Array(fs.readFileSync('out/terreno/altura.bin').buffer.slice(0));
const TU = new Float32Array(fs.readFileSync('out/terreno/umidade.bin').buffer.slice(0));
const boxBlur = (a, r) => { const t = new Float32Array(a.length), o = new Float32Array(a.length); for (let j = 0; j < TH; j++) { let s = 0; for (let i = -r; i <= r; i++) s += a[j * TW + clamp(i, 0, TW - 1)]; for (let i = 0; i < TW; i++) { t[j * TW + i] = s / (2 * r + 1); s += a[j * TW + clamp(i + r + 1, 0, TW - 1)] - a[j * TW + clamp(i - r, 0, TW - 1)]; } } for (let i = 0; i < TW; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[clamp(j, 0, TH - 1) * TW + i]; for (let j = 0; j < TH; j++) { o[j * TW + i] = s / (2 * r + 1); s += t[clamp(j + r + 1, 0, TH - 1) * TW + i] - t[clamp(j - r, 0, TH - 1) * TW + i]; } } return o; };
const TB = boxBlur(TA, 5), TB2 = boxBlur(TA, 14);
const tbil = (arr, X, Y) => { const gx = clamp(X / 2 - .5, 0, TW - 1.001), gy = clamp(Y / 2 - .5, 0, TH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return (arr[j * TW + i] * (1 - fx) + arr[j * TW + i + 1] * fx) * (1 - fy) + (arr[(j + 1) * TW + i] * (1 - fx) + arr[(j + 1) * TW + i + 1] * fx) * fy; };
const distPoliM = (x, y, P) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1]; const dx = bx - ax, dy = by - ay; const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); const d = Math.hypot(x - ax - t * dx, y - ay - t * dy); if (d < m) m = d; } return m; };
// distância ao litoral (px 1x)
const DW = W / 2, DH = H / 2, dist = new Float32Array(DW * DH).fill(1e9);
{ const fila = []; for (let j = 0; j < DH; j++) for (let i = 0; i < DW; i++) if (terra1(i * 2 + 1, j * 2 + 1) > .5) { dist[j * DW + i] = 0; fila.push(j * DW + i); }
  for (let q = 0; q < fila.length; q++) { const k = fila[q], i = k % DW, j = (k / DW) | 0; for (const [di, dj, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= DW || jj >= DH) continue; const n = jj * DW + ii; if (dist[n] > dist[k] + c) { dist[n] = dist[k] + c; fila.push(n); } } } }
const distB = (x, y) => { const gx = clamp(x / 2 - .5, 0, DW - 1.001), gy = clamp(y / 2 - .5, 0, DH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return 2 * ((dist[j * DW + i] * (1 - fx) + dist[j * DW + i + 1] * fx) * (1 - fy) + (dist[(j + 1) * DW + i] * (1 - fx) + dist[(j + 1) * DW + i + 1] * fx) * fy); };
// ---- rios em raster (distância em células) para mata ciliar e pontes
const rioCel = new Uint8Array(TW * TH); const dRio = new Float32Array(TW * TH).fill(1e9);
{ const RJ = JSON.parse(fs.readFileSync('out/terreno/rios.json', 'utf8')); const q = [];
  for (const r of RJ) for (const [x, y] of r) { const i = (x - 1) / 2 | 0, j = (y - 1) / 2 | 0; if (i < 0 || j < 0 || i >= TW || j >= TH) continue; const k = j * TW + i; if (!rioCel[k]) { rioCel[k] = 1; dRio[k] = 0; q.push(k); } }
  for (let h = 0; h < q.length; h++) { const k = q[h], i = k % TW, j = (k / TW) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= TW || jj >= TH) continue; const n = jj * TW + ii; if (dRio[n] > dRio[k] + 1) { dRio[n] = dRio[k] + 1; q.push(n); } } } }
// ---- estradas: caminho de menor custo no relevo (Dijkstra), cruzando rios só quando precisa
const caminho = (A, B, trilho) => {
  const ia = Math.round((A[0] - 1) / 2), ja = Math.round((A[1] - 1) / 2), ib = Math.round((B[0] - 1) / 2), jb = Math.round((B[1] - 1) / 2);
  const ini = ja * TW + ia, fim = jb * TW + ib; const dist = new Float32Array(TW * TH).fill(1e9), de = new Int32Array(TW * TH).fill(-1);
  const heap = [[0, ini]]; dist[ini] = 0;
  const push = (it) => { heap.push(it); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const t = heap[0], l = heap.pop(); if (heap.length) { heap[0] = l; let i = 0; for (;;) { const a = 2 * i + 1, b = a + 1; let mn = i; if (a < heap.length && heap[a][0] < heap[mn][0]) mn = a; if (b < heap.length && heap[b][0] < heap[mn][0]) mn = b; if (mn === i) break; [heap[mn], heap[i]] = [heap[i], heap[mn]]; i = mn; } } return t; };
  while (heap.length) { const [d, k] = pop(); if (k === fim) break; if (d > dist[k]) continue; const i = k % TW, j = (k / TW) | 0;
    for (const [di, dj, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41], [-1, -1, 1.41]]) { const ii = i + di, jj = j + dj; if (ii < 1 || jj < 1 || ii >= TW - 1 || jj >= TH - 1) continue; const n = jj * TW + ii; if (TA[n] < -0.01 && n !== fim) continue;
      const sl = Math.abs(TA[n] - TA[k]) / c * 60; const custo = c * (1 + sl * sl * (trilho ? 60 : 25) + Math.max(0, TA[n] - .45) * 30 + (rioCel[n] && !rioCel[k] ? 25 : 0));
      if (d + custo < dist[n]) { dist[n] = d + custo; de[n] = k; push([d + custo, n]); } } }
  const pts = []; let k = fim; while (k >= 0) { pts.push([(k % TW) * 2 + 1, ((k / TW) | 0) * 2 + 1, k]); if (k === ini) break; k = de[k]; } return pts.reverse(); };
const ROTAS_DEF = [
  { nome: 'Avenida de Cristal', trilho: true, a: [712, 324], b: [1060, 474] },
  { nome: 'Estrada das Chaminés', trilho: true, a: [1068, 488], b: [650, 690] },
  { nome: 'Estrada Cinzenta', trilho: false, a: [612, 690], b: [428, 496] },
  { nome: 'Estrada Real', trilho: false, a: [696, 326], b: [430, 488] },
  { nome: 'Estrada Real (oeste)', trilho: false, a: [412, 492], b: [146, 462] },
  { nome: 'Caminho do porto', trilho: false, a: [1092, 482], b: null },
];
// porto: ponto do litoral a leste das Cidades-laboratório
const PORTO = (() => { let best = null; for (let x = 1200; x < 1420; x += 2) for (let y = 440; y < 560; y += 2) { const t = terra1(x, y), t2 = terra1(x + 6, y); if (t > .5 && t2 <= .5) { const d = Math.abs(y - 500) * .6 + Math.abs(x - 1300) * .2; if (!best || d < best[2]) best = [x, y, d]; } } return best ? [best[0], best[1]] : [1320, 500]; })();
ROTAS_DEF[5].b = [PORTO[0] - 4, PORTO[1]];
console.time('estradas');
const ROTAS = ROTAS_DEF.map(r => ({ ...r, cam: caminho(r.a, r.b, r.trilho) }));
console.timeEnd('estradas');
const PONTES = []; const VILAS = [];
for (const r of ROTAS) { let ultimo = -999, acc = 0; for (let i = 1; i < r.cam.length; i++) { const [x, y, k] = r.cam[i], [px, py, pk] = r.cam[i - 1]; acc += Math.hypot(x - px, y - py);
    if (rioCel[k] && !rioCel[pk] && (!PONTES.length || PONTES.every(([bx, by]) => Math.hypot(bx - x, by - y) > 14))) { const [nx, ny] = r.cam[Math.min(r.cam.length - 1, i + 3)]; PONTES.push([x, y, Math.atan2(ny - py, nx - px)]); }
    if (acc - ultimo > 150 && acc > 70 && r.cam.length - i > 25 && Object.values({ a: [704, 318], b: [1078, 478], c: [632, 690], d: [422, 494] }).every(([cx, cy]) => Math.hypot(cx - x, cy - y) > 60)) { const lado = (VILAS.length % 2 ? 1 : -1) * 12; const [nx, ny] = r.cam[Math.min(r.cam.length - 1, i + 3)]; const ang = Math.atan2(ny - py, nx - px); VILAS.push([x - Math.sin(ang) * lado, y + Math.cos(ang) * lado]); ultimo = acc; } } }
// vilarejos soltos nos vales férteis do Lapidário e da Coroa
{ const rv = alea('vilas'); for (let t = 0; t < 4000 && VILAS.length < 26; t++) { const x = 600 + rv() * 700, y = 120 + rv() * 700; if (terra1(x, y) < .6) continue; const k = ((y - 1) / 2 | 0) * TW + ((x - 1) / 2 | 0); if (TA[k] > .4 || TU[k] < .45 || dRio[k] > 8) continue; if (VILAS.some(([a, b]) => Math.hypot(a - x, b - y) < 70)) continue; if ([[704, 318], [1078, 478], [632, 690]].some(([a, b]) => Math.hypot(a - x, b - y) < 80)) continue; VILAS.push([x, y]); } }
fs.writeFileSync(path.join(outDir || '.', '..', 'rotas-terreno.json'), JSON.stringify(ROTAS.map(r => ({ nome: r.nome, trilho: r.trilho, pontos: r.cam.filter((_, i) => i % 4 === 0 || i === r.cam.length - 1).map(([x, y]) => [+(x / 16).toFixed(2), +(y / 10).toFixed(2)]) }))));
const CID_LAV = [[704, 330, 120], [1078, 490, 95], [632, 700, 70], [968, 456, 45], ...VILAS.map(([x, y]) => [x, y, 34])];
const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const COR = {
  campoUmido: hex('#6f8c57'), campoSeco: hex('#b9a46f'), estepe: hex('#a99a74'), rocha: hex('#8a8175'), rochaEsc: hex('#5f574e'),
  cristal: hex('#cfe9ee'), cristal2: hex('#7fbac6'), mata: hex('#40603f'), mataLuz: hex('#6f8f5a'), lilas: hex('#a89aa6'), ferrugem: hex('#a5714a'), cinza: hex('#958f84'),
  mar: hex('#4f7a83'), marFundo: hex('#2f525e'), raso: hex('#7fb2ad'), areia: hex('#d8c99b'),
  lav: [hex('#c9b56c'), hex('#9fae62'), hex('#b49a63'), hex('#86a05f'), hex('#d1c084')],
};
const PW2 = W * S, PH2 = H * S;
const png = new PNG({ width: PW2, height: PH2 });
const luzes = [[-1, -1, .62], [-1, .1, .2], [.1, -1, .18]].map(([x, y, w]) => { const n = Math.hypot(x, y, 1.2); return [x / n, y / n, 1.2 / n, w]; });
for (let y = 0; y < PH2; y++) for (let x = 0; x < PW2; x++) {
  const X = x / S, Y = y / S, k = y * PW2 + x, o = k * 4;
  let cor;
  const tl = terra1(X, Y);
  if (tl > .5) {
    const det = fbm(nz3, X / 9, Y / 9, 3) * .006;
    const ilh = ilhaB(X, Y); const TAc = tbil(TA, X, Y); const naIlha = TAc < .02 && ilh > 0;
    const hc = (naIlha ? .05 + ilh * .2 : TAc) + det;
    const e = .9; // passo em px 1x
    const hx = (tbil(TA, X + e, Y) - tbil(TA, X - e, Y) + (fbm(nz3, (X + e) / 9, Y / 9, 3) - fbm(nz3, (X - e) / 9, Y / 9, 3)) * .006) / (2 * e) * 2 * 60;
    const hy = (tbil(TA, X, Y + e) - tbil(TA, X, Y - e) + (fbm(nz3, X / 9, (Y + e) / 9, 3) - fbm(nz3, X / 9, (Y - e) / 9, 3)) * .006) / (2 * e) * 2 * 60;
    const nl = Math.hypot(hx, hy, 1); let sh = 0;
    for (const [lx, ly, lz, w] of luzes) sh += w * Math.max(0, (-hx * lx - hy * ly + lz) / nl);
    sh = sh / .98;
    const declive = clamp(Math.hypot(hx, hy) / 1.6);
    const ao = clamp((tbil(TB, X, Y) - hc) * 9) * .55 + clamp((tbil(TB2, X, Y) - hc) * 4) * .35;
    const um = tbil(TU, X, Y);
    // chão natural: umidade × altitude
    let chao = mix(COR.campoSeco, COR.campoUmido, smooth(.25, .65, um));
    chao = mix(chao, COR.estepe, smooth(.25, .5, hc) * .6);
    // identidade por região (sutil)
    if (X < CLOVER_X + 8) chao = mix(chao, hex('#7f9c5c'), .5 * smooth(CLOVER_X + 8, CLOVER_X - 8, X));
    { const wC = bil(pesos[0], X / C - .5, Y / C - .5), wL = bil(pesos[1], X / C - .5, Y / C - .5), wV = bil(pesos[2], X / C - .5, Y / C - .5), wF = bil(pesos[3], X / C - .5, Y / C - .5);
      chao = mix(chao, COR.lilas, wC * .2); chao = mix(chao, COR.ferrugem, wV * (.18 + clamp(fbm(nz, X / 50, Y / 50, 3)) * .3)); chao = mix(chao, COR.cinza, wF * .28); }
    // lavouras perto das cidades e nos vales úmidos baixos
    let lav = 0; for (const [cx, cy, r] of CID_LAV) lav = Math.max(lav, 1 - smooth(r * .55, r, Math.hypot(X - cx, Y - cy) + fbm(nz, X / 40, Y / 40, 2) * 25));
    if (lav > 0 && hc < .42 && declive < .5) { const wx = X + fbm(nz, X / 60, Y / 60, 2) * 18, wy = Y + fbm(nz2, X / 60, Y / 60, 2) * 18; const ci = Math.floor(wx / 13), cj = Math.floor(wy / 9 + ci * .37); const c = COR.lav[(hash(ci, cj) * 5) | 0]; const borda = Math.min(((wx / 13) % 1 + 1) % 1, ((wy / 9 + ci * .37) % 1 + 1) % 1); let cc = mix(chao, c, .75); if (borda < .07) cc = mix(cc, hex('#5e5a3e'), .5); chao = mix(chao, cc, lav); }
    // mata pintada: copas em blocos
    const kR = (clamp(Y / 2 - .5, 0, TH - 1) | 0) * TW + (clamp(X / 2 - .5, 0, TW - 1) | 0);
    const ciliar = (1 - smooth(1.5, 5, dRio[kR])) * (1 - smooth(.36, .46, hc)) * .55 * smooth(cristaX(Y) - 20, cristaX(Y) + 30, X);
    const mataMask = Math.max(smooth(.48, .7, um) * (1 - smooth(.38, .5, hc)) * smooth(-.2, .2, fbm(nd2, X / 110, Y / 110, 3)), ciliar) * (1 - declive * .8) * (1 - lav) * (naIlha ? .6 : 1);
    if (mataMask > .03) { // copas: células de Worley com luz do noroeste e sombra projetada
      const g = 3.3; const ci = Math.floor(X / g), cj = Math.floor(Y / g); let dentro = null, sombra = 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const a2 = ci + di, b2 = cj + dj; const fx = (a2 + hash(a2, b2)) * g, fy = (b2 + hash(b2 * 7 + 3, a2)) * g; if (hash(a2 * 13 + 1, b2 * 5 + 2) > mataMask * 1.25) continue; const r = g * (.55 + .3 * hash(a2 + 99, b2 - 7)); const dd = Math.hypot(X - fx, Y - fy) / r; if (dd < 1 && (!dentro || fy > dentro[1])) dentro = [fx, fy, r, dd]; const ds = Math.hypot(X - fx - r * .45, Y - fy - r * .55) / r; if (ds < 1.05) sombra = Math.max(sombra, 1 - ds); }
      if (dentro) { const [fx, fy, r, dd] = dentro; const lz = clamp(.55 + ((fx - X) + (fy - Y)) / r * .45); let cm = mix(COR.mata, COR.mataLuz, lz); cm = mix(cm, hex('#253826'), smooth(.75, 1, dd) * .5); cm = mix(cm, hex('#8ea86e'), clamp(lz - .8) * 1.5); chao = cm; }
      else if (sombra > 0) chao = mix(chao, hex('#2a3a2a'), clamp(sombra * 1.6) * .55 * Math.min(1, mataMask * 2));
    }
    // rocha nas encostas e no alto
    chao = mix(chao, mix(COR.rocha, COR.rochaEsc, clamp(declive * 1.2 - .2)), clamp(smooth(.3, .8, declive) * .85 + smooth(.42, .6, hc) * .55));
    // cordilheira de cristal: picos com facetas
    const dC = distPoliM(X, Y, TM.CORD);
    const cri = smooth(.5, .68, hc) * (1 - smooth(60, 110, dC));
    if (cri > 0) { const fac = (-hx * luzes[0][0] - hy * luzes[0][1]); const cc = mix(COR.cristal2, COR.cristal, clamp(.5 + fac * .6)); chao = mix(chao, cc, cri * .85); }
    cor = chao.map(v => v * (.52 + sh * .62) * (1 - ao));
    // brilho do cristal (glints)
    if (cri > .3 && hash(x >> 1, y >> 1) > .9965) cor = mix(cor, [255, 255, 255], .85);
    // fenda do Fosso: brasa escura no fundo
    const dF = distPoliM(X, Y, TM.FOSSO); if (dF < 7) cor = mix(cor, hex('#3a1714'), (1 - dF / 7) * .55);
    // brilho de mana subindo da fenda
    if (dF < 18) { const gl = Math.pow(1 - dF / 18, 2.6); cor = [cor[0] + 70 * gl, cor[1] + 18 * gl, cor[2] + 55 * gl]; if (dF < 2) cor = mix(cor, hex('#e98fb8'), (1 - dF / 2) * .45); }
    // névoa nos vales das montanhas
    const conc = clamp((tbil(TB2, X, Y) - hc) * 6); if (hc > .2) cor = mix(cor, hex('#e9eeee'), conc * smooth(.2, .45, tbil(TB2, X, Y)) * .35 * (.6 + .4 * fbm(nz, X / 70, Y / 40, 2)));
    // dunas de cinza no sudoeste da Fronteira
    const dun = (1 - smooth(60, 130, Math.hypot(X - 230, Y - 560))) * (1 - smooth(.3, .45, hc)); if (dun > 0) { const rip = Math.sin((X * .8 + Y * .45) / 2.4 + fbm(nz, X / 30, Y / 30, 2) * 6); cor = mix(cor, rip > 0 ? hex('#cfc6b4') : hex('#857c6c'), dun * .35 * Math.abs(rip)); }
    // névoa de altitude leve (perspectiva aérea)
    cor = mix(cor, hex('#dfe6e6'), smooth(.55, .9, hc) * .18);
    // borda de areia
    if (tl < .53) cor = mix(cor, COR.areia, clamp((.53 - tl) * 33) * .6);
  } else {
    const d = distB(X, Y), t = clamp(d / 160);
    cor = mix(COR.raso, COR.mar, smooth(0, .25, t)); cor = mix(cor, COR.marFundo, smooth(.25, 1, t));
    const onda = fbm(nz3, X / 14, Y / 4, 2); cor = cor.map(v => v * (1 + onda * .04));
    if (d < 3) cor = mix(cor, [236, 232, 214], (1 - d / 3) * .6);
  }
  { const nv = fbm(nz4, X / 260 + 3.3, Y / 170 - 1.7, 4); const sn = smooth(.2, .34, nv); if (sn > 0) cor = cor.map(v => v * (1 - sn * .16)); const lz2 = smooth(.2, .34, fbm(nz4, (X - 14) / 260 + 3.3, (Y - 10) / 170 - 1.7, 4)); if (lz2 > sn) cor = cor.map(v => Math.min(255, v * (1 + (lz2 - sn) * .06))); }
  // grão de papel leve + vinheta
  const grao = fbm(nz4, X / 2, Y / 2, 2) * .025 + fbm(nz4, X / 200, Y / 200, 3) * .05;
  const dx = X / W - .5, dy = Y / H - .5, vin = 1 - clamp(Math.hypot(dx * .95, dy * 1.2) - .45) * 1.1;
  if (MODO === 'inverno') {
    const lum = (cor[0] * .3 + cor[1] * .55 + cor[2] * .15) / 255;
    if (tl > .5) {
      const TAi = tbil(TA, X, Y); const nN = fbm(nz4, X / 110, Y / 110, 4) * .6 + fbm(nz4, X / 18, Y / 18, 2) * .25;
      const neve = clamp(.05 + TAi * 1.9 + (1 - Y / H) * .3 + nN * .5 - (X < cristaX(Y) - 30 ? .18 : 0)); const neveS = Math.max(.22, smooth(.2, .85, neve));
      const branco = [236, 241, 248].map(v => v * clamp(.3 + lum * 1.25, .35, 1.08));
      cor = mix(cor.map((v, c) => v * [.92, .96, 1.04][c]), branco, neveS * .9);
    } else {
      const g = (cor[0] + cor[1] + cor[2]) / 3; cor = mix(cor, [g * .62, g * .74, g * .86], .55);
      const gelo = Y > 520 ? 0 : clamp((1 - distB(X, Y) / 18) * (1 - Y / 520) * 1.6 + fbm(nz4, X / 12, Y / 12, 2) * .4); if (gelo > .35) cor = mix(cor, [214, 226, 232], smooth(.35, .6, gelo) * .8);
    }
  }
  for (let c = 0; c < 3; c++) png.data[o + c] = clamp(cor[c] * (1 + grao) * vin, 0, 255);
  png.data[o + 3] = 255;
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'base.png'), PNG.sync.write(png)); // (o HTML de cada modo fica numa pasta própria)
console.timeEnd('pintura');

const florB = () => 0;
// ---------- vetores (nanquim)
const f1 = (n) => (+n).toFixed(1);
const rnd = alea('nanquim');
const ctrPath = (geo) => geo.coordinates.map(poly => poly.map(ring => 'M' + ring.map(([x, y]) => `${f1(x)},${f1(y)}`).join('L') + 'Z').join('')).join('');
// costa e linhas de água (contornos da distância)
const CW = W / 2, CH = H / 2;
const campoTerra = new Float64Array(CW * CH); for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) campoTerra[j * CW + i] = terra1(i * 2 + 1, j * 2 + 1);
const esc2 = (geo) => ({ ...geo, coordinates: geo.coordinates.map(p => p.map(r => r.map(([x, y]) => [x * 2, y * 2]))) });
const costa = ctrPath(esc2(contours().size([CW, CH]).thresholds([.5])(Array.from(campoTerra))[0]));
const campoDist = Array.from(dist);
const ondas = [5, 11, 19, 30].map(d => ctrPath(esc2(contours().size([DW, DH]).thresholds([d / 2])(campoDist)[0])));
// divisas entre regiões (contorno do peso 0.5), só em terra
const divisas = chaves.map((c, i) => { const f = new Float64Array(CW * CH); for (let j = 0; j < CH; j++) for (let ii = 0; ii < CW; ii++) f[j * CW + ii] = (ii * 2 < CLOVER_X || terra1(ii * 2 + 1, j * 2 + 1) < .5) ? 0 : bil(pesos[i], (ii * 2 + 1) / C - .5, (j * 2 + 1) / C - .5); return ctrPath(esc2(contours().size([CW, CH]).thresholds([.5])(Array.from(f))[0])); });

// montanhas: pontos em grade com tremor, por altura
const montes = [], colinas = [], arvores = [], cristais = [];
const ocupado = [];
const livre = (x, y, d) => ocupado.every(([a, b, r]) => Math.hypot(a - x, b - y) > Math.max(d, r));
const CIDADES = { valcristal: [704, 318], lapidario: [1078, 478], veios: [632, 690], forte: [131, 462], pedagio: [422, 494] };
for (const [x, y] of Object.values(CIDADES)) ocupado.push([x, y, 58]);
for (let y = 40; y < H - 30; y += 11) for (let x = CLOVER_X + 6; x < W - 30; x += 11) {
  const jx = x + (rnd() - .5) * 10, jy = y + (rnd() - .5) * 10;
  if (terra1(jx, jy) < .56) continue;
  const h = altura1(jx, jy);
  if (h > .56 && rnd() < (h - .5) * 2.4) { const s = 9 + (h - .5) * 40 + rnd() * 6; if (livre(jx, jy, s * .55)) { montes.push([jx, jy, s]); ocupado.push([jx, jy, s * .5]); } }
  else if (h > .4 && h <= .56 && rnd() < .07) { if (livre(jx, jy, 12)) { colinas.push([jx, jy, 7 + rnd() * 4]); ocupado.push([jx, jy, 8]); } }
}
for (let y = 40; y < H - 30; y += 7) for (let x = CLOVER_X + 4; x < W - 30; x += 7) {
  const jx = x + (rnd() - .5) * 6, jy = y + (rnd() - .5) * 6;
  if (terra1(jx, jy) < .55) continue;
  const fl = florB(jx, jy); if (fl < .45 || rnd() > fl * .8) continue;
  if (!livre(jx, jy, 4)) continue;
  arvores.push([jx, jy, 4.2 + rnd() * 2.6, regiao1(jx, jy)]);
}
// cristais: planalto da Coroa e veios nas montanhas
for (let k = 0; k < 2600 && cristais.length < 70; k++) {
  const x = CLOVER_X + rnd() * (W - CLOVER_X), y = 40 + rnd() * (H - 80);
  if (terra1(x, y) < .58) continue; const reg = regiao1(x, y), h = altura1(x, y);
  const p = reg === 'coroa' ? .05 : reg === 'lapidario' ? .025 : h > .5 ? .03 : 0;
  if (rnd() > p * 10) continue; if (!livre(x, y, 14)) continue;
  cristais.push([x, y, 7 + rnd() * 7]); ocupado.push([x, y, 9]);
}
montes.sort((a, b) => a[1] - b[1]); arvores.sort((a, b) => a[1] - b[1]);

const TINTA = '#2a2118';
const monte = ([x, y, s]) => {
  const w = s * 1.25, px = x + (rnd() - .5) * s * .25, py = y - s;
  const l = x - w * .5, r = x + w * .5;
  const ombroE = [l + (px - l) * .45, y - s * (.42 + rnd() * .12)], ombroD = [px + (r - px) * .5, y - s * (.38 + rnd() * .12)];
  const silh = `M${f1(l)},${f1(y)} Q${f1(ombroE[0])},${f1(ombroE[1] + 2)} ${f1(px - s * .08)},${f1(py + s * .18)} L${f1(px)},${f1(py)} L${f1(px + s * .1)},${f1(py + s * .2)} Q${f1(ombroD[0])},${f1(ombroD[1])} ${f1(r)},${f1(y)}`;
  // lado da sombra: cume até base deslocada
  const sombra = `M${f1(px)},${f1(py)} L${f1(px + s * .1)},${f1(py + s * .2)} Q${f1(ombroD[0])},${f1(ombroD[1])} ${f1(r)},${f1(y)} L${f1(px + s * .05)},${f1(y)} Q${f1(px + s * .12)},${f1(y - s * .45)} ${f1(px)},${f1(py)}Z`;
  let hach = ''; const n = Math.max(3, s / 4 | 0);
  for (let i = 1; i <= n; i++) { const t = i / (n + 1); const ax = px + s * .06 + (r - px) * t * .85, ay = py + (y - py) * (.25 + t * .75); hach += `M${f1(ax)},${f1(ay)} l${f1(-s * .07)},${f1(s * .16)}`; }
  const neve = s > 22 ? `<path d="M${f1(px - s * .08)},${f1(py + s * .18)} L${f1(px)},${f1(py)} L${f1(px + s * .1)},${f1(py + s * .2)} L${f1(px + s * .02)},${f1(py + s * .14)}Z" fill="#fbf7ee"/>` : '';
  return `<path d="${silh} Z" fill="#e6d8b8" fill-opacity=".85"/><path d="${sombra}" fill="#5a4a38" fill-opacity=".5"/>${neve}<path d="${hach}" stroke="${TINTA}" stroke-width=".55" opacity=".7"/><path d="${silh}" fill="none" stroke="${TINTA}" stroke-width="1.05" stroke-linejoin="round" stroke-linecap="round"/><path d="M${f1(px)},${f1(py)} Q${f1(px + s * .12)},${f1(y - s * .45)} ${f1(px + s * .05)},${f1(y - s * .05)}" fill="none" stroke="${TINTA}" stroke-width=".6" opacity=".7"/>`;
};
const colina = ([x, y, s]) => `<path d="M${f1(x - s)},${f1(y)} Q${f1(x)},${f1(y - s * .9)} ${f1(x + s)},${f1(y)}" fill="none" stroke="${TINTA}" stroke-width=".8" opacity=".75"/><path d="M${f1(x + s * .2)},${f1(y - s * .35)} l${f1(s * .25)},${f1(s * .3)} M${f1(x + s * .5)},${f1(y - s * .2)} l${f1(s * .2)},${f1(s * .2)}" stroke="${TINTA}" stroke-width=".5" opacity=".6"/>`;
const arvore = ([x, y, s, reg]) => {
  if (reg === 'fronteira' && rnd() < .55) // árvore seca, cinza
    return `<path d="M${f1(x)},${f1(y)} v${f1(-s * 1.3)} M${f1(x)},${f1(y - s * .7)} l${f1(-s * .4)},${f1(-s * .35)} M${f1(x)},${f1(y - s)} l${f1(s * .35)},${f1(-s * .3)}" stroke="#3b3530" stroke-width=".7" fill="none"/>`;
  if (rnd() < .5) // conífera
    return `<path d="M${f1(x)},${f1(y - s * 1.55)} L${f1(x - s * .48)},${f1(y - s * .15)} L${f1(x + s * .48)},${f1(y - s * .15)}Z" fill="#6f8a69" stroke="${TINTA}" stroke-width=".55" stroke-linejoin="round"/><path d="M${f1(x)},${f1(y - s * 1.55)} L${f1(x + s * .48)},${f1(y - s * .15)} L${f1(x + s * .1)},${f1(y - s * .15)}Z" fill="#3e5444" opacity=".55"/><path d="M${f1(x)},${f1(y - s * .15)} v${f1(s * .2)}" stroke="${TINTA}" stroke-width=".6"/>`;
  return `<path d="M${f1(x)},${f1(y)} v${f1(-s * .5)}" stroke="${TINTA}" stroke-width=".6"/><path d="M${f1(x - s * .5)},${f1(y - s * .55)} a${f1(s * .5)},${f1(s * .48)} 0 1 1 ${f1(s)},0 q${f1(-s * .5)},${f1(s * .25)} ${f1(-s)},0Z" fill="#7d9670" stroke="${TINTA}" stroke-width=".55"/><path d="M${f1(x + s * .1)},${f1(y - s * 1.0)} a${f1(s * .4)},${f1(s * .4)} 0 0 1 ${f1(s * .38)},${f1(s * .45)}" stroke="#3e5444" stroke-width="1.1" fill="none" opacity=".6"/>`;
};
const cristal = ([x, y, s]) => {
  const g = (dx, sh, ang) => { const top = [x + dx + Math.sin(ang) * sh, y - sh]; return `<path d="M${f1(x + dx - s * .17)},${f1(y)} L${f1(x + dx - s * .2)},${f1(y - sh * .62)} L${f1(top[0])},${f1(top[1])} L${f1(x + dx + s * .2)},${f1(y - sh * .62)} L${f1(x + dx + s * .17)},${f1(y)}Z" fill="#cfeef2" stroke="${TINTA}" stroke-width=".6" stroke-linejoin="round"/><path d="M${f1(top[0])},${f1(top[1])} L${f1(x + dx + s * .2)},${f1(y - sh * .62)} L${f1(x + dx + s * .17)},${f1(y)} L${f1(x + dx + s * .02)},${f1(y)}Z" fill="#6aa7b4" opacity=".75"/>`; };
  return `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(s * .6)}" ry="${f1(s * .16)}" fill="${TINTA}" opacity=".18"/>` + g(-s * .3, s * .7, -.25) + g(s * .32, s * .62, .3) + g(0, s, 0);
};

// rios: Catmull-Rom
const suave = (pts) => { if (pts.length < 3) return 'M' + pts.map(p => p.map(f1).join(',')).join('L'); let d = `M${f1(pts[0][0])},${f1(pts[0][1])}`; for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2; d += ` C${f1(p1[0] + (p2[0] - p0[0]) / 6)},${f1(p1[1] + (p2[1] - p0[1]) / 6)} ${f1(p2[0] - (p3[0] - p1[0]) / 6)},${f1(p2[1] - (p3[1] - p1[1]) / 6)} ${f1(p2[0])},${f1(p2[1])}`; } return d; };
// rios curtos com tremor para não parecer reta de célula
const meandro = (P0, seed) => { // reamostra por comprimento e ondula pela normal
  const P = [P0[0]]; for (let i = 1; i < P0.length; i++) { const [ax, ay] = P[P.length - 1], [bx, by] = P0[i]; const d = Math.hypot(bx - ax, by - ay); if (d >= 7 || i === P0.length - 1) P.push([bx, by]); }
  let sAcc = 0; return P.map(([x, y], i) => { if (i === 0 || i === P.length - 1) return [x, y]; const [px, py] = P[i - 1], [nx2, ny2] = P[i + 1]; const tx = nx2 - px, ty = ny2 - py, l = Math.hypot(tx, ty) || 1; sAcc += Math.hypot(x - px, y - py); const amp = 5 * Math.min(1, i / 4, (P.length - 1 - i) / 4); const off = fbm(nz, sAcc / 38 + seed * 13.1, seed * 7.7, 2) * amp * 2; return [x - ty / l * off, y + tx / l * off]; }); };
const rioSvg = rios.map((r, ri) => { const pts = meandro(r.pts, ri); const mx = r.pts.reduce((s, p) => s + p[0], 0) / r.pts.length, my = r.pts.reduce((s, p) => s + p[1], 0) / r.pts.length; if (mx < cristaX(my) - 30 && mx > CLOVER_X) return `<path d="${suave(pts)}" stroke="#efe2c0" stroke-width="2.6" opacity=".5"/><path d="${suave(pts)}" stroke="#7d6a4f" stroke-width=".9" stroke-dasharray="3 2.5"/>`; const w = clamp((Math.log10(r.q + 10) - 2.5) * 1.3, .9, 2.6); return `<path d="${suave(pts)}" stroke="#e9f0e6" stroke-width="${f1(w + 1.6)}" opacity=".25"/><path d="${suave(pts)}" stroke="#2f5a6c" stroke-width="${f1(w)}"/>`; }).join('');

const rotas = ROTAS.map(r => ({ ...r, px: r.cam.filter((_, i) => i % 5 === 0 || i === r.cam.length - 1).map(([x, y]) => [x, y]) }));
const rotaSvg = rotas.map(e => { const d = suave(e.px); return e.trilho
  ? `<path d="${d}" stroke="#f2e6c8" stroke-width="5" opacity=".55"/><path d="${d}" stroke="#5a2a1e" stroke-width="3.4" stroke-dasharray="1 3.4"/><path d="${d}" stroke="#5a2a1e" stroke-width="1"/>`
  : `<path d="${d}" stroke="#f2e6c8" stroke-width="4" opacity=".5"/><path d="${d}" stroke="#7a3324" stroke-width="1.5" stroke-dasharray="5 3.2"/>`; }).join('');

// ---------- cidades ilustradas (nanquim + aguada leve), estilo vinheta de mapa antigo
const casaV = (x, y, w, h, tel = '#7d8f99') => `<path d="M${f1(x)},${f1(y)} v${f1(-h)} h${f1(w)} v${f1(h)}Z" fill="#f3ead6" stroke="${TINTA}" stroke-width=".7"/><path d="M${f1(x - 1)},${f1(y - h)} L${f1(x + w / 2)},${f1(y - h - w * .55)} L${f1(x + w + 1)},${f1(y - h)}Z" fill="${tel}" stroke="${TINTA}" stroke-width=".7" stroke-linejoin="round"/><path d="M${f1(x + w * .3)},${f1(y - h * .35)} v${f1(-h * .25)}" stroke="${TINTA}" stroke-width=".8"/>`;
const torreV = (x, y, w, h, tel = '#7d8f99') => `<path d="M${f1(x)},${f1(y)} v${f1(-h)} h${f1(w)} v${f1(h)}Z" fill="#efe5cf" stroke="${TINTA}" stroke-width=".75"/><path d="M${f1(x + w * .62)},${f1(y)} v${f1(-h)} h${f1(w * .38)} v${f1(h)}Z" fill="#b9a988" opacity=".6"/><path d="M${f1(x - 1.5)},${f1(y - h)} L${f1(x + w / 2)},${f1(y - h - w * 1.5)} L${f1(x + w + 1.5)},${f1(y - h)}Z" fill="${tel}" stroke="${TINTA}" stroke-width=".75" stroke-linejoin="round"/>${[.3, .55].map(t => `<path d="M${f1(x + w * .4)},${f1(y - h * t)} v${f1(-h * .1)}" stroke="${TINTA}" stroke-width="1"/>`).join('')}<path d="M${f1(x + w / 2)},${f1(y - h - w * 1.5)} v-5 l4,1.5 -4,1.5" fill="#b8322a" stroke="${TINTA}" stroke-width=".5"/>`;
const espiga = (x, y, w, h) => `<path d="M${f1(x - w / 2)},${f1(y)} L${f1(x - w * .55)},${f1(y - h * .7)} L${f1(x)},${f1(y - h)} L${f1(x + w * .55)},${f1(y - h * .7)} L${f1(x + w / 2)},${f1(y)}Z" fill="#d6f2f5" stroke="${TINTA}" stroke-width=".8" stroke-linejoin="round"/><path d="M${f1(x)},${f1(y - h)} L${f1(x + w * .55)},${f1(y - h * .7)} L${f1(x + w / 2)},${f1(y)} L${f1(x + w * .05)},${f1(y)}Z" fill="#6aa7b4" opacity=".8"/><path d="M${f1(x)},${f1(y - h)} L${f1(x)},${f1(y)}" stroke="${TINTA}" stroke-width=".4" opacity=".6"/><path d="M${f1(x - w * .3)},${f1(y - h * .6)} l${f1(w * .12)},${f1(-h * .22)}" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/>`;
const muralha = (x, y, w) => { let ameias = ''; for (let i = -w; i < w; i += 5) ameias += `M${f1(x + i)},${f1(y - 6 + Math.pow(i / w, 2) * 3)} v-2.2 h2.6 v2.2`; return `<path d="M${f1(x - w)},${f1(y)} Q${f1(x)},${f1(y + 8)} ${f1(x + w)},${f1(y)} v-6 Q${f1(x)},${f1(y + 2)} ${f1(x - w)},${f1(y - 6)}Z" fill="#d9ccae" stroke="${TINTA}" stroke-width=".8"/><path d="${ameias}" fill="none" stroke="${TINTA}" stroke-width=".7"/>`; };
const chamine = (x, y, h) => `<path d="M${f1(x)},${f1(y)} v${f1(-h)} h4 v${f1(h)}Z" fill="#9a7a60" stroke="${TINTA}" stroke-width=".7"/><path d="M${f1(x + 2)},${f1(y - h - 1)} q-5,-6 1,-11 q6,-5 0,-11 q-4,-4 2,-8" fill="none" stroke="#6e6a64" stroke-width="2.2" stroke-linecap="round" opacity=".45"/>`;
const domoV = (x, y, r) => `<path d="M${f1(x - r)},${f1(y)} a${r},${r} 0 0 1 ${2 * r},0Z" fill="#dff1ec" stroke="${TINTA}" stroke-width=".8"/><path d="M${f1(x - r * .45)},${f1(y)} q${f1(r * .2)},${f1(-r * .95)} ${f1(r * .45)},${f1(-r)} M${f1(x + r * .45)},${f1(y)} q${f1(-r * .2)},${f1(-r * .95)} ${f1(-r * .45)},${f1(-r)} M${f1(x - r)},${f1(y)} h${2 * r}" stroke="#4f8a83" stroke-width=".6" fill="none"/>`;
const sombraChao = (x, y, rx) => `<ellipse cx="${f1(x)}" cy="${f1(y + 2)}" rx="${f1(rx)}" ry="${f1(rx * .22)}" fill="${TINTA}" opacity=".2"/>`;

// ---- vida: pontes, vilarejos, porto, navios, moinhos, caravanas, aves, brilhos, criatura
const ponteSvg = PONTES.map(([x, y, a]) => `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(a * 180 / Math.PI)})"><path d="M-6,-2.6 h12 M-6,2.6 h12" stroke="${TINTA}" stroke-width="1.1"/><path d="M-5,-2.6 v5.2 M5,-2.6 v5.2" stroke="${TINTA}" stroke-width=".7"/><path d="M-6,-1.8 h12 v3.6 h-12Z" fill="#cdb98f" stroke="none"/></g>`).join('');
const vilaSvg = VILAS.map(([x, y], i) => { const r3 = alea('vila' + i); let s = sombraChao(x, y + 1, 12); const n = 2 + (r3() * 3 | 0); for (let k = 0; k < n; k++) s += casaV(x - 10 + k * 7 + (r3() - .5) * 3, y + (k % 2) * 3, 6 + r3() * 2, 5 + r3() * 2, ['#8a6a50', '#7d8f99', '#9a5a4a'][(r3() * 3) | 0]); s += `<path d="M${f1(x + 2)},${f1(y - 9)} q-4,-5 1,-9 q5,-4 0,-8" fill="none" stroke="#7a7570" stroke-width="1.5" stroke-linecap="round" opacity=".45"/>`; return s; }).join('');
const navio = (x, y, s = 1, ang = 0) => `<g transform="translate(${f1(x)},${f1(y)}) rotate(${ang}) scale(${s})"><path d="M-26,4 q-10,6 -26,8 M-22,8 q-8,4 -18,5" stroke="#f3efe2" stroke-width="1.2" fill="none" opacity=".7"/><path d="M-11,0 h22 l-4,6 h-14Z" fill="#6b4a32" stroke="${TINTA}" stroke-width=".8"/><path d="M-2,0 v-17 M5,0 v-12" stroke="${TINTA}" stroke-width=".9"/><path d="M-2,-16 q7,5 0,13 q-8,-6 0,-13Z" fill="#efe6cf" stroke="${TINTA}" stroke-width=".7"/><path d="M5,-11 q5,4 0,9 q-5,-4 0,-9Z" fill="#efe6cf" stroke="${TINTA}" stroke-width=".6"/><path d="M-2,-17 l5,1.5 -5,1.5" fill="#b8322a"/></g>`;
const portoSvg = (() => { const [x, y] = PORTO; return `<path d="M${x - 2},${y - 3} h18 M${x - 2},${y + 4} h14 M${x + 4},${y - 3} v7 M${x + 10},${y - 3} v7" stroke="${TINTA}" stroke-width="1.3"/>${casaV(x - 16, y - 2, 7, 6, '#4d8a83')}${casaV(x - 10, y + 5, 7, 6, '#4d8a83')}${torreV(x - 22, y + 4, 5, 13, '#4d8a83')}${navio(x + 26, y - 4, .8, -6)}${navio(x + 22, y + 12, .7, 4)}<text x="${x - 8}" y="${y + 24}" class="lug" text-anchor="middle">Porto de vidro</text>`; })();
const naviosMar = [[1440, 330, 1, -10], [1460, 640, .9, 12], [1080, 930, .85, 170], [700, 950, .8, 178], [330, 60, .75, 190]].filter(([x, y]) => terra1(x, y) < .45).map(([x, y, s, a]) => navio(x, y, s, a)).join('');
const moinho = (x, y) => `<g transform="translate(${f1(x)},${f1(y)})">${sombraChao(0, 0, 6)}<path d="M-3,0 l1,-10 h4 l1,10Z" fill="#efe5cf" stroke="${TINTA}" stroke-width=".7"/><g stroke="${TINTA}" stroke-width=".8"><path d="M0,-10 l-8,-6 M0,-10 l7,-7 M0,-10 l7,5 M0,-10 l-6,7"/></g><path d="M0,-10 l-8,-6 l2,-2 6,6Z M0,-10 l7,-7 2,2 -7,6Z" fill="#d9ccae" opacity=".9"/></g>`;
const moinhos = [[650, 360], [760, 290], [745, 372], [1028, 520], [1120, 440]].map(([x, y]) => moinho(x, y)).join('');
const caravana = (x, y, a) => `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(a)})"><path d="M-6,-3 h9 v5 h-9Z" fill="#cdb48a" stroke="${TINTA}" stroke-width=".7"/><path d="M-6,-3 q4.5,-5 9,0" fill="#efe5cf" stroke="${TINTA}" stroke-width=".7"/><circle cx="-4" cy="2.5" r="1.4" fill="${TINTA}"/><circle cx="1.5" cy="2.5" r="1.4" fill="${TINTA}"/><path d="M3,0 h4 M7,-1.5 v3" stroke="${TINTA}" stroke-width=".9"/></g>`;
const caravanas = [[0, .35], [1, .55], [3, .5], [4, .4]].map(([ri, t]) => { const c = ROTAS[ri].cam; const i = Math.floor(c.length * t); const [x, y] = c[i], [nx, ny] = c[Math.min(c.length - 1, i + 4)]; let a = Math.atan2(ny - y, nx - x) * 180 / Math.PI; if (Math.abs(a) > 90) a += 180; return caravana(x, y - 6, a); }).join('');
const aves = (() => { const ra = alea('aves'); let s = ''; for (let i = 0; i < 9; i++) { const [cx, cy] = [[520, 300], [470, 640], [560, 180], [880, 830], [1300, 560], [1180, 260]][i % 6]; const x = cx + (ra() - .5) * 60, y = cy + (ra() - .5) * 40, w = 3 + ra() * 2; s += `<path d="M${f1(x - w)},${f1(y)} q${f1(w / 2)},${f1(-w * .6)} ${f1(w)},0 q${f1(w / 2)},${f1(-w * .6)} ${f1(w)},0" fill="none" stroke="${TINTA}" stroke-width=".8" opacity=".75"/>`; } return s; })();
const brilhos = (() => { const rb = alea('brilho'); const pts = []; for (let t = 0; t < 3000 && pts.length < 26; t++) { const x = 380 + rb() * 280, y = 60 + rb() * 880; const k = ((y - 1) / 2 | 0) * TW + ((x - 1) / 2 | 0); if (TA[k] < .62) continue; if (pts.some(([a, b]) => Math.hypot(a - x, b - y) < 30)) continue; pts.push([x, y]); } return pts.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="9" fill="url(#mana)"/><path d="M${f1(x)},${f1(y - 5)} v10 M${f1(x - 5)},${f1(y)} h10" stroke="#fff" stroke-width=".9" opacity=".9"/>`).join(''); })();
const serpente = (() => { const x = 1205, y = 905; if (terra1(x, y) > .45) return ''; // serpente de cristal: corcovas com espinhos facetados
  const coil = (cx, w, h) => `<path d="M${cx - w},0 C${cx - w},${-h} ${cx + w},${-h} ${cx + w},0" fill="#3f5d58" stroke="${TINTA}" stroke-width="1.2"/><path d="M${cx - w * .6},${-h * .45} C${cx - w * .4},${-h * .8} ${cx + w * .4},${-h * .8} ${cx + w * .6},${-h * .45}" fill="none" stroke="#7fb0a8" stroke-width="1" opacity=".8"/>${[-.5, 0, .5].map(t => `<path d="M${f1(cx + t * w - 2.5)},${f1(-h * (1 - t * t * .7) * .72)} l2.5,-7 l2.5,7Z" fill="#cfeef2" stroke="${TINTA}" stroke-width=".6"/>`).join('')}<path d="M${cx - w - 4},1 q${w + 4},5 ${2 * w + 8},0" fill="none" stroke="#f3efe2" stroke-width="1.1" opacity=".8"/>`;
  return `<g transform="translate(${x},${y}) scale(1.25)">${coil(-46, 11, 16)}${coil(-18, 12, 20)}${coil(10, 10, 14)}
  <path d="M26,0 C28,-18 34,-30 46,-32 C54,-33 60,-28 58,-22 C52,-24 48,-21 47,-17 C44,-10 40,-4 38,0Z" fill="#3f5d58" stroke="${TINTA}" stroke-width="1.2"/>
  <path d="M46,-32 l-4,-9 l7,6 M52,-31 l2,-10 l3,9" fill="#cfeef2" stroke="${TINTA}" stroke-width=".7"/><path d="M50,-26 l3,1" stroke="#ffcf6b" stroke-width="2" stroke-linecap="round"/><path d="M58,-22 l6,2 l-6,1" fill="none" stroke="${TINTA}" stroke-width=".8"/>
  <path d="M22,1 q10,4 20,0 M-64,2 q-8,3 -16,1" fill="none" stroke="#f3efe2" stroke-width="1.1" opacity=".8"/></g>`; })();
const FOSSOJ = (() => { const rj = alea('fenda'); const P = []; for (let i = 0; i < TM.FOSSO.length - 1; i++) { const [ax, ay] = TM.FOSSO[i], [bx, by] = TM.FOSSO[i + 1]; for (let t = 0; t < 1; t += .2) P.push([ax + (bx - ax) * t + (rj() - .5) * 5, ay + (by - ay) * t + (rj() - .5) * 5]); } P.push(TM.FOSSO[TM.FOSSO.length - 1]); return P; })();
const fossoSvg = `<path d="${suave(TM.FOSSO)}" fill="none" stroke="#a8487e" stroke-width="12" opacity=".14" filter="url(#borra)"/><path d="M${FOSSOJ.map(p => p.map(f1).join(',')).join('L')}" fill="none" stroke="#f3b6d4" stroke-width="1.3" opacity=".45" filter="url(#borra2)"/><path d="${suave(TM.FOSSO.map(([x, y]) => [x + 6, y - 10]))}" fill="none" stroke="#f4f0f2" stroke-width="12" opacity=".18" filter="url(#borra)"/>`;
const valcristal = (() => { const [x, y] = CIDADES.valcristal; let s = sombraChao(x, y + 4, 56);
  s += muralha(x, y + 6, 54);
  for (const [dx, w, h] of [[-48, 9, 9], [-38, 10, 12], [-26, 8, 10], [24, 9, 11], [34, 10, 9], [44, 8, 12]]) s += casaV(x + dx, y + 2, w, h);
  s += torreV(x - 34, y - 4, 8, 26); s += torreV(x + 26, y - 4, 8, 24);
  s += espiga(x - 14, y, 9, 34) + espiga(x + 12, y, 9, 30) + espiga(x - 6, y - 2, 11, 50) + espiga(x + 4, y - 1, 12, 64);
  for (const [dx, w, h] of [[-22, 9, 8], [-10, 8, 7], [6, 9, 8], [16, 8, 9]]) s += casaV(x + dx, y + 9, w, h, '#a0525a');
  s += muralha(x, y + 14, 30);
  return s; })();
const lapidarioC = (() => { const [x, y] = CIDADES.lapidario; let s = sombraChao(x, y + 2, 46);
  s += domoV(x - 32, y, 10) + domoV(x + 30, y - 2, 12) + torreV(x - 6, y - 2, 9, 28, '#4d8a83') + chamine(x + 14, y - 4, 20);
  for (const [dx, dy, w, h] of [[-22, 0, 10, 9], [-14, 6, 9, 8], [4, 6, 10, 9], [16, 2, 9, 10], [-40, 6, 8, 7]]) s += casaV(x + dx, y + dy, w, h, '#4d8a83');
  s += espiga(x + 40, y + 6, 6, 18); return s; })();
const veiosC = (() => { const [x, y] = CIDADES.veios; let s = sombraChao(x, y + 2, 40);
  s += chamine(x - 22, y - 2, 22) + chamine(x + 18, y - 4, 26) + chamine(x + 30, y, 16);
  for (const [dx, dy, w, h] of [[-36, 2, 9, 8], [-26, -2, 10, 9], [-10, 2, 11, 10], [2, -2, 9, 9], [8, 6, 10, 8], [-18, 8, 9, 7]]) s += casaV(x + dx, y + dy, w, h, '#8a5a3c');
  s += `<path d="M${x + 34},${y + 10} a7,7 0 0 1 14,0Z" fill="#2a2420" stroke="${TINTA}" stroke-width=".8"/><path d="M${x + 32},${y + 10} v-9 h18 v9 M${x + 32},${y + 1} h18" fill="none" stroke="#6b4a32" stroke-width="1.8"/>`; return s; })();
const forteC = ([x, y]) => `${sombraChao(x, y + 2, 20)}${muralha(x, y + 4, 18)}${torreV(x - 16, y + 2, 7, 18, '#6f6f66')}${torreV(x + 9, y + 2, 7, 18, '#6f6f66')}<path d="M${x - 6},${y + 3} v-12 h12 v12Z" fill="#e6dcc4" stroke="${TINTA}" stroke-width=".75"/>`;

// lugares marcados (bolinha + nome itálico, estilo mapa antigo)
const MARC = ['Portões de Valcristal', 'Palácio de cristal', 'Estação do trilho', 'Academias', 'Estufas de mana', 'Forjas abandonadas', 'Câmaras de mana', 'Boca da estrada', 'As minas', 'Fornalhas', 'Feira dos veios', 'Pedágio cinzento', 'Estalagem da encruzilhada', 'Postos militares', 'Ruínas', 'Mata de cinzas', 'Planaltos mortos', 'Zona neutra', 'Fogueira dos desertores', 'Moradas da coroa', 'Torre dos grimórios'];
const lugares = JSON.parse(fs.readFileSync('out/diamond-diamond-1.json', 'utf8')).lugares;
const marcSvg = lugares.filter(l => MARC.includes(l.nome)).map(l => { const x = l.x * 16, y = l.y * 10; const esq = x > 1180; return `<circle cx="${f1(x)}" cy="${f1(y)}" r="2.6" fill="${TINTA}" stroke="#f3ead6" stroke-width="1"/><text x="${f1(x + (esq ? -6 : 6))}" y="${f1(y + 3.5)}" text-anchor="${esq ? 'end' : 'start'}" class="lug">${l.nome}</text>`; }).join('');

// ---------- nuvens de moldura (como o mapa do anime), naipe, rosa dos ventos, selo
const nuvem = (cx, cy, rx, ry, seed) => { // banco de nuvens fofas com contorno único (união dos círculos)
  const r2 = alea('nuvem' + seed); const cs = [];
  for (let i = 0; i < 26; i++) { const a = r2() * Math.PI * 2, d = Math.sqrt(r2()); const r = 16 + r2() * 26; cs.push([cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, r]); }
  const sombra = cs.map(([x, y, r]) => `<circle cx="${f1(x + 3)}" cy="${f1(y + 5)}" r="${f1(r)}"/>`).join('');
  const contorno = cs.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r + 1.4)}"/>`).join('');
  const corpo = cs.map(([x, y, r]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"/>`).join('');
  const volume = cs.filter((_, i) => i % 2).map(([x, y, r]) => `<path d="M${f1(x - r * .55)},${f1(y + r * .1)} a${f1(r * .6)},${f1(r * .55)} 0 0 1 ${f1(r * .95)},${f1(-r * .35)}"/>`).join('');
  return `<g><g fill="#6b5a45" opacity=".25">${sombra}</g><g fill="${TINTA}">${contorno}</g><g fill="#f4ead0">${corpo}</g><g fill="none" stroke="${TINTA}" stroke-width="1" opacity=".5" stroke-linecap="round">${volume}</g></g>`; };
const ouros = (x, y, s, fill = '#a0525a') => `<path d="M${x},${y - s} L${x + s * .68},${y} L${x},${y + s} L${x - s * .68},${y}Z" fill="${fill}" stroke="${TINTA}" stroke-width="1.2"/><path d="M${x},${y - s} L${x + s * .68},${y} L${x},${y}Z" fill="#fff" opacity=".25"/>`;
const rosa = (x, y, r) => { let s = `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${TINTA}" stroke-width="1"/><circle cx="${x}" cy="${y}" r="${r * .82}" fill="none" stroke="${TINTA}" stroke-width=".6" stroke-dasharray="2 3"/>`;
  for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, l = i % 4 === 0 ? r * 1.15 : i % 2 === 0 ? r * .75 : r * .5, w = i % 4 === 0 ? r * .14 : r * .08;
    const tx = x + Math.sin(a) * l, ty = y - Math.cos(a) * l, lx = x + Math.sin(a - Math.PI / 2) * w, ly = y - Math.cos(a - Math.PI / 2) * w, rx = x + Math.sin(a + Math.PI / 2) * w, ry = y - Math.cos(a + Math.PI / 2) * w;
    s += `<path d="M${f1(lx)},${f1(ly)} L${f1(tx)},${f1(ty)} L${f1(x)},${f1(y)}Z" fill="#f1e6c9" stroke="${TINTA}" stroke-width=".7"/><path d="M${f1(rx)},${f1(ry)} L${f1(tx)},${f1(ty)} L${f1(x)},${f1(y)}Z" fill="${i % 4 === 0 ? '#3a2c20' : '#8b7a60'}" stroke="${TINTA}" stroke-width=".7"/>`; }
  s += ouros(x, y, r * .2, '#cfeef2'); s += `<text x="${x}" y="${f1(y - r * 1.22)}" class="rosaN">N</text>`; return s; };

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const noiteSvg = MODO !== 'noite' ? '' : (() => {
  const luz = (x, y, r, a, cor = 'luzQ') => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="url(#${cor})" opacity="${a}"/>`;
  const rj = alea('janelas'); const jan = (x, y, n, sp) => Array.from({ length: n }, () => `<circle cx="${f1(x + (rj() - .5) * sp)}" cy="${f1(y + (rj() - .5) * sp * .6)}" r="${f1(.7 + rj() * .8)}" fill="#ffe6a8"/>`).join('');
  let g = `<defs><radialGradient id="luzQ"><stop offset="0" stop-color="#ffd890" stop-opacity=".95"/><stop offset=".35" stop-color="#f0a650" stop-opacity=".45"/><stop offset="1" stop-color="#e08a3a" stop-opacity="0"/></radialGradient><radialGradient id="luzM"><stop offset="0" stop-color="#d8fbff" stop-opacity=".9"/><stop offset=".4" stop-color="#6fd6ea" stop-opacity=".4"/><stop offset="1" stop-color="#4fb8d8" stop-opacity="0"/></radialGradient><radialGradient id="luzF"><stop offset="0" stop-color="#ff9fd8" stop-opacity=".8"/><stop offset=".5" stop-color="#b04aa0" stop-opacity=".3"/><stop offset="1" stop-color="#6a2a80" stop-opacity="0"/></radialGradient></defs>`;
  g += `<rect width="${W}" height="${H}" fill="#55689a" style="mix-blend-mode:multiply"/><rect width="${W}" height="${H}" fill="#1a2850" style="mix-blend-mode:multiply" opacity=".35"/><radialGradient id="lua" cx=".78" cy=".12" r=".9"><stop offset="0" stop-color="#9fb8e0" stop-opacity=".22"/><stop offset="1" stop-color="#9fb8e0" stop-opacity="0"/></radialGradient><rect width="${W}" height="${H}" fill="url(#lua)" style="mix-blend-mode:screen"/>`;
  g += `<g style="mix-blend-mode:screen">`;
  g += luz(704, 318, 90, .9, 'luzM') + luz(704, 318, 60, .8) + luz(1078, 478, 70, .85) + luz(632, 690, 55, .8) + luz(131, 462, 30, .7) + luz(422, 494, 30, .7) + luz(PORTO[0], PORTO[1], 34, .8);
  g += VILAS.map(([x, y]) => luz(x, y, 18, .75)).join('');
  g += [[742, 792], [790, 808], [842, 826], [893, 834], [935, 851]].map(([x, y]) => luz(x, y, 46, .6, 'luzF')).join('');
  { const rb = alea('brilho'); for (let t = 0, n = 0; t < 3000 && n < 26; t++) { const x = 380 + rb() * 280, y = 60 + rb() * 880; const k = ((y - 1) / 2 | 0) * TW + ((x - 1) / 2 | 0); if (TA[k] < .62) continue; n++; g += luz(x, y, 12, .45, 'luzM'); } }
  g += `</g>` + jan(704, 316, 40, 70) + jan(1078, 476, 28, 56) + jan(632, 688, 18, 44) + VILAS.map(([x, y]) => jan(x, y, 3, 14)).join('') + jan(PORTO[0] - 10, PORTO[1], 6, 18);
  return g;
})();
const invernoSvg = MODO !== 'inverno' ? '' : `<defs><radialGradient id="geada" cx=".5" cy=".5" r=".75"><stop offset=".62" stop-color="#eef6fb" stop-opacity="0"/><stop offset="1" stop-color="#eef6fb" stop-opacity=".55"/></radialGradient></defs><rect width="${W}" height="${H}" fill="#cfe0ec" style="mix-blend-mode:soft-light" opacity=".25"/><rect width="${W}" height="${H}" fill="url(#geada)"/>`;
if (SITE) { const lg = JSON.parse(fs.readFileSync('out/diamond-diamond-1.json', 'utf8'));
  const amostra = (l) => { const x = l.x * 16, y = l.y * 10; const k = ((y - 1) / 2 | 0) * TW + ((x - 1) / 2 | 0); return { nome: l.nome, regiao: l.regiao, x, y, novo: regiao1(x, y), terra: +terra1(x, y).toFixed(2), alt: +(TA[k] ?? 0).toFixed(2) }; };
  fs.writeFileSync('out/site-dados.json', JSON.stringify({ divisas: Object.fromEntries(chaves.map((c, i) => [c, divisas[i]])), cidades: CIDADES, vilas: VILAS, porto: PORTO, lugares: lg.lugares.map(amostra), fosso: lg.fosso.map(amostra) })); }
const REGROT = [
  ['A COROA', 660, 175, -2], ['O LAPIDÁRIO', 1120, 330, 6], ['OS VEIOS', 760, 760, -3], ['FRONTEIRA CINZENTA', 290, 222, -4],
];
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<style>
 .reg{font-family:'Cinzel',serif;font-weight:700;font-size:30px;letter-spacing:10px;fill:#3a2a1e;fill-opacity:.78;text-anchor:middle;paint-order:stroke;stroke:#f1e6c9;stroke-width:4px;stroke-opacity:.75}
 .cid{font-family:'Cinzel',serif;font-weight:700;font-size:15px;letter-spacing:1.5px;fill:${TINTA};paint-order:stroke;stroke:#f3ead6;stroke-width:3.4px}
 .lug{font-family:'IM Fell English',serif;font-style:italic;font-size:11.5px;fill:${TINTA};paint-order:stroke;stroke:#f3ead6;stroke-width:2.6px;stroke-opacity:.85}
 .agua{font-family:'IM Fell English',serif;font-style:italic;font-size:22px;letter-spacing:8px;fill:#294a55;fill-opacity:.6;text-anchor:middle}
 .rosaN{font-family:'Cinzel',serif;font-weight:700;font-size:16px;fill:${TINTA};text-anchor:middle}
 .tit{font-family:'Grenze Gotisch',serif;font-weight:700;font-size:32px;fill:#2a1d14;text-anchor:middle}
 .sub{font-family:'IM Fell English',serif;font-style:italic;font-size:14px;fill:#3a2c20;text-anchor:middle;letter-spacing:2px}
 .leg{font-family:'IM Fell English',serif;font-size:12px;fill:${TINTA}}
 .kanji{font-family:'Shippori Mincho B1',serif;font-weight:800;fill:#f6e9d6;text-anchor:middle}
</style>
<defs><radialGradient id="mana"><stop offset="0" stop-color="#e8fbff" stop-opacity=".95"/><stop offset=".4" stop-color="#8fe3f2" stop-opacity=".45"/><stop offset="1" stop-color="#8fe3f2" stop-opacity="0"/></radialGradient><filter id="borra" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="5"/></filter><filter id="borra2"><feGaussianBlur stdDeviation="1.5"/></filter></defs>
<defs><filter id="tinta"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter></defs>
<image href="base.png" width="${W}" height="${H}"/>
<g fill="none" stroke="#294a55" stroke-linejoin="round">${ondas.map((d, i) => `<path d="${d}" stroke-width="${[.9, .7, .55, .45][i]}" opacity="${[.55, .42, .3, .2][i]}"/>`).join('')}</g>
<g fill="none" stroke-linejoin="round" filter="url(#tinta)"><path d="${costa}" stroke="#f3ead6" stroke-width="4" opacity=".6"/><path d="${costa}" stroke="${TINTA}" stroke-width="1.6"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${rioSvg}</g>
<defs>${divisas.map((d, i) => `<clipPath id="cl${i}"><path d="${d}"/></clipPath>`).join('')}</defs>
<g fill="none">${divisas.map((d, i) => `<path d="${d}" clip-path="url(#cl${i})" stroke="${['#a0525a', '#3f8a80', '#b0703a', '#6f7066'][i]}" stroke-width="12" opacity=".38"/>`).join('')}</g>
<g fill="none" stroke="#4a1f18" stroke-width="1.2" stroke-dasharray="1.5 4" stroke-linecap="round" opacity=".85">${divisas.join('')}</g>
<path d="M${CLOVER_X},40 ${Array.from({ length: 24 }, (_, i) => `L${f1(CLOVER_X + Math.sin(i * 1.7) * 3)},${40 + i * 40}`).join(' ')}" fill="none" stroke="#8c1f18" stroke-width="2" stroke-dasharray="7 4 1.5 4"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${rotaSvg}</g>
<g>${fossoSvg}</g>
<g>${brilhos}</g>
<g>${ponteSvg}</g>
<g>${vilaSvg}${moinhos}${caravanas}</g>
<g>${portoSvg}${naviosMar}${serpente}${aves}</g>
<g>${valcristal}${lapidarioC}${veiosC}${forteC(CIDADES.forte)}${forteC(CIDADES.pedagio)}</g>
<g>${SITE ? '' : marcSvg}</g>${noiteSvg}${invernoSvg}
<text x="${CIDADES.valcristal[0]}" y="${CIDADES.valcristal[1] + 36}" class="cid" text-anchor="middle" font-size="19">VALCRISTAL</text>
<text x="${CIDADES.lapidario[0]}" y="${CIDADES.lapidario[1] + 26}" class="cid" text-anchor="middle">CIDADES-LABORATÓRIO</text>
<text x="${CIDADES.veios[0]}" y="${CIDADES.veios[1] + 28}" class="cid" text-anchor="middle">VILAREJOS MINEIROS</text>
${REGROT.map(([t, x, y, r]) => `<text x="${x}" y="${y}" class="reg"${t.length > 12 ? ' style="font-size:25px;letter-spacing:8px"' : ''} transform="rotate(${r} ${x} ${y})">${esc(t)}</text>`).join('')}
<text x="30" y="${H / 2}" transform="rotate(-90 30 ${H / 2})" class="reg" style="font-size:20px;letter-spacing:12px;fill:#3d5a2e">REINO DO TREVO</text>
<text x="1440" y="700" class="agua" transform="rotate(-70 1440 700)">mar aberto</text>
<text x="850" y="870" class="cid" text-anchor="middle" transform="rotate(10 850 870)" style="font-size:13px;letter-spacing:4px">O FOSSO</text>
${nuvem(40, 20, 150, 55, 1)}${nuvem(-10, 120, 50, 70, 2)}${nuvem(60, H - 10, 170, 50, 3)}${nuvem(1570, H + 5, 140, 50, 4)}${nuvem(1600, 380, 40, 120, 5)}${nuvem(900, -14, 120, 26, 6)}
<g transform="translate(1418,170)">
 <path d="M-150,-62 h300 q14,0 14,14 v96 q0,14 -14,14 h-300 q-14,0 -14,-14 v-96 q0,-14 14,-14Z" fill="#efe3c4" stroke="${TINTA}" stroke-width="1.6"/>
 <path d="M-144,-56 h288 v108 h-288Z" fill="none" stroke="${TINTA}" stroke-width=".7"/>
 ${ouros(-134, -10, 12)}${ouros(134, -10, 12)}
 <text x="0" y="0" class="tit">Reino de Diamond</text>
 <text x="0" y="26" class="sub">a Coroa e suas quatro terras</text>
 <g transform="translate(128,36) rotate(-8) scale(.7)"><rect x="-24" y="-24" width="48" height="48" rx="4" fill="#b8322a" opacity=".92"/><rect x="-20" y="-20" width="40" height="40" rx="2" fill="none" stroke="#f6e9d6" stroke-width="1.2" opacity=".85"/><text x="0" y="-2" class="kanji" font-size="17">金</text><text x="0" y="16" class="kanji" font-size="17">剛</text></g>
</g>
<g>${rosa(1450, 520, 52)}</g>
${SITE ? '' : `<g transform="translate(1356,808)">
 <path d="M0,0 h190 v152 h-190Z" fill="#efe3c4" fill-opacity=".9" stroke="${TINTA}" stroke-width="1.2"/>
 <text x="95" y="20" class="leg" text-anchor="middle" style="font-family:Cinzel;font-weight:700;letter-spacing:2px">LEGENDA</text>
 <g transform="translate(14,40)"><path d="M0,0 l3,-9 3,9Z" fill="#cfeef2" stroke="${TINTA}" stroke-width=".7"/><text x="16" y="0" class="leg">Capital</text></g>
 <g transform="translate(14,60)"><circle cx="3" cy="-3" r="2.6" fill="${TINTA}"/><text x="16" y="0" class="leg">Lugar de RP</text></g>
 <g transform="translate(14,80)"><path d="M-2,-3 h16" stroke="#5a2a1e" stroke-width="3.4" stroke-dasharray="1 3.4"/><path d="M-2,-3 h16" stroke="#5a2a1e" stroke-width="1"/><text x="22" y="0" class="leg">Trilho</text></g>
 <g transform="translate(14,100)"><path d="M-2,-3 h16" stroke="#7a3324" stroke-width="1.5" stroke-dasharray="5 3.2"/><text x="22" y="0" class="leg">Estrada</text></g>
 <g transform="translate(14,120)"><path d="M-2,-3 h16" stroke="#5a2a1e" stroke-width="1.1" stroke-dasharray="1.5 4"/><text x="22" y="0" class="leg">Divisa entre terras</text></g>
 <g transform="translate(14,140)"><path d="M-2,-3 h16" stroke="#8c1f18" stroke-width="2" stroke-dasharray="7 4 1.5 4"/><text x="22" y="0" class="leg">Fronteira do reino</text></g>
</g>`}
<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="${TINTA}" stroke-width="2.2"/>
<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="${TINTA}" stroke-width=".8"/>
</svg>`;
fs.writeFileSync(path.join(outDir, 'mapa.svg'), svg);
fs.writeFileSync(path.join(outDir, 'mapa.html'), `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Grenze+Gotisch:wght@600;700&family=IM+Fell+English:ital@0;1&family=Shippori+Mincho+B1:wght@800&display=swap"><style>html,body{margin:0;background:#1a140e}svg{display:block}</style></head><body>${svg}</body></html>`);
console.log('montes', montes.length, 'colinas', colinas.length, 'arvores', arvores.length, 'cristais', cristais.length);
