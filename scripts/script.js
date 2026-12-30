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
