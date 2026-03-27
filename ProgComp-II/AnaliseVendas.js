


let mat = [] //entrada de numeros pelo usuario
for (let i = 0; i < 4; i++) { //o fer so pode ter entrada de dados
    mat[i] = [];
    for (let j = 0; j < 7; j++) {
        mat[i][j] = parseInt(Math.random() * 100)
    }
}

console.log(mat)


for (let i = 0; i < 4; i++) {
    let vendasVendedor = 0
    for (let j = 0; j < 7; j++) {
        vendasVendedor += mat [i][j] 
    }
    console.log(`Total vendido pelo vendedor ${i + 1}: R$ ${vendasVendedor.toFixed(2)}`);
}

for (let j = 0; j < 7; j++) {
    let vendasSemana = 0
    for (let i = 0; i < 4; i++) {
        vendasSemana += mat [i][j] 
    }
    console.log(`Total vendido na semana ${j + 1}: R$ ${vendasSemana.toFixed(2)}`);
}

let maior = mat[0][0]; 
let melhorvendedor = 1
let melhorsemana = 1
for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 7; j++){
      if (mat[i][j] > maior) {
        maior = mat[i][j];
        melhorvendedor = i 
        melhorsemana = j 
    }  
    }
    
}
console.log(`O maior valor vendido foi ${maior.toFixed(2)} pelo vendedor ${melhorvendedor} na semana ${melhorsemana} `);

let SomaTotal = 0; 
for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 7; j++) {
        SomaTotal += mat [i][j] 
    }
    let media = SomaTotal / (4*7)
    console.log(`Total vendido: ${SomaTotal.toFixed(2)}`);
    console.log(`Media das vendas: ${media.toFixed(2)}`);
}