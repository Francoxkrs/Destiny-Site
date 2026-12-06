import { lerSessao, mesmaOrigem } from '../../lib/sessao.js';
import { banco } from '../../lib/db.js';
import { env } from '../../lib/env.js';
import { retrato, retratoExemplo } from '../../lib/mapa-vivo.js';
export const prerender = false;

const json = (corpo, status = 200) => new Response(JSON.stringify(corpo), { status, headers: { 'content-type': 'application/json', 'cache-control': 'private, no-store' } });

// O mapa vivo pergunta aqui a cada minuto. Sem banco (prévia), devolve um mundo de exemplo avisado na tela.
export async function GET({ cookies }) {
  const s = lerSessao(cookies);
  const db = await banco().catch(() => null);
  if (!db) return json(retratoExemplo());
  if (!s) return json({ erro: 'Entre com o Discord para ver o mapa vivo.' }, 401);
  try {
    return json(await retrato(db, env.guildId, s.id));
  } catch (e) {
    console.error('[mapa-vivo]', e);
    return json({ erro: 'O mapa não respondeu agora. Tente de novo em instantes.' }, 503);
  }
}

// Esconder (ou mostrar) o próprio Marcado no mapa. Só a pessoa decide sobre o dela.
export async function POST({ cookies, request, url }) {
  if (!mesmaOrigem(request, url)) return json({ erro: 'Origem inválida.' }, 403);
  const s = lerSessao(cookies);
  if (!s) return json({ erro: 'Entre com o Discord.' }, 401);
  const db = await banco().catch(() => null);
  if (!db) return json({ erro: 'Sem banco agora.' }, 503);
  const corpo = await request.json().catch(() => ({}));
  const oculto = corpo?.oculto === true;
  await db.collection('contas').updateOne({ userId: s.id }, { $set: { mapaOculto: oculto } }, { upsert: true });
  return json({ ok: true, oculto });
}
