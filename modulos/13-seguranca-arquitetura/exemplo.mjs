// Evite interpolar texto de terceiros como HTML. Use textContent no DOM.
function escaparHTML(texto) {
  const mapa = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(texto).replace(/[&<>"']/g, caractere => mapa[caractere]);
}
console.log(escaparHTML('<script>alert("x")</script>'));
