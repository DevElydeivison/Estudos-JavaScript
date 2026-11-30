# 13. Segurança e arquitetura de aplicações

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **XSS, CSRF, validação, sanitização, armazenamento, separação de responsabilidades, SOLID adaptado, funções puras**.

## Conceitos e vocabulário

- **XSS** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **CSRF** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **validação** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **sanitização** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **armazenamento** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **separação de responsabilidades** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **SOLID adaptado** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **funções puras** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

Escapar conteúdo depende do contexto de saída; para DOM, prefira textContent. Nunca armazene segredos de servidor no JavaScript entregue ao navegador.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
function escaparHTML(texto) {
  return String(texto).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
}
console.log(escaparHTML("<script>"));
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Revise uma aplicação para identificar riscos de XSS e separar camadas.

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
