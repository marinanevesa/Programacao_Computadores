let matriz = []; //entrada de numeros pelo usuario
for (let i = 0; i < 3; i++) { //o fer so pode ter entrada de dados
    matriz[i] = [];
    for (let j = 0; j < 3; j++) {
        matriz[i][j] = Number(prompt(`Digite o valor para posição [${i}][${j}]:`));
    }
}

let soma = 0; //soma dos numeros digitados
for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        soma += matriz[i][j];
    }
}
console.log("Soma total:", soma);

let par = 0 //quantidade de pares na atriz
for (let i = 0; i < matriz.length; i++) {
    for (let j = 0; j < matriz[i].length; j++) {
        if (matriz[i][j] % 2 == 0){
            par++
        }
    }
}
console.log(`Numeros de pares: ${par}`);

let diagonalSecundaria = [];

for (let i = matriz.length - 1; i >= 0; i--) { // percorre a diagonal secundária ([0][2], [1][1], [2][0])
    let j = matriz.length - 1 - i;
    diagonalSecundaria.push(matriz[i][j]);
}
console.log("Diagonal secundária:", diagonalSecundaria); //exibe a diagonal secundaria
