// Solução de referência — intermediario — Esperar duração
// Compare sua abordagem; há outras soluções válidas.
function resolver(ms) { if (!Number.isFinite(ms)||ms<0) throw new RangeError("Tempo inválido"); return new Promise(r=>setTimeout(r,ms)); }
// Demonstração: await resolver(10) // undefined
