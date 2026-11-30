import { readFile, writeFile } from 'node:fs/promises';
const arquivo = new URL('./dados.json', import.meta.url);
async function carregar() {
  try { return JSON.parse(await readFile(arquivo, 'utf8')); }
  catch (erro) { if (erro.code === 'ENOENT') return []; throw erro; }
}
function registrar(itens, descricao, valor) {
  if (typeof descricao !== 'string' || !descricao.trim() || !Number.isFinite(valor) || valor === 0) throw new TypeError('Lançamento inválido');
  return [...itens, { descricao: descricao.trim(), valor, criadoEm: new Date().toISOString() }];
}
const itens = registrar(await carregar(), 'Exemplo de receita', 100);
await writeFile(arquivo, JSON.stringify(itens, null, 2));
console.log('Saldo:', itens.reduce((soma, item) => soma + item.valor, 0));
