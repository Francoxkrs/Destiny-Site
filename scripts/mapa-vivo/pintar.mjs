// Pinta o relevo de Diamond a partir da grade do gen.mjs: cor por região e altura, sombra de relevo,
// mar com fundo e raso, textura de tinta. Depois monta o mapa ilustrado (HTML) com ícones e nomes.
// Uso: node pintar.mjs <grade.json> <saida-dir>
import fs from 'node:fs';
import path from 'node:path';
import { PNG } from 'pngjs';
import { createNoise2D } from 'simplex-noise';
import alea from 'alea';

const [, , gradePath, outDir, modo] = process.argv;
const BASE = modo === 'base';
const G = JSON.parse(fs.readFileSync(gradePath, 'utf8'));
const { W, H, C, GW, GH, chaves } = G;
const nz = createNoise2D(alea('pintura')), nz2 = createNoise2D(alea('pintura2')), nz3 = createNoise2D(alea('pintura3'));
const fbm = (f, x, y, o = 4) => { let a = 0, s = 0, fr = 1, am = 1; for (let i = 0; i < o; i++) { a += am * f(x * fr, y * fr); s += am; fr *= 2; am *= .5; } return a / s; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

// paleta por região: [baixo, alto, pico]
const PAL = {
  coroa:     [[132, 126, 112], [176, 170, 186], [232, 228, 246]],   // planalto de cristal, lilás prateado
  lapidario: [[84, 118, 104], [134, 166, 150], [200, 222, 214]],    // estufas e vidro, verde-água
  veios:     [[128, 86, 54], [168, 122, 82], [208, 182, 150]],      // minério e ferrugem
  fronteira: [[96, 94, 88], [140, 136, 126], [196, 192, 184]],      // cinza, fuligem
};
const CLOVER = [[86, 110, 66], [120, 138, 92], [180, 186, 160]];
const MAR_FUNDO = [12, 22, 30], MAR_RASO = [38, 78, 88], ESPUMA = [176, 196, 190];

// campos da grade, borrados para virar contínuos
const blur = (arr, r) => { const o = new Float32Array(arr.length); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { let s = 0, c = 0; for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; s += arr[jj * GW + ii]; c++; } o[j * GW + i] = s / c; } return o; };
const L = blur(Float32Array.from(G.terra), 1);
const Hh = blur(Float32Array.from(G.h, v => Math.max(0, v)), 1);
const pesos = chaves.map((_, idx) => blur(Float32Array.from(G.reg, v => (v === idx ? 1 : 0)), 3));
// distância ao litoral (em células) para o mar raso
const distMar = new Float32Array(GW * GH).fill(1e9);
{ const fila = []; for (let k = 0; k < GW * GH; k++) if (G.terra[k]) { distMar[k] = 0; fila.push(k); }
  for (let q = 0; q < fila.length; q++) { const k = fila[q], i = k % GW, j = (k / GW) | 0; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; const n = jj * GW + ii; if (distMar[n] > distMar[k] + 1) { distMar[n] = distMar[k] + 1; fila.push(n); } } } }
