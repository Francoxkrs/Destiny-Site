// Gera um trecho de JS que injeta no Azgaar: estradas, trilhos, cidades e vilas do Destiny (traço ilustrado).
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync('out/diamond-diamond-1.json', 'utf8'));
const P = ([x, y]) => [x * 16, y * 10];
const O = '#33302b', PAREDE = '#eadfc4', SOMBRA = '#c9b994', TELHA = '#56707e', TELHA2 = '#3f5562', CRIS = '#bfe9ee', CRIS2 = '#77b3bf', FUMO = '#8d8a84';
const casa = (x, y, s = 1, t = TELHA) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-7h10v7z" fill="${PAREDE}" stroke="${O}" stroke-width="1"/><path d="M6 0v-7h4v7z" fill="${SOMBRA}"/><path d="M-1.5-7L5-13l6.5 6z" fill="${t}" stroke="${O}" stroke-width="1" stroke-linejoin="round"/><path d="M5-13l6.5 6H8z" fill="${TELHA2}"/></g>`;
const torre = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0v-20h8v20z" fill="${PAREDE}" stroke="${O}" stroke-width="1"/><path d="M5 0v-20h3v20z" fill="${SOMBRA}"/><path d="M-1-20L4-30l5 10z" fill="${TELHA}" stroke="${O}" stroke-width="1"/><path d="M3-14h2v3h-2z" fill="${O}"/></g>`;
const cristal = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4 0l-1-14 5-10 5 10-1 14z" fill="${CRIS}" stroke="${O}" stroke-width="1" stroke-linejoin="round"/><path d="M0-24l5 10-1 14H0z" fill="${CRIS2}"/><path d="M-2-14l2-5" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/></g>`;
const muralha = (w) => `<path d="M${-w} 2q${w} 7 ${2 * w} 0v-6q${-w} 7 ${-2 * w} 0z" fill="${SOMBRA}" stroke="${O}" stroke-width="1"/>`;
const chamine = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0v-12h4v12z" fill="#8f6f5a" stroke="${O}" stroke-width="1"/><path d="M2-13q-4-5 1-9q5-4 1-9" fill="none" stroke="${FUMO}" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`;
const domo = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-7 0a7 7 0 0 1 14 0z" fill="#cfe9e6" stroke="${O}" stroke-width="1"/><path d="M-3-6v6M3-6v6M-7 0h14" stroke="${CRIS2}" stroke-width=".8"/></g>`;
const mina = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-6 0a6 6 0 0 1 12 0z" fill="#2c2a27" stroke="${O}" stroke-width="1"/><path d="M-8 0v-8h16v8M-8-8h16" fill="none" stroke="#7a5a3e" stroke-width="2"/></g>`;
const forte = (x, y) => `<g transform="translate(${x} ${y})">${muralha(10)}${torre(-9, 0, .7)}${torre(4, 0, .7)}<path d="M-4 0v-9h8v9z" fill="${PAREDE}" stroke="${O}" stroke-width="1"/><path d="M0-9v-9l6 2-6 2" fill="#b3342b" stroke="${O}" stroke-width=".8"/></g>`;
const ruina = (x, y) => `<g transform="translate(${x} ${y})"><path d="M-8 0v-10l2-2v12M-2 0v-6h3v6M4 0v-13l3 3v10" fill="#b7ad97" stroke="${O}" stroke-width="1"/></g>`;
const sombraBase = (x, y, rx) => `<ellipse cx="${x}" cy="${y + 1}" rx="${rx}" ry="${rx * .28}" fill="#2a2a26" opacity=".22"/>`;
const g = [];
// estradas: ligam as cidades (pontos em px no espaço 1600x1000), com leve ondulação
const ROTAS = [
  { nome: 'Avenida de Cristal', trilho: true, p: [[712, 322], [790, 352], [880, 392], [960, 440], [1062, 474]] },
  { nome: 'Estrada das Chaminés', trilho: true, p: [[1070, 486], [1010, 540], [930, 590], [820, 640], [700, 676], [650, 684]] },
  { nome: 'Estrada Cinzenta', trilho: false, p: [[614, 684], [560, 640], [500, 570], [440, 505], [425, 494]] },
  { nome: 'Estrada Real', trilho: false, p: [[696, 322], [620, 360], [540, 410], [470, 460], [428, 488]] },
  { nome: 'Estrada Real (oeste)', trilho: false, p: [[414, 490], [350, 470], [280, 462], [200, 458], [142, 458]] },
];
let sd = 11; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const suave = (pts) => { const out = []; for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; const n = 8; for (let k = 0; k < n; k++) { const t = k / n; const nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny) || 1; const w = Math.sin(t * Math.PI) * (rr() - .5) * 10; out.push([x1 + (x2 - x1) * t + nx / L * w, y1 + (y2 - y1) * t + ny / L * w]); } } out.push(pts[pts.length - 1]); return out; };
const ROTAS_OUT = [];
for (const e of ROTAS) {
  const pts = suave(e.p); ROTAS_OUT.push({ nome: e.nome, trilho: e.trilho, pontos: pts.map(([x, y]) => [+(x / 16).toFixed(2), +(y / 10).toFixed(2)]) });
  const dd = 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join('L');
  g.push(`<path d="${dd}" fill="none" stroke="#f3ead2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`);
  if (e.trilho) { g.push(`<path d="${dd}" fill="none" stroke="#4a3b30" stroke-width="3.2" stroke-dasharray="1.2 3.2" stroke-linejoin="round"/>`); g.push(`<path d="${dd}" fill="none" stroke="#4a3b30" stroke-width="1.1" stroke-linejoin="round"/>`); }
  else g.push(`<path d="${dd}" fill="none" stroke="#6b4f3a" stroke-width="1.8" stroke-dasharray="6 3.5" stroke-linecap="round" stroke-linejoin="round"/>`);
}
fs.writeFileSync('out/rotas-azgaar.json', JSON.stringify(ROTAS_OUT));
// cidades
const byR = r => d.lugares.filter(l => l.regiao === r);
const cen = r => { const a = byR(r); return [a.reduce((s, l) => s + l.x, 0) / a.length * 16, a.reduce((s, l) => s + l.y, 0) / a.length * 10]; };
{ // Valcristal
  const [x, y] = [44 * 16, 31 * 10];
  g.push(`<g>${sombraBase(x, y + 6, 48)}<g transform="translate(${x} ${y + 6})">${muralha(44)}</g>${casa(x - 38, y + 2, 1.2)}${casa(x - 26, y - 2, 1.1)}${casa(x + 18, y - 1, 1.1)}${casa(x + 28, y + 3, 1.2)}${torre(x - 16, y + 1, 1.2)}${torre(x + 8, y + 1, 1.2)}${cristal(x - 2, y + 2, 1.9)}${cristal(x - 9, y + 3, 1.1)}${cristal(x + 6, y + 4, 1.2)}${casa(x - 12, y + 9, 1)}${casa(x + 2, y + 10, 1)}</g>`);
}
{ // Lapidário: cidade-laboratório
  const [x, y] = [67.5 * 16, 47 * 10];
  g.push(`<g>${sombraBase(x, y + 4, 40)}${domo(x - 26, y)}${domo(x + 24, y + 2)}${casa(x - 16, y - 4, 1.1)}${torre(x - 4, y, 1.1)}${casa(x + 6, y - 2, 1.1)}${cristal(x + 14, y + 4, 1.1)}${casa(x - 10, y + 8, 1)}${casa(x + 4, y + 10, 1)}${chamine(x + 30, y - 6)}</g>`);
  g.push(`<g>${domo(64.8 * 16, 57 * 10)}${domo(64.8 * 16 + 12, 57 * 10 + 3)}</g>`);
  g.push(`<g>${ruina(69.56 * 16, 62.7 * 10)}${chamine(69.56 * 16 + 6, 62.7 * 10)}</g>`);
  g.push(`<g>${sombraBase(60.56 * 16, 45.3 * 10, 10)}${casa(60.56 * 16 - 6, 45.3 * 10, .9)}${casa(60.56 * 16 + 4, 45.3 * 10 + 2, .8)}</g>`);
}
{ // Veios: vila mineira
  const [x, y] = [39.5 * 16, 68 * 10];
  g.push(`<g>${sombraBase(x, y + 4, 36)}${casa(x - 24, y, 1, '#7a5a46')}${casa(x - 12, y - 4, 1, '#7a5a46')}${casa(x + 2, y - 1, 1.1, '#7a5a46')}${casa(x + 14, y + 3, 1, '#7a5a46')}${chamine(x - 2, y + 8)}${chamine(x + 22, y - 6)}${casa(x - 18, y + 10, .9, '#7a5a46')}</g>`);
  g.push(`<g>${mina(45.38 * 16, 77.7 * 10)}${mina(45.38 * 16 + 16, 77.7 * 10 + 6)}</g>`);
  g.push(`<g>${chamine(46.19 * 16, 70.4 * 10)}${chamine(46.19 * 16 + 7, 70.4 * 10 + 2)}${chamine(46.19 * 16 + 14, 70.4 * 10 - 1)}</g>`);
}
{ // Fronteira
  g.push(forte(8.19 * 16, 46 * 10)); g.push(forte(26.38 * 16, 49.3 * 10));
  g.push(ruina(12.06 * 16, 35.7 * 10)); g.push(ruina(12.06 * 16 + 14, 35.7 * 10 + 4));
  g.push(`<g>${casa(21.81 * 16 - 5, 44.6 * 10, .9, '#7a5a46')}</g>`);
  g.push(`<g transform="translate(${13.81 * 16} ${54.2 * 10})"><path d="M-4 0l4-9 4 9z" fill="#e0893a" stroke="${O}" stroke-width=".8"/><path d="M-1.5 0l1.5-5 1.5 5z" fill="#ffd36b"/></g>`);
}
// moradas (vilarejos)
for (const [x, y] of [[55, 30], [62.88, 40.4], [49.69, 63.8], [35.69, 70.5]]) g.push(`<g>${casa(x * 16 - 8, y * 10, .8)}${casa(x * 16 + 2, y * 10 + 2, .75)}</g>`);
const svg = g.join('');
const js = `(()=>{const NS='http://www.w3.org/2000/svg';document.getElementById('vida-destiny')?.remove();const g=document.createElementNS(NS,'g');g.id='vida-destiny';g.innerHTML=${JSON.stringify(svg)};const rel=document.getElementById('relief');rel.after(g);return g.childElementCount})()`;
fs.writeFileSync('out/vida-inject.js', js); console.log(js.length);
