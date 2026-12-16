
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

    dadosSaldo.datasets[0].data = [1500, 1800, 2000, 2300, 2500, 3000];

    dadosReceitas.datasets[0].data =  [2800, 3500, 3100, 4200, 3900, 5000];

    dadosDespesas.datasets[0].data = [950, 500, 1400, 350, 600, 450];

    graficoEvolucao.update();
    graficoReceitasMes.update();
    graficoDespesasCategoria.update();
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

        const dadosReceitas = {

            labels:["Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"],

            datasets:[{
                label: "Receitas",
                data: [2500, 3200, 2800, 4000, 3500, 4500]
            }]
        }

        const dadosDespesas = {

            labels:["Alimentação", "Transporte", "Moradia", "Saúde", "Lazer", "Educação"],

            datasets:[{
                label:"Despesas",
                data: [800, 350, 1200, 250, 400, 300]
            }]
        }

    // ------------------------------------------
    
    // ------------------------------------------
    // GRÁFICO DE EVOLUÇÃO DO SALDO
    // ------------------------------------------
        const graficoEvolucao = new Chart(graficoSaldo,{type: "line",data:dadosSaldo});

        const graficoReceitasMes = new Chart(graficoReceitas,{type: "line",data:dadosReceitas});

        const graficoDespesasCategoria = new Chart(graficoDespesas,{type:"bar",data:dadosDespesas});
    // ------------------------------------------
// ==========================================