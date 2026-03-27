let biblioteca = []
let titulo, autor, ano, paginas

for (let i = 0; i < 5; i++){
    titulo = prompt(`Informe o titulo do livro ${i+1}:`)
    autor = prompt(`Informe o autor do livro ${i+1}:`)
    ano = prompt(`Informe o ano do livro ${i+1}:`)
    paginas = prompt(`Informe o numero de pgns do livro ${i+1}:`)


    let livro = {
        titulo: titulo,
        autor: autor,
        ano: ano,
        paginas: paginas

    };
    biblioteca.push(livro)
}
