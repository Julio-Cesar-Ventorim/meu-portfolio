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
