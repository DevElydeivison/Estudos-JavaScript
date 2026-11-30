// Solução de referência — intermediario — Divisão segura
// Compare sua abordagem; há outras soluções válidas.
function resolver(a,b) { if(b===0) throw new RangeError("Divisão por zero"); return a/b; }
// Demonstração: resolver(10,2) // 5
