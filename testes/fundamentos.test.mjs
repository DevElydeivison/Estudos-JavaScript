import test from 'node:test';
import assert from 'node:assert/strict';
function somarPrecos(itens) { return itens.reduce((total, item) => total + item.preco, 0); }
test('soma itens', () => assert.equal(somarPrecos([{preco: 10},{preco: 15}]),25));
test('lista vazia', () => assert.equal(somarPrecos([]),0));
