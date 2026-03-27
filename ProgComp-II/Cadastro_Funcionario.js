let biblioteca = [];

for (let i = 0; i < 6; i++) {
    let nome = prompt(`Informe o nome do funcionaio ${i + 1}:`);
    let cargo = prompt(`Informe o cargo do funcionario ${i + 1}:`).toLowerCase();
    let salario = Number(prompt(`Informe o salario do funcionario ${i + 1}:`));
    let tempoServico = Number(prompt(`Informe o tempo de serviço do funcionario ${i + 1}:`));

    let funcionarios = {
        nome : nome,
        cargo : cargo,
        salario : salario,
        tempoServico: tempoServico
    };

    biblioteca.push(funcionarios); //add as informações ao vinal como um vetor novo
}

for (let i = 0; i < biblioteca.length; i++) {
    if ((biblioteca[i].salario > 5000) && (biblioteca[i].tempoServico > 5)) { // salário acima de R$ 5.000 e mais de 5 anos de serviço
        console.log(
            `\nPessoas com salário acima de R$ 5.000 e mais de 5 anos de serviço:\n` +
            ` Nome: ${biblioteca[i].nome},\n ` +
            `Cargo: ${biblioteca[i].cargo},\n ` +
            `Salario: ${biblioteca[i].salario},\n ` +
            `Tempo de Servico: ${biblioteca[i].tempoServico}\n`
        );
    }
}

let maior = biblioteca[0]; //def biblioteca[0] pcomo maior para verificar com os proximos
for (let i = 1; i < biblioteca.length; i++) {
    if (biblioteca[i].salario > maior.salario) {// nome do funcionário com o maior salário.
        maior = biblioteca[i];
    }
}
console.log(`\nFuncionário com o maior salário: ${maior.nome} (${maior.salario} )`);

let soma = 0;
for (let i = 0; i < biblioteca.length; i++) {
    soma += biblioteca[i].salario; 
}
let media = soma / biblioteca.length; // Soma dos salrios/tamanho da biblioteca (nesse caso é 6)
console.log(`\nMédia de salarios: ${media.toFixed(2)}`);

let gerente = 0
for (let i = 0; i < biblioteca.length; i++) {
    if (biblioteca[i].cargo == "gerente"){
      gerente++
    }
}
console.log(`\nQuantidade de gerentes na empresa: ${gerente.toFixed(2)}`);