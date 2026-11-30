// Módulo 06: DOM, eventos e acessibilidade
const botao = document.querySelector("#adicionar");
botao?.addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = "Novo item";
  document.querySelector("#lista")?.append(item);
});
