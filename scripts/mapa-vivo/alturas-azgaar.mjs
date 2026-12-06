// Alturas por célula da grade do Azgaar (cellsX x cellsY, spacing) a partir da grade do Destiny. Saída: string, 1 char por célula (48+h).
import fs from 'node:fs'; import { createNoise2D } from 'simplex-noise'; import alea from 'alea';
const G = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const CX = +process.argv[3], CY = +process.argv[4], SP = +process.argv[5];
const { C, GW, GH } = G;
const nz = createNoise2D(alea('rel')), nz2 = createNoise2D(alea('rel2'));
const fbm = (f, x, y, o = 4) => { let a = 0, s = 0, fr = 1, am = 1; for (let i = 0; i < o; i++) { a += am * f(x * fr, y * fr); s += am; fr *= 2; am *= .5; } return a / s; };
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const blur = (arr, r) => { const o = new Float32Array(arr.length); for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) { let s = 0, c = 0; for (let dj = -r; dj <= r; dj++) for (let di = -r; di <= r; di++) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= GW || jj >= GH) continue; s += arr[jj * GW + ii]; c++; } o[j * GW + i] = s / c; } return o; };
const L = blur(Float32Array.from(G.terra), 1), Hh = blur(Float32Array.from(G.h, v => Math.max(0, v)), 1);
const bil = (arr, gx, gy) => { gx = clamp(gx, 0, GW - 1.001); gy = clamp(gy, 0, GH - 1.001); const i = gx | 0, j = gy | 0, fx = gx - i, fy = gy - j; return (arr[j * GW + i] * (1 - fx) + arr[j * GW + i + 1] * fx) * (1 - fy) + (arr[(j + 1) * GW + i] * (1 - fx) + arr[(j + 1) * GW + i + 1] * fx) * fy; };
let s = '', land = 0;
for (let y = 0; y < CY; y++) for (let x = 0; x < CX; x++) {
  const px = (x + .5) * SP, py = (y + .5) * SP, gx = px / C - .5, gy = py / C - .5;
  const l = bil(L, gx, gy) + fbm(nz2, px / 60, py / 60, 3) * .07;
  let h;
  if (l > .5) { const hb = bil(Hh, gx, gy); const det = fbm(nz, px / 120, py / 120, 4) * .035 + (1 - Math.abs(fbm(nz2, px / 170, py / 170, 4))) * .16 * Math.max(0, hb - .25); h = Math.round(21 + clamp(hb + det) * 72); land++; }
  else h = Math.round(clamp(19 - (.5 - l) * 40, 3, 19));
  s += String.fromCharCode(48 + h);
}
fs.writeFileSync(process.argv[6], s); console.error('land', (land / (CX * CY)).toFixed(2));
