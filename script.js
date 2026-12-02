/* Jefferson Alves — Advocacia · interações da landing page */
(() => {
  "use strict";

  const NUMERO = "5511994818158";
  const MENSAGEM_PADRAO = "Olá, Jefferson. Vim pelo site e gostaria de falar sobre o meu caso.";

  const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------- links de WhatsApp --- */
  // Todo link com data-wa recebe o texto certo para aquele botão.
  document.querySelectorAll("[data-wa]").forEach((link) => {
    const texto = (link.getAttribute("data-wa") || "").trim() || MENSAGEM_PADRAO;
    link.href = `https://wa.me/${NUMERO}?text=${encodeURIComponent(texto)}`;
    link.target = "_blank";
    link.rel = "noopener";
  });

  /* ------------------------------------------------------------ topo ----- */
  const topo = document.querySelector(".topo");
  const aoRolar = () => {
    if (topo) topo.classList.toggle("rolado", window.scrollY > 20);
  };
  aoRolar();
  window.addEventListener("scroll", aoRolar, { passive: true });

  /* ------------------------------------------------------------ menu ----- */
  const botao = document.querySelector("#menu-botao");
  const menu = document.querySelector("#menu");

  const fecharMenu = () => {
    if (!menu || !botao) return;
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
    botao.setAttribute("aria-label", "Abrir menu");
  };

  if (botao && menu) {
    botao.addEventListener("click", () => {
      const aberto = menu.classList.toggle("aberto");
      botao.setAttribute("aria-expanded", String(aberto));
      botao.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });

    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", fecharMenu));

    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") fecharMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 860) fecharMenu();
    });
  }

  /* -------------------------------------------------------- animações ---- */
  const elementos = Array.from(document.querySelectorAll(".revelar"));

  if (reduzirMovimento || !("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visivel"));
  } else {
    // pequeno escalonamento entre irmãos, para a entrada não ficar em bloco
    const contagem = new Map();
    elementos.forEach((el) => {
      const pai = el.parentElement;
      const n = contagem.get(pai) || 0;
      contagem.set(pai, n + 1);
      el.style.transitionDelay = `${Math.min(n * 70, 240)}ms`;
    });

    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add("visivel");
          observador.unobserve(entrada.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    elementos.forEach((el) => observador.observe(el));
  }

  /* --------------------------------------------------- botão flutuante --- */
  const flutuante = document.querySelector(".wa-flutuante");
  if (flutuante) {
    const conferir = () => {
      flutuante.classList.toggle("visivel", window.scrollY > 620);
    };
    conferir();
    window.addEventListener("scroll", conferir, { passive: true });
  }

  /* -------------------------------------------------- seção no menu ------ */
  const secoes = Array.from(document.querySelectorAll("main section[id]"));
  const linksMenu = Array.from(document.querySelectorAll(".menu > a[href^='#']"));

  if (secoes.length && linksMenu.length && "IntersectionObserver" in window) {
    const vigia = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          const id = entrada.target.id;
          linksMenu.forEach((link) =>
            link.classList.toggle("atual", link.getAttribute("href") === `#${id}`),
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    secoes.forEach((secao) => vigia.observe(secao));
  }
})();
