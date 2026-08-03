'use strict';
const prompt = require("prompt-sync")(); 

let tagDoPost;
let continuar = "sim"; // flag iniciada com "sim"

while (continuar === "sim" || continuar === "s") {
    tagDoPost = prompt("Digite o nome da tag para o post do blog: ");
    console.log(`Tag ${tagDoPost} adicionada com sucesso`);
    continuar = prompt("Deseja adicionar mais uma tag? (sim/não) ");
}

console.clear();
console.log("Post publicado e salvo no banco de dados!");