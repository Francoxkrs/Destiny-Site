// Mapa vivo de Diamond: junta o que o bot já grava (onde cada Marcado está, viagens, territórios,
// disputas, criaturas do dia e o clima) num retrato só para o /mapa. O clima é o mesmo sorteio com
// semente do bot (functions/canon/clima.ts), então o site calcula hoje e os próximos dias sem perguntar a ele.
import { mapaVivo as M } from '../data/mapa-vivo.js';

const HORA = 3_600_000;

/** Igual ao rngSemente do bot (criaturas/aparicoes.ts). */
export function rngSemente(texto) {
  let h = 1779033703 ^ texto.length;
  for (let i = 0; i < texto.length; i++) {
    h = Math.imul(h ^ texto.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** "AAAA-MM-DD" do dia de clima (vira às 6h de Brasília). */
export const diaDeClima = (agora) => new Date(agora.getTime() - 3 * HORA - M.viradaClima * HORA).toISOString().slice(0, 10);
const somaDias = (dia, n) => new Date(Date.parse(`${dia}T12:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

export function sortearClima(guildId, dia, regiao) {
  const rng = rngSemente(`clima:${guildId}:${dia}:${regiao}`);
  rng();
  const pesos = Object.entries(M.pesosClima[regiao]);
  const total = pesos.reduce((s, [, p]) => s + p, 0);
  let r = rng() * total;
  for (const [c, p] of pesos) { r -= p; if (r < 0) return c; }
  return pesos[0][0];
}
export const climaDoDia = (guildId, dia, regiao, trocas = []) =>
  trocas.find((x) => x.regiao === regiao && x.dia === dia && x.chave in M.climas)?.chave ?? sortearClima(guildId, dia, regiao);

/** Noite em Diamond: das 19h às 6h de Brasília (igual ao noiteEm do bot). */
export const noiteEm = (agora) => { const h = (agora.getUTCHours() - 3 + 24) % 24; return h >= 19 || h < 6; };
// Inverno no mapa (arte com neve): na Noite Longa, ou quando a Staff liga/desliga em mundos.inverno.
export const NOITE_LONGA = { inicio: '2026-12-14', fim: '2027-01-06' };
export const invernoEm = (agora, mundo) => (typeof mundo?.inverno === 'boolean' ? mundo.inverno : (() => { const d = new Date(agora.getTime() - 3 * HORA).toISOString().slice(0, 10); return d >= NOITE_LONGA.inicio && d <= NOITE_LONGA.fim; })());
// Até quanto tempo o último canal de RP ainda vale como "onde o Marcado está".
const CANAL_VALE = 6 * HORA;

/** Clima de hoje e dos próximos dias de cada região. Dias futuros podem mudar se a Staff trocar. */
export function climaDaSemana(guildId, agora, trocas = [], dias = 7) {
  const hoje = diaDeClima(agora);
  return Object.fromEntries(Object.keys(M.pesosClima).map((r) => [r, Array.from({ length: dias }, (_, i) => {
    const dia = somaDias(hoje, i);
    return { dia, clima: climaDoDia(guildId, dia, r, trocas), trocado: trocas.some((x) => x.regiao === r && x.dia === dia) };
  })]));
}

const DONOS = ['generais', 'veio', 'cacadores'];
export const donoDe = (p) => DONOS.find((f) => (p?.[f] ?? 0) > M.dominio) ?? null;
export function faccaoDaPatente(patente) {
  if (!patente) return null;
  if (M.patentes.generais.includes(patente)) return 'generais';
  if (M.patentes.veio.includes(patente)) return 'veio';
  return null;
}
const REGIAO_DA_MORADA = { 'A Coroa': 'coroa', 'O Lapidário': 'lapidario', 'Os Veios': 'veios', 'O Fosso': 'fosso', 'Fronteira Cinzenta': 'fronteira' };

/** Caminho de regiões de uma viagem pelas estradas do bot (menos trechos). */
export function rota(de, para) {
  const dist = new Map([[de, 0]]), veio = new Map(), fila = [de];
  while (fila.length) {
    const r = fila.shift();
    for (const e of M.estradasBot) {
      const o = e.a === r ? e.b : e.b === r ? e.a : null;
      if (!o) continue;
      const d = dist.get(r) + e.trechos;
      if (d < (dist.get(o) ?? Infinity)) { dist.set(o, d); veio.set(o, r); fila.push(o); }
    }
  }
  const out = [para];
  while (out[0] !== de && veio.has(out[0])) out.unshift(veio.get(out[0]));
  return out[0] === de ? out : [de, para];
}

/**
 * Retrato do mundo agora, para quem está vendo (a facção decide o que aparece).
 * @param {import('mongodb').Db} db
 */
export async function retrato(db, guildId, quem, agora = new Date()) {
  const [mundo, terrs, disputas, aparicoes, mapa, docs, fichas, ocultos] = await Promise.all([
    db.collection('mundos').findOne({ guildId }, { projection: { climaTrocas: 1, inverno: 1 } }),
    db.collection('territorios').find({ guildId }, { projection: { chave: 1, pontos: 1 } }).toArray(),
    db.collection('disputas').find({ guildId, status: 'aberta' }, { projection: { lugar: 1, atacante: 1, defensor: 1, fim: 1 } }).toArray(),
    db.collection('aparicoes').find({ guildId, status: { $in: ['aparecida', 'enfrentada', 'narrada'] }, foge: { $gt: agora } }, { projection: { especie: 1, rank: 1, canalId: 1, status: 1, foge: 1, grupo: 1 } }).toArray(),
    db.collection('mapas').findOne({ guildId }, { projection: { regioes: 1 } }),
    db.collection('personagens').find({ guildId, etapa: 'aprovado', npc: { $ne: true } }, { projection: { userId: 1, nome: 1, sobrenome: 1, imagem: 1, cor: 1, 'estado.local': 1, 'estado.morada': 1, 'estado.viagem': 1, 'estado.patente': 1, 'estado.ultimoCanal': 1 } }).toArray(),
    db.collection('fichasWeb').find({ guildId }, { projection: { userId: 1, regiao: 1 } }).toArray(),
    db.collection('contas').find({ mapaOculto: true }, { projection: { userId: 1 } }).toArray(),
  ]);
  const escondidos = new Set(ocultos.map((c) => c.userId));
  const regiaoFicha = new Map(fichas.map((f) => [f.userId, f.regiao]));
  const eu = docs.find((d) => d.userId === quem);
  const minhaFaccao = faccaoDaPatente(eu?.estado?.patente);

  // canal do Discord → "regiao/canal"
  const canalChave = new Map();
  for (const r of mapa?.regioes ?? []) for (const c of r.canais ?? []) canalChave.set(c.canalId, `${r.chave}/${c.chave}`);

  const territorios = {};
  for (const t of M.territorios) territorios[t.chave] = { dono: donoDe(t.inicio) };
  for (const t of terrs) if (territorios[t.chave]) territorios[t.chave].dono = donoDe(t.pontos);
  for (const d of disputas) if (territorios[d.lugar]) Object.assign(territorios[d.lugar], { disputa: { atacante: d.atacante, defensor: d.defensor ?? null, fim: d.fim } });

  const marcados = [], viagens = [];
  for (const d of docs) {
    if (escondidos.has(d.userId) && d.userId !== quem) continue;
    const nome = [d.nome, d.sobrenome].filter(Boolean).join(' ') || 'Marcado';
    const base = { id: d.userId, nome, img: d.imagem?.hash ?? null, cor: /^#[0-9a-f]{6}$/i.test(d.cor ?? '') ? d.cor : null, eu: d.userId === quem || undefined };
    const v = d.estado?.viagem;
    if (v?.chega && new Date(v.chega) > agora && v.de && v.para) {
      viagens.push({ ...base, de: v.de, para: v.para, modo: v.modo ?? null, sai: v.sai, chega: v.chega, rota: rota(v.de, v.para) });
      continue;
    }
    // sem viagem gravada, o Marcado está na morada (igual ao ondeEstaDoc do bot)
    const regiao = d.estado?.local || REGIAO_DA_MORADA[d.estado?.morada] || REGIAO_DA_MORADA[regiaoFicha.get(d.userId)] || null;
    if (!regiao) continue;
    // último canal de RP onde escreveu (o bot grava em estado.ultimoCanal): põe o retrato no lugar exato
    const uc = d.estado?.ultimoCanal; let canal;
    if (uc?.em && agora - new Date(uc.em) < CANAL_VALE) { const ch = uc.regiao && uc.canal ? `${uc.regiao}/${uc.canal}` : canalChave.get(uc.canalId); if (ch?.startsWith(`${regiao}/`)) canal = ch.slice(regiao.length + 1); }
    marcados.push({ ...base, regiao, canal });
  }

  const criaturas = aparicoes.map((a) => {
    const chave = canalChave.get(a.canalId);
    if (!chave) return null;
    const [regiao, canal] = chave.split('/');
    return { regiao, canal, especie: a.especie, rank: a.rank, status: a.status, foge: a.foge, grupo: a.grupo?.length ?? 0 };
  }).filter(Boolean);

  return {
    agora: agora.toISOString(), noite: noiteEm(agora), inverno: invernoEm(agora, mundo), dia: diaDeClima(agora),
    faccao: minhaFaccao, oculto: escondidos.has(quem), guildId,
    canais: Object.fromEntries([...canalChave].map(([id, chave]) => [chave, id])),
    clima: climaDaSemana(guildId, agora, mundo?.climaTrocas ?? []),
    territorios, marcados, viagens, criaturas,
  };
}

/** Mundo de exemplo (sem banco, ou na prévia): números inventados, avisado na tela. */
export function retratoExemplo(agora = new Date()) {
  const nomes = ['Lúx Zogratis', 'Mira Vale', 'Corvo', 'Aster Kira', 'Nero', 'Ilsa Faust', 'Bram', 'Tessa Roux', 'Dimas', 'Yara', 'Otto Licht', 'Sel', 'Kael', 'Vera', 'Hugo Pápi', 'Lena', 'Rune', 'Isolde', 'Tibério', 'Ana Cris', 'Fausto', 'Iris', 'Joel', 'Marta'];
  const cores = ['#ff3b2e', '#d9b56a', '#7fd6e3', '#b48cff', '#7bd389', '#ff8c42', '#e7dfcc'];
  const regs = ['coroa', 'coroa', 'coroa', 'coroa', 'lapidario', 'lapidario', 'lapidario', 'veios', 'veios', 'veios', 'veios', 'veios', 'fosso', 'fosso', 'fronteira', 'fronteira', 'fronteira', 'lapidario', 'coroa', 'veios'];
  const r = rngSemente('exemplo');
  const CANAIS_EX = { 0: 'palacio', 1: 'palacio', 4: 'jalecos', 7: 'vilarejos', 8: 'vilarejos', 9: 'poco', 14: 'encruzilhada' };
  const marcados = regs.map((g, i) => ({ id: `ex${i}`, nome: nomes[i], img: null, cor: cores[i % cores.length], regiao: g, canal: CANAIS_EX[i] }));
  const min = 60_000;
  const viagens = [
    { id: 'exv1', nome: nomes[20], img: null, cor: '#7fd6e3', de: 'coroa', para: 'veios', modo: 'trilho', sai: new Date(agora - 6 * min), chega: new Date(+agora + 14 * min) },
    { id: 'exv2', nome: nomes[21], img: null, cor: '#ff3b2e', de: 'fronteira', para: 'coroa', modo: 'montaria', sai: new Date(agora - 20 * min), chega: new Date(+agora + 20 * min) },
    { id: 'exv3', nome: nomes[22], img: null, cor: '#d9b56a', de: 'veios', para: 'fosso', modo: 'a-pe', sai: new Date(agora - 3 * min), chega: new Date(+agora + 7 * min) },
  ].map((v) => ({ ...v, rota: rota(v.de, v.para) }));
  const territorios = {};
  for (const t of M.territorios) territorios[t.chave] = { dono: donoDe(t.inicio) };
  territorios['veios/vilarejos'] = { dono: 'veio', disputa: { atacante: 'generais', defensor: 'veio', fim: new Date(+agora + 30 * HORA) } };
  territorios['fronteira/ruinas'] = { dono: 'cacadores' };
  return {
    exemplo: true, agora: agora.toISOString(), noite: noiteEm(agora), inverno: invernoEm(agora), dia: diaDeClima(agora), faccao: null, oculto: false,
    clima: climaDaSemana('exemplo', agora, [{ regiao: 'veios', dia: diaDeClima(agora), chave: 'fuligem' }, { regiao: 'fronteira', dia: diaDeClima(agora), chave: 'nevoa' }, { regiao: 'lapidario', dia: diaDeClima(agora), chave: 'po' }]),
    territorios, marcados, viagens,
    criaturas: [
      { regiao: 'fronteira', canal: 'mata', especie: 'Lobo de Cinza', rank: 'C', status: 'aparecida', foge: new Date(+agora + 22 * min), grupo: 0 },
      { regiao: 'veios', canal: 'minas', especie: 'Rato de Veio', rank: 'D', status: 'enfrentada', foge: new Date(+agora + 80 * min), grupo: 2 },
    ],
    _r: r(),
  };
}
