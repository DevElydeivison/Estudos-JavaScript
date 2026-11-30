// Módulo 09: Objetos, protótipos e classes
class Conta {
  #saldo = 0;
  depositar(valor) {
    if (!Number.isFinite(valor) || valor <= 0) throw new RangeError("Valor inválido");
    this.#saldo += valor;
  }
  get saldo() { return this.#saldo; }
}
const conta = new Conta(); conta.depositar(50); console.log(conta.saldo);