const bil = (arr, gx, gy) => { gx = clamp(gx, 0, GW - 1.001); gy = clamp(gy, 0, GH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; const a = arr[j * GW + i], b = arr[j * GW + i + 1], c = arr[(j + 1) * GW + i], d = arr[(j + 1) * GW + i + 1]; return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy; };

// altura em alta resolução (com detalhe) para a sombra
const alt = new Float32Array(W * H), terraPx = new Uint8Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const gx = x / C - .5, gy = y / C - .5;
  const l = bil(L, gx, gy) + fbm(nz2, x / 60, y / 60, 3) * .07;
  const t = l > .5 ? 1 : 0; terraPx[y * W + x] = t;
  const hb = bil(Hh, gx, gy);
  const det = fbm(nz, x / 120, y / 120, 4) * .035 + (1 - Math.abs(fbm(nz3, x / 170, y / 170, 4))) * .16 * Math.max(0, hb - .25); // cristas
  alt[y * W + x] = t ? hb + det : 0;
}
const png = new PNG({ width: W, height: H });
const luz = [-0.6, -0.7, 0.6]; { const n = Math.hypot(...luz); luz[0] /= n; luz[1] /= n; luz[2] /= n; }
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const k = y * W + x, gx = x / C - .5, gy = y / C - .5;
  let cor;
  const pinc = fbm(nz3, x / 3, y / 14, 2) * .25 + fbm(nz, x / 260, y / 260, 3) * .75; // textura de pincel
  if (terraPx[k]) {
    const hh = alt[k];
    // sombra de relevo
    const hx = (alt[y * W + Math.min(W - 1, x + 2)] - alt[y * W + Math.max(0, x - 2)]) * 22;
    const hy = (alt[Math.min(H - 1, y + 2) * W + x] - alt[Math.max(0, y - 2) * W + x]) * 22;
    const nl = Math.hypot(hx, hy, 1), dot = (-hx * luz[0] - hy * luz[1] + luz[2]) / nl;
    const sombra = clamp(.62 + dot * .5, .42, 1.25);
    // cor da região (mistura suave nas divisas)
    let base = [0, 0, 0], soma = 0;
    const pal = x < 62 ? [CLOVER] : chaves.map(c => PAL[c]);
    pal.forEach((p, idx) => { const w = x < 62 ? 1 : bil(pesos[idx], gx, gy); if (w <= 0) return; const t = clamp(hh / .55); const c = t < .6 ? mix(p[0], p[1], t / .6) : mix(p[1], p[2], (t - .6) / .4); base = [base[0] + c[0] * w, base[1] + c[1] * w, base[2] + c[2] * w]; soma += w; });
    cor = soma ? base.map(v => v / soma) : PAL.fronteira[0];
    cor = cor.map(v => v * sombra);
    // borda clara do litoral
    const lr = bil(L, gx, gy); if (lr < .62) cor = mix(cor, [214, 204, 176], clamp((.62 - lr) * 3) * .55);
  } else {
    const d = bil(distMar, gx, gy);
    const t = clamp(d / 22);
    cor = mix(MAR_RASO, MAR_FUNDO, Math.pow(t, .7));
    // ondas: linhas paralelas à costa
    const onda = Math.sin(d * 2.1 + fbm(nz, x / 80, y / 80) * 3) ;
    if (d < 9) cor = mix(cor, ESPUMA, clamp(onda - .8) * 1.2 * (1 - d / 9));
    if (d < 1.6) cor = mix(cor, ESPUMA, .35);
  }
  // pincel e vinheta
  const v = 1 + (pinc * .09);
  const dx = (x / W - .5), dy = (y / H - .5), vin = 1 - clamp(Math.hypot(dx * 1.1, dy * 1.4) - .42) * 1.1;
  const o = k * 4;
  png.data[o] = clamp(cor[0] * v * vin, 0, 255); png.data[o + 1] = clamp(cor[1] * v * vin, 0, 255); png.data[o + 2] = clamp(cor[2] * v * vin, 0, 255); png.data[o + 3] = 255;
}
fs.mkdirSync(outDir, { recursive: true });
const relevo = path.join(outDir, 'relevo.png');
fs.writeFileSync(relevo, PNG.sync.write(png));

