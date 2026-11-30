# 09. Objetos, protótipos e classes

## Objetivos de aprendizagem

Ao terminar este módulo, você deverá conseguir explicar, escrever, executar, depurar e testar exemplos relacionados aos seguintes temas: **this, prototype chain, constructor, class, extends, super, encapsulamento, campos privados, composição**.

## Conceitos e vocabulário

- **this** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **prototype chain** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **constructor** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **class** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **extends** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **super** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **encapsulamento** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **campos privados** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.
- **composição** — estude a sintaxe, os argumentos e o valor de retorno; compare um uso correto e um caso-limite.

## Explicação técnica e cuidados

Classes são sintaxe sobre o sistema de protótipos. Composição frequentemente simplifica a manutenção em comparação com heranças profundas.

O aprendizado deve seguir quatro etapas: **prever** o resultado antes de executar; **executar** o exemplo; **modificar** entradas e observar as diferenças; **explicar** o resultado com suas próprias palavras. Em cada alteração, investigue o tipo dos dados, os efeitos colaterais e a estratégia de tratamento de erros.

### Exemplo executável

```javascript
class Conta {
  #saldo = 0;
  depositar(valor) {
    if (!Number.isFinite(valor) || valor <= 0) throw new RangeError("Valor inválido");
    this.#saldo += valor;
  }
  get saldo() { return this.#saldo; }
}
const conta = new Conta(); conta.depositar(50); console.log(conta.saldo);
```

Execute `node exemplo.mjs` (Node.js 22+). Para o módulo DOM, abra `index.html` no navegador.

### Análise orientada

1. Identifique as entradas e saídas do código.
2. Explique o papel de cada função, método ou operador.
3. Teste entradas vazias, valores inesperados e situações de erro.
4. Reescreva o exemplo sem alterar o comportamento externo.
5. Registre as diferenças de legibilidade, complexidade e manutenção.

## Exercício de consolidação

Modele biblioteca com empréstimos, multas e regras de domínio.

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
