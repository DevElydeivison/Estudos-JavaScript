// Solução de referência — intermediario — Verificar resposta HTTP
// Compare sua abordagem; há outras soluções válidas.
function resolver(resposta) { if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`); return resposta; }
// Demonstração: resolver({ok:true,status:200}) // objeto
