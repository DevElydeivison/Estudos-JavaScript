# 12. JavaScript avançado e desempenho

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **iterators, generators, symbols, descriptors, Proxy, Reflect, WeakMap, imutabilidade, garbage collection, profiling, debounce**.

## Conceitos e vocabulário

- **iterators** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **generators** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **symbols** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **descriptors** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Proxy** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Reflect** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **WeakMap** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **imutabilidade** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **garbage collection** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **profiling** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **debounce** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

WeakMap mantém chaves-objeto fracamente referenciadas; debounce limita chamadas em eventos frequentes, mas não substitui otimização baseada em medições.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
function debounce(fn, atraso) {
  let temporizador;
  return (...args) => {
    clearTimeout(temporizador);
    temporizador = setTimeout(() => fn(...args), atraso);
  };
}
console.log(typeof debounce);
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Implemente cache com TTL, debounce e um gerador paginado.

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
