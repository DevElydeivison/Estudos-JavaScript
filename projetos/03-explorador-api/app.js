const botao = document.querySelector('#carregar');
const status = document.querySelector('#status');
const lista = document.querySelector('#usuarios');
botao.addEventListener('click', async () => {
  botao.disabled = true; status.textContent = 'Carregando...'; lista.replaceChildren();
  try {
    const resposta = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    const usuarios = await resposta.json();
    for (const usuario of usuarios) {
      const item = document.createElement('li'); item.textContent = `${usuario.name} — ${usuario.email}`; lista.append(item);
    }
    status.textContent = `${usuarios.length} usuários encontrados.`;
  } catch (erro) { status.textContent = `Não foi possível carregar: ${erro.message}`; }
  finally { botao.disabled = false; }
});
