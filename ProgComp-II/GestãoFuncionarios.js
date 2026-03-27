function cadastroInicial(funcionario){
    funcionario.push({ nome: "Taylor", cargo: "Operaria", salario: 1500 })
    funcionario.push({ nome: "Carlos", cargo: "CEO", salario: 10 })
    funcionario.push({ nome: "Beatriz", cargo: "RH", salario: 2500 })
}

function main(){
    let vetor = []
    cadastroInicial(vetor) 
    let opcao
    do {
        opcao = Number(prompt(`
            1. Cadastrar Novo Funcionario  
            2. Lista sobre os funcionarios
            3. Aumentar o salário de todos em 10%
            4. Buscar salário pelo nome
            5. Atualizar cargo de um funcionário
            6. Remover funcionário pelo nome
            7. Média salarial da empresa
            8. +15% no salário dos abaixo da média e promove
            9. Funcionario com o maior salario
            10. Atualizar salario do Funcionario
            11. Funcionario com o menor salario
            12. Ordem Crescente de salarios
            13. Diferença salarial entre o maior e menor salario
            14. Quantos funcionarios há abaixo da media salarial
            15. Encerrar o programa`))

        switch(opcao){
            case 1: cadastrarFuncionario(vetor); break; //ok
            case 2: listarNomes(vetor); break; //ok
            case 3: aumentarSalario(vetor); break; //ok
            case 4: let salarioBuscar = prompt(`Informe o nome do funcionario`) //ok
                    buscaSalario(vetor, salarioBuscar)
                    break;
            case 5: let cargoAtualizado = prompt(`Informe nome para atualizar o cargo`) //ok
                    atualizarCargo(vetor, cargoAtualizado)
                    break
            case 6: let nomeRemove = prompt(`Informe nome para remover`) //ok
                    removeAluno(vetor, nomeRemove)
                    break
            case 7: let mediaS = mediaSalarial(vetor) //ok
                    console.log(mediaS)
                    break;
            case 8: aumentarSalario(vetor);break; 
            case 9: maiorSalario(vetor); break; //ok
            case 10: let nomeSalario = prompt(`Informe nome para atualizar o Salario`) //ok
                    atualizarSalario(vetor, nomeSalario)
                    break;
            case 11: menorSalario(vetor); break;
            case 12: ordemCrescente(vetor); break;
            case 13: diferencaSalario(vetor); break;
            case 14: qntdabaixo(vetor); break;
            case 15: alert('Programa encerrado'); break;
            default: alert('Opção inválida'); break;
        }
    }
    while (opcao != 15);
    console.log(vetor)
}
main()

function cadastrarFuncionario(funcionario){
    funcionario.push({
        nome: prompt(`Informe nome do funcionario: `),
        cargo: prompt(`Informe cargo do novo aluno: `),
        salario: Number(prompt(`Informe o salario do funcionario: `)),
    })
}

function listarNomes(funcionario){
    console.log(`\n`)
    for (let i = 0; i < funcionario.length; i++) {
        console.log(`Nome: ${funcionario[i].nome}, Cargo: ${funcionario[i].cargo}, Salario: ${funcionario[i].salario}` )
    }
}

function aumentarSalario(funcionario){
     for (let i = 0; i < funcionario.length; i++) {
        funcionario.salario*=1.1
    }
}

function buscaSalario(funcionario, nome){
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].nome == nome){ // encontrei funcionario
            console.log(`O funcionario ${funcionario[i].nome} tem o salario de R$ ${funcionario[i].salario}`)
            return // sai da função
        }
    }
    // não encontrou
    console.log(`Funcionario não encontrado`)
}


function atualizarCargo(funcionario, nome ){
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].nome == nome){ // encontrei aluno
            cargo1= prompt(`Digite o Cargo: `)
            funcionario[i].cargo = cargo1
            alert('Cargo atualizado com sucesso')
            console.log(`O funcionario ${funcionario[i].nome} tem o cargo ${funcionario[i].cargo}`)
            return // sai da função
        }
    }
    // não encontrou
    console.log('Funcionario não encontrado')
}

