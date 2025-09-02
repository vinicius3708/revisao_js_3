/*
===========================================================
Exercícios Práticos - Operadores Lógicos
===========================================================
*/

// 1. Crie p = true e q = false. Exiba p && q.
let p = true, q = false;
console.log(p && q);
// 2. Exiba p || q.
let p = true;
let q = false;
console.log(p || q);
// 3. Exiba !p e !q.
let p = true;
let q = false;
console.log(!p, !q);
// 4. Verifique se idade > 18 E temCarteira == true.
let idade = 20, temCarteira = true;
console.log(idade > 18 && temCarteira == true);
// 5. Use || para definir um valor padrão se uma variável for undefined.
let nome;
let valor = nome || "Padrão";
console.log(valor);
// 6. Teste (5 > 3 && 10 < 20).
console.log(5 > 3 && 10 < 20);
// 7. Teste (false || (true && true)).
console.log(false || (true && true));
// 8. Crie um if que só roda se usuario == "admin" E senha == "1234".
let usuario = "admin", senha = "1234";
if (usuario == "admin" && senha == "1234") {
  console.log("Acesso permitido");
}
// 9. Crie uma expressão com !(nota >= 7).
let nota = 6;
console.log(!(nota >= 7));
// 10. Peça para o aluno prever o resultado de:
// let x = false, y = true, z = false;
// console.log(x || y && !z);
let x = false, y = true, z = false;
console.log(x || y && !z);