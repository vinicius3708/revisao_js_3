/*
===========================================================
Exercícios Práticos - Arrays
===========================================================
*/

// 1. Crie um array com 5 elementos e exiba o terceiro.
let arr = [1, 2, 3, 4, 5];
console.log(arr[2]);
// 2. Adicione um elemento ao final do array.
let arr = [1, 2, 3, 4, 5];
arr.push(6);
console.log(arr);
// 3. Remova o primeiro elemento do array.
let arr3 = [1, 2, 3, 4, 5, 6];
arr3.shift();
console.log(arr3);
// 4. Use map para transformar todos os elementos em strings maiúsculas.
let palavras = ["casa", "carro", "rua"];
let maiusculas = palavras.map(e => e.toUpperCase());
console.log(maiusculas);
// 5. Use filter para criar um novo array apenas com números pares.
let nums = [1, 2, 3, 4, 5, 6];
let pares = nums.filter(e => e % 2 === 0);
console.log(pares);
// 6. Use reduce para somar todos os números de um array.
let nums6 = [1, 2, 3, 4, 5, 6];
let soma = nums6.reduce((acc, val) => acc + val, 0);
console.log(soma);
// 7. Use find para encontrar o primeiro elemento maior que 10.
let nums2 = [3, 7, 12, 15, 20];
let encontrado = nums2.find(e => e > 10);
console.log(encontrado);
// 8. Ordene um array de números em ordem crescente.
let desordenados = [7, 2, 9, 1, 5];
desordenados.sort((a, b) => a - b);
console.log(desordenados);
// 9. Inverta a ordem dos elementos de um array.
let invertidos = [1, 2, 3, 4, 5];
invertidos.reverse();
console.log(invertidos);
// 10. Faça a troca de valores entre dois índices usando destructuring.
let troca = [10, 20, 30, 40];
[ troca[1], troca[3] ] = [ troca[3], troca[1] ];
console.log(troca);