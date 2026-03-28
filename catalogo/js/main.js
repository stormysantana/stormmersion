// Converte diferentes formatos de caminho da imagem para um src valido dentro do catalogo.
function normalizarImagemPerfil(caminhoImagem) {
    // Encerra quando nenhum caminho for informado.
    if (!caminhoImagem) {
        return "";
    }

    // Mantem URLs http e https como estao.
    if (caminhoImagem.startsWith("http://") || caminhoImagem.startsWith("https://")) {
        return caminhoImagem;
    }

    // Corrige caminhos absolutos do Windows ou file:/// para a pasta assets do projeto.
    if (caminhoImagem.startsWith("file:///") || caminhoImagem.includes("/assets/")) {
        const nomeArquivo = caminhoImagem.split("/").pop();

        if (nomeArquivo) {
            return `../assets/${decodeURIComponent(nomeArquivo)}`;
        }
    }

    // Ajusta caminhos relativos vindos da pagina inicial.
    if (caminhoImagem.startsWith("assets/")) {
        return `../${caminhoImagem}`;
    }

    // Mantem qualquer outro caminho informado.
    return caminhoImagem;
}

// Monta a pagina do catalogo com os dados e componentes disponiveis.
function initializeCatalogPage() {
    // Le os dados do perfil enviados pela URL.
    const parametrosUrl = new URLSearchParams(window.location.search);
    const nomePerfilUrl = parametrosUrl.get("nome");
    const imagemPerfilUrl = parametrosUrl.get("imagem");
    // Recupera o nome do perfil salvo na pagina inicial.
    const nomePerfilSalvo = localStorage.getItem("perfilAtivoNome");
    // Recupera a imagem do perfil salva na pagina inicial.
    const imagemPerfilSalva = localStorage.getItem("perfilAtivoImagem");
    // Prioriza os dados vindos da URL e usa o localStorage como fallback.
    const nomePerfil = nomePerfilUrl || nomePerfilSalvo;
    const imagemPerfil = normalizarImagemPerfil(imagemPerfilUrl || imagemPerfilSalva);

    // Sincroniza o localStorage quando a URL ja trouxe um perfil definido.
    if (nomePerfilUrl && imagemPerfilUrl) {
        localStorage.setItem("perfilAtivoNome", nomePerfilUrl);
        localStorage.setItem("perfilAtivoImagem", imagemPerfilUrl);
    }

    // Atualiza a navbar quando houver dados de perfil salvos.
    if (nomePerfil && imagemPerfil) {
        // Seleciona o link que exibe o nome do perfil.
        const kidsLink = document.querySelector(".kids-link");
        // Seleciona a imagem pequena do perfil na navbar.
        const profileIcon = document.querySelector(".profile-icon");
        // Seleciona o link que envolve o avatar do perfil.
        const profileMenu = document.querySelector(".profile-menu");

        // Atualiza o nome exibido na navbar.
        if (kidsLink) kidsLink.textContent = nomePerfil;
        // Atualiza a imagem exibida na navbar.
        if (profileIcon) profileIcon.src = imagemPerfil;
        // Deixa o avatar e o link coerentes com o perfil ativo.
        if (profileIcon) profileIcon.alt = `Avatar de ${nomePerfil}`;
        if (profileMenu) profileMenu.title = nomePerfil;
    }

    // Seleciona o container principal em que os carrosseis serao inseridos.
    const container = document.getElementById("main-content");
    // Lê as categorias globais ja carregadas pela pagina.
    const categories = window.categories;
    // Lê a funcao global que monta um carrossel completo.
    const createCarousel = window.createCarousel;

    // Interrompe a execucao quando faltar o container ou os dados necessarios.
    if (!container || !Array.isArray(categories) || typeof createCarousel !== "function") {
        // Encerra a inicializacao para evitar erros adicionais.
        return;
    }

    // Limpa o container antes de inserir os carrosseis.
    container.innerHTML = "";

    // Percorre todas as categorias cadastradas.
    categories.forEach((category) => {
        // Cria um carrossel completo para a categoria atual.
        const carousel = createCarousel(category);
        // Adiciona o carrossel montado ao container principal.
        container.appendChild(carousel);
    });
}

// Executa imediatamente quando o documento ja estiver pronto.
if (document.readyState !== "loading") {
    // Inicializa a pagina sem esperar outro evento.
    initializeCatalogPage();
} else {
    // Aguarda o carregamento do HTML quando necessario.
    document.addEventListener("DOMContentLoaded", initializeCatalogPage);
}
