// Módulo 05: Strings, números, datas e regex
const valor = 1234.5;
console.log(new Intl.NumberFormat("pt-BR", {style:"currency",currency:"BRL"}).format(valor));
console.log(/^\d{5}-?\d{3}$/.test("50000-000"));
