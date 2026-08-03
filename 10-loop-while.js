'use strict';
const prompt = require("prompt-sync")();

//Variavel de controle do loop
let tentativas = 1;

while (tentativas <= 3){
    console.log("Tentando conectar com API... Tentativa "+tentativas);
    tentativas++;
}

console.log();
console.log("Falha na conexao. voce esta offline. ");
console.log("Tente novamente mais tarde");
