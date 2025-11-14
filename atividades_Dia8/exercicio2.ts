import * as readline from 'readline-sync';

let numeros: Set<number> = new Set<number>();

while (numeros.size < 10) {
  let entrada = readline.question(`Digite o ${numeros.size + 1} número inteiro: `);
  let numero = parseInt(entrada);

  if (numeros.has(numero)) {
    console.log("⚠️ Esse número já foi digitado! Tente outro.");
  } else {
    numeros.add(numero);
  }

  numeros.add(numero);
}

console.log("\n Numeros digitados: ");
console.log([...numeros].sort((a, b) => a - b));