let numero = parseFloat(prompt("Digite um número:"));
let raiz = Math.sqrt(numero);
let arredCima = Math.ceil(numero);
let arredBaixo = Math.floor(numero);
console.log("Número digitado: " + numero);
console.log("Raiz quadrada: " + raiz);
console.log("Arredondado para cima: " + arredCima);
console.log("Arredondado para baixo: " + arredBaixo);
if (arredBaixo % 2 === 0) {
  console.log("O número arredondado para baixo é PAR.");
} else {
  console.log("O número arredondado para baixo é ÍMPAR.");
}