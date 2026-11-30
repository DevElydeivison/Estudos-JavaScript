# 02. Operadores e fluxo de controle

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **aritméticos, lógicos, curto-circuito, ??, ?., if/else, switch, for, while, break, continue**.

## Conceitos e vocabulário

- **aritméticos** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **lógicos** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **curto-circuito** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **??** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **?.** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **if/else** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **switch** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **for** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **while** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **break** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **continue** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

O operador ?? só utiliza o valor alternativo quando o operando é null ou undefined; || também considera 0 e string vazia.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
const notas = [7, 9, 5];
for (const nota of notas) {
  if (nota >= 7) console.log("Aprovado");
  else console.log("Revisar");
}
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Implemente um verificador de ano bissexto e uma tabuada.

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
