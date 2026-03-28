// Seleciona o body para aplicar o tema escolhido.
const body = document.body;
// Seleciona o botao visual que alterna entre os temas.
const themeToggleButton = document.getElementById("theme-toggle");
// Recupera o tema salvo anteriormente no navegador, se existir.
const savedTheme = localStorage.getItem("theme");
// Define o tema inicial usando o valor salvo ou o modo escuro como padrao.
const initialTheme = savedTheme || "dark";

// Aplica imediatamente o tema inicial ao body.
body.setAttribute("data-theme", initialTheme);

// Atualiza o estado de acessibilidade do toggle conforme o tema ativo.
function updateThemeToggleState() {
    // Descobre se o tema atual e o modo claro.
    const isLightTheme = body.getAttribute("data-theme") === "light";
    // Informa aos leitores de tela se o controle esta ativado.
    themeToggleButton.setAttribute("aria-pressed", String(isLightTheme));
    // Atualiza o rotulo acessivel para explicar a proxima acao do botao.
    themeToggleButton.setAttribute(
        "aria-label",
        isLightTheme ? "Ativar modo escuro" : "Ativar modo claro"
    );
}

// Ajusta o estado do toggle assim que a pagina termina de carregar.
updateThemeToggleState();

// Escuta o clique do usuario para trocar o tema.
themeToggleButton.addEventListener("click", () => {
    // Le o tema que esta ativo no momento do clique.
    const currentTheme = body.getAttribute("data-theme");
    // Define o proximo tema alternando entre light e dark.
    const nextTheme = currentTheme === "light" ? "dark" : "light";

    // Aplica o novo tema no body para o CSS reagir.
    body.setAttribute("data-theme", nextTheme);
    // Salva a preferencia do usuario no navegador.
    localStorage.setItem("theme", nextTheme);
    // Atualiza o estado visual e acessivel do toggle.
    updateThemeToggleState();
});
