// Módulo 10: Módulos, erros e depuração
export function dividir(a, b) {
  if (b === 0) throw new RangeError("Divisão por zero");
  return a / b;
}
console.log(dividir(10, 2));
