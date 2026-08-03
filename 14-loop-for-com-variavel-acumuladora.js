'use strict';
const prompt = require("prompt-sync")();

let contador, curtidas, totalCurtidas;
totalCurtidas = 0; //Inicializando a acumuladora

for (contador = 1; contador <= 3; contador++) {
     curtidas = Number(prompt("quantas curtidas o post "+contador+" recebeu?"));
     totalCurtidas += curtidas; //versao usando operador +=  
}

console.log();
console.log("Total de curtidas: "+totalCurtidas);


