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
const G = JSON.parse(fs.readFileSync(gradePath, 'utf8'));
const { W, H, C, GW, GH, chaves } = G;
const S = 2; // pintura em 2x
const PW = W * S, PH = H * S;
const nz = createNoise2D(alea('pintura')), nz2 = createNoise2D(alea('pintura2')), nz3 = createNoise2D(alea('pintura3')), nz4 = createNoise2D(alea('papel'));
const fbm = (f, x, y, o = 4) => { let a = 0, s = 0, fr = 1, am = 1; for (let i = 0; i < o; i++) { a += am * f(x * fr, y * fr); s += am; fr *= 2; am *= .5; } return a / s; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const blur = (arr, r) => { const o = new Float32Array(arr.length); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { let s = 0, c = 0; for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; s += arr[jj * GW + ii]; c++; } o[j * GW + i] = s / c; } return o; };
const bil = (arr, gx, gy) => { gx = clamp(gx, 0, GW - 1.001); gy = clamp(gy, 0, GH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return (arr[j * GW + i] * (1 - fx) + arr[j * GW + i + 1] * fx) * (1 - fy) + (arr[(j + 1) * GW + i] * (1 - fx) + arr[(j + 1) * GW + i + 1] * fx) * fy; };
const L = blur(Float32Array.from(G.terra), 1);
const Hh = blur(Float32Array.from(G.h, v => Math.max(0, v)), 1);
const pesos = chaves.map((_, idx) => blur(Float32Array.from(G.reg, v => (v === idx ? 1 : 0)), 2));
const CLOVER_X = 62;

// ---------- campos em 1x (para vetores e posicionamento)
const terra1 = (x, y) => bil(L, x / C - .5, y / C - .5) + fbm(nz2, x / 60, y / 60, 3) * .07;
const altura1 = (x, y) => { const gx = x / C - .5, gy = y / C - .5; const hb = bil(Hh, gx, gy); return hb + fbm(nz, x / 120, y / 120, 4) * .035 + (1 - Math.abs(fbm(nz3, x / 170, y / 170, 4))) * .16 * Math.max(0, hb - .25); };
const regiao1 = (x, y) => { if (x < CLOVER_X) return 'clover'; let best = 0, bi = 0; pesos.forEach((p, i) => { const w = bil(p, x / C - .5, y / C - .5); if (w > best) { best = w; bi = i; } }); return chaves[bi]; };

// rios do Azgaar (mesmo relevo importado), suavizados
const rios = JSON.parse(fs.readFileSync('out/rios-azgaar.json', 'utf8')).map(([q, s]) => ({ q, pts: s.split(' ').map(p => p.split(',').map(Number)) }));
const distRio = (x, y) => { let m = 1e9; for (const r of rios) for (const [a, b] of r.pts) { const d = (a - x) ** 2 + (b - y) ** 2; if (d < m) m = d; } return Math.sqrt(m); };

// floresta: úmido (perto de rio/costa), baixo, ruído
const florestaF = (x, y, h, reg) => {
  if (h > .44 || reg === 'clover') return 0;
  const n = fbm(nz4, x / 140, y / 140, 3);
  const umido = clamp(1 - distRio(x, y) / 70) * .5 + clamp((.66 - terra1(x, y)) * 4) * .4;
  const base = { lapidario: .25, coroa: -.15, veios: -.3, fronteira: -.05 }[reg] ?? 0;
  return clamp((n + base + umido - .12) * 2.2);
};

// ---------- pintura base 2x
console.time('pintura');
const REGCOR = { coroa: hex('#a0525a'), lapidario: hex('#4d8a83'), veios: hex('#b07a3e'), fronteira: hex('#7c7d68'), clover: hex('#86a065') };
const PAPEL = hex('#e9dbb8'), PAPEL_ESC = hex('#c9b48a');
const MAR_RASO = hex('#9fbcb2'), MAR_FUNDO = hex('#5d8288');
// grade auxiliar de floresta (1x/4) para a mancha verde
const FW = W / 4 | 0, FH = H / 4 | 0, flor = new Float32Array(FW * FH);
for (let j = 0; j < FH; j++) for (let i = 0; i < FW; i++) { const x = i * 4 + 2, y = j * 4 + 2; if (terra1(x, y) <= .5) continue; flor[j * FW + i] = florestaF(x, y, altura1(x, y), regiao1(x, y)); }
const florB = (x, y) => { const gx = clamp(x / 4 - .5, 0, FW - 1.001), gy = clamp(y / 4 - .5, 0, FH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return (flor[j * FW + i] * (1 - fx) + flor[j * FW + i + 1] * fx) * (1 - fy) + (flor[(j + 1) * FW + i] * (1 - fx) + flor[(j + 1) * FW + i + 1] * fx) * fy; };
// distância ao litoral (em px 1x) para o mar
const DW = W / 2, DH = H / 2, dist = new Float32Array(DW * DH).fill(1e9);
{ const fila = []; for (let j = 0; j < DH; j++) for (let i = 0; i < DW; i++) if (terra1(i * 2 + 1, j * 2 + 1) > .5) { dist[j * DW + i] = 0; fila.push(j * DW + i); }
  for (let q = 0; q < fila.length; q++) { const k = fila[q], i = k % DW, j = (k / DW) | 0; for (const [di, dj, c] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= DW || jj >= DH) continue; const n = jj * DW + ii; if (dist[n] > dist[k] + c) { dist[n] = dist[k] + c; fila.push(n); } } } }
const distB = (x, y) => { const gx = clamp(x / 2 - .5, 0, DW - 1.001), gy = clamp(y / 2 - .5, 0, DH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return 2 * ((dist[j * DW + i] * (1 - fx) + dist[j * DW + i + 1] * fx) * (1 - fy) + (dist[(j + 1) * DW + i] * (1 - fx) + dist[(j + 1) * DW + i + 1] * fx) * fy); };

const alt = new Float32Array(PW * PH), terraPx = new Uint8Array(PW * PH);
for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
  const X = x / S, Y = y / S; const t = terra1(X, Y) > .5; terraPx[y * PW + x] = t ? 1 : 0;
  alt[y * PW + x] = t ? altura1(X, Y) + fbm(nz3, X / 18, Y / 18, 2) * .012 : 0;
}
const png = new PNG({ width: PW, height: PH });
const luz = [-0.62, -0.68, 0.55]; { const n = Math.hypot(...luz); luz.forEach((v, i) => luz[i] = v / n); }
for (let y = 0; y < PH; y++) for (let x = 0; x < PW; x++) {
  const k = y * PW + x, X = x / S, Y = y / S;
  // papel: manchas, fibras e borda queimada
  const mancha = fbm(nz4, X / 220, Y / 220, 4), fibra = fbm(nz4, X / 2.2, Y / 9, 2);
  let papel = mix(PAPEL, PAPEL_ESC, clamp(.35 + mancha * .9));
  let cor;
  if (terraPx[k]) {
    const hh = alt[k];
    const hx = (alt[y * PW + Math.min(PW - 1, x + 2)] - alt[y * PW + Math.max(0, x - 2)]) * 40;
    const hy = (alt[Math.min(PH - 1, y + 2) * PW + x] - alt[Math.max(0, y - 2) * PW + x]) * 40;
    const nl = Math.hypot(hx, hy, 1), dot = (-hx * luz[0] - hy * luz[1] + luz[2]) / nl;
    const sombra = clamp(.66 + dot * .46, .48, 1.18);
    // aguada da região, mais forte perto da divisa (como mapa de reinos)
    const reg = regiao1(X, Y);
    let wsum = 0, aguada = [0, 0, 0], borda = 0;
    if (reg === 'clover') { aguada = REGCOR.clover; wsum = 1; borda = 0; }
    else { pesos.forEach((p, i) => { const w = bil(p, X / C - .5, Y / C - .5); if (w <= 0) return; const c = REGCOR[chaves[i]]; aguada = [aguada[0] + c[0] * w, aguada[1] + c[1] * w, aguada[2] + c[2] * w]; wsum += w; borda = Math.max(borda, w); });
      aguada = aguada.map(v => v / (wsum || 1)); borda = 1 - borda; }
    const forca = .30 + clamp(borda * 2.2) * .22 + fbm(nz, X / 90, Y / 90, 3) * .06;
    cor = mix(papel, aguada, forca);
    // floresta: verde-acinzentado escuro
    const fl = florB(X, Y); if (fl > 0) cor = mix(cor, hex('#6a8466'), fl * .32);
    // altitude: picos clareiam (rocha/cristal)
    cor = mix(cor, hex('#e7e2d6'), clamp((hh - .55) * 2.2) * .55);
    cor = cor.map(v => v * sombra);
    // halo claro no litoral
    const lr = terra1(X, Y); if (lr < .56) cor = mix(cor, papel, clamp((.56 - lr) * 16) * .5);
  } else {
    const d = distB(X, Y);
    const t = clamp(d / 140);
    cor = mix(mix(papel, MAR_RASO, .55), mix(papel, MAR_FUNDO, .78), Math.pow(t, .8));
    cor = mix(cor, papel, clamp(1 - d / 10) * .25);
  }
  // pincel + fibra + borda queimada
  const v = 1 + fbm(nz3, X / 3, Y / 16, 2) * .035 + fibra * .03;
  const dx = X / W - .5, dy = Y / H - .5, vin = 1 - clamp(Math.hypot(dx * .95, dy * 1.2) - .44) * 1.1;
  const queim = clamp(.06 - Math.min(X, Y, W - X, H - Y) / 400 + fbm(nz4, X / 30, Y / 30) * .02);
  const o = k * 4;
  for (let c = 0; c < 3; c++) png.data[o + c] = clamp(cor[c] * v * vin * (1 - queim * 4), 0, 255);
  png.data[o + 3] = 255;
}
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'base.png'), PNG.sync.write(png));
console.timeEnd('pintura');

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
const divisas = chaves.map((c, i) => { const f = new Float64Array(CW * CH); for (let j = 0; j < CH; j++) for (let ii = 0; ii < CW; ii++) f[j * CW + ii] = (ii * 2 < CLOVER_X) ? 0 : bil(pesos[i], (ii * 2 + 1) / C - .5, (j * 2 + 1) / C - .5); return ctrPath(esc2(contours().size([CW, CH]).thresholds([.5])(Array.from(f))[0])); });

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
const rioSvg = rios.map(r => { const pts = r.pts.map(([x, y], i) => i === 0 || i === r.pts.length - 1 ? [x, y] : [x + (rnd() - .5) * 5, y + (rnd() - .5) * 5]); const w = clamp(Math.log10(r.q + 10) - 1.2, .35, 2.1); return `<path d="${suave(pts)}" stroke="#e9f0e6" stroke-width="${f1(w + 2.2)}" opacity=".35"/><path d="${suave(pts)}" stroke="#35596a" stroke-width="${f1(w)}"/>`; }).join('');

