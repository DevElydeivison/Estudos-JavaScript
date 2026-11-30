// Módulo 07: Event loop e programação assíncrona
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));
async function executar() {
  await esperar(10);
  return "Concluído";
}
executar().then(console.log).catch(console.error);
