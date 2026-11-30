const chave = 'estudos-js-tarefas';
const lista = document.querySelector('#lista');
const form = document.querySelector('#form');
let tarefas;
try { tarefas = JSON.parse(localStorage.getItem(chave) ?? '[]'); if (!Array.isArray(tarefas)) tarefas = []; }
catch { tarefas = []; }
function salvar() { localStorage.setItem(chave, JSON.stringify(tarefas)); }
function renderizar() {
  lista.replaceChildren();
  for (const tarefa of tarefas) {
    const li = document.createElement('li');
    const marcar = document.createElement('input'); marcar.type = 'checkbox'; marcar.checked = tarefa.feita;
    marcar.setAttribute('aria-label', `Concluir ${tarefa.texto}`);
    marcar.addEventListener('change', () => { tarefa.feita = marcar.checked; salvar(); renderizar(); });
    const texto = document.createElement('span'); texto.textContent = tarefa.texto;
    if (tarefa.feita) texto.style.textDecoration = 'line-through';
    const remover = document.createElement('button'); remover.textContent = 'Remover';
    remover.addEventListener('click', () => { tarefas = tarefas.filter(t => t.id !== tarefa.id); salvar(); renderizar(); });
    li.append(marcar, texto, remover); lista.append(li);
  }
}
form.addEventListener('submit', evento => {
  evento.preventDefault(); const campo = document.querySelector('#tarefa'); const texto = campo.value.trim();
  if (!texto) return;
  tarefas.push({ id: crypto.randomUUID(), texto, feita: false }); salvar(); renderizar(); form.reset(); campo.focus();
});
renderizar();
