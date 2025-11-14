import readline from "readline-sync";
import { Queue } from "./queue";

const clientes = new Queue<string>();
let opcao: number;

do {
  console.log("\n===== MENU =====");
  console.log("1 - Adicionar cliente");
  console.log("2 - Listar todos os clientes");
  console.log("3 - Chamar próximo cliente");
  console.log("0 - Sair");

  opcao = readline.questionInt("\nEscolha uma opcao: ");

  switch (opcao) {
    case 1:
      const nome = readline.question("Digite o nome do cliente: ");
      clientes.enqueue(nome);
      console.log(`✅ ${nome} foi adicionado a fila!`);
      break;

    case 2:
      console.log("\n👥 Clientes na fila:");
      clientes.printQueue();
      break;

    case 3:
      const removido = clientes.dequeue();
      if (removido) {
        console.log(`🚪 ${removido} foi chamado!`);
      } else {
        console.log("⚠️ A fila está vazia!");
      }
      break;

    case 0:
      console.log("👋 Encerrando o programa...");
      break;

    default:
      console.log("❌ Opção invalida!");
      break;
  }
} while (opcao !== 0);
