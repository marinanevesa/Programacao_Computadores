let vendedores = []; 

for (let i = 0; i < 4; i++) {
    let nome = prompt(`Digite o nome do vendedor ${i + 1}:`);
    vendedores.push(nome);
}

let mat = [] 
for (let i = 0; i < 4; i++) {
    mat[i] = [];
    for (let j = 0; j < 7; j++) {
        mat[i][j] = parseInt(Math.random() * 100); 
    }
}
console.log(mat);

for (let i = 0; i < 4; i++) {
    let vendasVendedor = 0;
    for (let j = 0; j < 7; j++) {
        vendasVendedor += mat[i][j];
    }
    console.log(`Total vendido por ${vendedores[i]}: R$ ${vendasVendedor.toFixed(2)}`);
}


for (let j = 0; j < 7; j++) {
    let vendasSemana = 0;
    for (let i = 0; i < 4; i++) {
        vendasSemana += mat[i][j];
    }
    console.log(`Total vendido no dia ${j + 1}: R$ ${vendasSemana.toFixed(2)}`);
}

// Maior venda individual
let maior = mat[0][0];
let melhorVendedor = 0;
let melhorSemana = 0;

for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 7; j++) {
        if (mat[i][j] > maior) {
            maior = mat[i][j];
            melhorVendedor = i;
            melhorSemana = j;
        }
    }
}
console.log(`O maior valor vendido foi R$ ${maior.toFixed(2)} por ${vendedores[melhorVendedor]} na semana ${melhorSemana + 1}`);

let somaTotal = 0;
for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 7; j++) {
        somaTotal += mat[i][j];
    }
}
let media = somaTotal / (4 * 7);
console.log(`Total vendido: R$ ${somaTotal.toFixed(2)}`);
console.log(`Média das vendas: R$ ${media.toFixed(2)}`);
