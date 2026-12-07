// Terreno de Diamond com história geológica + erosão hidráulica + rios do próprio relevo + umidade (sombra de chuva).
// Saída: out/terreno/{altura.bin, umidade.bin, rios.json, meta.json}  (grade 800x500, 2 px por célula)
// Uso: node terreno.mjs out/grade-diamond-1.json
import fs from 'node:fs';
import { createNoise2D } from 'simplex-noise';
import alea from 'alea';

const G = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const { C, GW, GH } = G;
const N = 2, TW = 800, TH = 500; // célula = 2 px do mapa 1600x1000
const nz = createNoise2D(alea('pintura2')), nr = createNoise2D(alea('rocha')), nv = createNoise2D(alea('velha')), nd = createNoise2D(alea('det'));
const fbm = (f, x, y, o = 4) => { let a = 0, s = 0, fr = 1, am = 1; for (let i = 0; i < o; i++) { a += am * f(x * fr, y * fr); s += am; fr *= 2; am *= .5; } return a / s; };
const ridged = (f, x, y, o = 5) => { let a = 0, s = 0, fr = 1, am = 1, w = 1; for (let i = 0; i < o; i++) { let n = 1 - Math.abs(f(x * fr, y * fr)); n *= n * w; w = Math.min(1, n * 2); a += n * am; s += am; fr *= 2.03; am *= .5; } return a / s; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const blur = (arr, r) => { const o = new Float32Array(arr.length); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { let s = 0, c = 0; for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; s += arr[jj * GW + ii]; c++; } o[j * GW + i] = s / c; } return o; };
const bil = (arr, gx, gy) => { gx = clamp(gx, 0, GW - 1.001); gy = clamp(gy, 0, GH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return (arr[j * GW + i] * (1 - fx) + arr[j * GW + i + 1] * fx) * (1 - fy) + (arr[(j + 1) * GW + i] * (1 - fx) + arr[(j + 1) * GW + i + 1] * fx) * fy; };
const L = blur(Float32Array.from(G.terra), 1);
const terra1 = (x, y) => bil(L, x / C - .5, y / C - .5) + fbm(nz, x / 60, y / 60, 3) * .07;

// distância a uma polilinha
const distPoli = (x, y, P) => { let m = 1e9; for (let i = 0; i < P.length - 1; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1]; const dx = bx - ax, dy = by - ay; const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); const d = Math.hypot(x - ax - t * dx, y - ay - t * dy); if (d < m) m = d; } return m; };

// ---- história geológica (coordenadas no mapa 1600x1000)
// 1) Cordilheira de Cristal: choque de placas, de norte a sul, separa a Fronteira (seca) do resto
const CORD = [[610, 40], [575, 150], [540, 260], [515, 380], [492, 500], [470, 620], [440, 750], [405, 880], [390, 990]];
// passos (selas) onde as estradas cruzam
const PASSOS = [[528, 405], [482, 568]];
// 2) Planalto da Coroa
const PLAN = { x: 735, y: 255, rx: 230, ry: 150 };
// 3) Serra Velha dos Veios (gasta, arredondada)
const VEIO = { x: 700, y: 775, rx: 210, ry: 120 };
// 4) Fenda do Fosso
const FOSSO = [[742, 792], [790, 808], [842, 826], [893, 834], [935, 851]];
// 5) Mesas da Fronteira (Planaltos mortos)
const MESA = { x: 270, y: 615, r: 120 };

const land = new Uint8Array(TW * TH);
for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) land[j * TW + i] = terra1(i * N + 1, j * N + 1) > .5 ? 1 : 0;
// distância ao mar
const dmar = new Float32Array(TW * TH).fill(1e9);
{ const q = []; for (let k = 0; k < TW * TH; k++) if (!land[k]) { dmar[k] = 0; q.push(k); }
  for (let h = 0; h < q.length; h++) { const k = q[h], i = k % TW, j = (k / TW) | 0; for (const [di, dj, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41], [-1, -1, 1.41]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= TW || jj >= TH) continue; const n = jj * TW + ii; if (dmar[n] > dmar[k] + c) { dmar[n] = dmar[k] + c; q.push(n); } } } }

