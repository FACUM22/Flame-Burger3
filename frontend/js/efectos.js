/* Efectos visuales de Flame Burger. No toca el carrito ni los pedidos: solo observa la página. */
(function () {
  var $ = function (s) { return document.querySelector(s); };

  /* Barra de progreso y encabezado */
  var header = $(".header"), barra = $("#progreso");
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 30);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    barra.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Brasas que suben en la portada */
  var box = $("#embers");
  if (box && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    for (var i = 0; i < 22; i++) {
      var e = document.createElement("i");
      e.style.setProperty("--x", Math.random() * 100 + "%");
      e.style.setProperty("--s", 3 + Math.random() * 6 + "px");
      e.style.setProperty("--d", 6 + Math.random() * 8 + "s");
      e.style.setProperty("--w", Math.random() * 10 + "s");
      e.style.setProperty("--dx", (Math.random() * 120 - 60) + "px");
      box.appendChild(e);
    }
  }

  /* Inclinación suave del logo con el mouse */
  var hero = $(".hero"), art = $("#heroArt");
  if (hero && art && window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener("mousemove", function (ev) {
      var r = hero.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
      art.style.setProperty("--ry", x * 10 + "deg");
      art.style.setProperty("--rx", -y * 8 + "deg");
    });
    hero.addEventListener("mouseleave", function () {
      art.style.setProperty("--ry", "0deg"); art.style.setProperty("--rx", "0deg");
    });
  }

  /* Aparición al hacer scroll */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  function revelar(el, delay) {
    if (delay) el.style.transitionDelay = delay + "ms";
    if (io) io.observe(el); else el.classList.add("in");
  }
  document.querySelectorAll(".reveal").forEach(function (el) { revelar(el); });

  /* Las tarjetas de productos las crea menu.js: se animan al aparecer, una tras otra */
  var prods = $("#productos");
  if (prods) {
    new MutationObserver(function () {
      var n = 0;
      prods.querySelectorAll(".producto:not(.reveal)").forEach(function (p) {
        p.classList.add("reveal");
        revelar(p, (n++ % 6) * 70);
      });
    }).observe(prods, { childList: true });
  }

  /* El contador del carrito rebota cuando cambia */
  var cont = $("#cantidadCarrito");
  if (cont) {
    new MutationObserver(function () {
      cont.classList.remove("bump"); void cont.offsetWidth; cont.classList.add("bump");
    }).observe(cont, { childList: true, characterData: true, subtree: true });
  }

  /* Confirmación visual al agregar un producto */
  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest(".agregar-btn");
    if (!b) return;
    b.classList.add("ok");
    setTimeout(function () { b.classList.remove("ok"); }, 600);
  });
})();
