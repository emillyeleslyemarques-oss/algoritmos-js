'use strict';

const prompt = require("prompt-sync")();

let rota;

console.log("== Menu de navegação ==");
console.log("1 -> Home");
console.log("2 -> Produtos");
console.log("3 -> Contato");

rota = Number(prompt("Qual rota/página deseja acessar? "));

if(rota == 1){
    console.log("Indo para index.html");
} else if(rota == 2){
    console.log("Abrindo produtos.html");
} else if(rota == 3){
    console.log("Exibindo contato.html");
} else {
    console.log("Erro 404: página/rota não encontrada");
}