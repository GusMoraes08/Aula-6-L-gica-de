const readline = require('readline');

function allowedPayment(rawPrice) {
  const num = Number(String(rawPrice).replace(',', '.'));
  if (Number.isNaN(num)) return null;
  return Math.trunc(num);
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Valor do produto (ex: 13.83): ', (answer) => {
  const pay = allowedPayment(answer);
  if (pay === null) {
    console.log('Valor inválido. Use números (ex: 13.83).');
  } else {
    
    const formatted = pay.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0 });
    console.log(`Você pode pagar: ${formatted}`);
  }
  rl.close();
});