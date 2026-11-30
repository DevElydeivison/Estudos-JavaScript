// Módulo 12: JavaScript avançado e desempenho
function debounce(fn, atraso) {
  let temporizador;
  return (...args) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => fn(...args), atraso);
  };
}
console.log(typeof debounce);
