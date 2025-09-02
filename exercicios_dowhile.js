/*
===========================================================
Exercícios Práticos - Do...While
===========================================================
*/

// 1. Use do...while para imprimir números de 1 a 5.
let i1 = 1;
do {
  console.log(i1);
  i1++;
} while (i1 <= 5);

// 2. Use do...while para pedir senha até ser "1234".
let senha = "";
do {
  senha = "1234";
} while (senha !== "1234");
console.log("Senha correta!");

// 3. Use do...while para imprimir pares até 20.
let i3 = 0;
do {
  console.log(i3);
  i3 += 2;
} while (i3 <= 20);

// 4. Use do...while para exibir uma mensagem pelo menos uma vez, mesmo que a condição seja falsa.
let cond = false;
do {
  console.log("Mensagem exibida pelo menos uma vez");
} while (cond);

// 5. Crie um do...while que conte de 10 até 1.
let i5 = 10;
do {
  console.log(i5);
  i5--;
} while (i5 >= 1);

// 6. Crie um do...while que exiba os caracteres de uma string.
let texto = "JavaScript";
let i6 = 0;
do {
  console.log(texto[i6]);
  i6++;
} while (i6 < texto.length);

// 7. Use do...while para calcular soma de 1 a 100.
let i7 = 1, soma = 0;
do {
  soma += i7;
  i7++;
} while (i7 <= 100);
console.log(soma);

// 8. Use do...while para gerar números aleatórios até sair 0.
let num;
do {
  num = Math.floor(Math.random() * 10);
  console.log(num);
} while (num !== 0);

// 9. Peça para o aluno prever o resultado:
// let i = 0;
// do {
//   console.log(i);
//   i++;
// } while (i < 3);
let i = 0;
do {
  console.log(i);
  i++;
} while (i < 3);

// 10. Crie um do...while que calcule o fatorial de 6.
let i10 = 1, fatorial = 1;
do {
  fatorial *= i10;
  i10++;
} while (i10 <= 6);
console.log(fatorial);