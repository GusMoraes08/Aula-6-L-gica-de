let nome = prompt("Digite o seu nome:");
let primeiraLetra = nome.charAt(0).toUpperCase();
if (
  primeiraLetra === "A" ||
  primeiraLetra === "E" ||
  primeiraLetra === "I" ||
  primeiraLetra === "O" ||
  primeiraLetra === "U"
) {
  console.log(`Olá ${nome}! Sua entrevista será na segunda-feira.`);
} else {
  console.log(`Olá ${nome}! Sua entrevista será na terça-feira.`);
}