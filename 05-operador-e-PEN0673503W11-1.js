'use strict';
const prompt = require("prompt-sync")();

let loginBanco, senhaBanco;
let loginDigitado, senhaDigitada;

// Simulação de dados pré-existentes num Banco
loginBanco = "fulano@gmail.com";
senhaBanco = "123abc";

console.log("== Acesso ao Painel de Controle (admin) ==");
loginDigitado = prompt("Informe seu login: ");
senhaDigitada = prompt("Informe sua senha: ");

console.clear(); // limpatela

// Operador E -> no JS usamos &&
if(loginDigitado === loginBanco && senhaDigitada === senhaBanco){
    console.log("Bem-vindo(a) à área administrativa!");
} else {
    console.log("Acesso negado! Login/senha inválidos.");
}