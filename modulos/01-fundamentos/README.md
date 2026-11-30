# 01. Valores, variáveis e tipos

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **let, const, escopo léxico, tipos primitivos, typeof, coerção, igualdade estrita, template strings**.

## Conceitos e vocabulário

- **let** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **const** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **escopo léxico** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **tipos primitivos** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **typeof** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **coerção** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **igualdade estrita** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **template strings** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

A coerção implícita pode produzir resultados inesperados. Prefira === e conversões explícitas como Number(valor).

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
const nome = "Ada";
let pontos = 10;
const mensagem = `${nome}: ${pontos}`;
console.log(mensagem, typeof pontos, 0 === false);
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Crie um conversor de temperatura; valide entradas não numéricas.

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
