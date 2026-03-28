// Cria uma secao completa de carrossel com titulo e cards.
function createCarousel(category) {
    // Cria o bloco principal da secao.
    const section = document.createElement("div");
    // Define a classe da secao de slider.
    section.className = "slider-section";

    // Cria o cabecalho com titulo e indicadores.
    const header = document.createElement("div");
    // Define a classe do cabecalho do slider.
    header.className = "slider-header";

    // Cria o titulo da secao.
    const title = document.createElement("h2");
    // Define a classe do titulo.
    title.className = "slider-title";
    // Preenche o titulo com o nome da categoria.
    title.innerText = category.title;

    // Cria o bloco visual dos indicadores.
    const indicators = document.createElement("div");
    // Define a classe dos indicadores.
    indicators.className = "slider-indicators";

    // Adiciona o titulo ao cabecalho.
    header.appendChild(title);
    // Adiciona os indicadores ao cabecalho.
    header.appendChild(indicators);
    // Adiciona o cabecalho completo na secao.
    section.appendChild(header);

    // Cria a linha horizontal que recebera os cards.
    const row = document.createElement("div");
    // Define a classe da fileira de filmes.
    row.className = "movie-row";

    // Percorre todos os itens da categoria para montar os cards.
    category.items.forEach((item) => {
        // Cria um card para o item atual.
        const card = window.createCard(item);
        // Adiciona o card na linha do carrossel.
        row.appendChild(card);
    });

    // Adiciona a linha montada na secao.
    section.appendChild(row);
    // Retorna a secao completa pronta para ser usada.
    return section;
}

// Expõe a funcao de criar carrossel no escopo global.
window.createCarousel = createCarousel;
