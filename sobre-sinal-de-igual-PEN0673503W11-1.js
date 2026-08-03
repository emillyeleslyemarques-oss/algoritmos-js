'use strict';

// UM sinal de igual: atribuição (ou seja, colocar algum valor)
// É o equivalente ao sinal <- que você usou no VisuAlg
let x = 10;
let y = "Senac";

// DOIS sinais de igual: para comparação de VALORES
// Muito usado em estruturas condicionais como if/else
let a = 100;
let b = 50;
let c = a == b;
console.log(c);

console.log();

// TRÊS sinais de igual: para comparação de VALORES E TIPO DE DADOS
// Muito usado em estruturas condicionais como if/else
let valor1 = 200;
let valor2 = 200;
let valor3 = "200";

let resultadoA = valor1 === valor2;
let resultadoB = valor1 === valor3;
console.log(resultadoA); // true (valor e tipo de dados batem)
console.log(resultadoB); // false (valor bate, tipo não)

console.log();

// Sobre os operadores != e !==
// !=   verifica se o valor é diferente de outro valor
// !==  verifica se o valor E o tipo são diferentes de outro valor E tipo
let i = 10;
let j = '10';

// false (os valores são iguais, portanto false)
console.log(i != j); // false

// true (os valores são iguais, mas os tipos diferentes, portanto true)
console.log(i !== j); // true

