# 06. DOM, eventos e acessibilidade

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **querySelector, createElement, textContent, addEventListener, bubbling, delegation, preventDefault, formulários, ARIA**.

## Conceitos e vocabulário

- **querySelector** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **createElement** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **textContent** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **addEventListener** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **bubbling** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **delegation** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **preventDefault** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **formulários** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **ARIA** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

Use textContent para dados não confiáveis em vez de innerHTML; delegação de eventos ajuda com elementos criados dinamicamente.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
const botao = document.querySelector("#adicionar");
botao?.addEventListener("click", () => {
  const item = document.createElement("li");
  item.textContent = "Novo item";
  document.querySelector("#lista")?.append(item);
});
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Crie uma lista de tarefas com teclado, validação e persistência.

Consulte `../../exercicios/` para desafios graduados, e `../../solucoes/` somente depois de tentar resolvê-los.

## Perguntas para revisão

- Qual problema este recurso resolve?
- Que alternativas existem e quando cada uma é preferível?
- Quais erros são mais frequentes?
- Como provar o comportamento com testes automatizados?

## Referências oficiais

- [MDN JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
- [ECMAScript](https://tc39.es/ecma262/)
- [Node.js](https://nodejs.org/en/learn)
