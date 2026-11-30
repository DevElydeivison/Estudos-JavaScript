// Solução de referência — intermediario — Classificar nota
// Compare sua abordagem; há outras soluções válidas.
function resolver(n) { if (!Number.isFinite(n)||n<0||n>10) throw new RangeError("Nota inválida"); return n>=7?"aprovado":"reprovado"; }
// Demonstração: resolver(7) // aprovado
