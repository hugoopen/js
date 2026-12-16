const btnTema = document.getElementById("btnTema")
btnTema.addEventListener("click", function() {
    document.body.classList.toggle("tema-escuro")
})

let livros =[]
const fetchLivro = async () => {
    try {
        const responde = await fetch("dados/livros.json") 
        if (!responde.ok) {
            throw new Error(`Resposta pelo status: ${responde.status}`);
        }
        livros = await responde.json()
        console.log(livros);
        exibirLivrosNaTela(livros)
        atualizacoesPorStatus()
        
    } catch (error) {
        console.error(error.message);
    }
}
fetchLivro()

const listrarTodosOsLivro = document.getElementById("listaLivros")
function exibirLivrosNaTela(listaLivros) {
    listrarTodosOsLivro.innerHTML = ""

    listaLivros.forEach(livro => {
        let disponivel = livro.disponivel ? "Disponível" : "Emprestado"

        listrarTodosOsLivro.innerHTML += `
        <div class="card ${livro.disponivel ? "" : "emprestado"}">
            <div class="capa">📘</div>
                <h3>${livro.titulo}</h3>
                <p>${livro.autor}</p>
                <p>${livro.categoria}</p>
                <p>${livro.ano}</p>
                <p class="status">${disponivel}</p>
                <button class="btn-acao" data-id="${livro.id}">${livro.disponivel ? "Emprestar" : "Devolver"}</button>
        </div>
        `
    });

    const butoes = document.querySelectorAll(".btn-acao")
    butoes.forEach(botao => {
        botao.addEventListener("click", () => {
            const id = Number(botao.dataset.id)
            const livrosEncontrado = livros.find(livro => livro.id === id)
            if (livrosEncontrado) {
                livrosEncontrado.disponivel = !livrosEncontrado.disponivel
                exibirLivrosNaTela(livros)
                atualizacoesPorStatus()
            }
        })
    });
}

const totalLivros = document.getElementById("totalLivros")
const totalDisponiveis = document.getElementById("totalDisponiveis")
const totalEmprestados = document.getElementById("totalEmprestados")
function atualizacoesPorStatus() {
    totalLivros.textContent = livros.length

    totalDisponiveis.textContent = livros.filter(livro => livro.disponivel === true).length

    totalEmprestados.textContent = livros.filter(livro => livro.disponivel === false).length
}