const rotas = JSON.parse(fs.readFileSync('out/rotas-azgaar.json', 'utf8')).map(e => ({ ...e, px: e.pontos.map(([x, y]) => [x * 16, y * 10]) }));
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
const REGROT = [
  ['A COROA', 660, 175, -2], ['O LAPIDÁRIO', 1120, 330, 6], ['OS VEIOS', 760, 760, -3], ['FRONTEIRA CINZENTA', 300, 300, -4],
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
<defs><filter id="tinta"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="1.6"/></filter></defs>
<image href="base.png" width="${W}" height="${H}"/>
<g fill="none" stroke="#294a55" stroke-linejoin="round">${ondas.map((d, i) => `<path d="${d}" stroke-width="${[.9, .7, .55, .45][i]}" opacity="${[.55, .42, .3, .2][i]}"/>`).join('')}</g>
<g fill="none" stroke-linejoin="round" filter="url(#tinta)"><path d="${costa}" stroke="#f3ead6" stroke-width="4" opacity=".6"/><path d="${costa}" stroke="${TINTA}" stroke-width="1.6"/></g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${rioSvg}</g>
<g fill="none" stroke="#5a2a1e" stroke-width="1.1" stroke-dasharray="1.5 4" stroke-linecap="round" opacity=".8">${divisas.join('')}</g>
<path d="M${CLOVER_X},40 ${Array.from({ length: 24 }, (_, i) => `L${f1(CLOVER_X + Math.sin(i * 1.7) * 3)},${40 + i * 40}`).join(' ')}" fill="none" stroke="#8c1f18" stroke-width="2" stroke-dasharray="7 4 1.5 4"/>
<g>${colinas.map(colina).join('')}</g>
<g>${arvores.map(arvore).join('')}</g>
<g>${montes.map(monte).join('')}</g>
<g>${cristais.map(cristal).join('')}</g>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${rotaSvg}</g>
<g>${valcristal}${lapidarioC}${veiosC}${forteC(CIDADES.forte)}${forteC(CIDADES.pedagio)}</g>
<g>${marcSvg}</g>
<text x="${CIDADES.valcristal[0]}" y="${CIDADES.valcristal[1] + 36}" class="cid" text-anchor="middle" font-size="19">VALCRISTAL</text>
<text x="${CIDADES.lapidario[0]}" y="${CIDADES.lapidario[1] + 26}" class="cid" text-anchor="middle">CIDADES-LABORATÓRIO</text>
<text x="${CIDADES.veios[0]}" y="${CIDADES.veios[1] + 28}" class="cid" text-anchor="middle">VILAREJOS MINEIROS</text>
${REGROT.map(([t, x, y, r]) => `<text x="${x}" y="${y}" class="reg" transform="rotate(${r} ${x} ${y})">${esc(t)}</text>`).join('')}
<text x="30" y="${H / 2}" transform="rotate(-90 30 ${H / 2})" class="reg" style="font-size:20px;letter-spacing:12px;fill:#3d5a2e">REINO DO TREVO</text>
<text x="1440" y="700" class="agua" transform="rotate(-70 1440 700)">mar aberto</text>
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
<g transform="translate(1356,808)">
 <path d="M0,0 h190 v152 h-190Z" fill="#efe3c4" fill-opacity=".9" stroke="${TINTA}" stroke-width="1.2"/>
 <text x="95" y="20" class="leg" text-anchor="middle" style="font-family:Cinzel;font-weight:700;letter-spacing:2px">LEGENDA</text>
 <g transform="translate(14,40)"><path d="M0,0 l3,-9 3,9Z" fill="#cfeef2" stroke="${TINTA}" stroke-width=".7"/><text x="16" y="0" class="leg">Capital</text></g>
 <g transform="translate(14,60)"><circle cx="3" cy="-3" r="2.6" fill="${TINTA}"/><text x="16" y="0" class="leg">Lugar de RP</text></g>
 <g transform="translate(14,80)"><path d="M-2,-3 h16" stroke="#5a2a1e" stroke-width="3.4" stroke-dasharray="1 3.4"/><path d="M-2,-3 h16" stroke="#5a2a1e" stroke-width="1"/><text x="22" y="0" class="leg">Trilho</text></g>
 <g transform="translate(14,100)"><path d="M-2,-3 h16" stroke="#7a3324" stroke-width="1.5" stroke-dasharray="5 3.2"/><text x="22" y="0" class="leg">Estrada</text></g>
 <g transform="translate(14,120)"><path d="M-2,-3 h16" stroke="#5a2a1e" stroke-width="1.1" stroke-dasharray="1.5 4"/><text x="22" y="0" class="leg">Divisa entre terras</text></g>
 <g transform="translate(14,140)"><path d="M-2,-3 h16" stroke="#8c1f18" stroke-width="2" stroke-dasharray="7 4 1.5 4"/><text x="22" y="0" class="leg">Fronteira do reino</text></g>
</g>
<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="${TINTA}" stroke-width="2.2"/>
<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="none" stroke="${TINTA}" stroke-width=".8"/>
</svg>`;
fs.writeFileSync(path.join(outDir, 'mapa.svg'), svg);
fs.writeFileSync(path.join(outDir, 'mapa.html'), `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Grenze+Gotisch:wght@600;700&family=IM+Fell+English:ital@0;1&family=Shippori+Mincho+B1:wght@800&display=swap"><style>html,body{margin:0;background:#1a140e}svg{display:block}</style></head><body>${svg}</body></html>`);
console.log('montes', montes.length, 'colinas', colinas.length, 'arvores', arvores.length, 'cristais', cristais.length);
