// Solução de referência — intermediario — Verificar paridade
// Compare sua abordagem; há outras soluções válidas.
function resolver(n) { if(!Number.isInteger(n)) throw new TypeError("Inteiro obrigatório"); return n%2===0; }
// Demonstração: resolver(4) // true
