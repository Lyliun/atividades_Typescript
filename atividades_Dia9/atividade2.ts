import readline from 'readline-sync';
import { Stack } from './stack';

const livros = new Stack<string>();
let opcao: number;

do {
  console.log("\n====== MENU ======");
  console.log("1 - Adicionar livro na pilha");
  console.log("2 - Listar todos os livros");
  console.log("3 - Retirar livro da pilha");
  console.log("0 - Encerrar serviço");

  opcao = readline.questionInt('\nEscolha uma opçao: ');

  switch (opcao) {
    case 1:
      const nome = readline.question("Digite o nome do livro: ");
      livros.push(nome);
      console.log(`✅ O livro "${nome}" foi adicionado a pilha!`);
      break;

    case 2:
      console.log("\n📚 Livros na pilha: ");
      livros.printStack();
      break;

    case 3:
      const removido = livros.pop();
      if (removido) {
        console.log(`🚪 O livro "${removido}" foi retirado da pilha!`);
      } else {
        console.log("⚠️ A pilha esta vazia!");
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