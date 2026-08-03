'use strict';

const prompt = require("prompt-sync")();
let rota;

console.log("== Menu de navegação ==");
console.log("1 -> Home");
console.log("2 -> Produtos");
console.log("3 -> Contato");

rota = Number(prompt("Qual rota/página deseja acessar? "));

/*A estrutura switch/case/default é o equivalente
ao escolha/caso/outro caso visto no visualg.
Atenção é OBRIGATORIO o uso do BREAK ao final de case. */
switch(rota){
    case 1:
        console.log("Página index...");
        break;
    case 2:
        console.log("Página produtos...");
        break;   
    case 3:    
        console.log("Página contato...");
        break;
    default:
        console.log("Erro 404, página não encontrada.");  
}