// ---------- camada ilustrada (SVG por cima do relevo)
const rnd = alea('icones');
const cellOf = (x, y) => clamp(Math.floor(y / C), 0, GH - 1) * GW + clamp(Math.floor(x / C), 0, GW - 1);
const regDe = (x, y) => chaves[G.reg[cellOf(x, y)]];
const f1 = (n) => n.toFixed(1);
const longe = (pts, x, y, d) => pts.every(([a, b]) => Math.hypot(a - x, b - y) > d);
const lugaresXY = G.lugares.map(l => [l.x, l.y]);
let montes = [], cristais = [], arvores = [], domos = [], torres = [];
for (let t = 0; t < 9000; t++) {
  const x = 70 + rnd() * (W - 80), y = 60 + rnd() * (H - 80), k = y * W + x | 0;
  if (!terraPx[(y | 0) * W + (x | 0)]) continue;
  const hh = alt[(y | 0) * W + (x | 0)], r = regDe(x, y);
  if (!longe(lugaresXY, x, y, 26)) continue;
  if (hh > .5 && rnd() < (hh - .46) * 1.4 && longe(montes, x, y, 34)) montes.push([x, y, 12 + (hh - .4) * 50]);
  else if (r === 'coroa' && hh > .3 && rnd() < .05 && longe(cristais, x, y, 26)) cristais.push([x, y, 8 + rnd() * 8]);
  else if (r === 'fronteira' && hh < .45 && (fbm(nz2, x / 120, y / 120) > .1) && rnd() < .5 && longe(arvores, x, y, 7)) arvores.push([x, y, 6 + rnd() * 5]);
  else if (r === 'lapidario' && rnd() < .015 && longe(domos, x, y, 40)) domos.push([x, y, 5 + rnd() * 4]);
  else if (r === 'veios' && hh < .5 && rnd() < .012 && longe(torres, x, y, 40)) torres.push([x, y, 9]);
}
montes.sort((a, b) => a[1] - b[1]);
const monte = ([x, y, s]) => {
  // 2 ou 3 picos com crista serrilhada, lado da luz claro, lado da sombra com hachura
  const picos = s > 22 ? 3 : 2, w = s * 1.1; let out = '';
  for (let i = 0; i < picos; i++) {
    const ox = (i - (picos - 1) / 2) * w * .62 + (rnd() - .5) * 4, hs = s * (i === 1 || picos === 2 && i === 0 ? 1 : .72 + rnd() * .15);
    const bx = x + ox, by = y + (i === 1 ? 0 : 3), px = bx + (rnd() - .5) * hs * .2, py = by - hs;
    const l = bx - w * .55, r = bx + w * .55;
    const crista = `M${f1(l)},${f1(by)} L${f1(px - hs * .25)},${f1(by - hs * .55)} L${f1(px - hs * .1)},${f1(py + hs * .18)} L${f1(px)},${f1(py)} L${f1(px + hs * .12)},${f1(py + hs * .2)} L${f1(px + hs * .3)},${f1(by - hs * .5)} L${f1(r)},${f1(by)} Z`;
    let hach = ''; for (let t = .2; t < 1; t += .2) hach += `M${f1(px + (r - px) * t)},${f1(py + (by - py) * t)} l${f1(-hs * .12)},${f1(hs * .22)}`;
    out += `<path d="${crista}" fill="url(#mLuz)" stroke="#1b1712" stroke-width="1.1" stroke-linejoin="round"/><path d="M${f1(px)},${f1(py)} L${f1(px + hs * .12)},${f1(py + hs * .2)} L${f1(px + hs * .3)},${f1(by - hs * .5)} L${f1(r)},${f1(by)} L${f1(px + 2)},${f1(by)} Z" fill="#1a140e" opacity=".32"/><path d="${hach}" stroke="#1b1712" stroke-width=".8" opacity=".55"/>`;
    if (hs > 24) out += `<path d="M${f1(px - hs * .1)},${f1(py + hs * .18)} L${f1(px)},${f1(py)} L${f1(px + hs * .12)},${f1(py + hs * .2)} L${f1(px + 1)},${f1(py + hs * .12)} Z" fill="#f7f4ff" opacity=".85"/>`;
  }
  return `<g>${out}</g>`; };
