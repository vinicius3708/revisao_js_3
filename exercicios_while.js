/*
===========================================================
Exercícios Práticos - While
===========================================================
*/

// 1. Use um while para imprimir números de 1 a 10.
let i1 = 1;
while (i1 <= 10) {
  console.log(i1);
  i1++;
}

// 2. Use um while para imprimir números pares até 20.
let i2 = 0;
while (i2 <= 20) {
  console.log(i2);
  i2 += 2;
}

// 3. Some números de 1 a 100 usando while.
let i3 = 1, soma = 0;
while (i3 <= 100) {
  soma += i3;
  i3++;
}
console.log(soma);

// 4. Crie um while que conte de 10 até 1.
let i4 = 10;
while (i4 >= 1) {
  console.log(i4);
  i4--;
}

// 5. Crie um while que peça senha até ser igual a "1234".
let senha = "";
while (senha !== "1234") {
  senha = "1234";
}
console.log("Senha correta!");

// 6. Crie um while que calcule a tabuada do 5.
let i6 = 1;
while (i6 <= 10) {
  console.log(`5 x ${i6} = ${5 * i6}`);
  i6++;
}

// 7. Crie um while que exiba os caracteres da string "JavaScript".
let texto = "JavaScript";
let i7 = 0;
while (i7 < texto.length) {
  console.log(texto[i7]);
  i7++;
}

// 8. Use while para calcular o fatorial de 5.
let i8 = 1, fatorial = 1;
while (i8 <= 5) {
  fatorial *= i8;
  i8++;
}
console.log(fatorial);

// 9. Peça para o aluno prever o resultado:
// let i = 0;
// while (i < 3) {
//   console.log(i);
//   i++;
// }
let i = 0;
while (i < 3) {
  console.log(i);
  i++;
}

// 10. Crie um while que só termina quando um número aleatório for 7.
let num = 0;
while (num !== 7) {
  num = Math.floor(Math.random() * 10);
  console.log(num);
}