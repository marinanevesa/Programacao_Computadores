let biblioteca = [];

for (let i = 0; i < 7; i++) {
    let nomeProjeto = prompt(`Informe o nome do projeto ${i + 1}:`);
    let empresa = prompt(`Informe o nome da empresa ${i + 1}:`).toLowerCase();
    let duracaoMeses  = Number(prompt(`Informe a duração do projeto ${i + 1}:`));
    let orcamento  = Number(prompt(`Informe o orçamento ${i + 1}:`));

    let projetos = {
        nomeProjeto : nomeProjeto,
        empresa : empresa,
        duracaoMeses : duracaoMeses,
        orcamento: orcamento
    };

    biblioteca.push(projetos); //add as informações ao final como um vetor novo
}

for (let i = 0; i < biblioteca.length; i++) {
    if ((biblioteca[i].duracaoMeses > 12) && (biblioteca[i].orcamento > 1000000)) { 
        console.log(
            `\nProjetos com duração superior a 12 meses e orçamento acima de R$ 1.000.000,00 :\n` +
            ` Nome do Projeto: ${biblioteca[i].nomeProjeto},\n ` +
            `Empresa: ${biblioteca[i].empresa},\n ` +
            `Duração: ${biblioteca[i].duracaoMeses},\n ` +
            `Orçamento: ${biblioteca[i].orcamento}\n`
        );
    }
}

let maior = biblioteca[0]; 
for (let i = 1; i < biblioteca.length; i++) {
    if (biblioteca[i].orcamento > maior.orcamento) {
        maior = biblioteca[i];
    }
}
console.log(`\Projeto com o maior orcamento: ${maior.nomeProjeto} (${maior.orcamento} )`);

let soma = 0;
for (let i = 0; i < biblioteca.length; i++) {
    soma += biblioteca[i].duracaoMeses; 
}
let media = soma / biblioteca.length; // Soma dos salrios/tamanho da biblioteca (nesse caso é 6)
console.log(`\nMédia de duração dos projetos: ${media.toFixed(2)}`);

let InovaTech = 0
for (let i = 0; i < biblioteca.length; i++) {
    if (biblioteca[i].empresa == "inovatech"){
      InovaTech++
    }
}
console.log(`\nQuantidade de projetos que foram realizados pela empresa InovaTech : ${InovaTech.toFixed(2)}`);

let totalGasto = 0;

for (let i = 0; i < biblioteca.length; i++) {
    if (biblioteca[i].duracaoMeses < 6) { 
        totalGasto += biblioteca[i].orcamento;
    }
}

console.log(
    `Total gasto apenas com os projetos que têm menos de 6 meses de duração: ${totalGasto}`
);