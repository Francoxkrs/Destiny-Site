/**
 * Arsenal do Marcado (2026-12-07): o equipamento do bot na /ficha.
 * Lê e grava a MESMA coleção do bot (`itens`: { guildId, donoId, tipo, qualidade, espaco, engastes, ressonancia, ... }),
 * então equipar aqui ou no `/inventario equipar` dá no mesmo. As regras copiam o bot
 * (functions/canon/economia.ts: ESPACOS, QUALIDADE, ENGASTES, CRISTAIS_ENGASTE, ENCANTAMENTOS, RESSONANCIA;
 * functions/inventario/servico.ts: equipar/desequipar). Se o bot mudar esses números, mude aqui também.
 */

export const ESPACOS = [
  { chave: 'arma', nome: 'Arma principal', aceita: ['Arma'], k: '剣', lado: 'esq' },
  { chave: 'arma2', nome: 'Arma secundária', aceita: ['Arma'], k: '刃', lado: 'esq' },
  { chave: 'armadura', nome: 'Armadura', aceita: ['Armadura'], k: '鎧', lado: 'esq' },
  { chave: 'catalisador', nome: 'Catalisador', aceita: ['Catalisador'], k: '杖', lado: 'dir' },
  { chave: 'ferramenta', nome: 'Ferramenta', aceita: ['Ferramenta'], k: '具', lado: 'dir' },
  { chave: 'protese', nome: 'Prótese', aceita: ['Prótese'], k: '義', lado: 'dir' },
];
export const TIPOS_EQUIPAVEIS = [...new Set(ESPACOS.flatMap((e) => e.aceita))];

export const QUALIDADES = ['Comum', 'Incomum', 'Rara', 'Épica', 'Obra-Prima'];
export const QUALIDADE = {
  Comum: { bonus: 0, encantamentos: 0 },
  Incomum: { bonus: 0.5, encantamentos: 1 },
  Rara: { bonus: 1, encantamentos: 1 },
  'Épica': { bonus: 1.5, encantamentos: 2 },
  'Obra-Prima': { bonus: 2, encantamentos: 3 },
};
export const ENGASTES = { Comum: 0, Incomum: 0, Rara: 1, 'Épica': 2, 'Obra-Prima': 3 };
export const CRISTAIS = {
  'cristal-branco': { nome: 'Cristal Branco', cor: 'branco', efeito: '+0,5 Acréscimo no atributo do item' },
  'cristal-negro': { nome: 'Cristal Negro', cor: 'negro', efeito: '+1 Acréscimo no atributo do item, com Corrupção por cena' },
  'cristal-dourado': { nome: 'Cristal Dourado', cor: 'dourado', efeito: 'Uma propriedade única, escrita com a Staff' },
};
export const ENCANTAMENTOS = {
  Afiado: '+0,5 Acréscimo extra de Força com a arma',
  Leve: '+0,5 Acréscimo de Velocidade ao usar',
  Condutor: '+0,5 Acréscimo nos feitiços lançados através dele',
  'Reservatório': 'Guarda 50 de Mana (100 num Épico) que o dono usa como sua',
  'Rúnico': 'Guarda um feitiço do dono, solto sem gastar a ação principal, 1 vez por cena',
  Resguardo: '+0,5 de Resistência contra magia',
  Vital: 'Uma vez por cena, cura um Ferimento I do dono',
};
export const RESSONANCIA = [
  { nivel: 1, nome: 'Vínculo', missoes: 3 },
  { nivel: 2, nome: 'Nome', missoes: 8 },
  { nivel: 3, nome: 'Despertar', missoes: 15 },
];
const ATRIBUTO = { forca: 'Força', velocidade: 'Velocidade', resistencia: 'Resistência', feitico: 'Feitiços', oficio: 'Ofício' };

/** Item do banco → o que a tela mostra (sem histórico inteiro nem campos internos). */
export function vistaItem(it) {
  const q = QUALIDADE[it.qualidade] ? it.qualidade : 'Comum';
  const vagas = ENGASTES[q] ?? 0;
  const missoes = it.ressonancia?.missoes ?? 0;
  const nivel = it.ressonante ? RESSONANCIA.filter((r) => missoes >= r.missoes).length : 0;
  const proximo = it.ressonante ? RESSONANCIA.find((r) => missoes < r.missoes) ?? null : null;
  return {
    id: String(it._id),
    nome: it.ressonancia?.nome || it.nome,
    nomeBase: it.nome,
    tipo: it.tipo,
    qualidade: q,
    qi: QUALIDADES.indexOf(q),
    atributo: ATRIBUTO[it.atributo] ?? null,
    bonus: QUALIDADE[q].bonus + (it.assinatura ? 1 : 0),
    espaco: it.espaco ?? null,
    encantamentos: (it.encantamentos ?? []).map((n) => ({ nome: n, efeito: ENCANTAMENTOS[n] ?? 'Encantamento próprio, escrito com a Staff' })),
    encantMax: QUALIDADE[q].encantamentos,
    engastes: Array.from({ length: Math.max(vagas, (it.engastes ?? []).length) }, (_, i) => {
      const c = it.engastes?.[i];
      return c ? { ...(CRISTAIS[c] ?? { nome: c, cor: 'branco', efeito: '' }) } : null;
    }),
    traco: it.traco ?? null,
    rachado: Boolean(it.rachado),
    assinatura: Boolean(it.assinatura),
    reliquia: Boolean(it.reliquia),
    ressonancia: it.ressonante ? { nivel, missoes, nome: RESSONANCIA[nivel - 1]?.nome ?? null, proximo: proximo ? { nome: proximo.nome, missoes: proximo.missoes } : null, desperto: Boolean(it.ressonancia?.desperto) } : null,
    feitoPor: it.feitoPor ?? null,
    material: it.material ?? null,
  };
}

