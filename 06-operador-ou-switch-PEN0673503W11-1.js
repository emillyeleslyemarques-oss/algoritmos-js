'use strict';
const prompt = require("prompt-sync")(); 

let metodoPagamento;

metodoPagamento = prompt("Qual foi a forma de pagamento (pix/boleto/cartao)?");

// Operador OU -> no JS usamos || (duplo pipe)
/* if (metodoPagamento === "pix" || metodoPagamento === "cartao") {
    console.log("Pagamento aprovado. Acesso liberado :)");
} else {    
    console.log("Aguardando compensação bancária (até 3 dias úteis)");
} */

// Versão refatorada usando switch/case
switch(metodoPagamento){
    case "pix":
    case "cartao":
        console.log("Pagamento aprovado. Acesso liberado :)");
        break;
    default:
        console.log("Aguardando compensação bancária (até 3 dias úteis)");
}