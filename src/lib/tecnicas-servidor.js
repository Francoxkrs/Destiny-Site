/**
 * Quantos Marcados do servidor dominam cada Técnica de Mana (lido de fichasWeb.tecnicas).
 * Fica em memória por 10 minutos para não pesar no banco a cada visita.
 */
import { banco } from './db.js';
import { env } from './env.js';

let cache = { em: 0, dados: null };

/** @returns {Promise<{ porTecnica: Record<string, number>, marcados: number } | null>} */
export async function tecnicasDoServidor() {
  if (cache.dados && Date.now() - cache.em < 10 * 60 * 1000) return cache.dados;
  try {
    const db = await banco();
    if (!db) return null;
    const col = db.collection('fichasWeb');
    const [linhas, marcados] = await Promise.all([
      col.aggregate([
        { $match: { guildId: env.guildId, tecnicas: { $exists: true, $ne: [] } } },
        { $unwind: '$tecnicas' },
        { $group: { _id: '$tecnicas', n: { $sum: 1 } } },
      ]).toArray(),
      col.countDocuments({ guildId: env.guildId }),
    ]);
    const porTecnica = Object.fromEntries(linhas.map((l) => [String(l._id), l.n]));
    cache = { em: Date.now(), dados: { porTecnica, marcados } };
    return cache.dados;
  } catch {
    return null;
  }
}
