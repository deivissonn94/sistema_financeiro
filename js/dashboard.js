
// ==========================================
// 1. ELEMENTOS HTML
// ==========================================



const btnAtualizar = document.querySelector("#btnAtualizar");

const saldoAtual = document.querySelector(".valor-saldo");

const graficoSaldo = document.querySelector("#graficoSaldo");
const graficoReceitas = document.querySelector("#graficoReceitas");
const graficoDespesas = document.querySelector("#graficoDespesas");

// ==========================================







// ==========================================
// 2. VARIÁVEIS DO SISTEMA
// ==========================================

let saldo = 0;

// ==========================================








// ==========================================
// 3. EVENTOS E AÇÕES
// ==========================================

btnAtualizar.addEventListener("click", () =>{

    saldo = 500;
    atualizarSaldo();
    atualizarGrafico();
})

// ==========================================








// ==========================================
// 4. FUNÇÕES DO SISTEMA
// ==========================================

function atualizarSaldo(){

    saldoAtual.textContent = saldo.toLocaleString("pt-BR" ,{
        style:"currency",
        currency: "BRL"
    });
}

function atualizarGrafico (){

    graficoEvolucao.update();
}


// ==========================================










// ==========================================
// 5. GRÁFICOS DO DASHBOARD
// ==========================================

    // ------------------------------------------
    // DADOS DOS GRÁFICOS
    // ------------------------------------------

        const dadosSaldo = {

            labels:["Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],

            datasets: [{
                label: "Saldo",
                data: [1200, 1500, 1350, 1900, 2200, 2800]
            }]

        }

    // ------------------------------------------
    
    // ------------------------------------------
    // GRÁFICO DE EVOLUÇÃO DO SALDO
    // ------------------------------------------
        const graficoEvolucao = new Chart(graficoSaldo,{type: "line",data:dadosSaldo});
    // ------------------------------------------
// ==========================================