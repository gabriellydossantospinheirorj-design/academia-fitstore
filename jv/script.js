document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       BOTÃO "ADICIONAR AO CARRINHO"
    ===================================================== */

    window.adicionarCarrinho = function (produto) {

        // Mensagem visual
        mostrarNotificacao(
            "✓ " + produto + " foi adicionado ao carrinho!"
        );

    };


    /* =====================================================
       SISTEMA DE NOTIFICAÇÃO
    ===================================================== */

    function mostrarNotificacao(mensagem) {

        // Verifica se já existe uma notificação
        const antiga = document.querySelector(".notificacao");

        if (antiga) {
            antiga.remove();
        }

        // Cria a notificação
        const notificacao = document.createElement("div");

        notificacao.className = "notificacao";

        notificacao.innerHTML = `
            <i class="bi bi-check-circle-fill"></i>
            <span>${mensagem}</span>
        `;

        document.body.appendChild(notificacao);


        // Mostra a notificação
        setTimeout(() => {
            notificacao.classList.add("mostrar");
        }, 100);


        // Remove depois de alguns segundos
        setTimeout(() => {

            notificacao.classList.remove("mostrar");

            setTimeout(() => {
                notificacao.remove();
            }, 300);

        }, 3000);

    }


    /* =====================================================
       BOTÃO VOLTAR AO TOPO
    ===================================================== */

    const btnTopo = document.getElementById("btnTopo");

    if (btnTopo) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {
                btnTopo.classList.add("mostrar");
            } else {
                btnTopo.classList.remove("mostrar");
            }

        });


        btnTopo.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    /* =====================================================
       NAVBAR AO ROLAR A PÁGINA
    ===================================================== */

    const navbar = document.querySelector(".navbar");

    if (navbar) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 50) {

                navbar.style.padding = "8px 0";

            } else {

                navbar.style.padding = "15px 0";

            }

        });

    }


    /* =====================================================
       ANIMAÇÃO DOS CARDS
    ===================================================== */

    const cards = document.querySelectorAll(".produto-card");

    const observador = new IntersectionObserver(
        function (entradas) {

            entradas.forEach(function (entrada) {

                if (entrada.isIntersecting) {

                    entrada.target.style.opacity = "1";
                    entrada.target.style.transform = "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


    cards.forEach(function (card) {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";

        observador.observe(card);

    });


    /* =====================================================
       FECHAR MENU MOBILE AO CLICAR EM UM LINK
    ===================================================== */

    const linksMenu = document.querySelectorAll(".navbar-nav .nav-link");

    const menu = document.getElementById("menuPrincipal");

    linksMenu.forEach(function (link) {

        link.addEventListener("click", function () {

            if (
                menu &&
                menu.classList.contains("show")
            ) {

                const botaoMenu =
                    document.querySelector(".navbar-toggler");

                if (botaoMenu) {
                    botaoMenu.click();
                }

            }

        });

    });


    /* =====================================================
       ANO AUTOMÁTICO DO RODAPÉ
    ===================================================== */

    const copyright = document.querySelector(".copyright");

    if (copyright) {

        const anoAtual = new Date().getFullYear();

        copyright.innerHTML =
            `© ${anoAtual} Academia Fit Store. Todos os direitos reservados.`;

    }

});