# 03. Funções, escopo e closures

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **declaration, expression, arrow, parâmetros padrão, rest, spread, hoisting, escopo, closure, recursão**.

## Conceitos e vocabulário

- **declaration** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **expression** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **arrow** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **parâmetros padrão** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **rest** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **spread** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **hoisting** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **escopo** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **closure** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **recursão** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

Uma closure preserva acesso ao ambiente léxico de criação da função, mesmo após o retorno da função externa. Arrow functions não possuem this próprio.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
function criarContador(inicial = 0) {
  let valor = inicial;
  return () => ++valor;
}
const proximo = criarContador(3);
console.log(proximo(), proximo());
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Construa uma fábrica de contadores independentes e um fatorial recursivo.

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