const cristal = ([x, y, s]) => `<g transform="translate(${f1(x)},${f1(y)})"><path d="M0,0 L-${s * .35},-${s * .9} L0,-${s * 1.5} L${s * .35},-${s * .9} Z" fill="url(#cri)" stroke="#2b2440" stroke-width=".8"/><path d="M${s * .3},0 L${s * .15},-${s * .7} L${s * .45},-${s} L${s * .65},-${s * .6} Z" fill="url(#cri)" stroke="#2b2440" stroke-width=".7" opacity=".9"/></g>`;
const arvore = ([x, y, s]) => `<path d="M${f1(x)},${f1(y)} v-${s} M${f1(x)},${f1(y - s * .6)} l-${s * .35},-${s * .3} M${f1(x)},${f1(y - s * .8)} l${s * .3},-${s * .25}" stroke="#2a2724" stroke-width="1.2" fill="none" opacity=".75"/>`;
const domo = ([x, y, s]) => `<g transform="translate(${f1(x)},${f1(y)})"><path d="M-${s},0 A${s},${s} 0 0 1 ${s},0 Z" fill="#cfeee8" opacity=".55" stroke="#1d3a36" stroke-width=".8"/><path d="M-${s * .5},-${s * .5} A${s * .6},${s * .6} 0 0 1 0,-${s * .85}" stroke="#fff" stroke-width="1" fill="none" opacity=".8"/></g>`;
const torre = ([x, y, s]) => `<g transform="translate(${f1(x)},${f1(y)})" stroke="#2a1a10" stroke-width="1.2" fill="none" opacity=".85"><path d="M-${s * .5},0 L0,-${s * 1.4} L${s * .5},0 M-${s * .3},-${s * .6} H${s * .3}"/><circle cx="0" cy="-${s * 1.4}" r="2.2" fill="#2a1a10"/></g>`;
const linha = (pts) => 'M' + pts.map(([x, y]) => `${f1(x)},${f1(y)}`).join('L');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const ROT = { coroa: [700, 150], lapidario: [1110, 262], veios: [640, 838], fronteira: [250, 232] };
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
<defs>
 <linearGradient id="mLuz" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4ecd9" stop-opacity=".95"/><stop offset=".5" stop-color="#b3a68f" stop-opacity=".9"/><stop offset="1" stop-color="#6d6152" stop-opacity=".9"/></linearGradient>
 <linearGradient id="cri" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#7b6fb0"/><stop offset=".6" stop-color="#d9d2ff"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
 <filter id="brilho"><feGaussianBlur stdDeviation="3"/></filter>
 <radialGradient id="cidade"><stop offset="0" stop-color="#fff6d8" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
</defs>
<image href="relevo.png" width="${W}" height="${H}"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round">${G.rios.map(r => `<path d="${linha(r)}" stroke="#a9d6d8" stroke-width="3.2" opacity=".25"/><path d="${linha(r)}" stroke="#3f7f8e" stroke-width="1.6"/>`).join('')}</g>
<g>${G.regPaths.map((d) => `<path d="${d}" fill="none" stroke="#f3e9d0" stroke-width="1.4" stroke-dasharray="1 5" stroke-linecap="round" opacity=".7"/>`).join('')}</g>
<g>${arvores.map(arvore).join('')}</g>
<g>${torres.map(torre).join('')}</g>
<g>${domos.map(domo).join('')}</g>
<g>${montes.map(monte).join('')}</g>
<g>${cristais.map(cristal).join('')}</g>
<g fill="none">${G.estradas.map(e => `<path d="${linha(e.pts)}" stroke="#20180f" stroke-width="4" opacity=".35"/><path d="${linha(e.pts)}" stroke="#f1dfb4" stroke-width="1.8" stroke-dasharray="${e.trilho ? '9 3 2 3' : '5 4'}"/>`).join('')}</g>
<circle cx="${G.lugares.find(l => l.nome === 'Valcristal').x}" cy="${G.lugares.find(l => l.nome === 'Valcristal').y}" r="46" fill="url(#cidade)"/>
<g transform="translate(${G.lugares.find(l => l.nome === 'Valcristal').x},${G.lugares.find(l => l.nome === 'Valcristal').y})">${[[-14, 0, 14], [0, 2, 22], [13, 1, 16], [-6, 3, 10], [7, 4, 11]].map(([dx, dy, s]) => `<path d="M${dx},${dy} L${dx - s * .28},${dy - s * .8} L${dx},${dy - s * 1.4} L${dx + s * .28},${dy - s * .8} Z" fill="url(#cri)" stroke="#2b2440" stroke-width=".9"/>`).join('')}</g>
<line x1="62" y1="60" x2="62" y2="${H - 40}" stroke="#ff3b2e" stroke-width="2" stroke-dasharray="4 6" opacity=".85"/>
<g font-family="'Grenze Gotisch', serif" text-anchor="middle">
 ${chaves.map(c => `<text x="${ROT[c][0]}" y="${ROT[c][1]}" font-size="40" font-weight="700" fill="#f6eedb" stroke="#14110d" stroke-width="5" paint-order="stroke" letter-spacing="2">${esc(G.REG[c].nome)}</text>`).join('')}
 <text x="34" y="${H / 2}" transform="rotate(-90 34 ${H / 2})" font-size="26" fill="#e9e2cf" stroke="#14110d" stroke-width="4" paint-order="stroke" letter-spacing="6">Clover</text>
 <text x="${W - 230}" y="140" font-size="30" fill="#cfe3e3" opacity=".75" letter-spacing="6" font-style="italic">Mar de Vidro</text>
