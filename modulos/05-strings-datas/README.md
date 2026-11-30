# 05. Strings, números, datas e regex

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **includes, slice, replaceAll, trim, Intl.NumberFormat, Intl.DateTimeFormat, Date, regex, Unicode**.

## Conceitos e vocabulário

- **includes** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **slice** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **replaceAll** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **trim** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Intl.NumberFormat** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Intl.DateTimeFormat** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Date** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **regex** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **Unicode** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

Datas representam instantes e exigem atenção a fuso horário; expressões regulares validam formato, não necessariamente significado.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
const valor = 1234.5;
console.log(new Intl.NumberFormat("pt-BR", {style:"currency",currency:"BRL"}).format(valor));
console.log(/^\d{5}-?\d{3}$/.test("50000-000"));
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Crie formatadores de moeda e uma validação de CEP.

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
