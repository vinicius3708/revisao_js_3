/*
===========================================================
Exercícios Práticos - Objetos
===========================================================
*/

// 1. Crie um objeto com 3 propriedades diferentes e exiba-o.
const carro = { marca: "Toyota", modelo: "Corolla", ano: 2022 };
console.log(carro);
// 2. Acesse e exiba uma propriedade usando notação de ponto e colchetes.
const carro2 = { marca: "Honda", modelo: "Civic", ano: 2023 };
console.log(carro2.marca);
console.log(carro2["modelo"]);
// 3. Adicione uma nova propriedade ao objeto depois de criado.
const carro3 = { marca: "Ford", modelo: "Fiesta" };
carro3.cor = "Preto";
console.log(carro3);
// 4. Remova uma propriedade do objeto.
const carro4 = { marca: "Chevrolet", modelo: "Onix", ano: 2021 };
delete carro4.ano;
console.log(carro4);
// 5. Adicione um método que retorne uma string usando propriedades do objeto.
const carro5 = { marca: "BMW", modelo: "X1" };
carro5.descricao = function () {
  return `Carro: ${this.marca} ${this.modelo}`;
};
console.log(carro5.descricao());
// 6. Crie um objeto aninhado (objeto dentro de objeto) e exiba um valor interno.
const usuario1 = { nome: "Ana", endereco: { cidade: "São Paulo", cep: "01000-000" } };
console.log(usuario1.endereco.cidade);
// 7. Itere sobre as propriedades do objeto e exiba cada par nome/valor.
const produto = { nome: "Notebook", preco: 2500, estoque: 10 };
for (const chave in produto) {
  console.log(chave, produto[chave]);
}
// 8. Clone um objeto usando spread e altere uma propriedade no clone.
const usuario2 = { nome: "Pedro", idade: 28 };
const usuarioClone = { ...usuario2, nome: "Carlos" };
console.log(usuario2);
console.log(usuarioClone);
// 9. Compare dois objetos com mesmo conteúdo e explique o resultado da comparação.
const obj1 = { a: 1, b: 2 };
const obj2 = { a: 1, b: 2 };
console.log(obj1 === obj2);
// 10. Congele um objeto com Object.freeze e tente alterar uma propriedade.
const pessoa = { nome: "João", idade: 30 };
Object.freeze(pessoa);
pessoa.idade = 40;
console.log(pessoa);