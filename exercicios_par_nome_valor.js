/*
===========================================================
Exercícios Práticos - Par Nome/Valor
===========================================================
*/

// 1. Declare uma variável string e exiba seu valor no console.
const texto = "Olá, mundo!";
console.log(texto);
// 2. Crie um objeto com pelo menos 3 pares nome/valor e exiba uma das propriedades.
const pessoa = { nome: "Maria", idade: 30, cidade: "São Paulo" };
console.log(pessoa.idade);
// 3. Crie um array com 5 elementos e exiba o terceiro elemento.
const numeros = [10, 20, 30, 40, 50];
console.log(numeros[2]);
// 4. Crie um objeto e adicione uma nova propriedade dinamicamente.
const carro = { marca: "Fiat", modelo: "Uno" };
carro.ano = 2020;
console.log(carro);
// 5. Mostre como acessar um valor de um objeto usando colchetes e uma variável.
const chave = "cidade";
const endereco = { cidade: "Rio de Janeiro", cep: "20000-000" };
console.log(endereco[chave]);
// 6. Crie uma função que recebe um objeto e exibe as chaves e valores (usando for...in).
function mostrarObjeto(obj) {
  for (const chave in obj) {
    console.log(chave, obj[chave]);
  }
}
mostrarObjeto({ produto: "Livro", preco: 45, estoque: 10 });
// 7. Declare um objeto aninhado (objeto dentro de objeto) e exiba um valor profundo.
const usuario = { nome: "Ana", contato: { email: "ana@email.com", telefone: "1234-5678" } };
console.log(usuario.contato.email);
// 8. Crie um array e mostre que o índice é o nome e o valor é o conteúdo.
const frutas = ["maçã", "banana", "uva"];
for (const indice in frutas) {
  console.log(indice, frutas[indice]);
}
// 9. Crie uma variável com escopo global e outra local dentro de função e mostre seus valores.
let global = "Sou global";
function testeEscopo() {
  let local = "Sou local";
  console.log(global);
  console.log(local);
}
testeEscopo();
// 10. Modifique o valor de uma propriedade de um objeto e exiba antes e depois.
const livro = { titulo: "JS Básico", paginas: 200 };
console.log(livro);
livro.paginas = 250;
console.log(livro);