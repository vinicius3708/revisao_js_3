/*
===========================================================
Exercícios Práticos - Destructuring
===========================================================
*/

// 1. Usando destructuring, pegue os dois primeiros valores de um array.
const arr = [10, 20, 30, 40];
const [a, b] = arr;
console.log(a, b);
// 2. Use destructuring para extrair propriedades nome e idade de um objeto.
const pessoa = { nome: "Ana", idade: 25, cidade: "SP" };
const { nome, idade } = pessoa;
console.log(nome, idade);
// 3. Use destructuring para extrair uma propriedade que não existe e defina um valor padrão.
const pessoa = { nome: "Ana", idade: 25, cidade: "SP" };
const { altura = 1.75 } = pessoa;
console.log(altura);
// 4. Use destructuring aninhado para extrair propriedades de um objeto dentro de outro.
const usuario = { id: 1, perfil: { nome: "Carlos", idade: 30 } };
const { perfil: { nome: nomePerfil, idade: idadePerfil } } = usuario;
console.log(nomePerfil, idadePerfil);
// 5. Use rest operator para pegar os elementos restantes de um array depois de extrair alguns.
const [x, y, ...resto] = [1, 2, 3, 4, 5];
console.log(x, y, resto);
// 6. Troque os valores de duas variáveis usando destructuring.
let m = 5, n = 10;
[m, n] = [n, m];
console.log(m, n);
// 7. Destructure os parâmetros de uma função que recebe um objeto com nome e idade.
function exibir({ nome, idade }) {
  console.log(nome, idade);
}
exibir({ nome: "João", idade: 22 });
// 8. Use destructuring para extrair chaves e valores de um objeto dentro de uma função.
function mostrar(obj) {
  for (const [chave, valor] of Object.entries(obj)) {
    console.log(chave, valor);
  }
}
mostrar({ nome: "Lucas", idade: 28 });
// 9. Extraia propriedades de um objeto e renomeie as variáveis usando destructuring.
const pessoa2 = { nome: "Mariana", idade: 27 };
const { nome: nomePessoa, idade: idadePessoa } = pessoa2;
console.log(nomePessoa, idadePessoa);
// 10. Use destructuring para extrair elementos de um array retornado por uma função.
function retornaArray() {
  return [100, 200, 300];
}

const [p, q, r] = retornaArray();
console.log(p, q, r);