# 04. Arrays, objetos e estruturas

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **map, filter, reduce, find, some, every, destructuring, spread, Object.entries, Map, Set, cópias rasas**.

## Conceitos e vocabulário

- **map** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **filter** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **reduce** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **find** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **some** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **every** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **destructuring** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **spread** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Object.entries** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Map** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Set** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **cópias rasas** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

map transforma elementos; filter seleciona; reduce agrega. Spread em objetos e arrays cria cópia rasa, não cópia profunda.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
const itens = [{nome:"A",preco:10},{nome:"B",preco:20}];
const total = itens.reduce((soma, item) => soma + item.preco, 0);
console.log(total);
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Implemente carrinho com descontos e agrupamento por categoria.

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
