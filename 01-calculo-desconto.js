'use strict';

// Importando o prompt-sync para uso no script
const prompt = require("prompt-sync")();

let produto;
let precoInicial;
let desconto;
let precoFinal;

// Entradas
produto = prompt("Informe o nome de um produto:");
precoInicial = Number(prompt("Qual o valor inicial deste produto? "));
desconto = Number(prompt("Será dado um desconto de: "));

// Processamento
precoFinal = precoInicial - desconto;

// Saída
console.log(); // pula linha
console.log("O produto "+produto+" custava inicialmente R$ "+precoInicial);
console.log(`O valor final ficou em R$ ${precoFinal}`);