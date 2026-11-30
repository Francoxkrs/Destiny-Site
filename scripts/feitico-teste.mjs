// Escrever feitiço pelo site: validação do pedido, custo e tipo da imagem (sem banco). npm run feitico:teste
import { validarPedido } from '../src/lib/feitico.js';
import { avisosDe, blocosDoTexto, custoDe, htmlCorpo, htmlDoTexto, limitesDe, limparCorpo, tipoImagem } from '../src/lib/feitico-regras.js';
import { fichaExemplo } from '../src/lib/ficha.js';

let ok = 0, falhas = 0;
const caso = (nome, fn) => { try { fn(); ok++; } catch (e) { falhas++; console.error(`✗ ${nome}: ${e.message}`); } };
const igual = (a, b) => { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error(`${JSON.stringify(a)} ≠ ${JSON.stringify(b)}`); };
const e = fichaExemplo.escrita;
const base = { nome: ' Lança ', tipo: 'Externalizado', funcao: 'Ataque', efeito: 'x'.repeat(60) };

caso('pedido bom passa e apara', () => { const r = validarPedido(base, e); igual([r.erro, r.dados.nome, r.dados.funcao2], [undefined, 'Lança', null]); });
caso('sem escrita na ficha', () => igual(Boolean(validarPedido(base, undefined).erro), true));
caso('Grimório fechado', () => igual(validarPedido(base, { ...e, pode: false, motivo: 'cheio' }).erro, 'cheio'));
caso('Tipo trancado', () => igual(/exige/.test(validarPedido({ ...base, tipo: 'Conjuração' }, e).erro), true));
caso('Função trancada', () => igual(/Maldição exige/.test(validarPedido({ ...base, funcao: 'Maldição' }, e).erro), true));
caso('Função inventada', () => igual(Boolean(validarPedido({ ...base, funcao: 'Explosão' }, e).erro), true));
caso('duas Funções sem Costurado', () => igual(/Costurado/.test(validarPedido({ ...base, funcao2: 'Defesa' }, e).erro), true));
caso('duas Funções iguais no Costurado', () => igual(/diferentes/.test(validarPedido({ ...base, funcao2: 'Ataque' }, { ...e, costurado: true }).erro), true));
caso('efeito curto', () => igual(/40/.test(validarPedido({ ...base, efeito: 'curto' }, e).erro), true));
caso('efeito longo é cortado em 4.000', () => igual(validarPedido({ ...base, efeito: 'y'.repeat(5000) }, e).dados.efeito.length, 4000));
caso('bot antigo (sem limites.corpo): 1.500 e sem corpo', () => {
  const velho = { ...e, limites: { nome: 60, efeitoMin: 40, efeito: 1500, encantamento: 200, duracao: 80, alcance: 80 } };
  const r = validarPedido({ ...base, efeito: 'y'.repeat(3000), corpo: JSON.stringify({ topicos: [{ titulo: 'A', texto: 'b' }] }) }, velho);
  igual([r.dados.efeito.length, r.dados.corpo], [1500, undefined]);
  igual(limitesDe(velho).corpo, null);
});
caso('corpo chega pelo formulário (JSON) e é limpo', () => {
  const corpo = JSON.stringify({ origem: ' 血槍 ', tags: ['Sangue', 'sangue', '#lança'], topicos: [{ titulo: '', texto: 'texto' }, { titulo: 'x', texto: '  ' }], limitacoes: ['- não faz curva', ''] });
  const r = validarPedido({ ...base, corpo }, e);
  igual(r.dados.corpo, { origem: '血槍', citacao: null, aplicacao: null, tags: ['sangue', 'lança'], topicos: [{ titulo: 'Tópico I', texto: 'texto' }], limitacoes: ['não faz curva'] });
  igual(validarPedido({ ...base, corpo: '{quebrado' }, e).dados.corpo, undefined);
});
caso('teto de 30 mil no total', () => {
  const corpo = JSON.stringify({ topicos: Array.from({ length: 4 }, (_, i) => ({ titulo: `T${i}`, texto: 'z'.repeat(8000) })) });
  igual(/30\.000/.test(validarPedido({ ...base, corpo }, e).erro), true);
});
caso('texto: parágrafos, lista e tabela de Estágio', () => {
  igual(blocosDoTexto('a\nb\n\n- um\n* dois\nEstágio 8: x\nEstágio 7 — y\nTranscendental: z').map((b) => b.tipo), ['p', 'lista', 'estagios']);
  igual(blocosDoTexto('Estágio 8: x\nEstágio 7 — y\nTranscendental: z')[0].linhas.map((l) => l.estagio), [8, 7, 0]);
});
caso('tabela marca a linha de hoje e as de cima', () => {
  const h = htmlDoTexto('Estágio 8: a\nEstágio 6: b\nEstágio 4: c', 5);
  igual([/is-feito"><th scope="row">8º/.test(h), /is-agora"><th scope="row">6º/.test(h), /is-adiante"><th scope="row">4º/.test(h)], [true, true, true]);
});
caso('HTML escapa o texto do jogador', () => {
  const h = htmlCorpo(limparCorpo({ topicos: [{ titulo: '<img src=x onerror=alert(1)>', texto: '<script>x</script>' }], limitacoes: ['"aspas" & <b>'] }));
  igual([h.includes('<script>'), h.includes('<img'), h.includes('&lt;script&gt;'), h.includes('&quot;aspas&quot; &amp; &lt;b&gt;')], [false, false, true, true]);
});
caso('avisos: sem Limitações e tabela que pula', () => {
  const c = limparCorpo({ topicos: [{ titulo: 'A', texto: 'Estágio 8: a\nEstágio 5: b' }] });
  const av = avisosDe({ efeito: 'x'.repeat(300), corpo: c });
  igual([av.length, /Limitações/.test(av[0]), /pula/.test(av[1])], [2, true, true]);
  igual(avisosDe({ efeito: 'x'.repeat(300), corpo: limparCorpo({ topicos: [{ titulo: 'A', texto: 'Estágio 8: a\nEstágio 7: b' }], limitacoes: ['x'] }) }), []);
});
caso('exemplo da ficha tem um feitiço para ler', () => igual(Boolean(fichaExemplo.feiticos[0].texto?.corpo?.topicos?.length), true));
caso('custo: geral + tipo + função, teto 50', () => {
  const c = { base: 100, gerais: [['Elfos', 50]], porTipo: { Externalizado: [['Fluxo', 10]] }, porFuncao: {}, max: 50, instabilidade: false };
  igual(custoDe(c, 'Externalizado', ['Ataque']).custo, 50);
  igual(custoDe({ ...c, gerais: [['Controle', 5]] }, 'Externalizado', ['Ataque']).custo, 85);
  igual(custoDe({ ...c, gerais: [], instabilidade: true }, 'Criação', ['Ataque']).custo, 110);
});
caso('custo do exemplo (110, Controle 5%)', () => igual(custoDe(e.custo, 'Externalizado', ['Ataque']).custo, 105));
caso('imagem pelos bytes', () => {
  igual(tipoImagem(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0, 0, 0, 0, 0, 0, 0, 0])), 'png');
  igual(tipoImagem(Uint8Array.from([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0, 0, 0, 0, 0, 0])), 'gif');
  igual(tipoImagem(Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50])), 'webp');
  igual(tipoImagem(new TextEncoder().encode('<svg onload=alert(1)>')), null);
});
console.log(`${ok} ok, ${falhas} falha(s)`);
if (falhas) process.exit(1);
