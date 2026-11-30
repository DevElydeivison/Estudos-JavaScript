# 07. Event loop e programação assíncrona

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **call stack, microtasks, tasks, Promise, then, catch, finally, async/await, Promise.all, AbortController**.

## Conceitos e vocabulário

- **call stack** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **microtasks** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **tasks** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Promise** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **then** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **catch** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **finally** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **async/await** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Promise.all** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **AbortController** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

async sempre retorna uma Promise. Promise.all rejeita quando uma das Promises rejeita; Promise.allSettled registra todos os resultados.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
const esperar = ms => new Promise(resolve => setTimeout(resolve, ms));
async function executar() {
  await esperar(10);
  return "Concluído";
}
executar().then(console.log).catch(console.error);
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Implemente requisições concorrentes com tratamento de falhas e timeout.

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
