// Solução de referência — intermediario — Somar preços
// Compare sua abordagem; há outras soluções válidas.
function resolver(itens) { return itens.reduce((s,i)=>s+i.preco,0); }
// Demonstração: resolver([{preco:2},{preco:3}]) // 5
