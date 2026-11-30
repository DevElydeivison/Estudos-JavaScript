// Solução de referência — intermediario — Conta com depósito
// Compare sua abordagem; há outras soluções válidas.
class Conta { #saldo=0; depositar(v) { if(!Number.isFinite(v)||v<=0) throw new RangeError("Valor inválido"); this.#saldo+=v; } get saldo(){return this.#saldo;} }
// Demonstração: const c=new Conta(); c.depositar(2); c.saldo // 2