/** O arsenal da conta: o que está em cada espaço e o que pode entrar (mochila, sem os guardados em terras). */
export async function arsenalDaConta(db, { guildId, userId }) {
  const itens = await db.collection('itens')
    .find({ guildId, donoId: userId, guardado: null, tipo: { $in: TIPOS_EQUIPAVEIS } }, { projection: { historico: 0 } })
    .sort({ qualidade: 1, nome: 1 }).limit(200).toArray();
  return montar(itens.map(vistaItem));
}

export function montar(lista) {
  const espacos = ESPACOS.map((e) => ({ ...e, item: lista.find((i) => i.espaco === e.chave) ?? null }));
  const mochila = lista.filter((i) => !i.espaco).sort((a, b) => b.qi - a.qi || a.nome.localeCompare(b.nome, 'pt-BR'));
  const ressonante = lista.find((i) => i.ressonancia) ?? null;
  const bonus = espacos.reduce((s, e) => s + (e.item && !e.item.rachado ? e.item.bonus : 0), 0);
  return { espacos, mochila, ressonante, bonus, vazio: lista.length === 0 };
}

/** Equipa um item da mochila num espaço (ou no primeiro livre que aceita). O ocupante volta para a mochila. Igual ao bot. */
export async function equiparItem(db, { guildId, userId }, itemId, espaco) {
  const col = db.collection('itens');
  const { ObjectId } = await import('mongodb');
  if (!/^[a-f0-9]{24}$/.test(itemId)) return { ok: false, status: 400, erro: 'Item inválido.' };
  const it = await col.findOne({ _id: new ObjectId(itemId), guildId, donoId: userId, guardado: null });
  if (!it) return { ok: false, status: 404, erro: 'Esse item não está na sua mochila.' };
  const possiveis = ESPACOS.filter((e) => e.aceita.includes(it.tipo));
  if (!possiveis.length) return { ok: false, status: 400, erro: `${it.nome} não se equipa.` };
  const ocupados = await col.find({ guildId, donoId: userId, espaco: { $in: possiveis.map((e) => e.chave) } }, { projection: { espaco: 1, nome: 1 } }).toArray();
  const alvo = espaco ? possiveis.find((e) => e.chave === espaco) : possiveis.find((e) => !ocupados.some((o) => o.espaco === e.chave)) ?? possiveis[0];
  if (!alvo) return { ok: false, status: 400, erro: `${it.nome} não vai nesse espaço.` };
  if (it.espaco === alvo.chave) return { ok: true, msg: `${it.nome} já está em ${alvo.nome}.` };
  const ocupante = ocupados.find((o) => o.espaco === alvo.chave);
  if (ocupante) await col.updateOne({ _id: ocupante._id }, { $set: { espaco: null } });
  await col.updateOne({ _id: it._id, donoId: userId }, { $set: { espaco: alvo.chave } });
  return { ok: true, msg: `${it.nome} equipado em ${alvo.nome}${ocupante ? ` (${ocupante.nome} voltou para a mochila)` : ''}.` };
}

export async function desequiparEspaco(db, { guildId, userId }, espaco) {
  if (!ESPACOS.some((e) => e.chave === espaco)) return { ok: false, status: 400, erro: 'Espaço inválido.' };
  const r = await db.collection('itens').findOneAndUpdate({ guildId, donoId: userId, espaco }, { $set: { espaco: null } });
  const doc = r?.value !== undefined ? r.value : r;
  return doc ? { ok: true, msg: `${doc.nome} voltou para a mochila.` } : { ok: false, status: 404, erro: 'Não tem nada nesse espaço.' };
}

/** Arsenal de exemplo, para quem ainda não entrou ver como fica. */
export const ARSENAL_EXEMPLO = montar([
  { _id: 'e1', nome: 'Lâmina de Ferro Estelar', tipo: 'Arma', qualidade: 'Épica', atributo: 'forca', espaco: 'arma', encantamentos: ['Afiado', 'Condutor'], engastes: ['cristal-branco'], ressonante: true, ressonancia: { missoes: 9, nome: 'Véspera' }, material: 'Ferro Estelar', feitoPor: 'Forja do Lapidário' },
  { _id: 'e2', nome: 'Adaga', tipo: 'Arma', qualidade: 'Incomum', atributo: 'velocidade', espaco: 'arma2', encantamentos: ['Leve'] },
  { _id: 'e3', nome: 'Cota de Malha', tipo: 'Armadura', qualidade: 'Rara', atributo: 'resistencia', espaco: 'armadura', encantamentos: ['Resguardo'], engastes: [] },
  { _id: 'e4', nome: 'Anel Catalisador', tipo: 'Catalisador', qualidade: 'Rara', atributo: 'feitico', espaco: 'catalisador', encantamentos: ['Reservatório'], engastes: ['cristal-negro'] },
  { _id: 'e5', nome: 'Lanterna de Quartzo', tipo: 'Ferramenta', qualidade: 'Comum', atributo: 'oficio', espaco: null },
  { _id: 'e6', nome: 'Machado', tipo: 'Arma', qualidade: 'Comum', atributo: 'forca', espaco: null },
].map(vistaItem));
