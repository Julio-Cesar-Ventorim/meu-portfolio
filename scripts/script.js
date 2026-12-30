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
/*
function abrir(nomebotao) {
    const nomediv = document.getElementById(nomebotao);
    const conteudo = document.getElementById("conteudo");
    const fundo = document.getElementById("main");
    
    if (!nomediv || !fundo) return;

    for (const elemento of conteudo.children) {
        elemento.style.display = "none";
    }

    nomediv.style.display = nomediv.id === "home" ? "" : "block";
    fundo.classList.add("animate__slideOutLeft")

    if (nomediv.style.display == "block") {
        fundo.classList.remove("animate__slideOutLeft");
        fundo.classList.add("animate__slideInLeft");
    }

}
*/

function abrir(nomebotao) {
    const nomediv = document.getElementById(nomebotao);
    const conteudo = document.getElementById("conteudo");
    const fundo = document.getElementById("main");
    const setas = document.getElementsByClassName("conteudos");

    if (!nomediv || !conteudo || !fundo) return;

    /*setas.addEventListener("click", function(){
        for (const seta of setas) {
            if (seta.id == nomediv) {
                document.body.style.backgroundColor = "red";
            }
        }
    });*/
    if (window.innerWidth < 800) { 
        for (const seta of setas) {
            seta.addEventListener("click", function(){
                if (seta.id == nomediv) {
                    document.body.style.backgroundColor = "red";
                }
            });
        }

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
        for (const seta of setas) {
            seta.addEventListener("click", function(){
                if (seta.id == nomediv) {
                    document.body.style.backgroundColor = "red";
                }
            });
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
