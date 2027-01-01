function clickMenu() {
    if (menunav.style.display == "block") {
        menunav.style.display = "none"
    } else {
        menunav.style.display = "block"
    }
}

function mudouTamanho() {
    if (window.innerWidth >= 800) {
        menunav.style.display = "block"
    } else {
        menunav.style.display = "none"
    }
}

function abrir(nomebotao) {
    const nomediv = document.getElementById(nomebotao);
    const conteudo = document.getElementById("conteudo");
    const fundo = document.getElementById("main");
    const seta = document.getElementById(nomebotao+"but");

    if (!nomediv || !conteudo || !fundo) return;

    if (window.innerWidth < 800) { 
        // Animação de saída
        fundo.classList.remove("animate__slideInDown");
        fundo.classList.add("animate__animated", "animate__slideOutUp");

        fundo.addEventListener("animationend", function saida() {

            // Esconde todas as seções
            for (const elemento of conteudo.children) {
                elemento.style.display = "none";
            }

            // Mostra a seção escolhida
            nomediv.style.display = nomediv.id === "home" ? "" : "flex";

            // Reinicia a animação
            fundo.classList.remove("animate__slideOutUp");

            void fundo.offsetWidth;

            fundo.classList.add("animate__slideInDown");

        }, { once: true });
    } else {
        // Aqui a setinha gira
        if (seta) {
            seta.classList.toggle("conteudosseta")
        }

        // Animação de saída
        fundo.classList.remove("animate__slideInLeft");
        fundo.classList.add("animate__animated", "animate__slideOutLeft");

        fundo.addEventListener("animationend", function saida() {

            // Esconde todas as seções
            for (const elemento of conteudo.children) {
                elemento.style.display = "none";
            }

            // Mostra a seção escolhida
            nomediv.style.display = nomediv.id === "home" ? "" : "flex";

            // Reinicia a animação
            fundo.classList.remove("animate__slideOutLeft");

            void fundo.offsetWidth;

            fundo.classList.add("animate__slideInLeft");

        }, { once: true });
    }
}
