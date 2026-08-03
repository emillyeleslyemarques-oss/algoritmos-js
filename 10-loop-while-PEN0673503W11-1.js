'use strict';
const prompt = require("prompt-sync")(); 

// Variável de controle do loop
let tentativas = 1;

while (tentativas <= 3) {
    console.log("Tentando conectar com a API... Tentativa "+tentativas);
    //tentativas = tentativas + 1;
    tentativas++; // é a mesma coisa que a expressão acima
}

console.log();
console.log("Falha na conexão. Você está offline.");
console.log("Tente novamente mais tarde");