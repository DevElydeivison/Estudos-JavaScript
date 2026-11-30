// Solução de referência — intermediario — Validar identificador
// Compare sua abordagem; há outras soluções válidas.
function resolver(s) { return typeof s === "string" && /^[a-zA-Z0-9_-]{1,20}$/.test(s); }
// Demonstração: resolver("usuario_1") // true
