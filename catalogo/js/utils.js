// Extrai o identificador do video do YouTube a partir de uma URL.
function getYouTubeId(url) {
    // Retorna um video padrao quando nao houver URL.
    if (!url) return "7RUA0IOfar8";
    // Trata URLs do formato tradicional com parametro v=.
    if (url.includes("v=")) {
        // Separa apenas o id do video e descarta parametros extras.
        return url.split("v=")[1].split("&")[0];
    }
    // Trata URLs curtas ou caminhos simples pegando o ultimo trecho.
    return url.split("/").pop();
}

// Gera uma porcentagem aleatoria de relevancia para os cards.
function getRandomMatchScore() {
    // Retorna um numero entre 80 e 99.
    return Math.floor(Math.random() * 20 + 80);
}

// Gera uma duracao aleatoria para os cards.
function getRandomDuration(hasProgress) {
    // Se houver progresso, finge ser uma serie com varias temporadas.
    return hasProgress ? "10 temporadas" : "2h " + Math.floor(Math.random() * 59) + "m";
}

// Gera uma classificacao etaria aleatoria para os cards.
function getRandomAgeBadge() {
    // Alterna entre um selo simples e um selo com destaque vermelho.
    return Math.random() > 0.5 ? { text: "A16", class: "red-accent" } : { text: "16", class: "" };
}

// Expõe as funcoes utilitarias no escopo global para os outros scripts.
window.catalogoUtils = {
    // Disponibiliza a funcao que extrai o id do YouTube.
    getYouTubeId,
    // Disponibiliza a funcao que gera a porcentagem de relevancia.
    getRandomMatchScore,
    // Disponibiliza a funcao que gera a duracao.
    getRandomDuration,
    // Disponibiliza a funcao que gera a classificacao etaria.
    getRandomAgeBadge
};
