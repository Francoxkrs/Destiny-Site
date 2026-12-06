// Mapa vivo de Diamond (componente MapaVivo.astro): desenha as camadas por cima da arte e atualiza sozinho.
const raiz = document.querySelector('[data-mv]');
if (raiz) iniciar(raiz);

function iniciar(raiz) {
  const D = JSON.parse(document.getElementById('mv-dados').textContent);
  const W = D.largura, H = D.altura;
  const $ = (s) => raiz.querySelector(s);
  const palco = $('[data-mv-palco]'), mundo = $('[data-mv-mundo]'), svg = $('[data-mv-svg]'), marcos = $('[data-mv-marcos]'), fossoEl = $('[data-mv-fosso]'), dica = $('[data-mv-dica]'), aviso = $('[data-mv-aviso]');
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, pai) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (pai) pai.appendChild(e); return e; };
  const h = (tag, cls, pai) => { const e = document.createElement(tag); if (cls) e.className = cls; if (pai) pai.appendChild(e); return e; };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let R = null; // último retrato do servidor
  let regiaoSel = 'coroa';

  /* ------------------------------------------------ geometria */
  const lugarPx = (l) => [l.x / 100 * W, l.y / 100 * H];
  // centro do Fosso (corte no canto) em px do mapa
  const fossoBox = () => { const r = fossoEl.getBoundingClientRect(), m = mundo.getBoundingClientRect(); const k = W / m.width; return { x: (r.left - m.left + r.width / 2) * k, y: (r.top - m.top + r.height / 2) * k, r: r.width / 2 * k }; };
  // onde o grupo de Marcados de cada região se junta (um pouco ao lado da praça, para não cobrir os nomes)
  // pontos livres de nomes em cada região (px da arte de 1600×1000)
  const GRUPO = { coroa: [820, 178], lapidario: [1235, 330], veios: [470, 760], fronteira: [130, 262] };
  const pontoGrupo = (reg) => {
    if (reg === 'fosso') { const f = fossoBox(); return [f.x + f.r * .62, f.y + f.r * .05]; }
    return GRUPO[reg];
  };
  const pct = ([x, y]) => [`${x / W * 100}%`, `${y / H * 100}%`];

  /* ------------------------------------------------ pan e zoom */
  let esc_ = 1, tx = 0, ty = 0;
  // zoom mínimo: a arte sempre cobre o palco (sem faixa vazia em cima ou embaixo)
  const escMin = () => { const p = palco.getBoundingClientRect(); return Math.max(1, p.height / (p.width * H / W)); };
  const limites = () => { esc_ = Math.max(esc_, escMin()); const p = palco.getBoundingClientRect(), mw = p.width * esc_, mh = p.width * (H / W) * esc_; tx = Math.min(0, Math.max(p.width - mw, tx)); ty = mh > p.height ? Math.min(0, Math.max(p.height - mh, ty)) : (p.height - mh) / 2; };
  const aplicar = () => { limites(); mundo.style.transform = `translate(${tx}px, ${ty}px) scale(${esc_})`; raiz.style.setProperty('--mv-txt', String(Math.max(.55, 1 / Math.sqrt(esc_)))); raiz.style.setProperty('--mv-av', String(Math.max(.6, 1 / Math.sqrt(esc_)))); };
  const zoomEm = (fator, cx, cy) => { const n = Math.min(4, Math.max(escMin(), esc_ * fator)); const k = n / esc_; tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; esc_ = n; aplicar(); };
  palco.addEventListener('wheel', (e) => { e.preventDefault(); const r = palco.getBoundingClientRect(); zoomEm(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const ptrs = new Map(); let ultimo = null, distPinca = 0;
  palco.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; palco.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); ultimo = [e.clientX, e.clientY]; palco.classList.add('is-arrastando'); });
  palco.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (distPinca) { const r = palco.getBoundingClientRect(); zoomEm(d / distPinca, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); } distPinca = d; return; }
    tx += e.clientX - ultimo[0]; ty += e.clientY - ultimo[1]; ultimo = [e.clientX, e.clientY]; aplicar();
  });
  const solta = (e) => { ptrs.delete(e.pointerId); distPinca = 0; if (!ptrs.size) palco.classList.remove('is-arrastando'); else ultimo = [...ptrs.values()][0]; };
  palco.addEventListener('pointerup', solta); palco.addEventListener('pointercancel', solta);
  raiz.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { const r = palco.getBoundingClientRect(); const z = +b.dataset.zoom; if (!z) { esc_ = escMin(); tx = 0; ty = 0; aplicar(); } else zoomEm(z > 0 ? 1.4 : 1 / 1.4, r.width / 2, r.height / 2); }));
  palco.addEventListener('keydown', (e) => { const passo = 60; if (e.key === '+' || e.key === '=') zoomEm(1.25, palco.clientWidth / 2, palco.clientHeight / 2); else if (e.key === '-') zoomEm(.8, palco.clientWidth / 2, palco.clientHeight / 2); else if (e.key.startsWith('Arrow')) { e.preventDefault(); tx += e.key === 'ArrowLeft' ? passo : e.key === 'ArrowRight' ? -passo : 0; ty += e.key === 'ArrowUp' ? passo : e.key === 'ArrowDown' ? -passo : 0; aplicar(); } });
  new ResizeObserver(aplicar).observe(palco);
  $('[data-mv-cheia]').addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen?.()));

  /* ------------------------------------------------ camadas ligadas/desligadas */
  raiz.querySelectorAll('[data-camada]').forEach((b) => b.addEventListener('click', () => {
    const on = b.classList.toggle('is-on'); b.setAttribute('aria-pressed', String(on));
    raiz.toggleAttribute(`data-sem-${b.dataset.camada}`, !on);
  }));

  /* ------------------------------------------------ dica (hover e toque) */
  let dicaDe = null;
  const mostrarDica = (alvo, html) => {
    dica.innerHTML = html; dica.hidden = false; dicaDe = alvo;
    const p = palco.getBoundingClientRect(), a = alvo.getBoundingClientRect();
    let x = a.left - p.left + a.width / 2 + 14, y = a.top - p.top - 10;
    const dw = dica.offsetWidth, dh = dica.offsetHeight;
    if (x + dw > p.width - 8) x = a.left - p.left - dw - 14;
    y = Math.max(8, Math.min(p.height - dh - 8, y));
    dica.style.left = `${Math.max(8, x)}px`; dica.style.top = `${y}px`;
  };
  const esconderDica = () => { dica.hidden = true; dicaDe = null; };
  const ligarDica = (alvo, fn) => {
    alvo.addEventListener('mouseenter', () => mostrarDica(alvo, fn()));
    alvo.addEventListener('mouseleave', esconderDica);
    alvo.addEventListener('focus', () => mostrarDica(alvo, fn()));
    alvo.addEventListener('blur', esconderDica);
    alvo.addEventListener('click', (e) => { e.stopPropagation(); dicaDe === alvo ? esconderDica() : mostrarDica(alvo, fn()); });
  };
  palco.addEventListener('click', (e) => { if (!e.target.closest('.mv-pin, .mv-av, .mv-cri')) esconderDica(); });

  /* ------------------------------------------------ ícones de clima */
  const ICONE = {
    limpo: '<circle cx="12" cy="12" r="4.5" fill="#f3c25a"/><g stroke="#f3c25a" stroke-width="1.6" stroke-linecap="round"><path d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M5.3 5.3l1.7 1.7M17 17l1.7 1.7M5.3 18.7 7 17M17 7l1.7-1.7"/></g>',
    nevoa: '<g stroke="#cfd6da" stroke-width="1.8" stroke-linecap="round"><path d="M3 8h13M6 12h15M3 16h12M8 20h10"/></g>',
    po: '<g fill="#e9e1ff"><path d="M12 3l1.4 4.2L17.5 8.6l-4.1 1.4L12 14l-1.4-4L6.5 8.6l4.1-1.4z"/><path d="M18 14l.8 2.2 2.2.8-2.2.8L18 20l-.8-2.2-2.2-.8 2.2-.8z" opacity=".8"/><circle cx="6" cy="17" r="1.3" opacity=".7"/></g>',
    fuligem: '<path d="M6 16a4 4 0 0 1 .5-8 5.5 5.5 0 0 1 10.6 1.4A3.4 3.4 0 0 1 17 16z" fill="#5a524b" stroke="#2a2522"/><g fill="#2a2522"><circle cx="8" cy="19.5" r="1"/><circle cx="12" cy="21" r="1"/><circle cx="16" cy="19.5" r="1"/></g>',
    geada: '<g stroke="#bfe6ff" stroke-width="1.6" stroke-linecap="round"><path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M10 5l2 2 2-2M10 19l2-2 2 2"/></g>',
    seca: '<circle cx="12" cy="10" r="5" fill="#d98c4a"/><path d="M4 20l4-3 3 2 3-3 3 2 3-2" stroke="#8a5a32" stroke-width="1.6" fill="none" stroke-linecap="round"/>',
    gas: '<g fill="#8fd16a" opacity=".85"><circle cx="8" cy="15" r="4"/><circle cx="14" cy="11" r="5"/><circle cx="17" cy="16" r="3.5"/></g>',
    mare: '<path d="M2 14c3-3 5 3 8 0s5 3 8 0 3-1 4 0M2 19c3-3 5 3 8 0s5 3 8 0 3-1 4 0" stroke="#8fe3ff" stroke-width="1.8" fill="none" stroke-linecap="round"/><circle cx="16" cy="6" r="2" fill="#8fe3ff"/>',
  };
  const icone = (c) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONE[c] ?? ICONE.limpo}</svg>`;

  /* ------------------------------------------------ camada SVG fixa (recortes de região) */
  const defs = el('defs', {}, svg);
  for (const r of D.regioes) { const cp = el('clipPath', { id: `mv-r-${r.chave}` }, defs); el('path', { d: r.contorno }, cp); }
  const filtro = el('filter', { id: 'mv-turb', x: '-10%', y: '-10%', width: '120%', height: '120%' }, defs);
  el('feTurbulence', { type: 'fractalNoise', baseFrequency: '0.006', numOctaves: '3', seed: '7' }, filtro);
  el('feColorMatrix', { values: '0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.6 -0.55' }, filtro);
  const luzG = el('radialGradient', { id: 'mv-luzg' }, defs); el('stop', { offset: '0', 'stop-color': '#ffd98a', 'stop-opacity': '.95' }, luzG); el('stop', { offset: '1', 'stop-color': '#ffb347', 'stop-opacity': '0' }, luzG);
  const gClima = el('g', { class: 'mv-clima' }, svg);
  const gNoite = el('g', { class: 'mv-noite' }, svg);
  el('rect', { width: W, height: H, fill: '#0a1530', opacity: '.5', style: 'mix-blend-mode:multiply' }, gNoite);
  el('rect', { width: W, height: H, fill: '#1c2c5a', opacity: '.18' }, gNoite);
  // luzes das cidades à noite
  for (const [nome, r] of [['Valcristal', 60], ['Cidades laboratório', 46], ['Vilarejos mineiros', 34], ['Estalagem da encruzilhada', 22], ['Postos militares', 18], ['Estação do trilho', 26], ['Feira dos veios', 20], ['Academias', 24]]) {
    const l = D.lugares.find((x) => x.nome === nome); if (!l) continue; const [x, y] = lugarPx(l);
    el('circle', { cx: x, cy: y, r, fill: 'url(#mv-luzg)', class: 'mv-luz', style: `animation-delay:${(x % 7) / 3}s; mix-blend-mode:screen` }, gNoite);
  }
  const gRotas = el('g', {}, svg);

  const rnd = (() => { let a = 99; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  const bbox = (reg) => { const pts = D.lugares.filter((l) => l.regiao === reg).map(lugarPx); const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return [Math.min(...xs) - 160, Math.min(...ys) - 160, Math.max(...xs) + 160, Math.max(...ys) + 160]; };
  function desenharClima() {
    gClima.replaceChildren();
    if (!R) return;
    fossoEl.classList.toggle('is-gas', R.clima.fosso?.[0]?.clima === 'gas');
    for (const r of D.regioes) {
      const c = R.clima[r.chave]?.[0]?.clima; if (!c || c === 'limpo') continue;
      const g = el('g', { 'clip-path': `url(#mv-r-${r.chave})` }, gClima);
      const [x0, y0, x1, y1] = bbox(r.chave);
      if (c === 'nevoa') { el('rect', { x: x0 - 60, y: y0, width: x1 - x0 + 120, height: y1 - y0, filter: 'url(#mv-turb)', opacity: '.75', class: 'mv-nevoa' }, g); el('rect', { x: 0, y: 0, width: W, height: H, fill: '#dfe5e8', opacity: '.18' }, g); }
      else if (c === 'geada') { el('rect', { width: W, height: H, fill: '#cfeaff', opacity: '.28', style: 'mix-blend-mode:screen' }, g); for (let i = 0; i < 40; i++) el('circle', { cx: x0 + rnd() * (x1 - x0), cy: y0 + rnd() * (y1 - y0), r: 1.4, fill: '#fff', class: 'mv-brilho', style: `--d:${rnd() * 2.4}s` }, g); }
      else if (c === 'seca') el('rect', { width: W, height: H, fill: '#c9864a', opacity: '.22', style: 'mix-blend-mode:multiply' }, g);
      else if (c === 'fuligem') { el('rect', { width: W, height: H, fill: '#1d1916', opacity: '.38' }, g); for (let i = 0; i < 90; i++) el('circle', { cx: x0 + rnd() * (x1 - x0), cy: y0 + rnd() * (y1 - y0), r: 1 + rnd() * 1.8, fill: '#0e0c0a', class: 'mv-cinza', style: `--d:${rnd() * 7}s` }, g); }
      else if (c === 'po') { for (let i = 0; i < 80; i++) el('circle', { cx: x0 + rnd() * (x1 - x0), cy: y0 + rnd() * (y1 - y0), r: .9 + rnd() * 1.6, fill: rnd() < .5 ? '#f4eaff' : '#ffe8a8', class: 'mv-brilho', style: `--d:${rnd() * 2.4}s` }, g); }
      else if (c === 'mare') el('rect', { width: W, height: H, fill: '#58c7f0', opacity: '.2', class: 'mv-mare', style: 'mix-blend-mode:screen' }, g);
    }
  }

  /* ------------------------------------------------ lugares (pinos) */
  const terrDe = (reg, canal) => {
    const t = R?.territorios ?? {};
    const direto = t[`${reg}/${canal}`]; if (direto) return { dono: direto.dono, disputa: direto.disputa, trancado: D.territorios.find((x) => x.chave === `${reg}/${canal}`)?.trancado };
    // fórum: quem domina a maioria dos lugares de dentro
    const filhos = D.territorios.filter((x) => x.regiao === reg && x.canal === canal && x.lugar);
    if (!filhos.length) return { dono: null };
    const conta = {}; let disputa = null;
    for (const f of filhos) { const v = t[f.chave]; const d = v?.dono ?? 'ninguem'; conta[d] = (conta[d] ?? 0) + 1; if (v?.disputa) disputa = { ...v.disputa, lugar: f.nome }; }
    const [dono] = Object.entries(conta).sort((a, b) => b[1] - a[1])[0];
    return { dono: dono === 'ninguem' ? null : dono, disputa, filhos: filhos.length, trancado: filhos.every((f) => f.trancado) };
  };
  const nomeF = (f) => D.faccoes[f ?? 'ninguem']?.curto ?? 'Ninguém';
  const corF = (f) => D.faccoes[f ?? 'ninguem']?.cor ?? '#6b6560';
  const falta = (iso) => { const m = Math.max(0, Math.round((new Date(iso) - Date.now()) / 60000)); return m >= 120 ? `${Math.round(m / 60)} h` : `${m} min`; };
  const pinos = new Map();
  function desenharLugares() {
    marcos.querySelectorAll('.mv-pin').forEach((p) => p.remove());
    fossoEl.querySelectorAll('.mv-pin').forEach((p) => p.remove());
    pinos.clear();
    const todos = [...D.lugares.map((l) => ({ ...l, pai: marcos })), ...D.fosso.map((l) => ({ ...l, regiao: 'fosso', x: l.u * 100, y: l.v * 100, pai: fossoEl }))];
    for (const l of todos) {
      if (l.faccao && R?.faccao !== l.faccao) continue; // quartel só aparece para a própria facção
      const t = terrDe(l.regiao, l.canal);
      const b = h('button', `mv-pin${l.forum ? ' mv-pin--forum' : ''}${l.nome === 'Valcristal' ? ' mv-pin--capital' : ''}${l.faccao ? ' mv-pin--faccao' : ''}`, l.pai);
      b.type = 'button'; b.style.left = `${l.x}%`; b.style.top = `${l.y}%`; b.style.setProperty('--dono', corF(t.dono));
      b.innerHTML = `<span class="mv-pin__ponto"></span><span class="mv-pin__nome">${esc(l.nome)}</span>${t.disputa ? '<span class="mv-pin__disp"></span>' : ''}`;
      b.setAttribute('aria-label', `${l.nome}, ${D.nomeRegiao[l.regiao]}`);
      // o nome ocupa a direita do ponto; o pino fica no ponto
      b.style.transform = 'translate(-5.5px, -50%)';
      ligarDica(b, () => {
        const tt = terrDe(l.regiao, l.canal);
        const dono = `<span class="mv-dono" style="--c:${corF(tt.dono)}"><i></i>${tt.dono ? `Domina: ${esc(nomeF(tt.dono))}` : 'Terra de ninguém'}</span>`;
        const disp = tt.disputa ? `<small style="color:var(--mv-red)">Em disputa${tt.disputa.lugar ? ` (${esc(tt.disputa.lugar)})` : ''}: ${esc(nomeF(tt.disputa.atacante))} contra ${esc(nomeF(tt.disputa.defensor))} · acaba em ${falta(tt.disputa.fim)}</small>` : '';
        const cri = (R?.criaturas ?? []).filter((c) => c.regiao === l.regiao && c.canal === l.canal).map((c) => `<small style="color:var(--mv-red)">${esc(c.especie)} (Rank ${esc(c.rank)}) · foge em ${falta(c.foge)}</small>`).join('');
        return `<b>${esc(l.emoji ?? '')} ${esc(l.nome)}</b>${l.texto ? `${esc(l.texto)}<br>` : ''}${dono}${l.perigo ? `<small>Perigo ${esc(l.perigo.join(', '))}</small>` : ''}${t.filhos ? `<small>Fórum · ${t.filhos} lugares</small>` : ''}${disp}${cri}`;
      });
      pinos.set(`${l.regiao}/${l.canal}`, b);
    }
  }

  /* ------------------------------------------------ Marcados parados (em grupo na região) */
  const iniciais = (n) => n.split(/\s+/).slice(0, 2).map((p) => p[0]).join('').toUpperCase();
  const avatar = (m, pai, i = 0) => {
    const a = h('button', `mv-av${m.eu ? ' mv-av--eu' : ''}`, pai); a.type = 'button';
    a.style.setProperty('--cor', m.cor ?? '#e7dfcc'); a.style.setProperty('--i', String(i));
    if (m.img) a.style.backgroundImage = `url(/api/imagem/${m.img})`; else a.textContent = iniciais(m.nome);
    a.setAttribute('aria-label', m.nome);
    return a;
  };
  function desenharMarcados() {
    raiz.querySelectorAll('.mv-grupo').forEach((g) => g.remove());
    const porReg = {};
    for (const m of R?.marcados ?? []) (porReg[m.regiao] ??= []).push(m);
    const MAX = 10;
    for (const [reg, lista] of Object.entries(porReg)) {
      lista.sort((a, b) => (b.eu ? 1 : 0) - (a.eu ? 1 : 0));
      const [gx, gy] = pontoGrupo(reg);
      const g = h('div', 'mv-grupo', reg === 'fosso' ? marcos : marcos);
      const [px, py] = pct([gx, gy]); g.style.left = px; g.style.top = py;
      const mostra = lista.slice(0, lista.length > MAX ? MAX - 1 : MAX);
      // espiral de sementes de girassol: junta sem sobrepor
      mostra.forEach((m, i) => {
        const a = i * 2.39996, r = 13 * Math.sqrt(i);
        const av = avatar(m, g, i); av.style.left = `${Math.cos(a) * r * 1.25}px`; av.style.top = `${Math.sin(a) * r}px`;
        ligarDica(av, () => `<b>${esc(m.nome)}</b>Em ${esc(D.nomeRegiao[reg])}${m.eu ? '<small>Este é você</small>' : ''}`);
      });
      if (lista.length > mostra.length) {
        const i = mostra.length, a = i * 2.39996, r = 13 * Math.sqrt(i);
        const mais = h('button', 'mv-av mv-av--mais', g); mais.type = 'button'; mais.textContent = `+${lista.length - mostra.length}`; mais.style.left = `${Math.cos(a) * r * 1.25}px`; mais.style.top = `${Math.sin(a) * r}px`;
        ligarDica(mais, () => `<b>${lista.length} Marcados em ${esc(D.nomeRegiao[reg])}</b>${lista.slice(mostra.length, mostra.length + 14).map((m) => esc(m.nome)).join(', ')}${lista.length - mostra.length > 14 ? '…' : ''}`);
      }
    }
  }

  /* ------------------------------------------------ viagens (andando de verdade pela estrada) */
  const trechoPts = (a, b) => {
    if (a === 'fosso' || b === 'fosso') {
      const boca = lugarPx(D.lugares.find((l) => l.nome === 'Boca da estrada')); const f = fossoBox(); const desce = [[boca[0], boca[1]], [boca[0] + 120, boca[1] + 140], [f.x - f.r * .7, f.y - f.r * .2], [f.x, f.y]];
      return a === 'fosso' ? desce.reverse() : desce;
    }
    const e = D.estradas.find((x) => (x.de === a && x.para === b) || (x.de === b && x.para === a));
    if (!e) return [pontoGrupo(a), pontoGrupo(b)];
    const pts = e.pontos.map(([x, y]) => [x / 100 * W, y / 100 * H]);
    return e.de === a ? pts : pts.reverse();
  };
  const caminhoDa = (rota) => { let pts = []; for (let i = 0; i < rota.length - 1; i++) pts = pts.concat(trechoPts(rota[i], rota[i + 1])); return pts; };
  const naLinha = (pts, t) => {
    const seg = []; let tot = 0; for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); tot += d; }
    let alvo = tot * t; for (let i = 0; i < seg.length; i++) { if (alvo <= seg[i]) { const k = seg[i] ? alvo / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } alvo -= seg[i]; }
    return pts[pts.length - 1];
  };
  const viajantes = [];
  function desenharViagens() {
    gRotas.replaceChildren(); raiz.querySelectorAll('.mv-via').forEach((v) => v.remove()); viajantes.length = 0;
    for (const v of R?.viagens ?? []) {
      const pts = caminhoDa(v.rota ?? [v.de, v.para]);
      const d = 'M' + pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join('L');
      el('path', { d, fill: 'none', stroke: '#000', 'stroke-width': 6, opacity: '.35', class: 'mv-rota' }, gRotas);
      el('path', { d, fill: 'none', stroke: v.cor ?? '#f3ead6', 'stroke-width': 3, 'stroke-linecap': 'round', class: 'mv-rota' }, gRotas);
      const box = h('div', 'mv-via', marcos);
      const av = avatar(v, box); av.style.left = '0'; av.style.top = '0';
      const modo = D.modos.find((m) => m.chave === v.modo)?.nome ?? 'Viajando';
      h('span', 'mv-via__modo', box).textContent = `${modo} · ${D.nomeRegiao[v.para]}`;
      ligarDica(av, () => `<b>${esc(v.nome)}</b>De ${esc(D.nomeRegiao[v.de])} para ${esc(D.nomeRegiao[v.para])}<small>${esc(modo)} · chega em ${falta(v.chega)}</small>`);
      viajantes.push({ v, pts, box });
    }
    moverViajantes();
  }
  function moverViajantes() {
    const agora = Date.now();
    for (const { v, pts, box } of viajantes) {
      const t = Math.min(1, Math.max(0, (agora - new Date(v.sai)) / (new Date(v.chega) - new Date(v.sai) || 1)));
      const [x, y] = pct(naLinha(pts, t)); box.style.left = x; box.style.top = y;
    }
  }

  /* ------------------------------------------------ criaturas */
  const GARRA = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#120f0c" stroke="#ff3b2e" stroke-width="1.6"/><path d="M7 17c1-4 2-7 4-10M11 18c1-4 2-7 4-10M15 18c.8-3 1.6-5 3-7" stroke="#ff3b2e" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
  function desenharCriaturas() {
    raiz.querySelectorAll('.mv-cri').forEach((c) => c.remove());
    for (const c of R?.criaturas ?? []) {
      const pin = pinos.get(`${c.regiao}/${c.canal}`); if (!pin) continue;
      const b = h('button', 'mv-cri', pin.parentElement); b.type = 'button';
      b.style.left = pin.style.left; b.style.top = pin.style.top;
      b.innerHTML = `${GARRA}<b>${esc(c.rank)}</b>`; b.setAttribute('aria-label', `${c.especie}, Rank ${c.rank}`);
      ligarDica(b, () => `<b>${esc(c.especie)}</b>Rank ${esc(c.rank)} em ${esc(pin.textContent)}<small style="color:var(--mv-red)">${c.status === 'aparecida' ? `Esperando quem enfrente · foge em ${falta(c.foge)}` : `${c.grupo} enfrentando · foge em ${falta(c.foge)}`}</small>`);
    }
  }

  /* ------------------------------------------------ painel de clima */
  const diaSemana = (iso, i) => i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : new Date(`${iso}T12:00:00Z`).toLocaleDateString('pt-BR', { weekday: 'short', timeZone: 'America/Sao_Paulo' }).replace('.', '');
  function desenharPainel() {
    if (!R) return;
    const sem = R.clima[regiaoSel] ?? [];
    const hoje = sem[0]?.clima ?? 'limpo';
    const nomeC = (c) => (c === 'limpo' && regiaoSel === 'fosso' ? 'Ar parado' : D.climas[c]?.nome ?? c);
    $('[data-p-nome]').textContent = D.nomeRegiao[regiaoSel];
    $('[data-p-icone]').innerHTML = icone(hoje);
    $('[data-p-clima]').textContent = nomeC(hoje);
    $('[data-p-narra]').textContent = D.climas[hoje]?.narra ?? '';
    $('[data-p-efeito]').textContent = hoje === 'limpo' ? '' : D.climas[hoje]?.efeito ?? '';
    $('[data-p-semana]').innerHTML = sem.map((d, i) => `<li class="${i === 0 ? 'is-hoje' : ''}"><span>${esc(diaSemana(d.dia, i))}</span>${icone(d.clima)}<span>${esc(nomeC(d.clima))}${d.trocado ? ' · Staff' : ''}</span></li>`).join('');
    const aqui = [...(R.marcados ?? []).filter((m) => m.regiao === regiaoSel), ...(R.viagens ?? []).filter((v) => v.para === regiaoSel)];
    $('[data-p-quem]').innerHTML = aqui.length ? `<p>Em ${esc(D.nomeRegiao[regiaoSel])} agora · ${aqui.length}</p>${aqui.slice(0, 18).map((m) => `<span>${esc(m.nome)}${m.para ? ' (a caminho)' : ''}</span>`).join('')}` : '';
  }
  raiz.querySelectorAll('[data-reg]').forEach((b) => b.addEventListener('click', () => {
    regiaoSel = b.dataset.reg;
    raiz.querySelectorAll('[data-reg]').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    desenharPainel();
  }));

  /* ------------------------------------------------ relógio, dia e noite */
  function relogio() {
    const agora = new Date();
    $('[data-mv-hora]').textContent = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
    const hBr = (agora.getUTCHours() - 3 + 24) % 24, noite = hBr >= 19 || hBr < 6;
    $('[data-mv-periodo]').textContent = noite ? 'Noite em Diamond' : hBr < 12 ? 'Manhã em Diamond' : 'Tarde em Diamond';
    $('[data-p-hora]').textContent = `${$('[data-mv-hora]').textContent} · ${noite ? 'noite' : 'dia'}`;
    raiz.classList.toggle('is-noite', noite);
    gNoite.style.opacity = noite ? '1' : '0';
    moverViajantes();
  }

  /* ------------------------------------------------ esconder o próprio Marcado */
  const botaoOcultar = $('[data-mv-ocultar]');
  botaoOcultar.addEventListener('click', async () => {
    botaoOcultar.disabled = true;
    try { const r = await fetch('/api/mapa-vivo', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ oculto: !R.oculto }) }).then((x) => x.json()); if (r.ok) { R.oculto = r.oculto; await carregar(); } } finally { botaoOcultar.disabled = false; }
  });

  /* ------------------------------------------------ dados */
  async function carregar() {
    let r;
    try { r = await fetch('/api/mapa-vivo', { headers: { accept: 'application/json' } }).then((x) => x.json()); } catch { r = null; }
    if (!r || r.erro) { aviso.hidden = false; aviso.textContent = r?.erro ?? 'Sem conexão com o mapa agora.'; return; }
    R = r;
    aviso.hidden = !R.exemplo; if (R.exemplo) aviso.textContent = 'Prévia com um mundo de exemplo';
    raiz.querySelector('[data-conta="marcados"]').textContent = String(R.marcados.length);
    raiz.querySelector('[data-conta="viagens"]').textContent = String(R.viagens.length);
    raiz.querySelector('[data-conta="criaturas"]').textContent = String(R.criaturas.length);
    botaoOcultar.hidden = R.exemplo || !R.marcados.concat(R.viagens).some((m) => m.eu) && !R.oculto;
    botaoOcultar.textContent = R.oculto ? 'Mostrar meu Marcado no mapa' : 'Esconder meu Marcado do mapa';
    desenharClima(); desenharLugares(); desenharMarcados(); desenharViagens(); desenharCriaturas(); desenharPainel(); relogio();
  }
  aplicar();
  carregar();
  setInterval(relogio, reduz ? 10_000 : 1000);
  setInterval(() => { if (!document.hidden) carregar(); }, 60_000);
}
