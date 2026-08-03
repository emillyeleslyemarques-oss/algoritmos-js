'use strict';
const prompt = require("prompt-sync")(); 

let contador, curtidas, totalCurtidas;
totalCurtidas = 0; // inicializando a acumuladora

for(contador = 1; contador <= 3; contador++){
    curtidas = Number(prompt(`Quantas curtidas o post ${contador} recebeu? `));
    
    //totalCurtidas = totalCurtidas + curtidas;
    totalCurtidas += curtidas; // versão usando operador +=
}

console.log();
console.log("Total de curtidas: "+totalCurtidas)