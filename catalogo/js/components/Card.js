// Cria o elemento visual de um card do catalogo.
function createCard(item) {
    // Recupera as funcoes utilitarias globais ou usa funcoes locais de seguranca.
    const utils = window.catalogoUtils || {};
    // Usa a funcao global de YouTube quando disponivel ou aplica um fallback.
    const getYouTubeId = utils.getYouTubeId || function (url) {
        // Retorna um video padrao quando nao houver URL.
        if (!url) return "7RUA0IOfar8";
        // Trata URLs do formato tradicional com parametro v=.
        if (url.includes("v=")) {
            // Retorna apenas o id do video sem parametros extras.
            return url.split("v=")[1].split("&")[0];
        }
        // Usa o ultimo trecho da URL como id do video.
        return url.split("/").pop();
    };
    // Usa a funcao global de porcentagem quando disponivel ou aplica um fallback.
    const getRandomMatchScore = utils.getRandomMatchScore || function () {
        // Retorna um numero entre 80 e 99.
        return Math.floor(Math.random() * 20 + 80);
    };
    // Usa a funcao global de duracao quando disponivel ou aplica um fallback.
    const getRandomDuration = utils.getRandomDuration || function (hasProgress) {
        // Retorna texto de serie ou filme conforme o item.
        return hasProgress ? "10 temporadas" : "2h " + Math.floor(Math.random() * 59) + "m";
    };
    // Usa a funcao global de classificacao quando disponivel ou aplica um fallback.
    const getRandomAgeBadge = utils.getRandomAgeBadge || function () {
        // Alterna entre selo simples e selo com destaque vermelho.
        return Math.random() > 0.5 ? { text: "A16", class: "red-accent" } : { text: "16", class: "" };
    };

    // Cria o container principal do card.
    const card = document.createElement("div");
    // Define a classe base do card.
    card.className = "movie-card";

    // Marca o card com a classe de progresso quando existir progresso.
    if (item.progress) {
        // Adiciona a classe responsavel pela barra de progresso.
        card.classList.add("has-progress");
    }

    // Cria a imagem de capa do item.
    const img = document.createElement("img");
    // Define a origem da imagem.
    img.src = item.img;
    // Define um texto alternativo basico para acessibilidade.
    img.alt = "Movie cover";

    // Extrai o identificador do video a partir da URL fornecida.
    const videoId = getYouTubeId(item.youtube);
    // Usa frames definidos no proprio item quando existirem.
    const configuredPreviewFrames = Array.isArray(item.previewFrames) && item.previewFrames.length > 0;
    // Monta a lista final de imagens de preview, priorizando frames configurados e caindo para a propria capa.
    const previewFrames = configuredPreviewFrames ? item.previewFrames : [item.img];

    // Cria a camada que exibira a animacao de preview.
    const preview = document.createElement("div");
    // Define a classe da area de preview.
    preview.className = "card-preview";

    // Guarda as imagens de preview criadas para alternancia posterior.
    const previewImages = previewFrames.map((frameSrc, index) => {
        // Cria uma imagem para cada frame.
        const frame = document.createElement("img");
        // Define a classe base de cada frame.
        frame.className = "card-preview-frame";
        // Define a origem do frame.
        frame.src = frameSrc;
        // Define um texto alternativo para acessibilidade.
        frame.alt = "Preview do trailer";
        // Deixa o primeiro frame ativo por padrao.
        if (index === 0) {
            frame.classList.add("active");
        }
        // Adiciona o frame na camada de preview.
        preview.appendChild(frame);
        // Retorna a referencia do frame criado.
        return frame;
    });

    // Adiciona a camada de preview ao card.
    card.appendChild(preview);
    // Adiciona a imagem de capa ao card.
    card.appendChild(img);

    // Gera o selo etario do card.
    const ageBadge = getRandomAgeBadge();

    // Cria o painel inferior com os detalhes do card.
    const details = document.createElement("div");
    // Define a classe do bloco de detalhes.
    details.className = "card-details";
    // Preenche o HTML interno do painel de detalhes.
    details.innerHTML = `
        <div class="details-buttons">
            <div class="left-buttons">
                <button class="btn-icon btn-play-icon"><i class="fas fa-play" style="margin-left:2px;"></i></button>
                ${item.progress ? '<button class="btn-icon"><i class="fas fa-check"></i></button>' : '<button class="btn-icon"><i class="fas fa-plus"></i></button>'}
                <button class="btn-icon"><i class="fas fa-thumbs-up"></i></button>
            </div>
            <div class="right-buttons">
                <button class="btn-icon"><i class="fas fa-chevron-down"></i></button>
            </div>
        </div>
        <div class="details-info">
            <span class="match-score">${getRandomMatchScore()}% relevante</span>
            <span class="age-badge ${ageBadge.class}">${ageBadge.text}</span>
            <span class="duration">${getRandomDuration(item.progress)}</span>
            <span class="resolution">HD</span>
        </div>
        <div class="details-tags">
            <span>Empolgante</span>
            <span>Animação</span>
            <span>Ficção</span>
        </div>
    `;
    // Adiciona o painel de detalhes ao card.
    card.appendChild(details);

    // Cria a barra de progresso quando o item possui progresso.
    if (item.progress) {
        // Cria o container da barra de progresso.
        const pbContainer = document.createElement("div");
        // Define a classe do container da barra.
        pbContainer.className = "progress-bar-container";
        // Cria o valor preenchido da barra.
        const pbValue = document.createElement("div");
        // Define a classe do valor preenchido.
        pbValue.className = "progress-value";
        // Ajusta a largura da barra com base no progresso do item.
        pbValue.style.width = `${item.progress}%`;
        // Coloca o preenchimento dentro do container.
        pbContainer.appendChild(pbValue);
        // Adiciona a barra de progresso ao card.
        card.appendChild(pbContainer);
    }

    // Guarda a referencia do temporizador que inicia o preview.
    let playTimeout;
    // Guarda a referencia do temporizador que alterna os frames.
    let previewInterval;
    // Guarda o indice do frame atualmente visivel.
    let currentPreviewIndex = 0;

    // Troca visualmente o frame ativo da animacao.
    function showPreviewFrame(nextIndex) {
        // Percorre todos os frames para atualizar o estado visual.
        previewImages.forEach((frame, index) => {
            // Ativa apenas o frame correspondente ao indice informado.
            frame.classList.toggle("active", index === nextIndex);
        });
    }

    // Reage quando o ponteiro entra no card.
    card.addEventListener("mouseenter", () => {
        // Mede a posicao atual do card na tela.
        const rect = card.getBoundingClientRect();
        // Mede a largura visivel da janela.
        const windowWidth = window.innerWidth;

        // Ajusta a origem de expansao para nao cortar o card na esquerda.
        if (rect.left < 100) {
            // Define a origem a partir da esquerda.
            card.classList.add("origin-left");
        } else if (rect.right > windowWidth - 100) {
            // Ajusta a origem para a direita quando o card estiver perto da borda direita.
            card.classList.add("origin-right");
        }

        // Espera um pouco antes de iniciar a animacao do preview.
        playTimeout = setTimeout(() => {
            // Torna o preview visivel acima da capa.
            preview.classList.add("playing");
            // Esconde a imagem de capa enquanto o preview estiver ativo.
            img.classList.add("playing-video");
            // Reinicia a animacao sempre do primeiro frame.
            currentPreviewIndex = 0;
            // Mostra o primeiro frame.
            showPreviewFrame(currentPreviewIndex);
            // Inicia a troca automatica entre os frames apenas quando houver mais de uma imagem boa.
            if (previewImages.length > 1) {
                // Inicia a alternancia entre os frames com um ritmo mais suave.
                previewInterval = setInterval(() => {
                    // Avanca para o proximo frame em loop.
                    currentPreviewIndex = (currentPreviewIndex + 1) % previewImages.length;
                    // Atualiza o frame exibido.
                    showPreviewFrame(currentPreviewIndex);
                }, 900);
            }
        }, 600);
    });

    // Reage quando o ponteiro sai do card.
    card.addEventListener("mouseleave", () => {
        // Cancela a inicializacao atrasada do preview.
        clearTimeout(playTimeout);
        // Interrompe a alternancia entre frames.
        clearInterval(previewInterval);
        // Remove o estado visual de preview ativo.
        preview.classList.remove("playing");
        // Mostra novamente a imagem do card.
        img.classList.remove("playing-video");
        // Reinicia o indice do frame para o estado inicial.
        currentPreviewIndex = 0;
        // Volta a exibir o primeiro frame.
        showPreviewFrame(currentPreviewIndex);
        // Remove o ajuste de origem da esquerda.
        card.classList.remove("origin-left");
        // Remove o ajuste de origem da direita.
        card.classList.remove("origin-right");
    });

    // Retorna o card montado.
    return card;
}

// Expõe a funcao de criar card no escopo global.
window.createCard = createCard;
