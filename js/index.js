// Salva no localStorage o perfil clicado para uso na pagina de catalogo.
function salvarPerfilAtivo(event) {
    // Recupera o link clicado e seus atributos de dados.
    const linkPerfil = event.currentTarget;
    const nomePerfil = linkPerfil.dataset.profileName;
    const caminhoImagem = linkPerfil.dataset.profileImage;

    // Encerra a funcao se faltar alguma informacao do perfil.
    if (!nomePerfil || !caminhoImagem) {
        return;
    }

    // Converte o caminho relativo em uma URL completa para funcionar tambem dentro da pasta do catalogo.
    const imagemPerfil = new URL(caminhoImagem, document.baseURI).href;

    // Guarda o nome e a imagem nas chaves lidas pelo catalogo.
    localStorage.setItem("perfilAtivoNome", nomePerfil);
    localStorage.setItem("perfilAtivoImagem", imagemPerfil);

    // Mantem o link do catalogo personalizado mesmo quando o navegador ignora o localStorage no arquivo local.
    const urlCatalogo = new URL(linkPerfil.getAttribute("href"), document.baseURI);
    urlCatalogo.searchParams.set("nome", nomePerfil);
    urlCatalogo.searchParams.set("imagem", imagemPerfil);
    linkPerfil.href = urlCatalogo.href;
}

// Ativa o salvamento para todos os perfis da pagina inicial.
document.querySelectorAll(".profile-link").forEach((linkPerfil) => {
    linkPerfil.addEventListener("click", salvarPerfilAtivo);
});
