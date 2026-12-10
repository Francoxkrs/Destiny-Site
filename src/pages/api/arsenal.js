// POST { acao: 'equipar', itemId, espaco? } | { acao: 'tirar', espaco } → mexe no equipamento do bot (coleção `itens`).
// Mesma regra do `/inventario equipar` e `/inventario desequipar`: vale no site e no Discord.
import { equiparItem, desequiparEspaco } from '../../lib/arsenal.js';
import { env } from '../../lib/env.js';
import { json, preparar } from './altar/_comum.js';
export const prerender = false;

export async function POST(ctx) {
  const p = await preparar(ctx, true);
  if (p.erro) return p.erro;
  let corpo;
  try { corpo = await ctx.request.json(); } catch { return json(400, { erro: 'Pedido inválido.' }); }
  const quem = { guildId: env.guildId, userId: p.s.id };
  try {
    const acao = String(corpo?.acao ?? '');
    const espaco = corpo?.espaco ? String(corpo.espaco).slice(0, 20) : null;
    const r = acao === 'equipar' ? await equiparItem(p.db, quem, String(corpo?.itemId ?? '').slice(0, 24), espaco)
      : acao === 'tirar' && espaco ? await desequiparEspaco(p.db, quem, espaco)
        : { ok: false, status: 400, erro: 'Pedido inválido.' };
    return r.ok ? json(200, { msg: r.msg }) : json(r.status, { erro: r.erro });
  } catch (e) {
    console.error('arsenal:', e?.message ?? e);
    return json(500, { erro: 'Não consegui trocar agora. Tente de novo.' });
  }
}
