# 11. Testes automatizados e qualidade

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **testes unitários, integração, assert, node:test, mocks, fixtures, casos de borda, cobertura, lint**.

## Conceitos e vocabulário

- **testes unitários** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **integração** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **assert** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **node:test** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **mocks** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **fixtures** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **casos de borda** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **cobertura** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **lint** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

Cobertura mede código executado, não garante testes úteis. Priorize comportamento observável, casos-limite e mensagens de falha claras.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
import test from "node:test";
import assert from "node:assert/strict";
test("soma", () => assert.equal(2 + 3, 5));
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Crie suíte de testes para calculadora, carrinho e validação de dados.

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
