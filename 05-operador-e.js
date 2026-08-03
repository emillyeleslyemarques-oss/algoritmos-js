'use strict';

const prompt = require("prompt-sync")();

let loginBanco, senhaBanco;
let loginDigitado, senhaDigitada;

loginBanco = "fulano@gmail.com";
senhaBanco = "123abc";

console.log("== Acesso ao Painel de controle (admin) ==");
loginDigitado = prompt("Informe seu Login: ");
senhaDigitada = prompt("Informe sua senha: ");

console.clear(); //limpatela

//Operador E -> no JS usamos &&
if(loginDigitado === loginBanco && senhaDigitada === senhaBanco){
     console.log("Bem-vindo(a) á ára administrativa!");
         
}else{
     console.log("Acesso negado! Login/senha inválidos.");
}