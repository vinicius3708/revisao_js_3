/*
===========================================================
Exercícios Práticos - Funções
===========================================================
*/

// 1. Crie uma função tradicional que receba dois números e retorne a soma.
function soma(a, b) {
  return a + b;
}
// 2. Crie uma função de seta (arrow function) que receba uma string e retorne ela em maiúsculas.
const paraMaiusculas = (str) => str.toUpperCase();
// 3. Crie uma função que recebe um parâmetro opcional com valor padrão e retorne uma saudação.
function saudacao(nome = "Visitante") {
  return `Olá, ${nome}!`;
}
// 4. Crie uma função que receba um número indefinido de argumentos e retorne a média deles.
function media(...nums) {
  return nums.reduce((acc, val) => acc + val, 0) / nums.length;
}
// 5. Crie uma função que retorna outra função que adiciona um número fixo.
function criarSomador(fixo) {
  return function (num) {
    return num + fixo;
  };
}
// 6. Escreva uma IIFE que imprima "Função autoexecutada".
(function () {
  console.log("Função autoexecutada");
})();
// 7. Crie uma função que usa `this` e explique a diferença entre função tradicional e arrow function no contexto do `this`.
const obj = {
  nome: "Vinícius",
  mostrarNomeTradicional: function () {
    console.log(this.nome);
  },
};
// 8. Crie uma função que recebe um objeto e imprime seus valores usando destructuring.
function imprimirValores({ nome, idade, cidade }) {
  console.log(nome, idade, cidade);
}
// 9. Crie uma função que troca os valores de duas variáveis usando destructuring.
function trocarValores() {
  let a = 1, b = 2;
  [a, b] = [b, a];
  return { a, b };
}
// 10. Crie uma função recursiva que calcula o fatorial de um número.
function fatorial(n) {
  if (n <= 1) return 1;
  return n * fatorial(n - 1);
}