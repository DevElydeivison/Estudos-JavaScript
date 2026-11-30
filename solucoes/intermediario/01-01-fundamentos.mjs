// Solução de referência — intermediario — Converter Celsius em Fahrenheit
// Compare sua abordagem; há outras soluções válidas.
function resolver(c) { if (!Number.isFinite(c)) throw new TypeError("Temperatura inválida"); return c * 9 / 5 + 32; }
// Demonstração: resolver(0) // 32
