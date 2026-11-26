/* Institut la Rose - interactions légères, sans dépendance */
(function () {
  "use strict";

  // Menu mobile
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    toggle.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-list");
    menu.classList.toggle("is-open", open);
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  // Galerie : boutons précédent / suivant
  var track = document.getElementById("galerie-piste");
  var buttons = document.querySelectorAll("[data-scroll]");

  function updateButtons() {
    var max = track.scrollWidth - track.clientWidth - 2;
    buttons.forEach(function (btn) {
      var dir = Number(btn.getAttribute("data-scroll"));
      btn.disabled = dir < 0 ? track.scrollLeft <= 2 : track.scrollLeft >= max;
    });
  }

  if (track) {
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var dir = Number(btn.getAttribute("data-scroll"));
        track.scrollBy({ left: dir * track.clientWidth * 0.7, behavior: "smooth" });
      });
    });
    track.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    updateButtons();
  }

  // Année du footer
  var annee = document.getElementById("annee");
  if (annee) annee.textContent = new Date().getFullYear();

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("is-visible");
    });
    return;
  }

  // Apparition douce des blocs au défilement
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

  document.querySelectorAll(".reveal").forEach(function (el) {
    revealObserver.observe(el);
  });

  // Bouton WhatsApp flottant : masqué quand les boutons du hero ou du contact sont visibles
  var fab = document.getElementById("fab");
  var watched = [document.getElementById("hero-cta"), document.getElementById("contact")];
  var inView = new Set();

  if (fab) {
    var fabObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) inView.add(entry.target);
        else inView.delete(entry.target);
      });
      var hidden = inView.size > 0;
      fab.classList.toggle("is-hidden", hidden);
      fab.inert = hidden;
    });
    watched.forEach(function (el) { if (el) fabObserver.observe(el); });
  }
})();
