// Junta o esboço (coordenadas) com o cânone do bot e escreve src/data/mapa-vivo.js do site.
// Uso: node exportar.mjs <esboco.json> <bot-build-dir> <saida.js>
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const [, , esbocoPath, botDir, saida] = process.argv;
const imp = (p) => import(pathToFileURL(path.join(botDir, p)).href);
const esb = JSON.parse(fs.readFileSync(esbocoPath, 'utf8'));
const ter = await imp('functions/canon/territorio.js');
const cli = await imp('functions/canon/clima.js');
const via = await imp('functions/canon/viagem.js');
const mis = await imp('functions/canon/missoes.js');
const can = await imp('functions/mapa/canais.js');
const canalDe = new Map(can.REGIOES_RP.flatMap(r => r.canais.map(c => [`${r.chave}|${c.nome}`, c])));
const semCanal = [];
const comCanal = ({ so_faccao, ...l }) => { const c = canalDe.get(`${l.regiao}|${l.nome}`); if (!c) semCanal.push(`${l.regiao}|${l.nome}`); return { ...l, canal: c?.chave ?? null, emoji: c?.emoji, texto: c?.descricao, faccao: c?.faccao, perigo: c?.perigo, forum: (c?.lugares?.length ?? 0) > 0 || undefined }; };
const dados = {
  versao: 1, semente: esb.semente, largura: esb.largura, altura: esb.altura,
  regioes: esb.regioes, lugares: esb.lugares.map(comCanal), fosso: esb.fosso.map(comCanal), estradas: esb.estradas,
  territorios: ter.TERRITORIOS.map(t => ({ chave: t.chave, regiao: t.regiao, canal: t.canal, lugar: t.lugar ?? null, nome: t.nome, trancado: !!t.trancado, inicio: ter.pontosIniciais(t.chave) })),
  faccoes: ter.INFO_FACCAO, dominio: ter.DOMINIO,
  patentes: { generais: mis.LADOS.generais.patentes, veio: mis.LADOS.veio.patentes },
  climas: Object.fromEntries(Object.values(cli.CLIMAS).map(c => [c.chave, { nome: c.nome, efeito: c.efeito, narra: c.narra }])),
  pesosClima: cli.PESOS_CLIMA, viradaClima: cli.VIRADA_H,
  nomeRegiao: via.NOME_REGIAO,
  estradasBot: via.ESTRADAS, modos: via.MODOS.map(m => ({ chave: m.chave, nome: m.nome, minutos: m.minutos })),
};
if (semCanal.length) console.warn('sem canal no bot:', semCanal);
fs.writeFileSync(saida, `// Gerado por mapa-gen/exportar.mjs (esboço ${esb.semente} + cânone do bot). Não editar à mão:\n// as coordenadas vêm do esboço aprovado e o resto do bot (territórios, clima, estradas, patentes).\nexport const mapaVivo = ${JSON.stringify(dados)};\n`);
console.log('ok', dados.lugares.length, dados.fosso.length, dados.territorios.length, 'bytes', fs.statSync(saida).size);