</g>
${BASE ? '' : `<g font-family="'Hanken Grotesk', sans-serif" font-size="12.5" font-weight="600">${G.lugares.map(l => `<g><circle cx="${l.x}" cy="${l.y}" r="${l.nome === 'Valcristal' ? 0 : 4.6}" fill="#14110d" stroke="#f6eedb" stroke-width="1.6"/><text x="${l.x + (l.nome === 'Valcristal' ? 20 : 8)}" y="${l.y + 4}" fill="#f6eedb" stroke="#14110d" stroke-width="3.2" paint-order="stroke">${esc(l.nome)}</text></g>`).join('')}</g>`}
${BASE ? '' : `<g transform="translate(${W - 320},${H - 380})">
 <circle cx="150" cy="150" r="146" fill="#0c0a09" stroke="#ff3b2e" stroke-width="2" stroke-dasharray="6 5"/>
 <circle cx="150" cy="150" r="140" fill="url(#fossoG)"/>
 <text x="150" y="-10" text-anchor="middle" font-family="'Grenze Gotisch', serif" font-size="28" fill="#f6eedb" stroke="#14110d" stroke-width="4" paint-order="stroke">O Fosso</text>
 ${G.fosso.map(l => `<g font-family="'Hanken Grotesk', sans-serif" font-size="11.5" font-weight="600"><circle cx="${f1(l.u * 300)}" cy="${f1(l.v * 300)}" r="4" fill="#ffb347" opacity=".9"/><text x="${f1(l.u * 300 + 9)}" y="${f1(l.v * 300 + 4)}" fill="#efe3c8">${esc(l.nome)}</text></g>`).join('')}
</g>`}
<defs><radialGradient id="fossoG"><stop offset="0" stop-color="#3a2416" stop-opacity=".9"/><stop offset="1" stop-color="#0c0a09"/></radialGradient></defs>
</svg>`;
fs.writeFileSync(path.join(outDir, BASE ? 'base.svg' : 'mapa.svg'), svg);
fs.writeFileSync(path.join(outDir, BASE ? 'base.html' : 'mapa.html'), `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Grenze+Gotisch:wght@400..900&family=Hanken+Grotesk:wght@500;600;700&display=swap"><style>html,body{margin:0;background:#0b0a09}svg{display:block;width:${W}px;height:${H}px}</style></head><body>${svg}</body></html>`);
console.log('ok montes', montes.length, 'cristais', cristais.length, 'arvores', arvores.length);
