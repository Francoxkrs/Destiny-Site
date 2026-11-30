// Regras puras do feitiço escrito no site (servem ao servidor e ao navegador; sem banco).
/**
 * Limites do texto do corpo (tópicos, limitações...). Iguais aos do bot (grimorio/corpo.ts).
 * Só valem quando o bot manda `escrita.limites.corpo`: bot antigo não sabe guardar o corpo.
 */
export const LIMITES_CORPO = {
  origem: 80, citacao: 500, aplicacao: 80, tags: 8, tag: 24, topicos: 12, titulo: 100, texto: 8000, limitacoes: 20, limitacao: 400, total: 30000,
};
/** Iguais aos do bot (o bot manda os dele em `escrita.limites`; a essência vai até 4.000, o máximo do modal do /feitiço). */
export const LIMITES = { nome: 60, efeitoMin: 40, efeito: 4000, encantamento: 200, duracao: 80, alcance: 80, corpo: LIMITES_CORPO };
/** A Vercel aceita até 4,5 MB por pedido; a imagem fica abaixo disso com folga. */
export const MAX_IMAGEM = 3 * 1024 * 1024;
/** Pedidos por conta a cada 24 h (o Grimório é o limite de verdade; isto só segura abuso). */
export const POR_DIA = 6;

/**
 * @typedef {{ pode: boolean, motivo: string | null, estagio: number, nivel: { alcance: number, destroi: string, temperatura: string, cura: string },
 *   grimorio: string, costurado: boolean, espacos: number, ocupados: number, livres: number,
 *   tipos: { nome: string, texto: string, liberado: boolean, exige: string[] | null }[],
 *   funcoes: { nome: string, grupo: string, liberado: boolean, exige: string[] | null }[],
 *   custo: { base: number, gerais: [string, number][], porTipo: Record<string, [string, number][]>, porFuncao: Record<string, [string, number][]>, max: number, instabilidade: boolean },
 *   analise: { nome: string, threadId: string | null }[], recusados: { nome: string, motivo: string | null }[], limites?: typeof LIMITES }} Escrita
 */

