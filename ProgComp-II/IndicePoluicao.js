let matriz = [];

for (let i = 0; i < 5; i++) {
    matriz[i] = [];
    for (let j = 0; j < 5; j++) {
        let valor;
        do {
            valor = Number(prompt("Informe o índice de poluição para região " + (i + 1) + ", dia " + (j + 1) + " (0 a 500):"));
            if (valor < 0 || valor > 500) {
                alert("Valor inválido! Insira um número entre 0 e 500.");
            }
        } while (valor < 0 || valor > 500);
        matriz[i][j] = valor;
    }
}


let somaPrincipal = 0;
let diagPrincipal = "";
for (let i = 0; i < 5; i++) {
    diagPrincipal += matriz[i][i] + " ";
    somaPrincipal += matriz[i][i];
}
let mediaPrincipal = somaPrincipal / 5;
console.log("Diagonal Principal: " + diagPrincipal + " | Média: " + mediaPrincipal.toFixed(2));


let somaSecundaria = 0;
let diagSecundaria = "";
for (let i = 0; i < 5; i++) {
    let valor = matriz[i][4 - i];
    diagSecundaria += valor + " ";
    somaSecundaria += valor;
}
let mediaSecundaria = somaSecundaria / 5;
console.log("Diagonal Secundária: " + diagSecundaria + " | Média: " + mediaSecundaria.toFixed(2));


let maior = matriz[0][0];
let regiaoMaior = 0;
let diaMaior = 0;
for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
        if (matriz[i][j] > maior) {
            maior = matriz[i][j];
            regiaoMaior = i;
            diaMaior = j;
        }
    }
}
console.log("Maior índice registrado: " + maior + " na região " + (regiaoMaior + 1) + ", dia " + (diaMaior + 1));


let criticos = 0;
for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
        if (matriz[i][j] > 300) {
            criticos++;
        }
    }
}
console.log("Quantidade de índices críticos (>300): " + criticos);


let menorMedia = 501; 
let regiaoMenorMedia = 0;
for (let i = 0; i < 5; i++) {
    let somaLinha = 0;
    for (let j = 0; j < 5; j++) {
        somaLinha += matriz[i][j];
    }
    let mediaLinha = somaLinha / 5;
    if (mediaLinha < menorMedia) {
        menorMedia = mediaLinha;
        regiaoMenorMedia = i;
    }
}
console.log("Região com menor média de poluição: Região " + (regiaoMenorMedia + 1) + " (Média: " + menorMedia.toFixed(2) + ")");