function removeFuncionario(funcionario, nome){
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].nome == nome){ // encontrei aluno
            funcionario.splice(i, 1) // remove do vetor
            console.log(`Funcionario removido com sucesso`)
            return // sai da função
        }
    }
    // não encontrou
    alert('Funcionario não encontrado')
}

function mediaSalarial(funcionario){
    let salarios=0
    for(let i=0;i<funcionario.length;i++){
        salarios+=funcionario[i].salario
    }

    let media = salarios/funcionario.length
    console.log(`A media salarial da empresa é ${media}`)
}

function aumentarSalario(funcionario){
    let salarios = 0
    for(let i=0;i<funcionario.length;i++){
        salarios+=funcionario[i].salario
    }
    media = salarios/funcionario.length
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].salario < media){
            funcionario[i].salario*=1.15
            funcionario[i].cargo = "Analista Junior"
        }
    }
        
}

function maiorSalario(funcionario){
    let maior = funcionario[0].salario
    for(let i=0;i<funcionario.length;i++){
        if (maior < funcionario[i].salario){
            maior = funcionario[i].salario
        }
    }
    let maiorFuncionario, maiorSalario
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].salario == maior){
            maiorFuncionario = funcionario[i].nome
            maiorSalario = funcionario[i].salario
        }
    }
    console.log(`O funcionario com maior salario é ${maiorFuncionario} com o R$ ${maiorSalario}`)
}

function atualizarSalario (funcionario, nome){
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].nome == nome){ // encontrei funcionario
            let salarioNovo = 0
            salarioNovo = Number(prompt(`Informe o novo salario do funcionario ${funcionario[i].nome}:`))
            funcionario[i].salario = salarioNovo
            console.log(`Funcionario ${funcionario[i].nome} agora recebe ${funcionario[i].salario}`)
            return // sai da função
        }
    }
    // não encontrou
    alert('Funcionario não encontrado')
}    

function menorSalario(funcionario){
    let menor = funcionario[0].salario
    for(let i=0;i<funcionario.length;i++){
        if (menor > funcionario[i].salario){
            menor = funcionario[i].salario
        }
    }
    let menorFuncionario
    let menorS
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].salario == menor){
            menorFuncionario = funcionario[i].nome
            menorS = funcionario[i].salario
        }
    }
    console.log(`O funcionario com menor salario é ${menorFuncionario} com o salario de R$ ${menorS}`)
}

function diferencaSalario(funcionario){
    let menor = funcionario[0].salario
    for(let i=0;i<funcionario.length;i++){
        if (menor > funcionario[i].salario){
            menor = funcionario[i].salario
        }
    }

    let maior = funcionario[0].salario
    for(let i=0;i<funcionario.length;i++){
        if (maior < funcionario[i].salario){
            maior = funcionario[i].salario
        }
    }

    let diferenca = maior-menor
    console.log(`a diferença é de ${diferenca}`)
}

function qntdabaixo (funcionario){
    let salarios=0
    for(let i=0;i<funcionario.length;i++){
        salarios+=funcionario[i].salario
    }
    let media = salarios/funcionario.length
    let qntd = 0
    for(let i=0;i<funcionario.length;i++){
        if (funcionario[i].salario < media){
            qntd++
        }
    }

    console.log (`Ha ${qntd} funcionarios que recebem abaixo da media salarial`)
}

function ordemCrescente(funcionario) {
    // cria uma cópia para não alterar a lista original (opcional)
    let ordenado = [...funcionario].sort((a, b) => a.salario - b.salario)

    console.log("Funcionários em ordem crescente de salário:\n")
    for (let i = 0; i < ordenado.length; i++) {
        console.log(`Nome: ${ordenado[i].nome}, Cargo: ${ordenado[i].cargo}, Salário: R$ ${ordenado[i].salario}`)
    }
}