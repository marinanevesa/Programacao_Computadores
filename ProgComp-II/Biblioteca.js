let biblioteca = [];

for (let i = 0; i < 5; i++) {
    let titulo = prompt(`Informe o título do livro ${i + 1}:`);
    let autor = prompt(`Informe o autor do livro ${i + 1}:`);
    let ano = Number(prompt(`Informe o ano de publicação do livro ${i + 1}:`));
    let paginas = Number(prompt(`Informe o número de páginas do livro ${i + 1}:`));

    let livro = {
        titulo: titulo,
        autor: autor,
        ano: ano,
        paginas: paginas
    };

    biblioteca.push(livro); //add as informações ao vinal como um vetor novo
}

for (let i = 0; i < biblioteca.length; i++) { // Exibir todos os livros
    console.log(
        `Título: ${biblioteca[i].titulo}, ` +
        `Autor: ${biblioteca[i].autor}, ` +
        `Ano: ${biblioteca[i].ano}, ` +
        `Páginas: ${biblioteca[i].paginas}`
    );
}

for (let i = 0; i < biblioteca.length; i++) {
    if (biblioteca[i].paginas > 300) { // Livros com mais de 300 páginas
        console.log(
            `\nLivros com mais de 300 páginas:\n` +
            `Título: ${biblioteca[i].titulo}, ` +
            `Autor: ${biblioteca[i].autor}, ` +
            `Ano: ${biblioteca[i].ano}, ` +
            `Páginas: ${biblioteca[i].paginas}`
        );
    }
}


let maior = biblioteca[0]; //def biblioteca[0] pcomo maior para verificar com os proximos
for (let i = 1; i < biblioteca.length; i++) {
    if (biblioteca[i].paginas > maior.paginas) {// Livro com maior número de páginas
        maior = biblioteca[i];
    }
}
console.log(`\nLivro com maior número de páginas: ${maior.titulo} (${maior.paginas} páginas)`);


let soma = 0;
for (let i = 0; i < biblioteca.length; i++) {
    soma += biblioteca[i].paginas; 
}
let media = soma / biblioteca.length; // Soma das paginas/tamanho da biblioteca (nesse caso é 5)
console.log(`\nMédia de páginas: ${media.toFixed(2)}`);