const h = new Float32Array(TW * TH);
for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) {
  const k = j * TW + i, x = i * N + 1, y = j * N + 1;
  if (!land[k]) { h[k] = -0.05 - Math.min(dmar[k] * N, 200) / 200 * .25; continue; }
  const dc = dmar[k] * N;
  let v = .04 + .10 * smooth(0, 160, dc) + fbm(nd, x / 260, y / 260, 4) * .05;
  // cordilheira
  const dC = distPoli(x, y, CORD);
  const largura = 70 + fbm(nr, x / 300, y / 300, 2) * 25;
  let crista = Math.exp(-Math.pow(dC / largura, 2));
  const rr = ridged(nr, x / 210, y / 210, 6);
  let sela = 1; for (const [px, py] of PASSOS) sela = Math.min(sela, .42 + .58 * smooth(0, 70, Math.hypot(x - px, y - py)));
  v += crista * (.22 + .55 * rr) * sela;
  // contrafortes (cristas laterais menores)
  v += Math.exp(-Math.pow(dC / (largura * 2.2), 2)) * ridged(nr, x / 120 + 7, y / 120, 4) * .12 * sela;
  // planalto
  const dp = Math.hypot((x - PLAN.x) / PLAN.rx, (y - PLAN.y) / PLAN.ry) + fbm(nd, x / 150, y / 150, 3) * .25;
  v += .20 * (1 - smooth(.75, 1.05, dp)) + (1 - smooth(.2, 1, dp)) * ridged(nd, x / 90, y / 90, 3) * .05;
  // serra velha (arredondada)
  const dv = Math.hypot((x - VEIO.x) / VEIO.rx, (y - VEIO.y) / VEIO.ry) + fbm(nv, x / 160, y / 160, 3) * .3;
  v += (1 - smooth(.2, 1.1, dv)) * (.12 + .18 * (fbm(nv, x / 90, y / 90, 4) * .5 + .5));
  // Fronteira: planalto seco um pouco mais alto que o leste
  v += .06 * smooth(560, 380, x) * smooth(0, 60, dc);
  h[k] = v;
}

// ---- erosão hidráulica por gotas
console.time('erosao');
const R = alea('gotas');
const RAIO = 3; const brush = []; { for (let dy = -RAIO; dy <= RAIO; dy++) for (let dx = -RAIO; dx <= RAIO; dx++) { const d = Math.hypot(dx, dy); if (d <= RAIO) brush.push([dx, dy, 1 - d / RAIO]); } const s = brush.reduce((a, b) => a + b[2], 0); brush.forEach(b => b[2] /= s); }
const grad = (x, y) => { const i = x | 0, j = y | 0, u = x - i, v = y - j; const k = j * TW + i; const a = h[k], b = h[k + 1], c = h[k + TW], d = h[k + TW + 1]; return [(b - a) * (1 - v) + (d - c) * v, (c - a) * (1 - u) + (d - b) * u, a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v]; };
const P = { inercia: .05, cap: 4, minCap: .01, erode: .3, depos: .3, evap: .015, grav: 4, vida: 40 };
const GOTAS = 260000;
for (let g = 0; g < GOTAS; g++) {
  let x = 2 + R() * (TW - 5), y = 2 + R() * (TH - 5);
  if (!land[(y | 0) * TW + (x | 0)]) continue;
  let dx = 0, dy = 0, vel = 1, agua = 1, sed = 0;
  for (let t = 0; t < P.vida; t++) {
    const ni = x | 0, nj = y | 0, k = nj * TW + ni, u = x - ni, v = y - nj;
    const [gx, gy, hh] = grad(x, y);
    dx = dx * P.inercia - gx * (1 - P.inercia); dy = dy * P.inercia - gy * (1 - P.inercia);
    const len = Math.hypot(dx, dy); if (len < 1e-9) break; dx /= len; dy /= len;
    x += dx; y += dy;
    if (x < 1 || y < 1 || x >= TW - 2 || y >= TH - 2) break;
    const nh = grad(x, y)[2], dh = nh - hh;
    const cap = Math.max(-dh * vel * agua * P.cap, P.minCap);
    if (sed > cap || dh > 0) {
      const dep = dh > 0 ? Math.min(dh, sed) : (sed - cap) * P.depos; sed -= dep;
      h[k] += dep * (1 - u) * (1 - v); h[k + 1] += dep * u * (1 - v); h[k + TW] += dep * (1 - u) * v; h[k + TW + 1] += dep * u * v;
    } else {
      const er = Math.min((cap - sed) * P.erode, -dh);
      for (const [bx, by, w] of brush) { const ii = ni + bx, jj = nj + by; if (ii < 0 || jj < 0 || ii >= TW || jj >= TH) continue; const kk = jj * TW + ii; if (!land[kk]) continue; const d = Math.min(h[kk] - (-0.02), er * w); h[kk] -= d; sed += d; }
    }
    if (!land[(y | 0) * TW + (x | 0)]) break;
    vel = Math.sqrt(Math.max(0, vel * vel + dh * -P.grav)); agua *= (1 - P.evap);
  }
}
console.timeEnd('erosao');
// fenda do Fosso (depois da erosão, para ficar viva)
for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const x = i * N + 1, y = j * N + 1; const d = distPoli(x, y, FOSSO) + fbm(nd, x / 20, y / 20, 2) * 4; if (d < 30) h[j * TW + i] -= .22 * Math.exp(-Math.pow(d / 7, 2)) + .04 * Math.exp(-Math.pow(d / 20, 2)); }
// mesas: terraceamento nos Planaltos mortos
for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const k = j * TW + i; if (!land[k]) continue; const x = i * N + 1, y = j * N + 1; const w = 1 - smooth(.5, 1, Math.hypot(x - MESA.x, y - MESA.y) / MESA.r); if (w <= 0) continue; const q = Math.floor(h[k] / .045) * .045 + Math.pow((h[k] % .045) / .045, 4) * .045; h[k] = h[k] * (1 - w * .85) + q * w * .85; }

