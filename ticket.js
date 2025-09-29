const readline = require('readline-sync');

let cinema = {
    A : [0, 0, 0, 0],
    B : [0, 0, 0, 0],
    C : [0, 0, 0, 0],
    D : [0, 0, 0, 0]
};

function mostrarCinema() {
    console.log("Cinema: ");
    for (let i = 0; i < cinema.length; i++) {
        let linha = "";
        for (let j = 0; j < cinema[i].length; j++) {
            linha += cinema[i][j] + " ";
        }
        console.log(`linha ${i + 1}: ${linha}`);
    }
}

let linha, coluna;

while (true) {
  console.clear();
  mostrarCinema();

  linha = parseInt(readline.question("Escolha a linha (1-4): ")) - 1;
  coluna = parseInt(readline.question("Escolha a coluna (1-4): ")) - 1;// validação
  
  if (
  isNaN(linha) || isNaN(coluna) ||
  linha < 0 || linha > 3 ||
  coluna < 0 || coluna > 3
) {
  console.log("Escolha inválida! Tente novamente.");
  readline.question("Pressione ENTER para continuar...");
  continue; // volta para o começo do loop
}

if (cinema[linha][coluna] === "L") {
  cinema[linha][coluna] = "O"; // marca como ocupada
  console.log(`Compra confirmada! Cadeira ${linha + 1}-${coluna + 1} ocupada.`);
} else {
  console.log("Cadeira já ocupada! Escolha outra.");
}

  readline.question("Pressione ENTER para continuar...");
}