'use strict';

// Importando o prompt-sync para uso no script
const prompt = require("prompt-sync")();

let produto;
let nota1, nota2, nota3, nota4, media;

produto = prompt("Qual produto? ");

console.log();

nota1 = Number(prompt("Primeira avaliação: "));
nota2 = Number(prompt("Segunda avaliação: "));
nota3 = Number(prompt("Terceira avaliação: "));
nota4 = Number(prompt("Quarta avaliação: "));

media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log(
    "Média das avaliações do produto "+produto+": "+ media+" estrelas"
);

if(media >= 4){
    console.log("Produto em DESTAQUE");    
} else {
    console.log("Produto REGULAR");    
}
