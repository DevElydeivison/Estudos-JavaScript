// Módulo 03: Funções, escopo e closures
function criarContador(inicial = 0) {
  let valor = inicial;
  return () => ++valor;
}
const proximo = criarContador(3);
console.log(proximo(), proximo());
