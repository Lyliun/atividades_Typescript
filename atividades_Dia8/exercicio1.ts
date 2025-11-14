import readline from 'readline-sync';

let cores: string[] = [];

for (let i = 0; i < 5; i++) {
    let cor = readline.question(`\nDigite a %{i + 1} cor: `);
    cores.push(cor);
}

console.log("\nCores adicionadas");
console.log(cores)

console.log("\nCores em ordem crescente: ")
console.log([...cores].sort());