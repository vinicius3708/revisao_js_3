/*
===========================================================
Exercícios Práticos - forEach
===========================================================
*/

// 1. Crie um array com 5 nomes e exiba cada nome no console usando forEach.
let nomes = ["Ana", "Bruno", "Carla", "Daniel", "Eva"];
nomes.forEach(nome => console.log(nome));
// 2. Crie um array com números e exiba o dobro de cada um usando forEach.
let numeros = [1, 2, 3, 4, 5];
numeros.forEach(num => console.log(num * 2));
// 3. Crie um array com frutas e exiba a posição (índice) de cada fruta usando forEach.
let frutas = ["maçã", "banana", "laranja", "uva", "manga"];
frutas.forEach((fruta, index) => console.log(index));
// 4. Some todos os números de um array usando forEach e exiba o resultado.
let nums = [1, 2, 3, 4, 5];
let soma = 0;
nums.forEach(num => soma += num);
console.log(soma);
// 5. Conte quantas palavras em um array possuem mais de 5 letras usando forEach.
let palavras = ["casa", "computador", "avião", "escola", "programação"];
let cont = 0;
palavras.forEach(palavra => { if(palavra.length > 5) cont++; });
console.log(cont);
// 6. Crie um array de objetos (nome, idade) e exiba apenas os nomes usando forEach.
let pessoas = [{nome: "Ana", idade: 20}, {nome: "Bruno", idade: 25}, {nome: "Carla", idade: 30}];
pessoas.forEach(p => console.log(p.nome));
// 7. Crie um array de preços e exiba apenas os que forem maiores que 50 usando forEach.
let precos = [30, 60, 45, 80, 25];
precos.forEach(p => { if(p > 50) console.log(p); });
// 8. Crie um array de strings e exiba todas em letras maiúsculas usando forEach.
let nums2 = [1, 2, 3, 4, 5, 6];
nums2.forEach(n => { if(n % 2 === 0) console.log(n); });
// 9. Crie um array de números e exiba apenas os pares usando forEach.
let nums2 = [1, 2, 3, 4, 5, 6];
nums2.forEach(n => { if(n % 2 === 0) console.log(n); });
// 10. Crie um array de notas e exiba “Aprovado” para notas >= 7 e “Reprovado” para as demais usando forEach.
let notas = [5, 7, 9, 6, 8];
notas.forEach(n => console.log(n >= 7 ? "Aprovado" : "Reprovado"));