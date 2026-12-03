/* Design merken und auf beiden Seiten umschalten */
(function () {
  var KEY = "uni-deck:design";
  var root = document.documentElement;
  var system = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)");
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch {}

  function apply(theme) {
    root.dataset.theme = theme;
  }

  function stored() {
    return saved === "light" || saved === "dark" ? saved : null;
  }

  apply(stored() || (system && system.matches ? "light" : "dark"));

  function syncButtons() {
    var light = root.dataset.theme === "light";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(light));
      btn.title = light ? "Dunkles Design" : "Helles Design";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    syncButtons();
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var light = root.dataset.theme !== "light";
        saved = light ? "light" : "dark";
        apply(saved);
        try { localStorage.setItem(KEY, saved); } catch {}
        syncButtons();
      });
    });

    /* Solange nichts bewusst gewählt wurde, dem System folgen. */
    if (system && system.addEventListener) {
      system.addEventListener("change", function (e) {
        if (stored()) return;
        apply(e.matches ? "light" : "dark");
        syncButtons();
      });
    }
  });
})();
