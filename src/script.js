document.addEventListener("DOMContentLoaded", () => {

    const botoes = document.querySelectorAll(".btn-filtro");
    const pratos = document.querySelectorAll(".prato");

    // FILTRO
    botoes.forEach(botao => {
        botao.addEventListener("click", () => {

            // ativa botão
            botoes.forEach(btn => btn.classList.remove("ativo"));
            botao.classList.add("ativo");

            const categoria = botao.dataset.categoria;

            pratos.forEach(prato => {
                const categoriaPrato = prato.dataset.categoria;

                if (categoriaPrato === categoria) {
                    prato.classList.remove("esconder");
                } else {
                    prato.classList.add("esconder");
                }
            });

        });
    });

    // inicia mostrando pratos
    const primeiroBotao = document.querySelector('[data-categoria="prato"]');
    if (primeiroBotao) {
        primeiroBotao.click();
    }

    // botão hero desaparecer ao rolar
    const botaoHero = document.querySelector(".btn-cardapio");

    if (botaoHero) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 100) {
                botaoHero.classList.add("esconder-botao");
            } else {
                botaoHero.classList.remove("esconder-botao");
            }
        });
    }

});