export const txt = (v, max) => (typeof v === 'string' ? v.replace(/\r\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim().slice(0, max) : '');
const linha = (v, max) => txt(v, max).replace(/\s+/g, ' ');

/** Os limites que valem para esta ficha: os do bot por cima dos do site. Sem `corpo` = bot antigo, sem tópicos. */
export function limitesDe(e) {
  const l = e?.limites ?? {};
  return { ...LIMITES, ...l, corpo: l.corpo ? { ...LIMITES_CORPO, ...l.corpo } : null };
}

export function romano(n) {
  const t = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let s = '';
  for (const [v, r] of t) while (n >= v) { s += r; n -= v; }
  return s;
}

/**
 * @typedef {{ origem?: string | null, citacao?: string | null, aplicacao?: string | null, tags?: string[],
 *   topicos?: { titulo: string, texto: string }[], limitacoes?: string[] }} Corpo
 */

/** Limpa o corpo (mesma regra do bot, grimorio/corpo.ts limparCorpo). null = sem corpo. */
export function limparCorpo(v, L = LIMITES_CORPO) {
  if (!v || typeof v !== 'object') return null;
  const lista = (x) => (Array.isArray(x) ? x : []);
  const tags = [...new Set(lista(v.tags).map((t) => linha(t, L.tag).toLowerCase().replace(/^#/, '')).filter(Boolean))].slice(0, L.tags);
  const topicos = lista(v.topicos)
    .map((t) => (t && typeof t === 'object' ? t : {}))
    .map((t) => ({ titulo: linha(t.titulo, L.titulo), texto: txt(t.texto, L.texto) }))
    .filter((t) => t.texto)
    .map((t, i) => ({ titulo: t.titulo || `Tópico ${romano(i + 1)}`, texto: t.texto }))
    .slice(0, L.topicos);
  const limitacoes = lista(v.limitacoes).map((t) => linha(t, L.limitacao).replace(/^[-*◆•]\s*/, '')).filter(Boolean).slice(0, L.limitacoes);
  const c = { origem: linha(v.origem, L.origem) || null, citacao: txt(v.citacao, L.citacao) || null, aplicacao: linha(v.aplicacao, L.aplicacao) || null, tags, topicos, limitacoes };
  return c.origem || c.citacao || c.aplicacao || tags.length || topicos.length || limitacoes.length ? c : null;
}

/** Tamanho de tudo (essência + corpo), para o teto total. */
export function tamanhoDe(efeito, c) {
  if (!c) return efeito.length;
  const soma = (xs) => (xs ?? []).reduce((s, x) => s + x.length, 0);
  return efeito.length + (c.origem?.length ?? 0) + (c.citacao?.length ?? 0) + (c.aplicacao?.length ?? 0) + soma(c.tags)
    + (c.topicos ?? []).reduce((s, t) => s + t.titulo.length + t.texto.length, 0) + soma(c.limitacoes);
}

const ESTAGIO = /^\s*(?:Est[aá]gio\s+(\d{1,2})|(Transcendental))\s*[:\-–—]\s*(.+)$/i;

/**
 * O texto de um tópico em blocos para desenhar: parágrafo, lista ("- ...") e tabela de Estágio ("Estágio 4: ...").
 * Linhas seguidas do mesmo tipo viram um bloco só. Sem HTML: quem desenha escapa o texto.
 * @returns {({ tipo: 'p', texto: string } | { tipo: 'lista', itens: string[] } | { tipo: 'estagios', linhas: { estagio: number, texto: string }[] })[]}
 */
export function blocosDoTexto(texto) {
  const out = [];
  let par = [];
  const fecharPar = () => { if (par.length) out.push({ tipo: 'p', texto: par.join(' ') }); par = []; };
  for (const l of String(texto ?? '').split('\n')) {
    const e = l.match(ESTAGIO);
    const it = l.match(/^\s*[-*•◆]\s+(.+)$/);
    if (e) {
      fecharPar();
      const linhaE = { estagio: e[2] ? 0 : Number(e[1]), texto: e[3].trim() };
      const ult = out[out.length - 1];
      if (ult?.tipo === 'estagios') ult.linhas.push(linhaE); else out.push({ tipo: 'estagios', linhas: [linhaE] });
    } else if (it) {
      fecharPar();
      const ult = out[out.length - 1];
      if (ult?.tipo === 'lista') ult.itens.push(it[1].trim()); else out.push({ tipo: 'lista', itens: [it[1].trim()] });
    } else if (!l.trim()) fecharPar();
    else par.push(l.trim());
  }
  fecharPar();
  return out;
}

/**
 * Avisos de escrita (não bloqueiam o envio): ajudam o jogador e a Staff a não deixar brecha.
 * @param {{ efeito: string, corpo: Corpo | null }} d
 */
export function avisosDe(d, L = LIMITES_CORPO) {
  const av = [];
  const c = d.corpo;
  const topicos = c?.topicos ?? [];
  if (topicos.length && !(c?.limitacoes?.length)) av.push('Sem Limitações: diga o que o feitiço não faz. É a primeira coisa que o Conselho procura.');
  for (const [i, t] of topicos.entries()) {
    if (t.texto.length >= L.texto) av.push(`O tópico ${romano(i + 1)} chegou a ${L.texto.toLocaleString('pt-BR')} caracteres: o resto foi cortado. Divida em dois.`);
    for (const b of blocosDoTexto(t.texto)) {
      if (b.tipo !== 'estagios' || b.linhas.length < 2) continue;
      const ns = b.linhas.map((x) => x.estagio);
      const desc = ns.every((n, k) => k === 0 || n === ns[k - 1] - 1);
      const asc = ns.every((n, k) => k === 0 || n === ns[k - 1] + 1);
      if (!desc && !asc) av.push(`A tabela do tópico ${romano(i + 1)} pula Estágios (${ns.join(', ')}). Se o efeito não muda num degrau, repita a linha.`);
    }
  }
  if (topicos.length && d.efeito.length < 200) av.push('A Essência é o que vai no cartão e no Discord: conte em poucas linhas o que o feitiço faz.');
  return av;
}

/** Tipo da imagem pelos primeiros bytes (nunca pela extensão). */
export function tipoImagem(b) {
  if (!b || b.length < 12) return null;
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpg';
  if (b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return 'gif';
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return 'webp';
  return null;
}

/**
 * Custo de Mana no Estágio atual com os descontos (mesma soma do bot: tudo junto até o teto; Mago do Caos +10% depois).
 * @param {Escrita['custo']} c
 */
export function custoDe(c, tipo, funcoes) {
  if (!c) return null;
  const lista = [...(c.gerais ?? []), ...(c.porTipo?.[tipo] ?? [])];
  for (const fn of new Set(funcoes.filter(Boolean))) for (const d of c.porFuncao?.[fn] ?? []) if (!lista.some(([n]) => n === d[0])) lista.push(d);
  const desconto = Math.min(c.max ?? 50, lista.reduce((s, [, v]) => s + v, 0));
  let custo = c.base * (1 - desconto / 100);
  if (c.instabilidade) custo *= 1.1;
  return { base: c.base, custo: Math.max(1, Math.round(custo)), desconto, descontos: lista, instabilidade: Boolean(c.instabilidade) };
}


/* ---------------------------------------------------------------- o texto em HTML (prévia e Grimório usam o mesmo) */

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const nomeEstagio = (n) => (n === 0 ? 'Transcendental' : `${n}º Estágio`);

/** Um bloco de texto (parágrafo, lista, tabela de Estágio). `estagio` = o Estágio do dono, para marcar a linha de hoje. */
function htmlBloco(b, estagio) {
  if (b.tipo === 'p') return `<p>${esc(b.texto)}</p>`;
  if (b.tipo === 'lista') return `<ul class="fx-lista">${b.itens.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  // a linha de hoje é a melhor que o dono já alcançou (o menor Estágio que ainda é ≥ o dele)
  const alcancadas = estagio == null ? [] : b.linhas.map((l) => l.estagio).filter((n) => n >= estagio);
  const agora = alcancadas.length ? Math.min(...alcancadas) : null;
  const linhas = b.linhas.map((l) => {
    const est = estagio == null ? '' : l.estagio === agora ? ' is-agora' : l.estagio < estagio ? ' is-adiante' : ' is-feito';
    const marca = estagio == null ? '' : l.estagio === agora ? '<em>agora</em>' : l.estagio < estagio ? '<em>ainda não</em>' : '';
    return `<tr class="fx-est__l${est}"><th scope="row">${esc(nomeEstagio(l.estagio))}${marca}</th><td>${esc(l.texto)}</td></tr>`;
  }).join('');
  return `<table class="fx-est"><thead><tr><th scope="col">Estágio</th><th scope="col">Referência</th></tr></thead><tbody>${linhas}</tbody></table>`;
}

/** Os blocos de um texto qualquer (essência ou tópico) em HTML já escapado. */
export function htmlDoTexto(texto, estagio = null) {
  return blocosDoTexto(texto).map((b) => htmlBloco(b, estagio)).join('');
}

/** Índice dos tópicos (com âncoras). `id` = prefixo das âncoras na página. */
export function htmlIndice(c, id = 'fx') {
  const t = c?.topicos ?? [];
  if (!t.length && !c?.limitacoes?.length) return '';
  const itens = t.map((x, i) => `<li><a href="#${id}-${i + 1}"><i>${romano(i + 1)}</i><span>${esc(x.titulo)}</span></a></li>`);
  if (c?.limitacoes?.length) itens.push(`<li class="is-lim"><a href="#${id}-lim"><i>限</i><span>Limitações</span></a></li>`);
  return `<nav class="fx-indice" aria-label="Tópicos do feitiço"><p class="fx-mono">Tópicos</p><ol>${itens.join('')}</ol></nav>`;
}

/** Os tópicos e as Limitações em HTML já escapado. */
export function htmlCorpo(c, o = {}) {
  const id = o.id ?? 'fx';
  const est = o.estagio ?? null;
  const tops = (c?.topicos ?? []).map((t, i) => `<section class="fx-top" id="${id}-${i + 1}"><p class="fx-mono"><b>${romano(i + 1)}</b> Tópico</p><h3>${esc(t.titulo)}</h3>${htmlDoTexto(t.texto, est)}</section>`);
  if (c?.limitacoes?.length) {
    tops.push(`<section class="fx-top fx-top--lim" id="${id}-lim"><p class="fx-mono"><b>限</b> O que não faz</p><h3>Limitações</h3><ul class="fx-lim">${c.limitacoes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`);
  }
  return tops.join('');
}
