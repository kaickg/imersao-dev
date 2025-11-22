let cardContainer = document.querySelector(".card-container");
let campoBusca = document.querySelector("#caixa-busca"); // Recomendo usar um ID para ser mais específico
let dados = [];

// 1. Carrega os dados iniciais quando a página é carregada
document.addEventListener("DOMContentLoaded", carregarDados);

// 2. Adiciona um "ouvinte" para o campo de busca com debounce
campoBusca.addEventListener("input", debounce(lidarComBusca));

// Função auxiliar para "debounce"
function debounce(func, delay = 300) {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}

// Função que realiza a busca
function lidarComBusca() {
    const termoBusca = campoBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(dado =>
        // Corrigido: "dado.nome" em vez de "dado.name"
        dado.nome.toLowerCase().includes(termoBusca) ||
        dado.descricao.toLowerCase().includes(termoBusca)
    );

    renderizarCards(dadosFiltrados);
}

async function carregarDados() {
    try {
        let resposta = await fetch("data.json");
        let dadosJson = await resposta.json();
        // Atribui diretamente o array de dados. Isso funciona para a estrutura JSON mais comum.
        dados = dadosJson; 
        renderizarCards(dados); // Mostra todos os cards inicialmente
    } catch (erro) {
        console.log("Falha ao buscar dados:", erro);
        cardContainer.innerHTML = "<p>Não foi possível carregar os dados. Tente novamente mais tarde.</p>";
    }
}

function renderizarCards(dadosParaRenderizar) {
    // Maneira mais eficiente e segura de limpar o container
    while (cardContainer.firstChild) {
        cardContainer.removeChild(cardContainer.firstChild);
    }

    if (dadosParaRenderizar.length === 0) {
        const p = document.createElement('p');
        p.textContent = "Nenhum resultado encontrado.";
        cardContainer.appendChild(p);
        return;
    }

    dadosParaRenderizar.forEach(dado => {
        // Criação programática dos elementos para evitar XSS e melhorar performance
        const article = document.createElement("article");
        article.classList.add("card");

        const h2 = document.createElement('h2');
        h2.textContent = dado.nome;

        const pAno = document.createElement('p');
        // Usa "ano" ou "ano_criacao" para garantir compatibilidade
        pAno.textContent = `Ano: ${dado.ano || dado.ano_criacao}`;

        const pDesc = document.createElement('p');
        pDesc.textContent = dado.descricao;

        const a = document.createElement('a');
        a.href = dado.link;
        a.target = "_blank";
        a.textContent = "Saiba mais";

        article.append(h2, pAno, pDesc, a);
        cardContainer.appendChild(article);
    });
}