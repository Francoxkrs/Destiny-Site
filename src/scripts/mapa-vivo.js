// Mapa vivo de Diamond (componente MapaVivo.astro): desenha as camadas por cima da arte e atualiza sozinho.
const raiz = document.querySelector('[data-mv]');
if (raiz) iniciar(raiz);

function iniciar(raiz) {
  const D = JSON.parse(document.getElementById('mv-dados').textContent);
  const W = D.largura, H = D.altura;
  const $ = (s) => raiz.querySelector(s);
  const palco = $('[data-mv-palco]'), mundo = $('[data-mv-mundo]'), svg = $('[data-mv-svg]'), marcos = $('[data-mv-marcos]'), fossoEl = $('[data-mv-fosso]'), dica = $('[data-mv-dica]'), aviso = $('[data-mv-aviso]'), cartao = $('[data-mv-cartao]');
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs = {}, pai) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (pai) pai.appendChild(e); return e; };
  const h = (tag, cls, pai) => { const e = document.createElement(tag); if (cls) e.className = cls; if (pai) pai.appendChild(e); return e; };
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // celular ou máquina fraca: menos partículas e nada de efeito caro
  const leve = matchMedia('(pointer: coarse)').matches || innerWidth < 900 || (navigator.hardwareConcurrency ?? 8) <= 4;
  if (leve) raiz.classList.add('mv--leve');
  let R = null; // último retrato do servidor
  let regiaoSel = 'coroa';

  /* ------------------------------------------------ geometria */
  const lugarPx = (l) => [l.x / 100 * W, l.y / 100 * H];
  // centro do Fosso (corte no canto) em px do mapa
  const fossoBox = () => { const r = fossoEl.getBoundingClientRect(), m = mundo.getBoundingClientRect(); const k = W / m.width; return { x: (r.left - m.left + r.width / 2) * k, y: (r.top - m.top + r.height / 2) * k, r: r.width / 2 * k }; };
  // onde o grupo de Marcados de cada região se junta (um pouco ao lado da praça, para não cobrir os nomes)
  // pontos livres de nomes em cada região (px da arte de 1600×1000)
  const GRUPO = { coroa: [860, 212], lapidario: [1232, 578], veios: [520, 790], fronteira: [262, 292] };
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
  // um quadro por vez: vários pointermove/wheel no mesmo quadro viram uma escrita só
  let pedido = 0;
  const aplicar = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; aplicarJa(); }); };
  // enquanto arrasta ou dá zoom, as animações param (o navegador só move a imagem)
  let paraMov = 0;
  const movendo = () => { raiz.classList.add('is-movendo'); clearTimeout(paraMov); paraMov = setTimeout(() => raiz.classList.remove('is-movendo'), 220); };
  let escAplicada = 0;
  const folha = () => matchMedia('(max-width: 760px)').matches;
  const aplicarJa = () => { limites(); mundo.style.transform = `translate(${tx}px, ${ty}px) scale(${esc_})`; if (esc_ !== escAplicada) { escAplicada = esc_; const base = folha() ? .66 : 1, k = base * Math.pow(esc_, -.75); raiz.style.setProperty('--mv-txt', k.toFixed(3)); raiz.style.setProperty('--mv-av', k.toFixed(3)); raiz.classList.toggle('mv--perto', palco.clientWidth * esc_ / W >= 1.2); } };
  const zoomEm = (fator, cx, cy) => { const n = Math.min(4, Math.max(escMin(), esc_ * fator)); const k = n / esc_; tx = cx - (cx - tx) * k; ty = cy - (cy - ty) * k; esc_ = n; movendo(); aplicar(); };
  // centraliza um ponto da arte (px de 1600×1000) com um zoom
  // no celular o cartão sobe de baixo (folha), então o lugar vai para o terço de cima; no PC, para a esquerda do cartão
  const focar = ([x, y], z = 2.2) => { const p = palco.getBoundingClientRect(); esc_ = Math.max(escMin(), z); const k = p.width / W * esc_; const aberto = !cartao.hidden; tx = p.width / 2 - x * k - (aberto && !folha() ? Math.min(170, p.width * .2) : 0); ty = (aberto && folha() ? p.height * .22 : p.height / 2) - y * k; aplicar(); };
  // visão inteira, centrada (no celular a arte é mais larga que a tela: começa no meio, não na borda esquerda)
  const centrar = () => { const p = palco.getBoundingClientRect(); esc_ = escMin(); tx = (p.width - p.width * esc_) / 2; ty = 0; aplicar(); };
  palco.addEventListener('wheel', (e) => { e.preventDefault(); const r = palco.getBoundingClientRect(); zoomEm(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const ptrs = new Map(); let ultimo = null, distPinca = 0;
  palco.addEventListener('pointerdown', (e) => { if (e.target.closest('button')) return; palco.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); ultimo = [e.clientX, e.clientY]; palco.classList.add('is-arrastando'); });
  palco.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (distPinca) { const r = palco.getBoundingClientRect(); zoomEm(d / distPinca, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); } distPinca = d; return; }
    tx += e.clientX - ultimo[0]; ty += e.clientY - ultimo[1]; ultimo = [e.clientX, e.clientY]; movendo(); aplicar();
  });
  const solta = (e) => { ptrs.delete(e.pointerId); distPinca = 0; if (!ptrs.size) palco.classList.remove('is-arrastando'); else ultimo = [...ptrs.values()][0]; };
  palco.addEventListener('pointerup', solta); palco.addEventListener('pointercancel', solta);
  raiz.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { const r = palco.getBoundingClientRect(); const z = +b.dataset.zoom; if (!z) centrar(); else zoomEm(z > 0 ? 1.4 : 1 / 1.4, r.width / 2, r.height / 2); }));
  palco.addEventListener('keydown', (e) => { const passo = 60; if (e.key === '+' || e.key === '=') zoomEm(1.25, palco.clientWidth / 2, palco.clientHeight / 2); else if (e.key === '-') zoomEm(.8, palco.clientWidth / 2, palco.clientHeight / 2); else if (e.key.startsWith('Arrow')) { e.preventDefault(); tx += e.key === 'ArrowLeft' ? passo : e.key === 'ArrowRight' ? -passo : 0; ty += e.key === 'ArrowUp' ? passo : e.key === 'ArrowDown' ? -passo : 0; aplicar(); } });
  centrar();
  new ResizeObserver(aplicar).observe(palco);
  $('[data-mv-cheia]').addEventListener('click', () => (document.fullscreenElement ? document.exitFullscreen() : raiz.requestFullscreen?.()));

  /* ------------------------------------------------ céu: agora (pela hora e estação), ou escolhido */
  let ceu = 'auto';
  const carregarArte = (img) => { if (img.dataset.src) { img.srcset = img.dataset.srcset; img.src = img.dataset.src; delete img.dataset.src; } };
  const artes = { noite: $('.mv__arte--noite'), inverno: $('.mv__arte--inverno') };
  raiz.querySelectorAll('[data-ceu]').forEach((b) => b.addEventListener('click', () => {
    ceu = b.dataset.ceu;
    raiz.querySelectorAll('[data-ceu]').forEach((x) => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    relogio(); desenharNeve(); if (cartaoDe) abrirCartao(cartaoDe);
  }));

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
  palco.addEventListener('click', (e) => { if (!e.target.closest('.mv-pin, .mv-av, .mv-cri, .mv__cartao')) esconderDica(); });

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
  // máscara de borda macia por região: o clima esmaece na divisa em vez de cortar seco
  const contornos = {};
  for (const r of D.regioes) { const cp = el('clipPath', { id: `mv-r-${r.chave}` }, defs); contornos[r.chave] = el('path', { d: r.contorno }, cp); }
  // pontos sorteados só dentro da região (partícula fora do recorte gastaria animação à toa)
  const dentro = (reg, n, rnd) => { const pth = contornos[reg]; const bb = pth.getBBox(); const pts = []; for (let t = 0; t < n * 8 && pts.length < n; t++) { const x = bb.x + rnd() * bb.width, y = bb.y + rnd() * bb.height; let ok = true; try { ok = pth.isPointInFill(new DOMPoint(x, y)); } catch { /* navegador antigo: aceita */ } if (ok) pts.push([x, y]); } return pts; };
  const luzG = el('radialGradient', { id: 'mv-luzg' }, defs); el('stop', { offset: '0', 'stop-color': '#ffd98a', 'stop-opacity': '.95' }, luzG); el('stop', { offset: '1', 'stop-color': '#ffb347', 'stop-opacity': '0' }, luzG);
  const nev = el('radialGradient', { id: 'mv-nev' }, defs); el('stop', { offset: '0', 'stop-color': '#f1ede4', 'stop-opacity': '.9' }, nev); el('stop', { offset: '1', 'stop-color': '#f1ede4', 'stop-opacity': '0' }, nev);
  const gClima = el('g', { class: 'mv-clima' }, svg);
  const gNoite = el('g', { class: 'mv-noite', style: 'opacity:0' }, svg);
  el('rect', { width: W, height: H, fill: '#0a1530', opacity: '.5', style: 'mix-blend-mode:multiply' }, gNoite);
  el('rect', { width: W, height: H, fill: '#1c2c5a', opacity: '.18' }, gNoite);
  // luzes das cidades à noite
  for (const [nome, r] of [['Valcristal', 60], ['Cidades laboratório', 46], ['Vilarejos mineiros', 34], ['Estalagem da encruzilhada', 22], ['Postos militares', 18], ['Estação do trilho', 26], ['Feira dos veios', 20], ['Academias', 24]]) {
    const l = D.lugares.find((x) => x.nome === nome); if (!l) continue; const [x, y] = lugarPx(l);
    el('circle', { cx: x, cy: y, r, fill: 'url(#mv-luzg)', class: 'mv-luz', style: `animation-delay:${(x % 7) / 3}s; mix-blend-mode:screen` }, gNoite);
  }
  const gRotas = el('g', {}, svg);
  // fio de nanquim ligando a fenda do Fosso (na arte) ao corte ampliado no canto
  const fioFosso = el('path', { fill: 'none', stroke: '#2a2118', 'stroke-width': 1.6, 'stroke-dasharray': '6 4', opacity: '.8' }, svg);
  const ligarFosso = () => { const f = fossoBox(); const a = [935, 851], b = [f.x - f.r * .72, f.y - f.r * .7]; fioFosso.setAttribute('d', `M${a[0]},${a[1]} Q${(a[0] + b[0]) / 2},${Math.max(a[1], b[1]) + 60} ${b[0].toFixed(1)},${b[1].toFixed(1)}`); };
  requestAnimationFrame(ligarFosso); new ResizeObserver(ligarFosso).observe(mundo);

  const rnd = (() => { let a = 99; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
  function desenharClima() {
    gClima.replaceChildren();
    if (!R) return;
    fossoEl.classList.toggle('is-gas', R.clima.fosso?.[0]?.clima === 'gas');
    for (const r of D.regioes) {
      const c = R.clima[r.chave]?.[0]?.clima; if (!c || c === 'limpo') continue;
      const g = el('g', { 'clip-path': `url(#mv-r-${r.chave})` }, gClima);
      const nP = reduz ? 0 : leve ? 18 : 55;
            if (c === 'nevoa') { el('rect', { x: 0, y: 0, width: W, height: H, fill: '#e6e2d6', opacity: '.22' }, g); for (const [x, y] of dentro(r.chave, leve ? 6 : 12, rnd)) el('ellipse', { cx: x, cy: y, rx: 120, ry: 45, fill: 'url(#mv-nev)', opacity: '.8' }, g); }
      else if (c === 'geada') { el('rect', { width: W, height: H, fill: '#cfeaff', opacity: '.28', style: 'mix-blend-mode:screen' }, g); for (const [x, y] of dentro(r.chave, nP, rnd)) el('circle', { cx: x, cy: y, r: 1.4, fill: '#fff', class: 'mv-brilho', style: `--d:${rnd() * 2.4}s` }, g); }
      else if (c === 'seca') el('rect', { width: W, height: H, fill: '#c9864a', opacity: '.22', style: 'mix-blend-mode:multiply' }, g);
      else if (c === 'fuligem') { el('rect', { width: W, height: H, fill: '#3a3028', opacity: '.3', style: 'mix-blend-mode:multiply' }, g); for (const [x, y] of dentro(r.chave, nP, rnd)) el('circle', { cx: x, cy: y, r: 1 + rnd() * 1.8, fill: '#0e0c0a', class: 'mv-cinza', style: `--d:${rnd() * 7}s` }, g); }
      else if (c === 'po') { for (const [x, y] of dentro(r.chave, nP, rnd)) el('circle', { cx: x, cy: y, r: .9 + rnd() * 1.6, fill: rnd() < .5 ? '#f4eaff' : '#ffe8a8', class: 'mv-brilho', style: `--d:${rnd() * 2.4}s` }, g); }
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
  const CIDADE_NA_ARTE = new Set(['Valcristal', 'Cidades laboratório', 'Vilarejos mineiros']); // a arte já escreve o nome
  function desenharLugares() {
    marcos.querySelectorAll('.mv-pin').forEach((p) => p.remove());
    fossoEl.querySelectorAll('.mv-pin').forEach((p) => p.remove());
    pinos.clear();
    const todos = [...D.lugares.map((l) => ({ ...l, pai: marcos })), ...D.fosso.map((l) => ({ ...l, regiao: 'fosso', x: l.u * 100, y: l.v * 100, pai: fossoEl }))];
    for (const l of todos) {
      if (l.faccao && R?.faccao !== l.faccao) continue; // quartel só aparece para a própria facção
      const t = terrDe(l.regiao, l.canal);
      const b = h('button', `mv-pin${l.forum ? ' mv-pin--forum' : ''}${l.nome === 'Valcristal' ? ' mv-pin--capital' : ''}${CIDADE_NA_ARTE.has(l.nome) ? ' mv-pin--cidade' : ''}${l.faccao ? ' mv-pin--faccao' : ''}`, l.pai);
      b.type = 'button'; b.style.left = `${l.x}%`; b.style.top = `${l.y}%`; b.style.setProperty('--dono', corF(t.dono));
      b.innerHTML = `<span class="mv-pin__ponto"></span><span class="mv-pin__nome">${esc(l.nome)}</span>${t.disputa ? '<span class="mv-pin__disp"></span>' : ''}`;
      b.setAttribute('aria-label', `${l.nome}, ${D.nomeRegiao[l.regiao]}`);
      // o nome ocupa a direita do ponto; o pino fica no ponto
      b.style.transform = 'translate(-5.5px, -50%)';
      b.addEventListener('mouseenter', () => mostrarDica(b, resumo(l)));
      b.addEventListener('mouseleave', esconderDica);
      b.addEventListener('click', (e) => { e.stopPropagation(); esconderDica(); abrirCartao(l); });
      b.addEventListener('focus', () => mostrarDica(b, resumo(l))); b.addEventListener('blur', esconderDica);
      b.dataset.chave = `${l.regiao}/${l.canal}`;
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
    for (const m of R?.marcados ?? []) { const k = m.canal && pinos.has(`${m.regiao}/${m.canal}`) ? `${m.regiao}/${m.canal}` : m.regiao; (porReg[k] ??= []).push(m); }
    const MAX = 10;
    for (const [reg, lista] of Object.entries(porReg)) {
      lista.sort((a, b) => (b.eu ? 1 : 0) - (a.eu ? 1 : 0));
      const pin = reg.includes('/') ? pinos.get(reg) : null;
      const g = h('div', 'mv-grupo', pin ? pin.parentElement : marcos);
      if (pin) { g.style.left = `calc(${pin.style.left} + 2px)`; g.style.top = `calc(${pin.style.top} - 20px)`; }
      else { const [px, py] = pct(pontoGrupo(reg)); g.style.left = px; g.style.top = py; }
      const nomeAqui = pin ? pin.querySelector('.mv-pin__nome').textContent : D.nomeRegiao[reg];
      const mostra = lista.slice(0, lista.length > MAX ? MAX - 1 : MAX);
      // espiral de sementes de girassol: junta sem sobrepor
      mostra.forEach((m, i) => {
        const a = i * 2.39996, r = 13 * Math.sqrt(i);
        const av = avatar(m, g, i); av.style.left = `${Math.cos(a) * r * 1.25}px`; av.style.top = `${Math.sin(a) * r}px`;
        ligarDica(av, () => `<b>${esc(m.nome)}</b>Em ${esc(nomeAqui)}${m.eu ? '<small>Este é você</small>' : ''}`);
      });
      if (lista.length > mostra.length) {
        const i = mostra.length, a = i * 2.39996, r = 13 * Math.sqrt(i);
        const mais = h('button', 'mv-av mv-av--mais', g); mais.type = 'button'; mais.textContent = `+${lista.length - mostra.length}`; mais.style.left = `${Math.cos(a) * r * 1.25}px`; mais.style.top = `${Math.sin(a) * r}px`;
        ligarDica(mais, () => `<b>${lista.length} Marcados em ${esc(nomeAqui)}</b>${lista.slice(mostra.length, mostra.length + 14).map((m) => esc(m.nome)).join(', ')}${lista.length - mostra.length > 14 ? '…' : ''}`);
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
  let ultimaArte = null;
  function relogio() {
    const agora = new Date();
    $('[data-mv-hora]').textContent = agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' });
    const hBr = (agora.getUTCHours() - 3 + 24) % 24, noite = hBr >= 19 || hBr < 6;
    $('[data-mv-periodo]').textContent = noite ? 'Noite em Diamond' : hBr < 12 ? 'Manhã em Diamond' : 'Tarde em Diamond';
    $('[data-p-hora]').textContent = `${$('[data-mv-hora]').textContent} · ${noite ? 'noite' : 'dia'}`;
    const inverno = !!R?.inverno;
    const arte = ceu === 'auto' ? (inverno ? 'inverno' : noite ? 'noite' : 'dia') : ceu;
    const escuro = ceu === 'auto' ? noite : ceu === 'noite';
    if (arte !== 'dia') carregarArte(artes[arte]);
    if (raiz.dataset.arte && raiz.dataset.arte !== arte) { const sai = $(`.mv__arte--${raiz.dataset.arte}`); sai?.classList.add('is-saindo'); setTimeout(() => sai?.classList.remove('is-saindo'), 1500); }
    raiz.dataset.arte = arte;
    raiz.classList.toggle('is-noite', escuro);
    // a arte de noite já vem com as luzes; no inverno de noite escurece por cima da arte de neve
    const noiteInv = arte === 'inverno' && escuro; gNoite.style.display = noiteInv ? '' : 'none'; gNoite.style.opacity = noiteInv ? '1' : '0';
    if (arte !== ultimaArte) { ultimaArte = arte; desenharNeve(); }
    moverViajantes();
  }

  /* ------------------------------------------------ neve caindo (arte de inverno) */
  const gNeve = el('g', { class: 'mv-neve-g' }, svg);
  function desenharNeve() {
    gNeve.replaceChildren();
    if (raiz.dataset.arte !== 'inverno' || reduz) return;
    const rn = (() => { let a = 7; return () => { a = (a * 16807) % 2147483647; return a / 2147483647; }; })();
    for (let i = 0; i < (leve ? 35 : 80); i++) el('circle', { cx: (rn() * 1.05 * W).toFixed(0), cy: (rn() * H).toFixed(0), r: (.8 + rn() * 1.6).toFixed(1), fill: '#fff', opacity: (.5 + rn() * .5).toFixed(2), class: 'mv-neve', style: `--d:${(rn() * 9).toFixed(1)}s; --t:${(7 + rn() * 6).toFixed(1)}s` }, gNeve);
  }

  /* ------------------------------------------------ resumo (hover) e cartão do lugar (clique) */
  function resumo(l) {
    const tt = terrDe(l.regiao, l.canal);
    const n = (R?.marcados ?? []).filter((m) => m.regiao === l.regiao && m.canal === l.canal).length;
    const cri = (R?.criaturas ?? []).some((c) => c.regiao === l.regiao && c.canal === l.canal);
    return `<b>${esc(l.emoji ?? '')} ${esc(l.nome)}</b>${tt.dono ? `Domina: ${esc(nomeF(tt.dono))}` : 'Terra de ninguém'}${n ? `<br>${n} Marcado${n > 1 ? 's' : ''} aqui agora` : ''}${tt.disputa ? '<small>Em disputa</small>' : ''}${cri ? '<small>Criatura à solta</small>' : ''}<small style="color:var(--mv-ink-2)">Clique para abrir</small>`;
  }
  let cartaoDe = null;
  function abrirCartao(l) {
    cartaoDe = l;
    pinos.forEach((p) => p.classList.toggle('is-sel', p.dataset.chave === `${l.regiao}/${l.canal}`));
    const tt = terrDe(l.regiao, l.canal);
    const regInfo = D.regiaoLista.find((r) => r.chave === l.regiao);
    // a arte do cartão é o próprio mapa ampliado no lugar (na mesma luz que está na tela), com o ponto marcado em vermelho
    const arte = $('[data-c-arte]'); arte.dataset.kanji = regInfo?.kanji ?? '';
    const [ax, ay] = l.regiao === 'fosso' ? [840, 820] : lugarPx(l);
    const nomeArte = { dia: 'diamond', noite: 'diamond-noite', inverno: 'diamond-inverno' }[raiz.dataset.arte] ?? 'diamond';
    const sx = 3, sy = sx * (H / W) * 2, px = Math.min(1, Math.max(0, (ax / W * sx - .5) / (sx - 1))), py = Math.min(1, Math.max(0, (ay / H * sy - .5) / (sy - 1)));
    arte.style.backgroundImage = `url(/img/mapa-vivo/${nomeArte}.webp)`; arte.style.backgroundSize = `${sx * 100}% auto`; arte.style.backgroundPosition = `${px * 100}% ${py * 100}%`;
    arte.style.setProperty('--mx', `${(ax / W * sx + px * (1 - sx)) * 100}%`); arte.style.setProperty('--my', `${(ay / H * sy + py * (1 - sy)) * 100}%`);
    $('[data-c-reg]').textContent = D.nomeRegiao[l.regiao] + (l.forum ? ' · fórum' : '');
    $('[data-c-nome]').textContent = `${l.emoji ?? ''} ${l.nome}`.trim();
    $('[data-c-texto]').textContent = l.texto ?? '';
    const hoje = R?.clima?.[l.regiao]?.[0]?.clima ?? 'limpo';
    const nomeC = hoje === 'limpo' && l.regiao === 'fosso' ? 'Ar parado' : D.climas[hoje]?.nome ?? hoje;
    const fatos = [`<li><i style="--c:${corF(tt.dono)}"></i><span>${tt.dono ? `Dominado por <b>${esc(nomeF(tt.dono))}</b>` : 'Terra de ninguém'}${tt.filhos ? ` · ${tt.filhos} lugares dentro` : ''}</span></li>`,
      `<li>${icone(hoje)}<span>Hoje: <b>${esc(nomeC)}</b>${hoje !== 'limpo' && D.climas[hoje]?.efeito ? `. ${esc(D.climas[hoje].efeito)}` : ''}</span></li>`];
    if (l.perigo) fatos.push(`<li><span>⚠</span><span>Perigo ${esc(l.perigo.join(', '))}</span></li>`);
    if (tt.disputa) fatos.push(`<li class="is-alerta"><span>⚔</span><span>Em disputa${tt.disputa.lugar ? ` (${esc(tt.disputa.lugar)})` : ''}: ${esc(nomeF(tt.disputa.atacante))} contra ${esc(nomeF(tt.disputa.defensor))}, acaba em ${falta(tt.disputa.fim)}</span></li>`);
    for (const c of (R?.criaturas ?? []).filter((c) => c.regiao === l.regiao && c.canal === l.canal)) fatos.push(`<li class="is-alerta"><span>🐾</span><span>${esc(c.especie)} (Rank ${esc(c.rank)}) ${c.status === 'aparecida' ? 'esperando quem enfrente' : `com ${c.grupo} enfrentando`}, foge em ${falta(c.foge)}</span></li>`);
    $('[data-c-fatos]').innerHTML = fatos.join('');
    const aqui = (R?.marcados ?? []).filter((m) => m.regiao === l.regiao && m.canal === l.canal);
    const naReg = (R?.marcados ?? []).filter((m) => m.regiao === l.regiao).length;
    const quem = $('[data-c-quem]'); quem.replaceChildren();
    if (aqui.length) { h('p', '', quem).textContent = `Aqui agora · ${aqui.length}`; aqui.slice(0, 16).forEach((m) => { const a = avatar(m, quem); a.title = m.nome; }); }
    else if (naReg) h('p', '', quem).textContent = `Ninguém escrevendo aqui agora · ${naReg} em ${D.nomeRegiao[l.regiao]}`;
    const id = R?.canais?.[`${l.regiao}/${l.canal}`];
    const link = $('[data-c-discord]'); link.hidden = !(id && R?.guildId); if (!link.hidden) link.href = `https://discord.com/channels/${R.guildId}/${id}`;
    cartao.hidden = false;
    const u = new URL(location.href); u.searchParams.set('foco', l.slug ?? l.canal); history.replaceState(null, '', u);
  }
  const fecharCartao = () => { cartao.hidden = true; cartaoDe = null; pinos.forEach((p) => p.classList.remove('is-sel')); const u = new URL(location.href); u.searchParams.delete('foco'); history.replaceState(null, '', u); };
  $('[data-mv-fechar]').addEventListener('click', fecharCartao);
  raiz.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !cartao.hidden) fecharCartao(); });
  cartao.addEventListener('pointerdown', (e) => e.stopPropagation());
  cartao.addEventListener('wheel', (e) => e.stopPropagation());
  $('[data-c-copiar]').addEventListener('click', async (e) => { try { await navigator.clipboard.writeText(location.href); e.target.textContent = 'Copiado'; setTimeout(() => (e.target.textContent = 'Copiar link'), 1500); } catch { /* sem área de transferência */ } });
  const todosLugares = () => [...D.lugares, ...D.fosso.map((l) => ({ ...l, regiao: 'fosso' }))];
  const pontoDoPino = (l) => { const p = pinos.get(`${l.regiao}/${l.canal}`); if (!p) return null; const r = p.getBoundingClientRect(), m = mundo.getBoundingClientRect(); const k = W / m.width; return [(r.left - m.left + 5) * k, (r.top - m.top + r.height / 2) * k]; };
  // link direto: /mapa?foco=<lugar> abre o cartão; /mapa?marcado=<id> mostra onde a pessoa está
  let focoFeito = false;
  function focoDaUrl() {
    if (focoFeito) return; focoFeito = true;
    const q = new URLSearchParams(location.search);
    const f = q.get('foco'), mid = q.get('marcado');
    let l = f && todosLugares().find((x) => x.slug === f || x.canal === f);
    if (!l && mid) {
      const m = (R?.marcados ?? []).find((x) => x.id === mid);
      if (m?.canal) l = todosLugares().find((x) => x.regiao === m.regiao && x.canal === m.canal);
      else if (m) { focar(pontoGrupo(m.regiao), 1.8); return; }
      const v = (R?.viagens ?? []).find((x) => x.id === mid); if (v) { const vi = viajantes.find((x) => x.v.id === mid); if (vi) focar(naLinha(vi.pts, Math.min(1, Math.max(0, (Date.now() - new Date(v.sai)) / (new Date(v.chega) - new Date(v.sai))))), 1.8); return; }
    }
    if (!l) return;
    abrirCartao(l); const pt = pontoDoPino(l); if (pt) focar(pt, l.regiao === 'fosso' ? 2.6 : 2.2);
  }
  if (location.search) aplicar();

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
    if (cartaoDe) abrirCartao(cartaoDe);
    focoDaUrl();
  }
  aplicar();
  carregar();
  setInterval(relogio, reduz ? 10_000 : 1000);
  setInterval(() => { if (!document.hidden) carregar(); }, 60_000);
}
