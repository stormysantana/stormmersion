// Guarda todas as categorias e itens que serao renderizados no catalogo.
window.categories = [
    {
        // Define o titulo da primeira fileira.
        title: "Mais vistos",
        // Lista os itens da categoria.
        items: [
            {
                // Define uma capa horizontal de melhor qualidade para o primeiro item.
                img: "https://s2-techtudo.glbimg.com/vTJqVcEYxAIvbbz1JvJ0w6yy4-g=/0x0:1920x1080/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_08fbf48bc0524877943fe86e43087e7a/internal_photos/bs/2026/A/o/VuBDw1RKOSK7aZRzmdaw/o-agente-secreto-deve-levar-o-oscar-de-melhor-filme-defende-critico-do-the-guardian.jpg",
                // Marca o item como participante do top 10.
                top10: true,
                // Define o selo exibido no card.
                badge: "Clássico",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o progresso inicial assistido.
                progress: 50,
                // Define imagens de preview mais nitidas para a animacao do hover.
                previewFrames: [
                    "https://i.ytimg.com/vi/bLvqoHBptjg/hq720.jpg",
                    "https://i.ytimg.com/vi/bLvqoHBptjg/sddefault.jpg"
                ],
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=bLvqoHBptjg"
            },
            {
                // Define a capa do segundo item.
                img: "https://aventurasnahistoria.com.br/wp-content/uploads/entretenimento/gladiador_2_VvnGVes.jpg",
                // Define o progresso inicial assistido.
                progress: 0,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://aventurasnahistoria.com.br/wp-content/uploads/entretenimento/gladiador_2_VvnGVes.jpg"
                ],
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=cXg62-t8BWs"
            },
            {
                // Define a capa do terceiro item.
                img: "https://i.ytimg.com/vi/OQgySPQ5M3Y/maxresdefault.jpg",
                // Define o progresso inicial assistido.
                progress: 0,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://i.ytimg.com/vi/OQgySPQ5M3Y/maxresdefault.jpg",
                    "https://i.ytimg.com/vi/OQgySPQ5M3Y/hq720.jpg"
                ],
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=zckJCxYxn1g"
            },
            {
                // Define a capa do quarto item.
                img: "https://ingresso-a.akamaihd.net/img/cinema/cartaz/14413-destaque.jpg",
                // Define o progresso inicial assistido.
                progress: 0,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://ingresso-a.akamaihd.net/img/cinema/cartaz/14413-destaque.jpg"
                ],
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=a06zxOyQrAs"
            }
        ]
    },
    {
        // Define o titulo da segunda fileira.
        title: "Séries",
        // Lista os itens da categoria.
        items: [
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                // Marca o item como participante do top 10.
                top10: true,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o selo exibido no card.
                badge: "Nova temporada",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                // Marca o item como participante do top 10.
                top10: true,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o selo exibido no card.
                badge: "Novo episódio",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=600&auto=format&fit=crop",
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o selo exibido no card.
                badge: "Novidade",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            }
        ]
    },
    {
        // Define o titulo da terceira fileira.
        title: "Para maratonar",
        // Lista os itens da categoria.
        items: [
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                // Marca o item como participante do top 10.
                top10: true,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                // Marca o item como participante do top 10.
                top10: true,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o selo exibido no card.
                badge: "Novidade",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                // Marca o item como participante do top 10.
                top10: true,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o selo exibido no card.
                badge: "Novo episódio",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            },
            {
                // Define a capa do item.
                img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=600&auto=format&fit=crop",
                // Marca o item como participante do top 10.
                top10: true,
                // Define imagens de preview para a animacao do hover.
                previewFrames: [
                    "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop"
                ],
                // Define o selo exibido no card.
                badge: "Novo episódio",
                // Define a cor do selo exibido no card.
                badgeColor: "red",
                // Define o trailer do item.
                youtube: "https://www.youtube.com/watch?v=wLo9bfgla4k"
            }
        ]
    }
];
