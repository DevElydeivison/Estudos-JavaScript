// Módulo 08: Fetch, HTTP e APIs REST
async function obterUsuario(id) {
  const resposta = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
  if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
  return resposta.json();
}
console.log(typeof obterUsuario);
