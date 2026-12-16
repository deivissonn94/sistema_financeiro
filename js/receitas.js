// ==========================================
// 1. ELEMENTOS HTML
// ==========================================

const formReceita = document.querySelector("#formReceita");

const descricao = document.querySelector("#descricao");
const categoria = document.querySelector("#categoria");
const conta = document.querySelector("#conta");
const valor = document.querySelector("#valor");
const data = document.querySelector("#data");

const listaReceitas = document.querySelector("#listaReceitas");

// ==========================================





// ==========================================
// 2. VARIÁVEIS DO SISTEMA
// ==========================================

const receitas = [];

// ==========================================


// ==========================================
// 3. EVENTOS E AÇÕES
// ==========================================

formReceita.addEventListener("submit",(event) =>{

    event.preventDefault();

    const descricaoValor = descricao.value;
    const categoriaValor = categoria.value;
    const contaValor = conta.value;
    const valorReceita = Number(valor.value);
    const dataRecebimento = data.value;

    const receita ={

        descricao: descricaoValor,
        categoria: categoriaValor,
        conta: contaValor,
        valor: valorReceita,
        data: dataRecebimento
    };

    receitas.push(receita);

    renderizarReceitas();
});

// ==========================================


// ==========================================
// 4. FUNÇÕES DO SISTEMA
// ==========================================
function renderizarReceitas(){

    listaReceitas.innerHTML = "";

    receitas.forEach((receita) =>{

        const linha = document.createElement("tr");

        linha.innerHTML =`
            <td>${receita.descricao}</td>
            <td>${receita.categoria}</td>
            <td>${receita.conta}</td>
            <td>${receita.data}</td>
            <td>${receita.valor}</td>
        `;

        listaReceitas.appendChild(linha);
    });
}

// ==========================================


