// Leva a arte nova (mapa-final2.mjs com SITE=1) para src/data/mapa-vivo.js:
// contornos das regiões = divisas da arte; estradas = rotas traçadas pelo relevo.
// Uso: node scripts/mapa-vivo/arte-para-dados.mjs <site-dados.json> <rotas-terreno.json>
import fs from 'node:fs';
const [, , dadosPath, rotasPath] = process.argv;
const alvo = new URL('../../src/data/mapa-vivo.js', import.meta.url);
const texto = fs.readFileSync(alvo, 'utf8');
const ini = texto.indexOf('export const mapaVivo = ') + 'export const mapaVivo = '.length;
const M = JSON.parse(texto.slice(ini, texto.lastIndexOf(';')));
const art = JSON.parse(fs.readFileSync(dadosPath, 'utf8'));
const rotas = JSON.parse(fs.readFileSync(rotasPath, 'utf8'));
for (const r of M.regioes) if (art.divisas[r.chave]) r.contorno = art.divisas[r.chave];
const LIGA = { 'Avenida de Cristal': ['coroa', 'lapidario'], 'Estrada das Chaminés': ['lapidario', 'veios'], 'Estrada Cinzenta': ['veios', 'fronteira'], 'Estrada Real': ['coroa', 'fronteira'] };
const NOME = { 'Estrada Real': 'Estrada Real da Fronteira' };
M.estradas = rotas.map((r) => ({ de: LIGA[r.nome]?.[0] ?? null, para: LIGA[r.nome]?.[1] ?? null, nome: NOME[r.nome] ?? r.nome, trilho: !!r.trilho, pontos: r.pontos }));
M.arte = { versao: 5, cidades: art.cidades, porto: art.porto };
fs.writeFileSync(alvo, texto.slice(0, ini) + JSON.stringify(M) + ';\n');
console.log('ok', M.regioes.length, 'regiões,', M.estradas.length, 'estradas');