// ---- umidade: vento do leste (mar), perde água ao subir montanha
const umid = new Float32Array(TW * TH);
for (let j = 0; j < TH; j++) { let m = 1; for (let i = TW - 1; i >= 0; i--) { const k = j * TW + i; if (!land[k]) { m = Math.min(1, m + .02); umid[k] = m; continue; } const up = i < TW - 1 ? Math.max(0, h[k] - h[k + 1]) : 0; const chuva = m * (.0016 + up * 5); m = clamp(m - chuva + .0002); umid[k] = clamp(chuva * 80 + m * .95 - .05); } }
// suaviza umidade
const um2 = new Float32Array(TW * TH); for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { let s = 0, c = 0; for (let dj = -6; dj <= 6; dj += 2) for (let di = -6; di <= 6; di += 2) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= TW || jj >= TH) continue; s += umid[jj * TW + ii]; c++; } um2[j * TW + i] = s / c; }

// ---- rios: preenche poças (priority flood), direção D8, acumulação de chuva
const hf = Float32Array.from(h); const feito = new Uint8Array(TW * TH);
{ // fila de prioridade simples (heap)
  const heap = []; const push = (k) => { heap.push(k); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (hf[heap[p]] <= hf[heap[i]]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && hf[heap[l]] < hf[heap[m]]) m = l; if (r < heap.length && hf[heap[r]] < hf[heap[m]]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  for (let k = 0; k < TW * TH; k++) { const i = k % TW, j = (k / TW) | 0; if (!land[k] || i === 0 || j === 0 || i === TW - 1 || j === TH - 1) { feito[k] = 1; push(k); } }
  while (heap.length) { const k = pop(), i = k % TW, j = (k / TW) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= TW || jj >= TH) continue; const n = jj * TW + ii; if (feito[n]) continue; feito[n] = 1; if (hf[n] <= hf[k] + 1e-6) hf[n] = hf[k] + 1e-6 + (fbm(nd, (n % TW) / 9, ((n / TW) | 0) / 9, 2) * .5 + .5) * 3e-5; push(n); } }
}
const dir = new Int32Array(TW * TH).fill(-1);
for (let j = 1; j < TH - 1; j++) for (let i = 1; i < TW - 1; i++) { const k = j * TW + i; if (!land[k]) continue; let best = -1, bd = 0; for (const [di, dj, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.41], [1, -1, 1.41], [-1, 1, 1.41], [-1, -1, 1.41]]) { const n = (j + dj) * TW + i + di; const d = (hf[k] - hf[n]) / c; if (d > bd) { bd = d; best = n; } } dir[k] = best; }
const ordem = [...Array(TW * TH).keys()].filter(k => land[k]).sort((a, b) => hf[b] - hf[a]);
const acc = new Float32Array(TW * TH);
for (const k of ordem) { acc[k] += .2 + um2[k]; if (dir[k] >= 0) acc[dir[k]] += acc[k]; }
// extrai rios: células com acc > LIM; cada nascente segue até o mar ou até cair num rio já traçado
const LIM = 420; const usado = new Uint8Array(TW * TH); const rios = [];
const nascentes = ordem.filter(k => acc[k] > LIM && acc[k] < LIM * 1.6);
for (const s of nascentes) { if (usado[s]) continue; const pts = []; let k = s, junta = false; while (k >= 0 && land[k]) { pts.push([(k % TW) * N + 1, ((k / TW) | 0) * N + 1, acc[k]]); if (usado[k]) { junta = true; break; } usado[k] = 1; k = dir[k]; } if (k >= 0 && !land[k]) pts.push([(k % TW) * N + 1, ((k / TW) | 0) * N + 1, pts.length ? pts[pts.length - 1][2] : 0]); if (pts.length > 12) rios.push(pts); }

fs.mkdirSync('out/terreno', { recursive: true });
fs.writeFileSync('out/terreno/altura.bin', Buffer.from(h.buffer));
fs.writeFileSync('out/terreno/umidade.bin', Buffer.from(um2.buffer));
fs.writeFileSync('out/terreno/rios.json', JSON.stringify(rios.map(r => r.map(([x, y, a]) => [x, y, Math.round(a)]))));
fs.writeFileSync('out/terreno/meta.json', JSON.stringify({ TW, TH, N, CORD, PASSOS, PLAN, VEIO, FOSSO, MESA }));
let mx = -1, mn = 1; for (let k = 0; k < TW * TH; k++) if (land[k]) { mx = Math.max(mx, h[k]); mn = Math.min(mn, h[k]); }
console.log('rios', rios.length, 'altura', mn.toFixed(3), mx.toFixed(3));
