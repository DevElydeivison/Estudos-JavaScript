// Módulo 04: Arrays, objetos e estruturas
const itens = [{nome:"A",preco:10},{nome:"B",preco:20}];
const total = itens.reduce((soma, item) => soma + item.preco, 0);
console.log(total);
